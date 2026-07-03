export interface SchedulePoint {
  target: number;
  rate: number | null; // °C/h, null = natural cooling
}

export interface CurvePoint {
  hour: number;
  temperature: number;
}

export const BISQUE_SCHEDULE: SchedulePoint[] = [
  { target: 100, rate: 35 },
  { target: 200, rate: 50 },
  { target: 350, rate: 70 },
  { target: 500, rate: 80 },
  { target: 560, rate: 40 },
  { target: 600, rate: 20 },
  { target: 900, rate: 80 },
  { target: 1050, rate: 70 },

  // Cooling
  { target: 700, rate: 50 },
  { target: 600, rate: 25 },
  { target: 540, rate: 15 },
  { target: 450, rate: 50 },

  // Natural cooling
  { target: 100, rate: null },
];

export function generateCurve(): CurvePoint[] {
  const curve: CurvePoint[] = [];

  let currentTemp = 20;
  let currentHour = 0;

  curve.push({
    hour: currentHour,
    temperature: currentTemp,
  });

  for (const step of BISQUE_SCHEDULE) {
    if (step.rate === null) {
      currentHour += 6;

      curve.push({
        hour: currentHour,
        temperature: step.target,
      });

      break;
    }

    const delta = Math.abs(step.target - currentTemp);

    const hours = delta / step.rate;

    currentHour += hours;
    currentTemp = step.target;

    curve.push({
      hour: Number(currentHour.toFixed(2)),
      temperature: currentTemp,
    });
  }

  return curve;
}

export function generateMockMeasuredCurve() {
  const target = generateCurve();

  return target.map((point, index) => {
    // Start exactly at ambient
    if (index === 0) {
      return {
        hour: point.hour,
        temperature: point.temperature,
      };
    }

    // Random kiln lag
    const lag = Math.random() * 8;

    // Small sensor noise
    const noise = (Math.random() - 0.5) * 3;

    return {
      hour: point.hour,
      temperature: point.temperature - lag + noise,
    };
  });
}