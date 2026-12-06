import {
  calculateHeatingRate,
  lastSamplesAreFalling,
  lastSamplesAreRising,
} from "./detector";
import { gapBoundaryDetector } from "./sessions";
import { DETECTION } from "./constants";
import {
  AnalysedReading,
  AnalysisResult,
  KilnReading,
  KilnState,
} from "./types";

/**
 * ThingSpeak only stores temperature readings and has no concept of the ESP32
 * going offline. If the controller is powered off after a firing, the last
 * recorded state (typically COOLING or FINISHED) would otherwise remain forever.
 *
 * This helper checks how long it has been since the last reading. If no data has
 * arrived within the timeout window, we assume the controller is offline and
 * append a synthetic IDLE reading so the dashboard reflects the kiln's real
 * status instead of getting stuck.
 */

export function shouldGoIdle(reading: AnalysedReading): boolean {
  const lastUpdate = new Date(reading.time).getTime();
  const now = Date.now();

  const timeout = 10 * 60 * 1000;

  return now - lastUpdate > timeout;
}

export function analyseHistory(history: KilnReading[]): AnalysisResult {
  if (history.length === 0) {
    throw new Error("Cannot analyse empty kiln history");
  }

  const analysed: AnalysedReading[] = [];
  let currentState: KilnState = "IDLE";

  let sessionStart = 0;
  for (let i = 0; i < history.length; i++) {
    const reading = history[i];

    const previous = history[i - 1];

    const newSession = previous && gapBoundaryDetector(previous, reading);
    if (newSession) { currentState = "IDLE"; sessionStart = i; }
    const heatingRate = previous && !newSession ? calculateHeatingRate(previous, reading) : 0;
    const windowSize = Math.max(DETECTION.risingSamples, DETECTION.fallingSamples);
    const recentHistory = history.slice(Math.max(sessionStart, i - windowSize + 1), i + 1);

    currentState = updateState(currentState, recentHistory, reading.temp);

    analysed.push({
      ...reading,
      heatingRate,
      state: currentState,
    });
  }

  const lastReading = analysed[analysed.length - 1];

  if (shouldGoIdle(lastReading)) {
    currentState = "IDLE";

    analysed.push({
      ...lastReading,
      state: "IDLE",
      heatingRate: 0,
    });
  }

  return {
    currentState,
    lastReading: analysed[analysed.length - 1],
    history: analysed,
  };
}

function updateState(
  state: KilnState,
  history: KilnReading[],
  temperature: number,
): KilnState {
  switch (state) {
    case "IDLE":
      if (
        temperature > DETECTION.startTemperature &&
        lastSamplesAreRising(history)
      ) {
        return "STARTING";
      }

      return "IDLE";

    case "STARTING":
      if (temperature > 100 && lastSamplesAreRising(history)) {
        return "FIRING";
      }

      return "STARTING";

    case "FIRING":
      if (lastSamplesAreFalling(history)) {
        return "COOLING";
      }

      return "FIRING";

    case "COOLING":
      if (temperature > DETECTION.startTemperature && lastSamplesAreRising(history)) {
        return temperature > 100 ? "FIRING" : "STARTING";
      }
      if (temperature < DETECTION.finishTemperature) {
        return "FINISHED";
      }

      return "COOLING";

    case "FINISHED":
      if (temperature > DETECTION.startTemperature && lastSamplesAreRising(history)) {
        return temperature > 100 ? "FIRING" : "STARTING";
      }
      if (temperature < DETECTION.ambientThreshold) {
        return "IDLE";
      }

      return "FINISHED";

    default:
      return "IDLE";
  }
}
