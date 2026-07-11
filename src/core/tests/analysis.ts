import { describe, expect, it } from "vitest";
import { analyseHistory } from "../analysis";
import { reading } from "./helpers";

describe("analyseHistory", () => {
  it("throws when history is empty", () => {
    expect(() => analyseHistory([])).toThrow(
      "Cannot analyse empty kiln history",
    );
  });

  it("returns current reading", () => {
    const history = [
      reading(20, "2026-07-01T10:00:00Z"),
      reading(25, "2026-07-01T10:05:00Z"),
      reading(30, "2026-07-01T10:10:00Z"),
    ];

    const result = analyseHistory(history);

    expect(result.current.temp).toBe(30);
    expect(result.current.time).toEqual(new Date("2026-07-01T10:10:00Z"));
  });

  it("returns analysed history with same length", () => {
    const history = [
      reading(20, "2026-07-01T10:00:00Z"),
      reading(25, "2026-07-01T10:05:00Z"),
      reading(30, "2026-07-01T10:10:00Z"),
    ];

    const result = analyseHistory(history);

    expect(result.history).toHaveLength(history.length);
  });

  it("adds heatingRate to every reading", () => {
    const history = [
      reading(20, "2026-07-01T10:00:00Z"),
      reading(30, "2026-07-01T10:10:00Z"),
    ];

    const result = analyseHistory(history);

    expect(result.history[0].heatingRate).toBe(0);
    expect(result.history[1].heatingRate).toBe(1);
  });

  it("adds state to every reading", () => {
    const history = [
      reading(20, "2026-07-01T10:00:00Z"),
      reading(25, "2026-07-01T10:05:00Z"),
      reading(30, "2026-07-01T10:10:00Z"),
    ];

    const result = analyseHistory(history);

    result.history.forEach((r) => {
      expect(r.state).toBeDefined();
    });
  });

  it("initializes sessionId as null", () => {
    const history = [
      reading(20, "2026-07-01T10:00:00Z"),
      reading(30, "2026-07-01T10:10:00Z"),
    ];

    const result = analyseHistory(history);

    result.history.forEach((r) => {
      expect(r.sessionId).toBeNull();
    });
  });

  it("returns currentState equal to last analysed reading", () => {
    const history = [
      reading(20, "2026-07-01T10:00:00Z"),
      reading(25, "2026-07-01T10:05:00Z"),
      reading(30, "2026-07-01T10:10:00Z"),
    ];

    const result = analyseHistory(history);

    expect(result.currentState).toBe(result.current.state);
  });
});
