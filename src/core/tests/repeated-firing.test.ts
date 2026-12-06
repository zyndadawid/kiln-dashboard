import { describe, expect, it } from "vitest";
import { analyseHistory } from "../analysis";
const readings = (temps: number[], start = Date.now() - temps.length * 60000) => temps.map((temp, i) => ({ temp, time: new Date(start + i * 60000) }));
describe("repeated firings", () => {
  it("recovers from cooling when heating resumes above ambient", () => {
    expect(analyseHistory(readings([20, 40, 60, 90, 150, 300, 290, 280, 270, 280, 300, 330])).currentState).toBe("FIRING");
  });
  it("starts another firing without requiring ambient temperature", () => {
    expect(analyseHistory(readings([20, 40, 60, 90, 150, 300, 200, 150, 90, 80, 90, 120, 160])).currentState).toBe("FIRING");
  });
  it("resets state and rate across an offline gap", () => {
    const first = readings([20, 40, 60, 90, 150, 300, 290, 280, 270], Date.now() - 8 * 3600000);
    const second = readings([40, 60, 90, 120, 160]);
    const result = analyseHistory([...first, ...second]);
    expect(result.history[first.length].state).toBe("IDLE");
    expect(result.history[first.length].heatingRate).toBe(0);
    expect(result.currentState).toBe("FIRING");
  });
  it("does not classify tiny falling sensor noise as cooling", () => {
    expect(analyseHistory(readings([20, 40, 60, 90, 150, 300, 299.8, 299.6, 299.4])).currentState).toBe("FIRING");
  });
});
