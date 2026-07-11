import { KilnReading } from "../types";

export function reading(temp: number, time: string): KilnReading {
  return {
    temp,
    time: new Date(time),
  };
}