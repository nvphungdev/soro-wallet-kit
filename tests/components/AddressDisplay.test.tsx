import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AddressDisplay } from "../../src/components/AddressDisplay";
import { truncateAddress } from "../../src/utils/address";

const ADDRESS = "GAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAWHF";

describe("AddressDisplay", () => {
  it("renders a truncated address", () => {
    render(<AddressDisplay address={ADDRESS} />);

    expect(screen.getByText("GAAAAA...AAAWHF")).toBeInTheDocument();
  });

  it("renders disconnected copy when no address is present", () => {
    render(<AddressDisplay address={null} />);

    expect(screen.getByText("No wallet connected")).toBeInTheDocument();
  });
});

describe("truncateAddress", () => {
  it("truncates long addresses", () => {
    expect(truncateAddress(ADDRESS)).toBe("GAAAAA...AAAWHF");
  });

  it("leaves short values unchanged", () => {
    expect(truncateAddress("GABC")).toBe("GABC");
  });
});
