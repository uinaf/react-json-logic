# AGENTS.md

`react-json-logic`: a headless React component library for building [JsonLogic](http://jsonlogic.com) rules.

- `packages/react-json-logic` is the npm library.
- `apps/example` is a local demo on `workspace:*`. The public demo on uinaf.dev installs the published package, so it sees a change only after a release.

## Commands

Setup and `pnpm verify`: [CONTRIBUTING.md](CONTRIBUTING.md).

- Fast loop in `packages/react-json-logic`: `pnpm exec vp check`, `pnpm exec vp test`, and `pnpm exec vp pack`.
- Package scripts call bare `vp`.

Root docs (`AGENTS.md`, `CONTRIBUTING.md`, `README.md`) need `pnpm exec vp fmt --check <file>`; every other change needs `pnpm verify`.

## Conventions

- **Base UI primitives.** Dropdowns use `Select` (`@base-ui/react/select`); the accessor field uses `Autocomplete` (`@base-ui/react/autocomplete`). Both render through portals.
- **Controlled.** `value` and `onChange` are the only source of truth for the rule.
- **Small public API.** A new export in [`src/index.ts`](packages/react-json-logic/src/index.ts) is an API decision.
- `components/any.tsx` is the recursive operator dispatcher.

## Releases

npm Trusted Publishing is registered to `.github/workflows/ci.yml` and the `release` Environment. Renaming either breaks publishing.

## Repository skills

- React effect changes: [react-ban-use-effect](.agents/skills/react-ban-use-effect/SKILL.md).
- React feature and bug verification or diagnostics: [react-doctor](.agents/skills/react-doctor/SKILL.md).
