---
title: 清空一段对话，为什么另一段的记忆也消失了？
date: 2026-12-17
category: Agent Memory
project: headroomlabs-ai/headroom
summary: 从 Headroom 的两条记忆记录出发，追踪一次删除如何影响 SQLite 主表、全文索引和向量索引。
---
给同一个用户开两个会话，分别叫 `s1` 和 `s2`。两个会话都用名为 `planner` 的 Agent。现在只清空 `s1` 里这个 Agent 的记忆，`s2` 还能读到吗？

在 [Headroom](https://github.com/headroomlabs-ai/headroom) 的 SQLite 存储里，修复前最小例子打印出的结果是 `deleted: 2`，第二条记忆也消失了。

## 两条记录就能看出问题

下面是复现的核心片段。`store` 是指向临时数据库的 `SQLiteMemoryStore`，两条记录只有会话和内容不同。

```python
first = Memory(content="first", user_id="alice",
               session_id="s1", agent_id="planner")
second = Memory(content="second", user_id="alice",
                session_id="s2", agent_id="planner")
await store.save(first)
await store.save(second)

deleted = await store.clear_scope(
    user_id="alice", session_id="s1", agent_id="planner"
)
print("deleted:", deleted)
print("s2 preserved:", await store.get(second.id) is not None)
```

问题出在删除条件。传入 `agent_id` 后，旧逻辑会按用户和 Agent 删除，漏掉调用者同时指定的会话。两个会话都满足剩下的条件。这次复现的影响范围在**同一用户的不同会话**，用户条件仍然生效。

## 删除之前，还做了一次查询

只看主表很容易漏掉第二个问题。为了同步清理全文和向量索引，系统会先查出要删的记忆 ID，再删除主表里的记录，并用这些 ID 清理索引。

| 步骤 | 修复前命中的记录 |
| --- | --- |
| 查出待清理的 ID | s1 |
| 删除主表记录 | s1、s2 |
| 清理搜索索引 | s1 |

于是 `s2` 的原文没了，索引条目却可能留在磁盘上。即使这次按 ID 读取的结果符合预期，也不能说明索引已经正确更新。

## 让两次操作共享一个条件

修复的关键是把范围条件放到同一个函数里构造。每个传入的层级都进一步缩小范围，查询 ID 和删除记录共享这套逻辑。这个例子最终使用三个条件。

```sql
WHERE user_id = ?
  AND session_id = ?
  AND agent_id = ?
```

同样的原则也适用于 `turn_id`。一个更具体的标识能否单独定位一条记录，取决于数据模型。这里的调用者已经给出了父级范围，存储层就应当保留它。

## 把数据库关掉再打开

修复后，最小例子只删除一条记录，`s2` 可以正常读取。验证时还用了磁盘上的 SQLite、FTS5 和 sqlite-vec，关闭数据库后重开，分别核对该删和该保留的记录及索引。向量来自固定的测试数据，这样检查的是索引一致性，模型的检索质量不在这次验证范围内。

为删除操作写测试时，我会特意放进一条**看起来很像目标、但必须留下来的记录**。只验证目标消失，整张表被清空也可能通过测试。

[问题复现 #4303](https://github.com/headroomlabs-ai/headroom/issues/4303) · [查看合并改动和回归测试 #4305](https://github.com/headroomlabs-ai/headroom/pull/4305/files)
