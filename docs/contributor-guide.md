# Contributor Guide

Thanks for helping improve Soro Wallet Kit. This repository is meant to be approachable for new contributors while still maintaining package-quality standards.

## Principles

- Keep wallet-provider details inside adapters.
- Keep React components reusable and lightly styled.
- Prefer typed interfaces over implicit object shapes.
- Add tests for public behavior.
- Keep docs honest about what is implemented.

## Development Commands

```bash
npm install
npm run lint
npm run typecheck
npm run test
npm run build
```

## Pull Request Expectations

- A clear description of the change
- Tests for new behavior or bug fixes
- Documentation updates for public API changes
- No unrelated formatting churn
- Passing CI

## Good First Areas

- More adapter tests
- Better examples for Soroban transaction signing
- Accessibility improvements in components
- Documentation examples for common dApp flows
- Provider research for future adapters

## Coding Style

Use TypeScript strict mode and keep exported APIs stable. When adding an option or prop, prefer a small typed interface and a focused test.

TODO: add Storybook examples.
TODO: add package publishing workflow.
