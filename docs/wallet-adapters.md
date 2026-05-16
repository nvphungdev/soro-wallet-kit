# Wallet Adapters

Wallet adapters isolate provider-specific wallet APIs from the rest of the package.

## Adapter Contract

Every adapter implements:

```ts
import type { WalletAdapter } from "soro-wallet-kit";

export class ExampleWalletAdapter implements WalletAdapter {
  id = "example";
  name = "Example Wallet";

  isAvailable() {
    return typeof window !== "undefined" && Boolean(window.exampleWallet);
  }

  async connect() {
    return window.exampleWallet.requestPublicKey();
  }

  async disconnect() {
    await window.exampleWallet.disconnect?.();
  }

  async getPublicKey() {
    return window.exampleWallet.publicKey ?? null;
  }

  async signTransaction(transactionXdr: string) {
    return window.exampleWallet.signTransaction(transactionXdr);
  }
}
```

## Adapter Guidelines

- Check `window` safely so tests and server-rendered environments do not crash.
- Return helpful errors when a wallet is missing or unsupported.
- Keep provider-specific types inside the adapter.
- Add tests for available, unavailable, connect, disconnect, and signing behavior.
- Document any browser extension, network, or account requirements.

## Freighter

`FreighterAdapter` currently supports common Freighter-style methods:

- `requestAccess()`
- `getPublicKey()`
- `signTransaction(transactionXdr, options)`

The adapter is conservative because wallet extension APIs can change. Contributors should update tests and docs when aligning it with a newer upstream API.

## New Provider Checklist

- [ ] Create `src/adapters/<provider>Adapter.ts`
- [ ] Export it from `src/index.ts`
- [ ] Add tests under `tests/adapters`
- [ ] Add usage notes to this document
- [ ] Add any provider-specific caveats to README

TODO: add more wallet providers.
TODO: add advanced transaction signing examples.
