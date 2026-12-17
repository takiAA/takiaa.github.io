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

[data/projects.json](data/projects.json) 是按日期核对的公开数据快照。个人代表项目取[自有公开非 fork 项目](https://github.com/takiAA?tab=repositories&type=source&sort=stargazers)中星数最高的项目。外部项目从[所有公开 PR](https://github.com/search?q=is%3Apr+author%3AtakiAA+is%3Apublic&type=pullrequests)核对，只展示超过 100 星且有贡献进入上游的项目。

- 直接合并的 PR 记录 GitHub 返回的 `mergedAt`。
- 如果维护者整合了多个 PR，在原 PR 下用 `via` 保存实际合并的 PR 编号、合并时间、归属证据和提交哈希，见 Instructor #2722。只计一次。先核实维护者说明、合并记录及主分支代码。
- 未合并的提议、第三方 fork 采用的提交以及他人独立实现的修复不计入。
- 更新时核对快照日期与各项目星数。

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

Caveat、Space Grotesk 和 JetBrains Mono 字体随站点托管，字体许可随构建产物一起发布。
