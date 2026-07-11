import { describe, expect, it } from "vitest";
import { calculateHeatingRate } from "../detector";
import { reading } from "./helpers";

describe("calculateHeatingRate", () => {
  it("returns positive heating rate", () => {
    const previous = reading(20, "2026-07-01T10:00:00Z");
    const current = reading(30, "2026-07-01T10:10:00Z");

    expect(calculateHeatingRate(previous, current)).toBe(1);
  });

  it("returns negative heating rate while cooling", () => {
    const previous = reading(300, "2026-07-01T10:00:00Z");
    const current = reading(270, "2026-07-01T10:10:00Z");

    expect(calculateHeatingRate(previous, current)).toBe(-3);
  });

  it("returns zero when temperature does not change", () => {
    const previous = reading(500, "2026-07-01T10:00:00Z");
    const current = reading(500, "2026-07-01T10:10:00Z");

    expect(calculateHeatingRate(previous, current)).toBe(0);
  });

  it("returns zero when timestamps are identical", () => {
    const previous = reading(100, "2026-07-01T10:00:00Z");
    const current = reading(200, "2026-07-01T10:00:00Z");

    expect(calculateHeatingRate(previous, current)).toBe(0);
  });

  it("supports decimal heating rates", () => {
    const previous = reading(20, "2026-07-01T10:00:00Z");
    const current = reading(21, "2026-07-01T10:10:00Z");

    expect(calculateHeatingRate(previous, current)).toBeCloseTo(0.1);
  });
});