# Getting Started

This guide is for contributors working on Soro Wallet Kit locally.

## Requirements

- Node.js 20 or newer
- npm 10 or newer
- A modern browser if testing real browser wallet behavior

Freighter is optional for most contributor work because the mock wallet is available.

## Remembering Wallet Selection

`useWallet` remembers the last connected adapter id in browser `localStorage` by default. Pass the adapters your app supports so the hook can restore the previous choice after a page refresh:

```tsx
const adapters = [new FreighterAdapter(), new MockWalletAdapter()]
const wallet = useWallet({ adapters, autoConnect: true })
```

The hook guards all storage access, so it is safe during server-side rendering and in browsers where storage is blocked. Use `persistSelection: false` to opt out, or pass a custom `storageKey` when multiple apps share the same origin.

## Install

```bash
npm install
```

## Run Tests

```bash
npm run test
```

Use watch mode while editing:

```bash
npm run test:watch
```

## Check Types and Lint

```bash
npm run typecheck
npm run lint
```

## Build the Package

```bash
npm run build
```

The build outputs compiled package files to `dist`.

## Local Development Flow

1. Pick a scoped issue.
2. Add or update tests before changing behavior where practical.
3. Make the smallest useful implementation change.
4. Run `npm run lint`, `npm run typecheck`, and `npm run test`.
5. Update docs when public behavior changes.

For wallet UI work, prefer the mock wallet unless your change specifically involves Freighter.
