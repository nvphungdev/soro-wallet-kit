import type { HTMLAttributes } from "react";
import { truncateAddress } from "../utils/address";

export interface AddressDisplayProps extends HTMLAttributes<HTMLSpanElement> {
  address: string | null | undefined;
  visibleStart?: number;
  visibleEnd?: number;
}

export function AddressDisplay({
  address,
  visibleStart,
  visibleEnd,
  className,
  ...props
}: AddressDisplayProps): JSX.Element {
  const label = address ? truncateAddress(address, visibleStart, visibleEnd) : "No wallet connected";

  return (
    <span
      className={className}
      title={address ?? undefined}
      aria-label={address ? `Wallet address ${address}` : "No wallet connected"}
      {...props}
    >
      {label}
    </span>
  );
}
