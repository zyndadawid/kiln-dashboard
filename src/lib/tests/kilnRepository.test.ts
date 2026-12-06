import { afterEach, describe, expect, it, vi } from "vitest";
import { getCurrentTemperature, getKilnData } from "../kilnRepository";

afterEach(() => { vi.unstubAllGlobals(); vi.unstubAllEnvs(); });
function respond(body: unknown, ok = true) {
  vi.stubEnv("THINGSPEAK_CHANNEL_ID", "123");
  vi.stubEnv("THINGSPEAK_READ_KEY", "test-key");
  const fetcher = vi.fn().mockResolvedValue({ ok, json: async () => body });
  vi.stubGlobal("fetch", fetcher);
  return fetcher;
}
const feed = (field1: string | null, created_at = "2026-12-05T10:00:00Z") => ({ field1, created_at, entry_id: 1 });
describe("ThingSpeak repository", () => {
  it("loads current temperature using only the last-field endpoint", async () => {
    const fetcher = respond(feed("640.5"));
    const result = await getCurrentTemperature();
    expect(result.current).toBe(640.5);
    expect(fetcher).toHaveBeenCalledTimes(1);
    expect(fetcher.mock.calls[0][0].pathname).toBe("/channels/123/fields/1/last.json");
  });
  it("does not convert absent or invalid temperatures to zero", async () => {
    for (const value of [null, "", "  ", "invalid"]) {
      respond(feed(value));
      expect((await getCurrentTemperature()).current).toBeNull();
    }
  });
  it("requests extended history, removes invalid readings and sorts timestamps", async () => {
    const fetcher = respond({ feeds: [feed("200", "2026-12-05T11:00:00Z"), feed(null), feed("100"), feed("NaN"), feed("20", "invalid")] });
    const result = await getKilnData();
    expect(fetcher.mock.calls[0][0].searchParams.get("results")).toBe("8000");
    expect(result.history.map(r => r.temp)).toEqual([100, 200]);
    expect(result.current).toBe(200);
    expect(result.historyLimited).toBe(false);
  });
  it("flags a potentially truncated history window", async () => {
    respond({ feeds: Array.from({ length: 8000 }, () => feed("100")) });
    expect((await getKilnData()).historyLimited).toBe(true);
  });
  it("handles an empty channel without inventing a temperature", async () => {
    respond({ feeds: [] });
    expect(await getKilnData()).toMatchObject({ current: null, lastUpdate: null, history: [] });
  });
  it("reports upstream failures", async () => {
    respond({}, false);
    await expect(getCurrentTemperature()).rejects.toThrow("ThingSpeak request failed");
  });
});
