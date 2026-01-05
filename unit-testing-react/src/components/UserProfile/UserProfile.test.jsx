import { render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import "@testing-library/jest-dom/vitest";
import UserProfile from "./UserProfile";
import userEvent from "@testing-library/user-event";

describe("User Profile tests", () => {
  beforeEach(() => {
    global.fetch = vi.fn();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("fetches and displays user data", async () => {
    global.fetch.mockResolvedValueOnce({
      json: async () => ({
        id: 4,
        name: "Ankush",
        email: "a@gmail.com",
      }),
    });

    render(<UserProfile id={4} />);

    expect(screen.getByText(/loading/i)).toBeInTheDocument();

    await waitFor(() => {
      expect(
        screen.getByRole("heading", { name: /Ankush/i })
      ).toBeInTheDocument();
      expect(screen.getByText(/a@gmail.com/)).toBeInTheDocument();
    });
  });
});
