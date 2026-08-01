"use client";

import dynamic from "next/dynamic";
import { generateCurve } from "@/lib/firingSchedule";
import { KilnSessionDto } from "@/types/kiln";


const Plot = dynamic(() => import("react-plotly.js"), {
  ssr: false,
});

interface TemperatureChartProps {
  session: KilnSessionDto | null;
}

function formatHours(hours: number) {
  const h = Math.floor(hours);
  const minutes = Math.round((hours - h) * 60);

  if (minutes === 0) {
    return `${h}h`;
  }

  return `${h}h ${minutes}min`;
}

function formatElapsedTime(hours: number) {
  const totalMinutes = Math.round(hours * 60);

  const h = Math.floor(totalMinutes / 60);
  const m = totalMinutes % 60;

  if (h === 0) {
    return `${m}min`;
  }

  return `${h}h ${m}min`;
}

export default function TemperatureChart({
   session
}: TemperatureChartProps) {
  const target = generateCurve();


  const current = session;
 
  const readings = current
  ? Object.values(current.readings).flat()
  : [];

  const latest = readings[readings.length - 1];

const elapsedTime = readings.map(
  (_, index) => index * 2 / 60
);

const elapsedLabels = elapsedTime.map(formatElapsedTime);


  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
       <h2 className="text-lg font-semibold text-white">
         Firing #{session?.id}
      
      </h2>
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
              hovertemplate:
              "%{customdata}<br>" +
              "%{y:.0f}°C<br>" +
              "Target" +
              "<extra></extra>",
              customdata: target.map((p) => formatHours(p.hour)),
          },
          {
            x: elapsedTime ,
            y: readings.map((r) => r.temp) ,
            customdata: elapsedLabels,
            mode: "lines+markers",
            name: "Measured",
            line: {
              width: 4,
            },
             hovertemplate:
              "%{customdata}<br>" +
             "%{y:.0f}°C<br>" +
             "Measured" +
             "<extra></extra>",
          },
          {
            x: current ? [elapsedTime[elapsedTime.length - 1]] : [],
            y: current ? [latest.temp] : [],
           
            mode: "markers",
            name: "Current",
            marker: {
              size: 8,
            },  
             hovertemplate:
              "" +
             "%{y:.0f}°C<br>" +
             "Measured" +
             "<extra></extra>",          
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