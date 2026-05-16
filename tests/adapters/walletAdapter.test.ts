import { describe, expect, it, vi } from "vitest";
import { FreighterAdapter } from "../../src/adapters/freighterAdapter";
import type { WalletAdapter } from "../../src/types/wallet";

describe("wallet adapters", () => {
  it("allows generic adapters to satisfy the WalletAdapter contract", async () => {
    const adapter: WalletAdapter = {
      id: "test",
      name: "Test Wallet",
      isAvailable: () => true,
      connect: async () => "GAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAWHF",
      disconnect: vi.fn(),
      getPublicKey: async () => null,
      signTransaction: async (xdr) => xdr
    };

    await expect(adapter.connect()).resolves.toMatch(/^G/);
  });

  it("handles unavailable Freighter safely", async () => {
    const adapter = new FreighterAdapter();

    Reflect.deleteProperty(window, "freighterApi");

    expect(adapter.isAvailable()).toBe(false);
    await expect(adapter.connect()).rejects.toThrow("Freighter wallet is not available.");
  });

  it("connects through a compatible Freighter API", async () => {
    const adapter = new FreighterAdapter();
    window.freighterApi = {
      requestAccess: async () => "GAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAWHF"
    };

    await expect(adapter.connect()).resolves.toBe(
      "GAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAWHF"
    );
  });
});
