---
title: 同样取 20 条记录，SQLite 为什么越翻越慢？
date: 2026-12-17
category: SQLite
project: nano-muse/nanoMuse
summary: 在 nanoMuse 里，给游标多写一个看似冗余的时间上界，就能让 SQLite 跳过已经读过的新记录。
---
翻到聊天历史的第 900 页，每页只取 20 条，数据库要做多少工作？

在 [nanoMuse](https://github.com/nano-muse/nanoMuse) 的一次分页实验里，同一份数据、同一个游标、同样的 20 条结果，改写前大约需要 **126,400 条 SQLite 虚拟机指令**，改写后只需要约 **400 条**。表结构和索引都没动。

## 先把顺序说清楚

nanoMuse 按时间倒序读取记录。时间戳只有秒级精度，同一秒里可能有很多条。为了保持插入顺序，还要用 `rowid` 区分先后。假设最新一页的末尾是 `(ts=100, rowid=38)`，接着往前翻。

| 时间戳 | rowid | 下一页能否出现 |
| --- | --- | --- |
| 101 | 12 | 否，时间更新 |
| 100 | 39 | 否，同秒但已经读过 |
| 100 | 37 | 是，同秒的更早记录 |
| 99 | 52 | 是，时间更早 |

旧查询的条件正好对应表格里的后两种情况。为了看清游标，这里省略账号过滤和根据消息 ID 查询 `rowid` 的部分。

```sql
WHERE ts < :t OR (ts = :t AND rowid < :r)
ORDER BY ts DESC, rowid DESC
LIMIT 20
```

这段 SQL 的结果是对的。问题在于，`LIMIT 20` 只约束返回的行数。为了找到这 20 条，数据库仍可能从最新的记录开始，沿索引把之前翻过的内容再检查一遍。

## 把共同的上界提出来

两个分支都能推出 `ts <= :t`。把它单独写出来，查询就变成了这样。

```sql
WHERE ts <= :t AND (ts < :t OR rowid < :r)
ORDER BY ts DESC, rowid DESC
LIMIT 20
```

看起来多写了一次比较，却给查询规划器提供了一个能直接用于索引查找的上界。它可以跳到游标所在的那一秒，再处理同秒记录的先后顺序。对于时间更早的行，括号里的第一个条件已经成立，所以即便 `rowid` 较大也不会漏掉。

[SQLite 查询优化器文档](https://www.sqlite.org/optoverview.html#where_clause_analysis)解释了其中的区别。规划器会把由 AND 连接的条件拆开分析，而 OR 连接的部分通常会作为一个整体，尝试单独的优化策略。

## 怎么验证少做了工作

用 Python 的 `set_progress_handler` 每执行约 100 条虚拟机指令记一次数。先比较新旧查询返回的 ID 和顺序，再看指令数。这个指标比一次本地计时更适合检查有没有反复扫过前面的记录。

```python
def measure(conn, sql, params):
    steps = 0

    def tick():
        nonlocal steps
        steps += 100
        return 0

    conn.set_progress_handler(tick, 100)
    try:
        rows = conn.execute(sql, params).fetchall()
        return rows, steps
    finally:
        conn.set_progress_handler(None, 0)
```

开头的数字来自 2 万条合成样本，按时间分组，每秒 10 条，游标设在约第 18,000 条。测量的是限定账号的样本查询。SQLite 3.44.2 和 3.53.1 上都核对了结果，还单独测了所有记录都落在同一秒的情况。

> 指令数的比例不能直接换算成请求加速倍数。记录都在同一秒时，时间上界也没法跳过这一秒里的数据。

这次改动落在样本、对话和后台回填三处查询里。下次遇到用着游标却越翻越慢的列表，我会先看执行计划里索引从哪里开始读，再考虑要不要加索引。

[查看 nanoMuse 的合并改动和回归测试 #589](https://github.com/nano-muse/nanoMuse/pull/589/files)
