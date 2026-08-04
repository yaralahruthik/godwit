<!--VITE PLUS START-->

# Using Vite+, the Unified Toolchain for the Web

This project is using Vite+, a unified toolchain built on top of Vite, Rolldown, Vitest, tsdown, Oxlint, Oxfmt, and Vite Task. Vite+ wraps runtime management, package management, and frontend tooling in a single global CLI called `vp`. Vite+ is distinct from Vite, and it invokes Vite through `vp dev` and `vp build`. Run `vp help` to print a list of commands and `vp <command> --help` for information about a specific command.

Docs are local at `node_modules/vite-plus/docs` or online at https://viteplus.dev/guide/.

## Built-in Commands vs Scripts

`vp <name>` runs a built-in command. `vp run <name>` runs a `package.json` script or a `vite.config.ts` task. Scripts cannot overwrite built-ins, so `vp dev` and `vp run dev` may do different things. Check `package.json` and `vite.config.ts` first, and run `vp run <name>` when the project defines a script or task with that name.

## Review Checklist

- [ ] Run `vp install` after pulling remote changes and before getting started.
- [ ] Run `vp check` and `vp test` to format, lint, type check and test changes.
- [ ] Check if there are `vite.config.ts` tasks or `package.json` scripts necessary for validation, run via `vp run <script>`.
- [ ] If setup, runtime, or package-manager behavior looks wrong, run `vp env doctor` and include its output when asking for help.

<!--VITE PLUS END-->

# Godwit

A small, quiet task list. Three states, one list, no accounts. This repo is a monorepo with
three apps and one shared domain package.

## Layout

| Path             | What it is                                                                                                    |
| ---------------- | ------------------------------------------------------------------------------------------------------------- |
| `packages/core`  | The task domain: types, state transitions, storage serialisation. Pure TypeScript, no DOM, fully unit tested. |
| `apps/web`       | The task app. React 19, persists to `localStorage` through `@godwit/core`. Port 5173.                         |
| `apps/marketing` | The marketing site. Plain HTML plus a small TypeScript entry. Port 5174.                                      |
| `apps/docs`      | The documentation site. Multi-page HTML, sidebar rendered from `src/nav.ts`. Port 5175.                       |

## Commands

```bash
vp install            # install dependencies (run this first, and after pulling)
vp run web#dev        # run one app (also marketing#dev, docs#dev)
vp check              # format, lint, and type-check the whole workspace
vp check --fix        # same, but fix what it can
vp run -r test        # run every test in the workspace
vp run -r build       # build every app and package
bun run ready         # check + test + build, the same gate CI runs
```

`bun run ready` is the gate. A change is not finished until it passes.

## Conventions

- **Domain logic belongs in `packages/core`, with a test.** If a change involves what a task
  _is_ or how it moves between states, it goes in `core` and gets a unit test there. The apps
  should stay thin: rendering, events, and wiring.
- **`core` stays pure.** No DOM, no `localStorage`, no `Date.now()` inside domain functions.
  Timestamps and ids are passed in by the caller, which is why the tests need no mocks.
- **Every exported symbol in `core` is re-exported from `packages/core/src/index.ts`.** Apps
  import from `@godwit/core`, never from a deep path.
- **TypeScript is strict everywhere and there are no `any` escapes.** If the types fight you,
  the model is probably wrong.
- **Add dependencies only when the alternative is genuinely worse.** The whole app is three
  files of React and a `useState`. Keep it that way.
- **Formatting is not a matter of taste here.** Run `vp check --fix` and move on.

## Scope: what this MVP deliberately does not have

Do not add these unless an issue explicitly asks for them, and even then, say in the PR that
it widens scope:

- Accounts, auth, or any server. Tasks live in one browser.
- Sync, sharing, or collaboration.
- Due dates, projects, tags, priorities, or custom columns.
- A component library or CSS framework. Each app owns its own stylesheet.

## Definition of done for a pull request

1. `bun run ready` passes locally.
2. Behaviour changes in `packages/core` come with tests. Bug fixes come with a test that
   fails without the fix.
3. The PR body links the issue, summarises the change, and lists what you actually verified
   (which command you ran, which page you loaded).
4. The PR is opened as a **draft**. A human merges. Nothing in this repo self-merges.

## How work reaches you

Issues are the queue and four labels are the state machine:

| Label              | Meaning                                            | Who moves it out                  |
| ------------------ | -------------------------------------------------- | --------------------------------- |
| `needs-triage`     | New issue, nobody has evaluated it                 | The triage routine                |
| `ready-for-agent`  | Has a written spec, small and verifiable           | The implementation routine        |
| `ready-for-human`  | Needs product judgment, or is too big for an agent | A human                           |
| `spec-implemented` | An agent opened a draft PR for it                  | A human, by reviewing and merging |

If you are the implementation routine: take exactly one `ready-for-agent` issue, oldest
first. The spec comment on the issue is the contract. If the spec turns out to be ambiguous,
or checks fail, do not push broken work: comment on the issue with what blocked you and move
it to `ready-for-human`.
