export const DETECTION = {
  sessionGapMinutes: 6 * 60, // Keep brief telemetry outages within the same firing
  startTemperature: 50,
  finishTemperature: 100,

  risingSamples: 4,
  fallingSamples: 4,

  minTrendChange: 2, // °C across the trend window; reject tiny sensor fluctuations

  minHeatingRate: 0.05, // °C/min

  ambientThreshold: 35,
};