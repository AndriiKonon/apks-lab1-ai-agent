import { describe, expect, it } from "vitest";
import { add, getGreeting } from "../src/math";

describe("Math and Greeting Unit Tests", () => {
  it("BasicAddition", () => {
    expect(add(2, 3)).toBe(5);
    expect(add(-4, 4)).toBe(0);
    expect(add(0, 0)).toBe(0);
  });

  it("AdditionWithDecimals", () => {
    expect(add(1.5, 2.25)).toBeCloseTo(3.75);
  });

  it("GreetingMessage", () => {
    expect(getGreeting()).toBe("Hello, World!");
    expect(getGreeting("APKS")).toBe("Hello, APKS!");
  });
});
