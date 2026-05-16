import { useCallback, useEffect, useMemo, useState } from "react";
import type { UseWalletOptions, WalletAdapter } from "../types/wallet";
import { normalizeWalletError } from "../utils/errors";

const DEFAULT_WALLET_SELECTION_STORAGE_KEY =
  "soro-wallet-kit:selected-wallet-adapter";

export interface UseWalletResult {
  address: string | null;
  isConnected: boolean;
  isConnecting: boolean;
  error: Error | null;
  adapter: WalletAdapter | null;
  connect: (nextAdapter?: WalletAdapter) => Promise<string | null>;
  disconnect: () => Promise<void>;
  copyAddress: () => Promise<boolean>;
}

function getBrowserStorage(): Storage | null {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

function findAdapterById(
  adapters: readonly WalletAdapter[],
  adapterId: string | null
): WalletAdapter | null {
  if (!adapterId) {
    return null;
  }

  return adapters.find((candidate) => candidate.id === adapterId) ?? null;
}

function readPersistedAdapter(
  adapters: readonly WalletAdapter[],
  storageKey: string,
  persistSelection: boolean
): WalletAdapter | null {
  if (!persistSelection) {
    return null;
  }

  const storage = getBrowserStorage();

  if (!storage) {
    return null;
  }

  try {
    return findAdapterById(adapters, storage.getItem(storageKey));
  } catch {
    return null;
  }
}

function writePersistedAdapterId(
  adapterId: string,
  storageKey: string,
  persistSelection: boolean
): void {
  if (!persistSelection) {
    return;
  }

  const storage = getBrowserStorage();

  if (!storage) {
    return;
  }

  try {
    storage.setItem(storageKey, adapterId);
  } catch {
    // Persisting the selection is a convenience; connection should still succeed.
  }
}

function clearPersistedAdapterId(
  storageKey: string,
  persistSelection: boolean
): void {
  if (!persistSelection) {
    return;
  }

  const storage = getBrowserStorage();

  if (!storage) {
    return;
  }

  try {
    storage.removeItem(storageKey);
  } catch {
    // Ignore blocked storage during disconnect.
  }
}

export function useWallet(options: UseWalletOptions = {}): UseWalletResult {
  const adapters = useMemo(
    () => options.adapters ?? (options.adapter ? [options.adapter] : []),
    [options.adapter, options.adapters]
  );
  const persistSelection = options.persistSelection !== false;
  const storageKey = options.storageKey ?? DEFAULT_WALLET_SELECTION_STORAGE_KEY;
  const [adapter, setAdapter] = useState<WalletAdapter | null>(
    () =>
      options.adapter ??
      readPersistedAdapter(adapters, storageKey, persistSelection)
  );
  const [address, setAddress] = useState<string | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (options.adapter) {
      setAdapter(options.adapter);
      return;
    }

    const persistedAdapter = readPersistedAdapter(
      adapters,
      storageKey,
      persistSelection
    );

    if (persistedAdapter && persistedAdapter.id !== adapter?.id) {
      setAdapter(persistedAdapter);
    }
  }, [adapter?.id, adapters, options.adapter, persistSelection, storageKey]);

  const connect = useCallback(
    async (nextAdapter?: WalletAdapter): Promise<string | null> => {
      const walletAdapter = nextAdapter ?? adapter;

      if (!walletAdapter) {
        const nextError = new Error("No wallet adapter was provided.");
        setError(nextError);
        return null;
      }

      setAdapter(walletAdapter);
      setIsConnecting(true);
      setError(null);

      try {
        const available = await walletAdapter.isAvailable();

        if (!available) {
          throw new Error(`${walletAdapter.name} is not available.`);
        }

        const publicKey = await walletAdapter.connect();
        writePersistedAdapterId(
          walletAdapter.id,
          storageKey,
          persistSelection
        );
        setAddress(publicKey);
        return publicKey;
      } catch (caughtError) {
        const normalizedError = normalizeWalletError(caughtError);
        setAddress(null);
        setError(normalizedError);
        return null;
      } finally {
        setIsConnecting(false);
      }
    },
    [adapter, persistSelection, storageKey]
  );

  const disconnect = useCallback(async (): Promise<void> => {
    if (adapter) {
      await adapter.disconnect();
    }

    setAddress(null);
    setError(null);
    clearPersistedAdapterId(storageKey, persistSelection);
  }, [adapter, persistSelection, storageKey]);

  const copyAddress = useCallback(async (): Promise<boolean> => {
    if (!address || typeof navigator === "undefined" || !navigator.clipboard) {
      return false;
    }

    await navigator.clipboard.writeText(address);
    return true;
  }, [address]);

  useEffect(() => {
    if (options.autoConnect && adapter) {
      void connect(adapter);
    }
  }, [adapter, connect, options.autoConnect]);

  return useMemo(
    () => ({
      address,
      isConnected: Boolean(address),
      isConnecting,
      error,
      adapter,
      connect,
      disconnect,
      copyAddress
    }),
    [address, adapter, connect, copyAddress, disconnect, error, isConnecting]
  );
}
