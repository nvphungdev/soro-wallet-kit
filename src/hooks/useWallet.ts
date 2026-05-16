import { useCallback, useEffect, useMemo, useState } from "react";
import type { UseWalletOptions, WalletAdapter } from "../types/wallet";
import { normalizeWalletError } from "../utils/errors";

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

export function useWallet(options: UseWalletOptions = {}): UseWalletResult {
  const [adapter, setAdapter] = useState<WalletAdapter | null>(options.adapter ?? null);
  const [address, setAddress] = useState<string | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (options.adapter) {
      setAdapter(options.adapter);
    }
  }, [options.adapter]);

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
    [adapter]
  );

  const disconnect = useCallback(async (): Promise<void> => {
    if (adapter) {
      await adapter.disconnect();
    }

    setAddress(null);
    setError(null);
  }, [adapter]);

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
