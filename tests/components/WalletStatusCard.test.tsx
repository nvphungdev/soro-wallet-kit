import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { MockWalletAdapter } from "../../src/adapters/mockWalletAdapter";
import { WalletStatusCard } from "../../src/components/WalletStatusCard";

const ADDRESS = "GAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAWHF";

describe("WalletStatusCard", () => {
  it("renders connected wallet status", () => {
    render(
      <WalletStatusCard
        address={ADDRESS}
        adapter={new MockWalletAdapter()}
        isConnected
      />
    );

    expect(screen.getByText("Connected")).toBeInTheDocument();
    expect(screen.getByText("Mock Wallet")).toBeInTheDocument();
    expect(screen.getByText("GAAAAA...AAAWHF")).toBeInTheDocument();
  });

  it("calls copy handler when available", async () => {
    const user = userEvent.setup();
    const onCopyAddress = vi.fn();

    render(
      <WalletStatusCard
        address={ADDRESS}
        isConnected
        onCopyAddress={onCopyAddress}
      />
    );

    await user.click(screen.getByRole("button", { name: "Copy address" }));

    expect(onCopyAddress).toHaveBeenCalledTimes(1);
  });

  it("renders wallet errors", () => {
    render(
      <WalletStatusCard
        address={null}
        isConnected={false}
        error={new Error("Wallet unavailable")}
      />
    );

    expect(screen.getByRole("alert")).toHaveTextContent("Wallet unavailable");
  });
});
