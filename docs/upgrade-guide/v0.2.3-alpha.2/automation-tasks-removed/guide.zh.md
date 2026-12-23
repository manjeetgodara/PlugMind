---
kind: upgrade-guide
description: "Web profile 不再提供自动化任务：Schedule 服务、其侧边栏页面和 schedule_* 模型工具均已移除。"
---
# Web profile 移除自动化任务

[English](guide.md) | 中文

## 变更

在 v0.2.3-alpha.2 中，`@deepseek-ai/dsh-web-app` 挂载 `schedule` 和 `ui-schedule` 行，其 `standard`、`cordis` 和 `ptc` 预设挂载 `tool-schedule`。Web UI 显示**自动化任务**侧边栏页面，模型可以调用 `schedule_create`、`schedule_list`、`schedule_view` 和 `schedule_edit`。

下一版本移除这三行。Web 侧边栏不再有自动化任务入口，模型不再获得四个 `schedule_*` 工具，已存储的任务也不再投递。已存储的任务和投递记录仍保留在磁盘上。SDK profile 不受影响。

## 迁移

1. 升级前打开**自动化任务**，记下仍需要的任务；升级后不会再投递。
2. 从 `$DSH_HOME/profiles/<name>/cordis.patch.yml` 和所有 `--patch` 覆盖层中删除针对已移除行的覆盖：`id: schedule`、`id: ui-schedule` 或 `id: tool-schedule` 条目。残留的覆盖会使加载器警告 `patch: entry schedule not found`。
3. 确认：重启 `dsh web`，检查启动日志中没有这些 id 的 `patch: entry ... not found` 警告，并且侧边栏不再显示自动化任务入口。
