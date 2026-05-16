const STELLAR_PUBLIC_KEY_PATTERN = /^G[A-Z2-7]{55}$/;

export function truncateAddress(
  address: string | null | undefined,
  visibleStart = 6,
  visibleEnd = 6
): string {
  if (!address) {
    return "";
  }

  if (address.length <= visibleStart + visibleEnd + 3) {
    return address;
  }

  return `${address.slice(0, visibleStart)}...${address.slice(-visibleEnd)}`;
}

export function isValidStellarPublicKey(value: string | null | undefined): boolean {
  if (!value) {
    return false;
  }

  return STELLAR_PUBLIC_KEY_PATTERN.test(value);
}
