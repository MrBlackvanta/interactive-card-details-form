import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vite-plus/test";
import Home from "./page";

describe("Home", () => {
  it("opens the outline with a single page heading", () => {
    render(<Home />);

    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(
      screen.getByRole("heading", { level: 1, name: "Add a payment card" }),
    ).toBeInTheDocument();
  });

  it("starts on the placeholder card", () => {
    render(<Home />);

    expect(screen.getByText("0000 0000 0000 0000")).toBeInTheDocument();
    expect(screen.getByText("Jane Appleseed")).toBeInTheDocument();
    expect(screen.getByText("00/00")).toBeInTheDocument();
    expect(screen.getByText("000")).toBeInTheDocument();
  });
});
