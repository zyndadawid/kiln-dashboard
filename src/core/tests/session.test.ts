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

  // ...the rest of your tests
});