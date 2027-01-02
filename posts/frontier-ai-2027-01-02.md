---
title: 前沿 AI 公司文章与论文｜2027-01-02
date: 2027-01-02
category: 前沿 AI 公司文章与论文
summary: 中文翻译 Anthropic 帮助中心文章《聊天标题和位置数据被误发给我们的防欺诈服务商》。
---

## Anthropic：聊天标题和位置数据被误发给我们的防欺诈服务商

原文：[Chat titles and location data erroneously shared with our fraud prevention provider](https://support.claude.com/en/articles/19350237-chat-titles-and-location-data-erroneously-shared-with-our-fraud-prevention-provider)

# 聊天标题和位置数据被误发给我们的防欺诈服务商

我们最近发现，我们在无意中把聊天、项目和作品的标题发送给了 Sift。Sift 是我们用来检测虚假账户和欺诈的服务商。在少数情况下，我们还共享了移动设备的位置数据。Sift 并不需要所有这些数据，我们也不应该发送它们。我们正在为所有用户修复这个问题，Sift 也在与我们合作，尽快从其系统中删除相关数据。

#### 发给 Sift 的内容包括：

- 聊天标题。多数情况下，这些标题是 Claude 自动生成的简短摘要，但它们也可能逐字引用提示词，用户也可以直接编辑。Sift 向我们保证，它不会用这些标题数据训练自己的模型。完整对话没有被共享。以下来源的标题没有被共享：Claude API、Amazon Bedrock、Google Vertex AI、Microsoft Foundry、终端中的 Claude Code（CLI）、第三方（3P）模式下的 Claude Desktop，以及 Claude for Government。受影响的产品范围如下：

  - 网页版 Claude 和 Claude Desktop，所有套餐：2024 年 6 月至 2026 年 12 月
  - 网页版 Claude Code：2026 年 1 月至 5 月
  - Claude Desktop 中的 Claude Code：2026 年 1 月至 12 月
  - 网页版和 Claude Desktop 中的 Claude Duet：2026 年 9 月至 12 月

- 页面地址。如果你通过带有预填提示词的链接打开 Claude，该地址可能包含这段提示词。在 Claude Console 上，页面地址可能包含搜索文本、用量筛选条件，或来自共享 Playground 链接的提示词开头。API 请求和响应没有被共享。
- 位置，少数情况。如果用户曾允许 Claude 移动应用访问位置，那么在 2025 年 9 月至 2026 年 7 月期间发布的应用上，Sift 可能收集了你设备的位置。

我们仍在继续调查。如果发现还有其他误发给 Sift 的数据，我们会更新本页。

#### 接下来会怎样

如果你在 iOS 或 Android 上使用 Claude，请确认应用版本为 1.260709 或更高。如果你在网页或 Claude Desktop 上使用 Claude 或 Claude Duet，请刷新已打开的标签页，并重新启动 Claude Desktop。我们正在审查与所有其他服务商共享的数据，并会公布后续更新。
