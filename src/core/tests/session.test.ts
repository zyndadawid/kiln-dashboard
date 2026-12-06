import { describe, expect, it } from "vitest";
import { splitIntoSessions } from "../sessions";
import { reading } from "../tests/helpers"



describe("splitIntoSessions", () => {
  it("returns empty array when history is empty", () => {
    expect(splitIntoSessions([])).toEqual([]);
  });

  it("creates one session for continuous readings", () => {
    const history = [
      reading(20, "2026-07-01T10:00:00Z"),
      reading(22, "2026-07-01T10:05:00Z"),
      reading(30, "2026-07-01T10:10:00Z"),
      reading(45, "2026-07-01T10:15:00Z"),
    ];

    const sessions = splitIntoSessions(history);

    expect(sessions).toHaveLength(1);
  });

  it("keeps cooling readings together across short recording outages", () => {
    const history = [reading(1000, "2026-07-01T10:00:00Z"), reading(800, "2026-07-01T12:00:00Z"), reading(100, "2026-07-01T16:00:00Z")];
    expect(splitIntoSessions(history)).toHaveLength(1);
  });

  it("starts a new session after a long gap with a stable timestamp id", () => {
    const history = [reading(50, "2026-07-01T10:00:00Z"), reading(60, "2026-07-02T10:00:00Z")];
    const sessions = splitIntoSessions(history);
    expect(sessions).toHaveLength(2);
    expect(sessions[1].id).toBe(history[1].time.getTime());
  });
});