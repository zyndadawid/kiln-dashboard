import {
  calculateHeatingRate,
  lastSamplesAreFalling,
  lastSamplesAreRising,
} from "./detector";
import { DETECTION } from "./constants";
import {
  AnalysedReading,
  AnalysisResult,
  KilnReading,
  KilnState,
} from "./types";

export function analyseHistory(history: KilnReading[]): AnalysisResult {
  if (history.length === 0) {
    throw new Error("Cannot analyse empty kiln history");
  }

  const analysed: AnalysedReading[] = [];

  let currentState: KilnState = "IDLE";

  for (let i = 0; i < history.length; i++) {
    const reading = history[i];

    const previous = history[i - 1];

    const heatingRate = previous ? calculateHeatingRate(previous, reading) : 0;

    const recentHistory = history.slice(0, i + 1);

    currentState = updateState(currentState, recentHistory, reading.temp);

    analysed.push({
      ...reading,
      heatingRate,
      state: currentState,
      sessionId: null,
    });
  }

  return {
    currentState,
    current: analysed[analysed.length - 1],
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
      if (temperature < DETECTION.finishTemperature) {
        return "FINISHED";
      }

      return "COOLING";

    case "FINISHED":
      if (temperature < DETECTION.ambientThreshold) {
        return "IDLE";
      }

      return "FINISHED";

    default:
      return "IDLE";
  }
}
