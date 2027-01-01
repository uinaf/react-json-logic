# AGENTS.md

`react-json-logic`: a headless React component library for building [JsonLogic](http://jsonlogic.com) rules.

- `packages/react-json-logic` is the npm library.
- `apps/example` is a local demo on `workspace:*`. The public demo on uinaf.dev installs the published package, so it sees a change only after a release.

## Commands

Setup and `pnpm verify`: [CONTRIBUTING.md](CONTRIBUTING.md).

- Fast loop from the root: `pnpm exec vp run check` and `pnpm run test`. The check builds the library first, because the example imports its types.
- The root [`vite.config.ts`](vite.config.ts) owns lint and formatting for every package.

Every change needs `pnpm verify`. Root docs alone need only `pnpm exec vp fmt --check <file>`.

## Conventions

- **Base UI primitives.** Dropdowns use `Select` (`@base-ui/react/select`); the accessor field uses `Autocomplete` (`@base-ui/react/autocomplete`). Both render through portals.
- **Controlled.** `value` and `onChange` are the only source of truth for the rule.
- **Small public API.** A new export in [`src/index.ts`](packages/react-json-logic/src/index.ts) is an API decision.
- `components/any.tsx` is the recursive operator dispatcher.
