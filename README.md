# Soro Wallet Kit

Soro Wallet Kit is a reusable wallet connection kit for Stellar and Soroban dApps. It provides a small adapter contract, React wallet state management, accessible UI primitives, mock wallet support, tests, and contributor-focused documentation.

The package is intentionally modest in scope: it gives dApp teams a clean foundation for wallet connection flows without claiming broad production support for wallet providers that are not implemented yet.

## Why It Exists

Many Stellar and Soroban applications need the same wallet features:

- Detecting wallet availability
- Connecting to Freighter
- Displaying and copying wallet addresses
- Managing connected and disconnected state
- Handling wallet errors consistently
- Supporting mock mode for contributors and local tests
- Preparing for additional wallet providers later

Soro Wallet Kit packages those concerns behind reusable TypeScript interfaces, hooks, and React components.

## Features

- Generic `WalletAdapter` interface
- Freighter adapter pattern with safe browser checks
- Mock wallet adapter for local development and tests
- `useWallet` hook for connection state
- `AddressDisplay`, `WalletConnectButton`, and `WalletStatusCard` components
- Address and error utilities
- Vitest and React Testing Library coverage
- GitHub Actions CI and issue templates

## Installation

```bash
npm install soro-wallet-kit
```

For local development in this repository:

```bash
npm install
```

## Basic Usage

```tsx
import {
  FreighterAdapter,
  WalletConnectButton,
  WalletStatusCard,
  useWallet
} from "soro-wallet-kit";

const freighter = new FreighterAdapter();

export function WalletPanel() {
  const wallet = useWallet({ adapter: freighter });

  return (
    <>
      <WalletConnectButton
        adapter={freighter}
        isConnected={wallet.isConnected}
        isConnecting={wallet.isConnecting}
        onConnect={wallet.connect}
        onDisconnect={wallet.disconnect}
      />
      <WalletStatusCard
        address={wallet.address}
        adapter={wallet.adapter}
        isConnected={wallet.isConnected}
        error={wallet.error}
        onCopyAddress={wallet.copyAddress}
      />
    </>
  );
}
```

## Adapter Model

Adapters implement a shared interface:

```ts
interface WalletAdapter {
  id: string;
  name: string;
  isAvailable(): boolean | Promise<boolean>;
  connect(): Promise<string>;
  disconnect(): Promise<void>;
  getPublicKey(): Promise<string | null>;
  signTransaction(transactionXdr: string, options?: SignTransactionOptions): Promise<string>;
}
```

This keeps wallet-specific behavior outside React components and makes adapters easy to test.

## Mock Wallet Usage

Use the mock adapter when developing locally, writing examples, or onboarding contributors who do not have a browser wallet configured.

```tsx
import { MockWalletAdapter, useWallet } from "soro-wallet-kit";

const mockWallet = new MockWalletAdapter();
const wallet = useWallet({ adapter: mockWallet });
```

The mock adapter returns a deterministic Stellar-style public key and mock signing result. It can also simulate connection and signing failures in tests.

## Freighter Adapter Concept

`FreighterAdapter` safely checks for `window.freighterApi`, avoids crashing in server-side or test environments, and returns helpful errors when Freighter is unavailable.

Freighter APIs can evolve, so this adapter is intentionally conservative. It supports common `requestAccess`, `getPublicKey`, and `signTransaction` style methods and is structured so contributors can update it as upstream APIs change.

## Testing

```bash
npm run test
npm run test:watch
```

## Quality Checks

```bash
npm run lint
npm run typecheck
npm run build
```

## Contributing

Read [CONTRIBUTING.md](./CONTRIBUTING.md) and [docs/contributor-guide.md](./docs/contributor-guide.md). Good first contributions include additional tests, accessibility improvements, documentation examples, and new adapter research.

## Roadmap

See [docs/roadmap.md](./docs/roadmap.md).

Near-term priorities include:

- TODO: add more wallet providers
- TODO: add persistent adapter selection
- TODO: add advanced transaction signing examples
- TODO: add Storybook examples
- TODO: add package publishing workflow

## License

MIT. See [LICENSE](./LICENSE).

