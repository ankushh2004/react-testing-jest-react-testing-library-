import { renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { act } from "react";
import { useCounter } from "./useCounter";

describe("useCounter Hook tests", () => {
  it("initial value is 5", () => {
    const { result } = renderHook(() => useCounter(5));
    expect(result.current.count).toBe(5);
  });

  it("increment fn", () => {
    const { result } = renderHook(() => useCounter(5));

    act(() => {
      result.current.increment();
    });

    expect(result.current.count).toBe(6);
  });

  it("decrement fn", () => {
    const { result } = renderHook(() => useCounter(5));

    act(() => {
      result.current.decrement();
    });

    expect(result.current.count).toBe(4);
  });
});
