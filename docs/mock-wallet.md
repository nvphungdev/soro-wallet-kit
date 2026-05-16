# Mock Wallet

The mock wallet adapter helps contributors work on Soro Wallet Kit without installing Freighter or configuring a real Stellar account.

## Basic Usage

```ts
import { MockWalletAdapter } from "soro-wallet-kit";

const adapter = new MockWalletAdapter();
const publicKey = await adapter.connect();
```

By default, the adapter returns:

```text
GAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAWHF
```

## Signing

Mock signing returns a deterministic string:

```ts
await adapter.signTransaction("AAAA");
// "mock-signed:AAAA"
```

This is not a real signature. It exists so application flows and tests can verify that signing was requested.

## Simulating Errors

```ts
const unavailable = new MockWalletAdapter({ available: false });
const connectFailure = new MockWalletAdapter({ failConnect: true });
const signingFailure = new MockWalletAdapter({ failSigning: true });
```

Use these modes to test error copy, disabled states, and retry flows.

## Contributor Mode

Local contributors can build hooks, components, and docs examples against the mock wallet. Real wallet support should still be checked when changing provider adapters.
