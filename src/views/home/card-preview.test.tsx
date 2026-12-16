import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vite-plus/test";
import CardPreview from "./card-preview";

const face = {
  holder: "Felicia Leire",
  number: "9591 6489 6389 1011",
  month: "09",
  year: "26",
  cvc: "123",
};

describe("CardPreview", () => {
  it("prints every detail onto the two card faces", () => {
    render(<CardPreview face={face} />);

    expect(screen.getByText("9591 6489 6389 1011")).toBeInTheDocument();
    expect(screen.getByText("Felicia Leire")).toBeInTheDocument();
    expect(screen.getByText("09/26")).toBeInTheDocument();
    expect(screen.getByText("123")).toBeInTheDocument();
  });

  it("stays out of the accessibility tree, since the form fields carry the same values", () => {
    const { container } = render(<CardPreview face={face} />);

    expect(container.firstElementChild).toHaveAttribute("aria-hidden", "true");
    expect(screen.queryByRole("paragraph")).not.toBeInTheDocument();
  });
});
