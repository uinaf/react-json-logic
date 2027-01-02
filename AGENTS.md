# AGENTS.md

`apps/example` uses the local copy of the npm library in `packages/react-json-logic` via `workspace:*`.
The demo on uinaf.dev uses npm and can pick up changes only after release.

## Commands

- Run `pnpm verify` for every change ([setup](CONTRIBUTING.md)). For root docs alone, `pnpm exec vp fmt --check <file>` suffices.
- Fast loop from the root: `pnpm exec vp run check` and `pnpm run test`. The check builds the library first, because the example imports its types.
- The root [`vite.config.ts`](vite.config.ts) owns lint and formatting for every package.

## Conventions

- **Base UI primitives.** Dropdowns use `Select` (`@base-ui/react/select`); the accessor field uses `Autocomplete` (`@base-ui/react/autocomplete`). Both render through portals.
- **Controlled.** `value` and `onChange` are the only source of truth for the rule.
- **Small public API.** A new export in [`src/index.ts`](packages/react-json-logic/src/index.ts) is an API decision.
- `components/any.tsx` is the recursive operator dispatcher.
