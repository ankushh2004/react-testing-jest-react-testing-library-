import { render, screen } from "@testing-library/react";
import { describe, test } from "vitest";
import ErrorMessage from "./ErrorMessage";

describe("ErrorMessage testing", () => {
  it("renders default error state", () => {
    render(<ErrorMessage />);
  });
  test("renders custom error state", () => {
    render(<ErrorMessage message="Email is present" />);
    expect(screen.getByTestId("message-container")).toHaveTextContent(
      "Email is present"
    );
  });
});
