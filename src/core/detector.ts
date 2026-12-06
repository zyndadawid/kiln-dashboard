import { KilnReading } from "./types";
import { DETECTION } from "./constants";

export function calculateHeatingRate(
  previous: KilnReading,
  current: KilnReading
): number {
  const deltaTemp = current.temp - previous.temp;

  const deltaMinutes =
    (current.time.getTime() - previous.time.getTime()) / 60000;

  if (deltaMinutes <= 0) return 0;

  return deltaTemp / deltaMinutes;
}

export function lastSamplesAreRising(
  readings: KilnReading[]
): boolean {

  if (readings.length < DETECTION.risingSamples)
    return false;

  const last = readings.slice(-DETECTION.risingSamples);

  for (let i = 1; i < last.length; i++) {
    if (last[i].temp <= last[i - 1].temp)
      return false;
  }

  return Math.abs(last[last.length - 1].temp - last[0].temp) >= DETECTION.minTrendChange;
}

export function lastSamplesAreFalling(
  readings: KilnReading[]
): boolean {

  if (readings.length < DETECTION.fallingSamples)
    return false;

  const last = readings.slice(-DETECTION.fallingSamples);

  for (let i = 1; i < last.length; i++) {
    if (last[i].temp >= last[i - 1].temp)
      return false;
  }

  return Math.abs(last[last.length - 1].temp - last[0].temp) >= DETECTION.minTrendChange;
}