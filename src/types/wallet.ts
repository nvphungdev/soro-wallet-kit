export type WalletAdapterId = string;

export interface SignTransactionOptions {
  networkPassphrase?: string;
  network?: string;
  accountToSign?: string;
}

export interface WalletAdapter {
  id: WalletAdapterId;
  name: string;
  isAvailable(): boolean | Promise<boolean>;
  connect(): Promise<string>;
  disconnect(): Promise<void>;
  getPublicKey(): Promise<string | null>;
  signTransaction(
    transactionXdr: string,
    options?: SignTransactionOptions
  ): Promise<string>;
}

export interface WalletConnectionState {
  address: string | null;
  isConnected: boolean;
  isConnecting: boolean;
  error: Error | null;
  adapter: WalletAdapter | null;
}

export interface UseWalletOptions {
  adapter?: WalletAdapter;
  adapters?: WalletAdapter[];
  autoConnect?: boolean;
  persistSelection?: boolean;
  storageKey?: string;
}
