import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { MockWalletAdapter } from "../../src/adapters/mockWalletAdapter";
import { useWallet } from "../../src/hooks/useWallet";

describe("useWallet", () => {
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
