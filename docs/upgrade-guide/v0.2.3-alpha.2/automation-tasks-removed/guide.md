---
kind: upgrade-guide
description: "The Web profile no longer ships Automation tasks: the Schedule service, its sidebar page, and the schedule_* model tools are gone."
---
# Automation tasks is removed from the Web profile

English | [中文](guide.zh.md)

## Change

In v0.2.3-alpha.2, `@deepseek-ai/dsh-web-app` mounted the `schedule` and `ui-schedule` rows, and its `standard`, `cordis`, and `ptc` presets mounted `tool-schedule`. The Web UI showed the **Automation tasks** sidebar page, and the model could call `schedule_create`, `schedule_list`, `schedule_view`, and `schedule_edit`.

The next release removes these three rows. The Web sidebar has no Automation tasks entry, the model no longer receives the four `schedule_*` tools, and stored tasks are no longer delivered. Stored tasks and delivery records remain on disk. The SDK profile is unchanged.

## Migration

1. Before upgrading, open **Automation tasks** and note any task you still need; after upgrading, nothing delivers it.
2. Remove profile overrides that target the retired rows from `$DSH_HOME/profiles/<name>/cordis.patch.yml` and any `--patch` overlay: entries with `id: schedule`, `id: ui-schedule`, or `id: tool-schedule`. A leftover override makes the loader warn `patch: entry schedule not found`.
3. Confirm: restart `dsh web`, check that startup logs no `patch: entry ... not found` warning for these ids, and that the sidebar shows no Automation tasks entry.
