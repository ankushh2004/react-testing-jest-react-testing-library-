import { describe, expect } from "vitest";
import range from "./utils";

describe("utils testing", () => {
  describe("range function testing", () => {
    it("return correct result from 1-6", () => {
      const result = range(1, 6);
      expect(result).toEqual([1, 2, 3, 4, 5]);
    });
  });
  it("Checks sum of 1+1 is 2", () => {
    expect(1 + 1).toBe(2);
  });
});
