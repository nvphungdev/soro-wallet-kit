import type { SignTransactionOptions, WalletAdapter } from "../types/wallet";
import { WalletError, normalizeWalletError } from "../utils/errors";

type FreighterApi = {
  isConnected?: () => Promise<boolean> | boolean;
  isAllowed?: () => Promise<boolean> | boolean;
  requestAccess?: () => Promise<string>;
  getPublicKey?: () => Promise<string>;
  signTransaction?: (
    transactionXdr: string,
    options?: SignTransactionOptions
  ) => Promise<string>;
};

declare global {
  interface Window {
    freighterApi?: FreighterApi;
  }
}

function getFreighterApi(): FreighterApi | null {
  if (typeof window === "undefined") {
    return null;
  }

  return window.freighterApi ?? null;
}

export class FreighterAdapter implements WalletAdapter {
  public readonly id = "freighter";
  public readonly name = "Freighter";

  public isAvailable(): boolean {
    return getFreighterApi() !== null;
  }

  public async connect(): Promise<string> {
    const api = getFreighterApi();

    if (!api) {
      throw new WalletError(
        "Freighter wallet is not available. Install Freighter or use the mock wallet for local development.",
        "FREIGHTER_UNAVAILABLE"
      );
    }

    try {
      if (api.requestAccess) {
        return await api.requestAccess();
      }

      if (api.getPublicKey) {
        return await api.getPublicKey();
      }

      throw new WalletError(
        "Freighter is available but does not expose a supported connection method.",
        "FREIGHTER_UNSUPPORTED_API"
      );
    } catch (error) {
      throw normalizeWalletError(error);
    }
  }

  public async disconnect(): Promise<void> {
    return Promise.resolve();
  }

  public async getPublicKey(): Promise<string | null> {
    const api = getFreighterApi();

    if (!api?.getPublicKey) {
      return null;
    }

    try {
      return await api.getPublicKey();
    } catch {
      return null;
    }
  }

  public async signTransaction(
    transactionXdr: string,
    options?: SignTransactionOptions
  ): Promise<string> {
    const api = getFreighterApi();

    if (!api?.signTransaction) {
      throw new WalletError(
        "Freighter transaction signing is not available in this environment.",
        "FREIGHTER_SIGN_UNAVAILABLE"
      );
    }

    try {
      return await api.signTransaction(transactionXdr, options);
    } catch (error) {
      throw normalizeWalletError(error);
    }
  }
}
