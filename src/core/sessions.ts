import { KilnReading } from "./types";
import { DETECTION } from "./constants";

export interface KilnSession {
  id: number;
  start: Date;
  end: Date;
  readings: KilnReading[];
  peakTemperature: number;
}

export type SessionBoundaryDetector = (
  previous: KilnReading,
  current: KilnReading
) => boolean;

/**
 * Default boundary detector.
 * Starts a new session when there is a long gap between readings.
 */
export const gapBoundaryDetector: SessionBoundaryDetector = (
  previous,
  current
) => {
  const gapMinutes =
    (current.time.getTime() - previous.time.getTime()) / 60000;

  return gapMinutes > DETECTION.sessionGapMinutes;
};

/**
 * Splits kiln readings into individual sessions.
 */
export function splitIntoSessions(
  history: KilnReading[],
  detector: SessionBoundaryDetector = gapBoundaryDetector
): KilnSession[] {
  if (history.length === 0) {
    return [];
  }

  const sessions: KilnSession[] = [];

  let currentSession: KilnReading[] = [history[0]];


  for (let i = 1; i < history.length; i++) {
    const previous = history[i - 1];
    const current = history[i];

    if (detector(previous, current)) {
      sessions.push(createSession(currentSession[0].time.getTime(), currentSession));
      currentSession = [];
    }

    currentSession.push(current);
  }

  sessions.push(createSession(currentSession[0].time.getTime(), currentSession));

  return sessions;
}

function createSession(
  id: number,
  readings: KilnReading[]
): KilnSession {
  return {
    id,
    start: readings[0].time,
    end: readings[readings.length - 1].time,
    readings,
    peakTemperature: Math.max(
      ...readings.map((reading) => reading.temp)
    ),
  };
}

export function getLatestSession(
  sessions: KilnSession[]
): KilnSession | null {
  if (sessions.length === 0) {
    return null;
  }

  return sessions[sessions.length - 1];
}