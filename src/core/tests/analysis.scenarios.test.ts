import { describe, expect, it } from "vitest";

import { analyseHistory } from "../analysis";

describe("kiln firing simulation", () => {
  it("detects cooling", () => {
    const history = [
      { temp: 20, time: new Date() },
      { temp: 21, time: new Date() },
      { temp: 22, time: new Date() },
      { temp: 51, time: new Date() },
      { temp: 44, time: new Date() },
      { temp: 34, time: new Date() },
      { temp: 12, time: new Date() },
      { temp: 34, time: new Date() },
      { temp: 78, time: new Date() },
      { temp: 99, time: new Date() },
    ];

    const result = analyseHistory(history);

    expect(result.currentState).toBe("STARTING");
  });

  it("detects cooling", () => {
    const history = [
      { temp: 20, time: new Date() },
      { temp: 21, time: new Date() },
      { temp: 22, time: new Date() },
      { temp: 51, time: new Date() },
      { temp: 44, time: new Date() },
      { temp: 34, time: new Date() },
      { temp: 12, time: new Date() },
      { temp: 34, time: new Date() },
      { temp: 78, time: new Date() },
      { temp: 99, time: new Date() },
      { temp: 101, time: new Date() },
    ];

    const result = analyseHistory(history);

    expect(result.currentState).toBe("FIRING");
  });

  it("does not detect cooling while temperature is rising", () => {
    const history = [
      { temp: 20, time: new Date() },
      { temp: 21, time: new Date() },
      { temp: 22, time: new Date() },
      { temp: 51, time: new Date() },
      { temp: 44, time: new Date() },
      { temp: 34, time: new Date() },
      { temp: 12, time: new Date() },
      { temp: 34, time: new Date() },
      { temp: 78, time: new Date() },
      { temp: 99, time: new Date() },
      { temp: 101, time: new Date() },
      { temp: 121, time: new Date() },
      { temp: 200, time: new Date() },
      { temp: 300, time: new Date() },
      { temp: 400, time: new Date() },
      { temp: 300, time: new Date() },
      { temp: 200, time: new Date() },
      { temp: 100, time: new Date() },
    ];

    const result = analyseHistory(history);

    expect(result.currentState).toBe("COOLING");
  });

  it("detects complete firing cycle", () => {
    const history = [
      { temp: 20, time: new Date() },
      { temp: 21, time: new Date() },
      { temp: 120, time: new Date() },
      { temp: 300, time: new Date() },
      { temp: 600, time: new Date() },
      { temp: 1050, time: new Date() },
      { temp: 900, time: new Date() },
      { temp: 500, time: new Date() },
      { temp: 100, time: new Date() },
      { temp: 90, time: new Date() },
    ];

    const result = analyseHistory(history);

    expect(result.currentState).toBe("FINISHED");
  });
  it("real case", () => {
    const history = [
      { temp: 33.88, time: new Date() },
      { temp: 53.55, time: new Date() },
      { temp: 71.69, time: new Date() },
      { temp: 79.26, time: new Date() },
      { temp: 83.05, time: new Date() },
      { temp: 84.64, time: new Date() },
      { temp: 93.81, time: new Date() },
      { temp: 117.02, time: new Date() },
      { temp: 126.41, time: new Date() },
      { temp: 130.07, time: new Date() },
      { temp: 131.65, time: new Date() },
      { temp: 144.12, time: new Date() },
      { temp: 162.65, time: new Date() },
      { temp: 168.7, time: new Date() },
      { temp: 170.19, time: new Date() },
      { temp: 174.77, time: new Date() },
      //
      { temp: 207.64, time: new Date() },
      { temp: 209.02, time: new Date() },
      { temp: 208.56, time: new Date() },
      { temp: 207.56, time: new Date() },
      { temp: 206.56, time: new Date() },
      { temp: 205.56, time: new Date() },
      { temp: 204.56, time: new Date() },
      { temp: 203.56, time: new Date() },
      { temp: 202.56, time: new Date() },
      { temp: 201.56, time: new Date() },
      { temp: 200.56, time: new Date() },
      { temp: 206.56, time: new Date() },
      { temp: 162.65, time: new Date() },
      //   { temp: 168.7, time: new Date() },
      //   { temp: 170.19, time: new Date() },
      //   { temp: 174.77, time: new Date() },
    ];

    const result = analyseHistory(history);

    expect(result.currentState).toBe("COOLING");
  });
});
