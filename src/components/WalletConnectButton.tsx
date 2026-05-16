import type { ButtonHTMLAttributes } from "react";
import type { WalletAdapter } from "../types/wallet";

export interface WalletConnectButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onError"> {
  adapter?: WalletAdapter | null;
  isConnected: boolean;
  isConnecting?: boolean;
  onConnect: (adapter?: WalletAdapter) => Promise<unknown> | unknown;
  onDisconnect: () => Promise<unknown> | unknown;
  connectLabel?: string;
  disconnectLabel?: string;
  connectingLabel?: string;
}

export function WalletConnectButton({
  adapter,
  isConnected,
  isConnecting = false,
  onConnect,
  onDisconnect,
  connectLabel,
  disconnectLabel = "Disconnect",
  connectingLabel = "Connecting...",
  disabled,
  type = "button",
  ...props
}: WalletConnectButtonProps): JSX.Element {
  const label = isConnecting
    ? connectingLabel
    : isConnected
      ? disconnectLabel
      : connectLabel ?? `Connect ${adapter?.name ?? "Wallet"}`;

  const handleClick = (): void => {
    if (isConnected) {
      void onDisconnect();
      return;
    }

    void onConnect(adapter ?? undefined);
  };

  return (
    <button
      type={type}
      disabled={disabled || isConnecting}
      aria-busy={isConnecting}
      onClick={handleClick}
      {...props}
    >
      {label}
    </button>
  );
}
