# [takiAA](https://takiaa.github.io/)

我的个人博客，记录 AI 应用开发、开源贡献和最近在学的东西。

## 写一篇笔记

在 [posts](posts/) 里新建一个 Markdown 文件，例如 `vector-search.md`。文件名由小写英文字母、数字和连字符组成，会成为文章地址的一部分。发布后尽量保持文件名不变，以保留链接和读者批注。

```markdown
---
title: 从一条查询看向量索引
date: 2026-12-17
category: 论文笔记
summary: 用一句话介绍这篇笔记解决的问题。
---

正文可以包含链接、表格、引用和带语言标记的代码块。

## 二级标题会进入目录

图片可以放在 assets/ 下，用 ![说明](/assets/example.png) 引用。
```

- 在头部加入 `draft: true` 可从站点、RSS 和站点地图隐藏这篇文章。公开仓库中的源文件仍然可读。
- 可选的 `project: owner/repo` 将文章关联到首页的开源项目，每个项目显示最新一篇相关笔记。
- 合入 `main` 后，[GitHub Actions](https://github.com/takiAA/takiaa.github.io/actions/workflows/pages.yml) 自动构建并发布到 GitHub Pages。
- 支持 Markdown 代码高亮和表格，不执行文章中的原始 HTML。

## 维护项目和贡献

[data/projects.json](data/projects.json) 是按日期核对的公开数据快照。个人代表项目取[自有公开非 fork 项目](https://github.com/takiAA?tab=repositories&type=source&sort=stargazers)中星数最高的项目。外部项目按[已合并 PR](https://github.com/search?q=is%3Apr+is%3Amerged+author%3AtakiAA+is%3Apublic&type=pullrequests)核对，只展示大于 100 星的项目。更新快照时同时核对日期、星数、合并时间、贡献描述和项目图标。仓库星数属于对应项目。

## 本地预览

使用 Node.js 24、npm 和 Python 3。

```sh
npm ci --ignore-scripts
npm run build
npm run preview
```

打开 <http://127.0.0.1:4182/>。每次修改源文件后重新构建，生成的 `dist/` 无需提交。

## 批注和资源

普通划线和批注保存在当前浏览器的 localStorage，清除站点数据后会丢失。读者主动开启[在线批注](https://web.hypothes.is/help/embedding-hypothesis-in-websites-and-platforms/)后才加载 Hypothesis 客户端。两种模式的笔记独立，登录 Hypothesis 后可选择公开或仅自己可见。

项目头像来自各自的 GitHub 组织。Space Grotesk 和 JetBrains Mono 字体随站点托管，字体许可随构建产物一起发布。
