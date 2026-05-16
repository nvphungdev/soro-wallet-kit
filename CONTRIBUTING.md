# Contributing

Soro Wallet Kit welcomes focused contributions that make Stellar and Soroban wallet connection flows easier to build.

## Setup

```bash
npm install
npm run test
```

## Before Opening a Pull Request

Run:

```bash
npm run lint
npm run typecheck
npm run test
npm run build
```

## Contribution Guidelines

- Keep changes scoped to the issue or feature.
- Add tests for new adapter, hook, utility, or component behavior.
- Update documentation when public behavior changes.
- Do not claim support for wallet providers unless the adapter is implemented and tested.
- Use the mock wallet for local UI and hook development where possible.

See [docs/contributor-guide.md](./docs/contributor-guide.md) for more detail.
