# Godwit

A small, quiet task list. Three states, one list, no accounts.

This repo is the companion project for the Frontend Hire course
[**Set Up Your First AI Teammate with Claude Code Routines**](https://frontendhire.com/learn/ai/courses/your-first-ai-teammate/overview).
It is deliberately a real, working, boring codebase:
the point of the course is not the app, it is the factory you build around it. Two Claude
Code Routines triage and implement issues here while you sleep, and you are the only merge
gate.

## The stack

One toolchain, [Vite+](https://viteplus.dev), for everything: dev server, build, test,
lint, format, type-check, and task running.

| Path             | What it is                                                            | Port |
| ---------------- | --------------------------------------------------------------------- | ---- |
| `packages/core`  | Task domain: types, state transitions, storage. Pure TS, unit tested. |      |
| `apps/web`       | The task app. React 19, persists to `localStorage`.                   | 5173 |
| `apps/marketing` | The marketing site.                                                   | 5174 |
| `apps/docs`      | The documentation site.                                               | 5175 |

## Getting started

```bash
vp install        # install dependencies
vp run web#dev    # run the task app (also marketing#dev, docs#dev)
```

If you do not have Vite+ yet, install it once with `curl -fsSL https://vite.plus | bash`
(PowerShell: `irm https://vite.plus/ps1 | iex`).

## The gate

```bash
bun run ready     # vp check && vp run -r test && vp run -r build
```

That is exactly what CI runs on every pull request. A change is not finished until it
passes.

## The factory

Issues are the queue. Four labels are the state machine.

| Label              | Meaning                                            | Who moves it out           |
| ------------------ | -------------------------------------------------- | -------------------------- |
| `needs-triage`     | New issue, nobody has evaluated it                 | The triage routine         |
| `ready-for-agent`  | Has a written spec, small and verifiable           | The implementation routine |
| `ready-for-human`  | Needs product judgment, or is too big for an agent | You                        |
| `spec-implemented` | An agent opened a draft PR for it                  | You, by reviewing          |

Create the labels once:

```bash
./scripts/bootstrap-labels.sh
```

Then create the two routines with `/schedule` in any Claude Code session;
[the course page](https://frontendhire.com/learn/ai/courses/your-first-ai-teammate/overview)
has both prompts. To give the factory something to chew on, file the starter issues in
[`.github/seed-issues/`](./.github/seed-issues):

```bash
./scripts/file-seed-issues.sh
```

**The factory never merges.** Draft PRs only, no auto-merge. Your review is the entire
quality system.
