import type { HTMLAttributes } from "react";
import type { WalletAdapter } from "../types/wallet";
import { AddressDisplay } from "./AddressDisplay";

export interface WalletStatusCardProps extends HTMLAttributes<HTMLElement> {
  address: string | null;
  adapter?: WalletAdapter | null;
  isConnected: boolean;
  error?: Error | null;
  onCopyAddress?: () => Promise<boolean> | boolean;
}

export function WalletStatusCard({
  address,
  adapter,
  isConnected,
  error,
  onCopyAddress,
  className,
  ...props
}: WalletStatusCardProps): JSX.Element {
  return (
    <section className={className} aria-label="Wallet status" {...props}>
      <p>
        <strong>Status:</strong> {isConnected ? "Connected" : "Disconnected"}
      </p>
      <p>
        <strong>Wallet:</strong> {adapter?.name ?? "None selected"}
      </p>
      <p>
        <strong>Address:</strong> <AddressDisplay address={address} />
      </p>
      {address && onCopyAddress ? (
        <button type="button" onClick={() => void onCopyAddress()}>
          Copy address
        </button>
      ) : null}
      {error ? <p role="alert">{error.message}</p> : null}
    </section>
  );
}
