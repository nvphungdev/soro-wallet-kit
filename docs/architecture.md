# Architecture

Soro Wallet Kit is organized as a small layered package. Each layer has a narrow responsibility so wallet support can expand without forcing application code to change.

## Adapter Layer

Adapters live in `src/adapters`. A wallet adapter owns provider-specific behavior such as availability checks, connection requests, public key reads, disconnect handling, and transaction signing.

The shared `WalletAdapter` interface is the stable contract:

- `id` and `name` identify the provider
- `isAvailable()` reports whether the provider can be used
- `connect()` returns a public key
- `disconnect()` clears provider state where supported
- `getPublicKey()` reads the currently connected account when available
- `signTransaction()` signs an XDR payload when implemented by the provider

## Hook Layer

`useWallet` lives in `src/hooks`. It manages React state around a selected adapter:

- current address
- connected and connecting flags
- normalized errors
- connect and disconnect commands
- address copying
- optional adapter selection persistence through browser storage

The hook does not know Freighter-specific details. It talks only to the adapter interface.

## Component Layer

Components live in `src/components`. They are intentionally plain React components with accessible defaults and minimal assumptions about styling.

- `AddressDisplay` truncates addresses and preserves the full value in accessible labels
- `WalletConnectButton` handles connect, connecting, and disconnect button states
- `WalletStatusCard` renders current wallet state, address, copy action, and errors

Consumers can pass class names and compose these components into their own UI systems.

## Mock Wallet

The mock wallet adapter is a first-class development tool. It lets contributors run tests, build UI, and explore flows without installing a browser wallet.

The mock adapter supports deterministic success behavior and configurable failure modes for connection and signing tests.

## Future Wallet Provider Support

Additional providers should be added by implementing `WalletAdapter`, writing adapter tests, and documenting any provider-specific setup. The hook and UI components should not need provider-specific branching.

TODO: add more wallet providers.
Persisted selection stores only the adapter id. Applications still provide concrete adapter instances through `useWallet({ adapters })`, so server-side rendering remains safe and provider-specific behavior stays inside adapters.
