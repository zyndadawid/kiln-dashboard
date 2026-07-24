export interface KilnResponse {
  current: number;
  lastUpdate: string;
  history: KilnReadingDto[];
  analysis: AnalysisResultDto;
  sessions: KilnSessionDto[];
}

export interface KilnReadingDto {
  temp: number;
  time: string;
}

export interface AnalysedReadingDto extends KilnReadingDto {
  heatingRate: number; // °C/min
  state: KilnState;
  sessionId: number | null;
}

export interface AnalysisResultDto {
  currentState: KilnState;
  current: AnalysedReadingDto;
  history: AnalysedReadingDto[];
}

export interface KilnSessionDto {
  id: number;
  start: string;
  end: string;
  peakTemperature: number;
  readings: AnalysedReadingDto[];
}

export type KilnState = "IDLE" | "STARTING" | "FIRING" | "COOLING" | "FINISHED";
