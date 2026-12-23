---
kind: upgrade-guide
description: "Feedback is removed: the /feedback command, per-message Like/Dislike ratings, and the account menu Feedback entry are gone."
---
# Feedback is removed

English | [中文](guide.zh.md)

## Change

In v0.2.3-alpha.2, `@deepseek-ai/dsh-base` mounted `command-feedback`, which provided the `/feedback` command in every profile. `@deepseek-ai/dsh-web-app` mounted `message-feedback` and `ui-message-feedback`, which provided Like and Dislike on assistant messages and the feedback dialog. The account menu also offered **Feedback**, which opened an external contact form.

The next release removes the three rows and the account menu entry. `/feedback` is no longer a command, assistant messages have no Like or Dislike actions, and the account menu lists only Settings and Sign in or Sign out. Ratings already stored in Session logs remain there.

Session telemetry uploads a Session only after explicit feedback in its default `FEEDBACK_ONLY` mode, so with the default mode it no longer uploads any Session.

## Migration

1. Remove profile overrides that target the retired rows from `$DSH_HOME/profiles/<name>/cordis.patch.yml` and any `--patch` overlay: entries with `id: command-feedback`, `id: message-feedback`, or `id: ui-message-feedback`.
2. Update scripts or automation that send `/feedback`; the command is now unknown.
3. Confirm: restart `dsh web`, check that startup logs no `patch: entry ... not found` warning for these ids, and that the account menu shows no Feedback entry.
