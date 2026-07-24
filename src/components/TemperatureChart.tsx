"use client";

import dynamic from "next/dynamic";
import { AnalysisResultDto } from "@/types/kiln";
import { generateCurve } from "@/lib/firingSchedule";

const Plot = dynamic(() => import("react-plotly.js"), {
  ssr: false,
});

interface TemperatureChartProps {
  history: AnalysisResultDto["history"];
}

export default function TemperatureChart({
  history,
}: TemperatureChartProps) {
  const target = generateCurve();

  const current = history[history.length - 1];

  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
      <Plot
        data={[
          {
            x: target.map((p) => p.hour),
            y: target.map((p) => p.temperature),
            mode: "lines",
            name: "Target",
            line: {
              width: 3,
              dash: "dash",
            },
          },
          {
            x: history.map((r) => r.time),
            y: history.map((r) => r.temp),
            mode: "lines+markers",
            name: "Measured",
            line: {
              width: 4,
            },
          },
          {
            x: current ? [current.time] : [],
            y: current ? [current.temp] : [],
            mode: "markers",
            name: "Current",
            marker: {
              size: 14,
            },
          },
        ]}
        layout={{
          title: "Bisque Firing",

          paper_bgcolor: "#18181b",
          plot_bgcolor: "#18181b",

          font: {
            color: "#ffffff",
          },

          xaxis: {
            title: "Time",
            gridcolor: "#333",
          },

          yaxis: {
            title: "Temperature [°C]",
            gridcolor: "#333",
          },

          legend: {
            orientation: "h",
          },

          margin: {
            l: 60,
            r: 20,
            t: 50,
            b: 60,
          },
        }}
        config={{
          responsive: true,
          displaylogo: false,
        }}
        style={{
          width: "100%",
          height: "550px",
        }}
      />
    </div>
  );
}