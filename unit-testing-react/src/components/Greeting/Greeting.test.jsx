import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import "@testing-library/jest-dom/vitest";
import Greeting from "./Greeting";

describe("Greetings Tests", () => {
  it("render default Greetings", () => {
    render(<Greeting />);
    expect(screen.getByText("Hello, World!")).toBeInTheDocument();
  });

    it("render Greetings with props ", () => {
      render(<Greeting name={"Ankush"} />);
      expect(screen.getByText("Hello, Ankush!")).toBeInTheDocument();
    });
});
