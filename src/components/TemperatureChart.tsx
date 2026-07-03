"use client";

import dynamic from "next/dynamic";

import {
  generateCurve,
  generateMockMeasuredCurve,
} from "@/lib/firingSchedule";

const Plot = dynamic(() => import("react-plotly.js"), {
  ssr: false,
});

export default function TemperatureChart() {
  const target = generateCurve();
  const measured = generateMockMeasuredCurve();

  const current = measured[measured.length - 1];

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
            x: measured.map((p) => p.hour),
            y: measured.map((p) => p.temperature),
            mode: "lines",
            name: "Measured",
            line: {
              width: 4,
            },
          },
          {
            x: [current.hour],
            y: [current.temperature],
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
            title: "Time [hours]",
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