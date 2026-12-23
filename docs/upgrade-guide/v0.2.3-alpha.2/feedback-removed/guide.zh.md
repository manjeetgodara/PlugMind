---
kind: upgrade-guide
description: "反馈功能已移除：/feedback 命令、逐条消息的点赞/点踩评分以及账号菜单中的反馈入口均已删除。"
---
# 移除反馈功能

[English](guide.md) | 中文

## 变更

在 v0.2.3-alpha.2 中，`@deepseek-ai/dsh-base` 挂载 `command-feedback`，在所有 profile 中提供 `/feedback` 命令。`@deepseek-ai/dsh-web-app` 挂载 `message-feedback` 和 `ui-message-feedback`，为助手消息提供点赞和点踩以及反馈对话框。账号菜单还提供**意见反馈**，用于打开外部联系表单。

下一版本移除这三行和账号菜单入口。`/feedback` 不再是命令，助手消息没有点赞或点踩操作，账号菜单只列出设置以及登录或退出登录。已存储在 Session 日志中的评分仍保留。

Session 遥测在默认的 `FEEDBACK_ONLY` 模式下只在收到明确反馈后上传 Session，因此在默认模式下不再上传任何 Session。

## 迁移

1. 从 `$DSH_HOME/profiles/<name>/cordis.patch.yml` 和所有 `--patch` 覆盖层中删除针对已移除行的覆盖：`id: command-feedback`、`id: message-feedback` 或 `id: ui-message-feedback` 条目。
2. 更新发送 `/feedback` 的脚本或自动化流程；该命令现在是未知命令。
3. 确认：重启 `dsh web`，检查启动日志中没有这些 id 的 `patch: entry ... not found` 警告，并且账号菜单不再显示意见反馈入口。
