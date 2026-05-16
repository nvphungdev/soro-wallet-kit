import { describe, expect, it } from "vitest";
import { DEFAULT_MOCK_PUBLIC_KEY, MockWalletAdapter } from "../../src/adapters/mockWalletAdapter";

describe("MockWalletAdapter", () => {
  it("connects and returns the mock public key", async () => {
    const adapter = new MockWalletAdapter();

    await expect(adapter.connect()).resolves.toBe(DEFAULT_MOCK_PUBLIC_KEY);
    await expect(adapter.getPublicKey()).resolves.toBe(DEFAULT_MOCK_PUBLIC_KEY);
  });

  it("disconnects and clears the public key", async () => {
    const adapter = new MockWalletAdapter();

    await adapter.connect();
    await adapter.disconnect();

    await expect(adapter.getPublicKey()).resolves.toBeNull();
  });

  it("returns a deterministic mock signing result", async () => {
    const adapter = new MockWalletAdapter();

    await adapter.connect();

    await expect(adapter.signTransaction("AAAA")).resolves.toBe("mock-signed:AAAA");
  });

  it("throws useful mock errors", async () => {
    const adapter = new MockWalletAdapter({ failConnect: true });

    await expect(adapter.connect()).rejects.toThrow("Mock wallet failed to connect.");
  });
});
