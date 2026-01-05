import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import "@testing-library/jest-dom/vitest";
import Counter from "./Counter";
import userEvent from "@testing-library/user-event";

describe("Counter tests", () => {
  it("increments count on btn click!", async () => {
    render(<Counter />);

    const button = screen.getByRole("button", { name: /increment/i });
    const counterValue = screen.getByTestId("counter-value");

    expect(counterValue.textContent).toBe("0");

    await userEvent.click(button);

    expect(counterValue.textContent).toBe("1");

      await userEvent.click(button);

      expect(counterValue.textContent).toBe("2");
  });
});
