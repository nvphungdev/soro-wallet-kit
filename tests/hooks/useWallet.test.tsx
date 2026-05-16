import { act, renderHook, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { MockWalletAdapter } from "../../src/adapters/mockWalletAdapter";
import { useWallet } from "../../src/hooks/useWallet";
import type { WalletAdapter } from "../../src/types/wallet";

const STORAGE_KEY = "test:selected-wallet";

function createAdapter(
  id: string,
  name: string,
  publicKey = "GBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBWHF"
): WalletAdapter {
  return {
    id,
    name,
    isAvailable: () => true,
    connect: async () => publicKey,
    disconnect: async () => undefined,
    getPublicKey: async () => publicKey,
    signTransaction: async (transactionXdr: string) => `signed:${transactionXdr}`
  };
}

describe("useWallet", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    localStorage.clear();
  });

  it("connects and disconnects with the provided adapter", async () => {
    const adapter = new MockWalletAdapter();
    const { result } = renderHook(() => useWallet({ adapter }));

    await act(async () => {
      await result.current.connect();
    });

    expect(result.current.isConnected).toBe(true);
    expect(result.current.address).toMatch(/^G/);
    expect(result.current.error).toBeNull();

    await act(async () => {
      await result.current.disconnect();
    });

    expect(result.current.isConnected).toBe(false);
    expect(result.current.address).toBeNull();
  });

  it("persists the selected adapter id after connecting", async () => {
    const adapter = new MockWalletAdapter();
    const { result } = renderHook(() =>
      useWallet({ adapter, storageKey: STORAGE_KEY })
    );

    await act(async () => {
      await result.current.connect();
    });

    expect(localStorage.getItem(STORAGE_KEY)).toBe("mock");

    await act(async () => {
      await result.current.disconnect();
    });

    expect(localStorage.getItem(STORAGE_KEY)).toBeNull();
  });

  it("restores a persisted adapter from the available adapters", async () => {
    const freighter = createAdapter(
      "freighter",
      "Freighter",
      "GCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCWHF"
    );
    localStorage.setItem(STORAGE_KEY, "freighter");

    const { result } = renderHook(() =>
      useWallet({
        adapters: [new MockWalletAdapter(), freighter],
        autoConnect: true,
        storageKey: STORAGE_KEY
      })
    );

    await waitFor(() => {
      expect(result.current.adapter?.id).toBe("freighter");
      expect(result.current.address).toBe(
        "GCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCWHF"
      );
    });
  });

  it("connects even when browser storage is blocked", async () => {
    const adapter = new MockWalletAdapter();
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("Storage is blocked.");
    });

    const { result } = renderHook(() =>
      useWallet({ adapter, storageKey: STORAGE_KEY })
    );

    await act(async () => {
      await result.current.connect();
    });

    expect(result.current.isConnected).toBe(true);
    expect(result.current.error).toBeNull();
  });

  it("captures unavailable adapter errors", async () => {
    const adapter = new MockWalletAdapter({ available: false });
    const { result } = renderHook(() => useWallet({ adapter }));

    await act(async () => {
      await result.current.connect();
    });

    expect(result.current.isConnected).toBe(false);
    expect(result.current.error?.message).toBe("Mock Wallet is not available.");
  });
});
