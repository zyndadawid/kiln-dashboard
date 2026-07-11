export interface KilnReading {
  temp: number;
  time: Date;
}

export interface AnalysedReading extends KilnReading {
  heatingRate: number; // °C/min
  state: KilnState;
  sessionId: number | null;
}

export interface AnalysisResult {
  currentState: KilnState;
  current: AnalysedReading;
  history: AnalysedReading[];
}

export type KilnState =
  | "IDLE"
  | "STARTING"
  | "FIRING"
  | "COOLING"
  | "FINISHED";