export class WalletError extends Error {
  public readonly code?: string;

  public constructor(message: string, code?: string) {
    super(message);
    this.name = "WalletError";
    this.code = code;
  }
}

export function normalizeWalletError(error: unknown): Error {
  if (error instanceof Error) {
    return error;
  }

  if (typeof error === "string") {
    return new WalletError(error);
  }

  if (
    typeof error === "object" &&
    error !== null &&
    "message" in error &&
    typeof error.message === "string"
  ) {
    return new WalletError(error.message);
  }

  return new WalletError("An unknown wallet error occurred.");
}
