import type { KilnState } from "@/core/types";
export type { KilnState } from "@/core/types";

export interface CurrentTemperatureResponse {
  current: number | null;
  lastUpdate: string | null;
}
export interface KilnResponse extends CurrentTemperatureResponse {
  history: KilnReadingDto[];
  historyLimited: boolean;
  analysis: AnalysisResultDto | null;
  sessions: KilnSessionDto[];
}
export interface KilnReadingDto { temp: number; time: string }
export interface AnalysedReadingDto extends KilnReadingDto {
  heatingRate: number;
  state: KilnState;
}
export interface AnalysisResultDto {
  currentState: KilnState;
  lastReading: AnalysedReadingDto;
  history: AnalysedReadingDto[];
}
export interface KilnSessionDto {
  id: number;
  start: string;
  end: string;
  peakTemperature: number;
  readings: KilnReadingDto[];
}
