# Getting Started

This guide is for contributors working on Soro Wallet Kit locally.

## Requirements

- Node.js 20 or newer
- npm 10 or newer
- A modern browser if testing real browser wallet behavior

Freighter is optional for most contributor work because the mock wallet is available.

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
