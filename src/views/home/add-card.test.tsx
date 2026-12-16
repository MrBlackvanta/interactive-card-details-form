import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vite-plus/test";
import AddCard from "./add-card";

function setup() {
  const user = userEvent.setup();
  render(<AddCard />);

  const expiry = screen.getByRole("group", { name: "Exp. Date (MM/YY)" });
  return {
    user,
    holder: screen.getByRole("textbox", { name: "Cardholder Name" }),
    number: screen.getByRole("textbox", { name: "Card Number" }),
    month: within(expiry).getByRole("textbox", { name: "Month" }),
    year: within(expiry).getByRole("textbox", { name: "Year" }),
    cvc: screen.getByRole("textbox", { name: "CVC" }),
    confirm: screen.getByRole("button", { name: "Confirm" }),
  };
}

describe("AddCard", () => {
  it("offers every field to card autofill", () => {
    const { holder, number, month, year, cvc } = setup();

    expect(holder).toHaveAttribute("autocomplete", "cc-name");
    expect(number).toHaveAttribute("autocomplete", "cc-number");
    expect(month).toHaveAttribute("autocomplete", "cc-exp-month");
    expect(year).toHaveAttribute("autocomplete", "cc-exp-year");
    expect(cvc).toHaveAttribute("autocomplete", "cc-csc");
    for (const field of [holder, number, month, year, cvc]) {
      expect(field).toBeRequired();
    }
  });

  it("fills the card in as each field is typed", async () => {
    const { user, holder, number, month, year, cvc } = setup();

    await user.type(holder, "Felicia Leire");
    await user.type(number, "9591648963891011");
    await user.type(month, "9");
    await user.type(year, "26");
    await user.type(cvc, "12");

    expect(number).toHaveValue("9591 6489 6389 1011");
    expect(screen.getByText("Felicia Leire")).toBeInTheDocument();
    expect(screen.getByText("9591 6489 6389 1011")).toBeInTheDocument();
    expect(screen.getByText("09/26")).toBeInTheDocument();
    expect(screen.getByText("120")).toBeInTheDocument();
  });

  it("regroups the number around a digit inserted mid-way and keeps the caret after it", async () => {
    const { user, number } = setup();

    await user.type(number, "12345678");
    await user.type(number, "9", {
      initialSelectionStart: 4,
      initialSelectionEnd: 4,
    });

    expect(number).toHaveValue("1234 9567 8");
    expect(number).toHaveProperty("selectionStart", 6);
  });

  it("shows no errors before the first submit", async () => {
    const { user, number } = setup();

    await user.type(number, "12ab");

    expect(number).not.toHaveAttribute("aria-invalid");
    expect(screen.queryByText(/wrong format/i)).not.toBeInTheDocument();
  });

  it("flags every blank field on submit and moves focus to the first", async () => {
    const { user, holder, number, month, year, cvc, confirm } = setup();

    await user.click(confirm);

    for (const field of [holder, number, month, year, cvc]) {
      expect(field).toHaveAttribute("aria-invalid", "true");
      expect(field).toHaveAccessibleDescription("Can’t be blank");
    }
    expect(screen.getAllByText("Can’t be blank")).toHaveLength(4);
    expect(holder).toHaveFocus();
  });

  it("focuses the first invalid field when the earlier ones are fine", async () => {
    const { user, holder, number, month, confirm } = setup();

    await user.type(holder, "Felicia Leire");
    await user.type(number, "9591648963891011");
    await user.click(confirm);

    expect(holder).not.toHaveAttribute("aria-invalid");
    expect(number).not.toHaveAttribute("aria-invalid");
    expect(month).toHaveFocus();
  });

  it("explains a number with letters in it", async () => {
    const { user, number, confirm } = setup();

    await user.type(number, "9591648963891O11");
    await user.click(confirm);

    expect(number).toHaveAccessibleDescription("Wrong format, numbers only");
  });

  it.each([
    ["month", "13", "26", "Wrong format"],
    ["year", "09", "2", "Wrong format"],
    ["year", "09", "", "Can’t be blank"],
  ] as const)(
    "marks only the %s when it is the wrong expiry part, under the shared message",
    async (wrongPart, monthValue, yearValue, message) => {
      const { user, month, year, confirm } = setup();
      const parts = { month, year };
      const rightPart = wrongPart === "month" ? year : month;

      await user.type(month, monthValue);
      if (yearValue) await user.type(year, yearValue);
      await user.click(confirm);

      expect(parts[wrongPart]).toHaveAttribute("aria-invalid", "true");
      expect(parts[wrongPart]).toHaveAccessibleDescription(message);
      expect(rightPart).not.toHaveAttribute("aria-invalid");
      expect(rightPart).not.toHaveAccessibleDescription();
    },
  );

  it("clears an error the moment the field is fixed", async () => {
    const { user, cvc, confirm } = setup();

    await user.click(confirm);
    await user.type(cvc, "123");

    expect(cvc).not.toHaveAttribute("aria-invalid");
    expect(cvc).not.toHaveAccessibleDescription();
  });

  it("thanks the user after a valid submit and moves focus to the heading", async () => {
    const { user, holder, number, month, year, cvc, confirm } = setup();

    await user.type(holder, "Felicia Leire");
    await user.type(number, "9591648963891011");
    await user.type(month, "09");
    await user.type(year, "26");
    await user.type(cvc, "123");
    await user.click(confirm);

    expect(
      screen.getByRole("heading", { level: 2, name: "Thank you!" }),
    ).toHaveFocus();
    expect(screen.queryByRole("textbox")).not.toBeInTheDocument();
    expect(screen.getByText("Felicia Leire")).toBeInTheDocument();
    expect(screen.getByText("9591 6489 6389 1011")).toBeInTheDocument();
  });

  it("starts a fresh card on Continue and focuses its first field", async () => {
    const { user, holder, number, month, year, cvc, confirm } = setup();

    await user.type(holder, "Felicia Leire");
    await user.type(number, "9591648963891011");
    await user.type(month, "09");
    await user.type(year, "26");
    await user.type(cvc, "123");
    await user.click(confirm);
    await user.click(screen.getByRole("button", { name: "Continue" }));

    const freshHolder = screen.getByRole("textbox", {
      name: "Cardholder Name",
    });
    expect(freshHolder).toHaveFocus();
    expect(freshHolder).toHaveValue("");
    expect(freshHolder).not.toHaveAttribute("aria-invalid");
    expect(screen.getByText("Jane Appleseed")).toBeInTheDocument();
    expect(screen.getByText("0000 0000 0000 0000")).toBeInTheDocument();
  });
});
