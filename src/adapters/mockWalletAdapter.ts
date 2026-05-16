import type { SignTransactionOptions, WalletAdapter } from "../types/wallet";
import { WalletError } from "../utils/errors";

export const DEFAULT_MOCK_PUBLIC_KEY =
  "GAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAWHF";

export interface MockWalletAdapterOptions {
  publicKey?: string;
  available?: boolean;
  failConnect?: boolean;
  failSigning?: boolean;
}

export class MockWalletAdapter implements WalletAdapter {
  public readonly id = "mock";
  public readonly name = "Mock Wallet";

  private connected = false;
  private readonly publicKey: string;
  private readonly available: boolean;
  private readonly failConnect: boolean;
  private readonly failSigning: boolean;

  public constructor(options: MockWalletAdapterOptions = {}) {
    this.publicKey = options.publicKey ?? DEFAULT_MOCK_PUBLIC_KEY;
    this.available = options.available ?? true;
    this.failConnect = options.failConnect ?? false;
    this.failSigning = options.failSigning ?? false;
  }

  public isAvailable(): boolean {
    return this.available;
  }

  public async connect(): Promise<string> {
    if (!this.available) {
      throw new WalletError("Mock wallet is not available.", "MOCK_UNAVAILABLE");
    }

    if (this.failConnect) {
      throw new WalletError("Mock wallet failed to connect.", "MOCK_CONNECT_FAILED");
    }

    this.connected = true;
    return this.publicKey;
  }

  public async disconnect(): Promise<void> {
    this.connected = false;
  }

  public async getPublicKey(): Promise<string | null> {
    return this.connected ? this.publicKey : null;
  }

  public async signTransaction(
    transactionXdr: string,
    _options?: SignTransactionOptions
  ): Promise<string> {
    if (!this.connected) {
      throw new WalletError("Connect the mock wallet before signing.", "MOCK_NOT_CONNECTED");
    }

    if (this.failSigning) {
      throw new WalletError("Mock wallet failed to sign transaction.", "MOCK_SIGN_FAILED");
    }

    return `mock-signed:${transactionXdr}`;
  }
}
