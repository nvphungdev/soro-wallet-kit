import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { MockWalletAdapter } from "../../src/adapters/mockWalletAdapter";
import { WalletConnectButton } from "../../src/components/WalletConnectButton";

describe("WalletConnectButton", () => {
  it("shows the connect state and calls onConnect", async () => {
    const user = userEvent.setup();
    const onConnect = vi.fn();

    render(
      <WalletConnectButton
        adapter={new MockWalletAdapter()}
        isConnected={false}
        onConnect={onConnect}
        onDisconnect={vi.fn()}
      />
    );

    await user.click(screen.getByRole("button", { name: "Connect Mock Wallet" }));

    expect(onConnect).toHaveBeenCalledTimes(1);
  });

  it("shows the disconnect state and calls onDisconnect", async () => {
    const user = userEvent.setup();
    const onDisconnect = vi.fn();

    render(
      <WalletConnectButton
        isConnected
        onConnect={vi.fn()}
        onDisconnect={onDisconnect}
      />
    );

    await user.click(screen.getByRole("button", { name: "Disconnect" }));

    expect(onDisconnect).toHaveBeenCalledTimes(1);
  });

  it("disables itself while connecting", () => {
    render(
      <WalletConnectButton
        isConnected={false}
        isConnecting
        onConnect={vi.fn()}
        onDisconnect={vi.fn()}
      />
    );

    expect(screen.getByRole("button", { name: "Connecting..." })).toBeDisabled();
  });
});
