"use client";

import { useKiln } from "@/hooks/useKiln";

import DashboardCard from "@/components/dashboard/DashboardCard";
import CurrentTemperature from "@/components/CurrentTemperature";
import ProcessIndicator from "@/components/ProcessIndicator";
import TargetTemperature from "@/components/TargetTemperature";
import TemperatureChart from "@/components/TemperatureChart";
import RecentSessions from "@/components/RecentSessions";

export default function Home() {
  const kiln = useKiln();

  if (!kiln) {
    return (
      <main className="min-h-screen bg-zinc-950 flex items-center justify-center text-zinc-400">
        Loading...
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-zinc-950 text-white p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Top row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <DashboardCard>
            <CurrentTemperature
              temperature={kiln.current}
              lastUpdate={kiln.lastUpdate}
              status={kiln.analysis.currentState}
            />
          </DashboardCard>

          <DashboardCard>
            <TargetTemperature target={1050} />
          </DashboardCard>

          <DashboardCard>
            <ProcessIndicator
              status={kiln.analysis.currentState}
            />
          </DashboardCard>
        </div>

        {/* Chart */}
        <div className="rounded-2xl bg-zinc-900 border border-zinc-800 p-6">
          <TemperatureChart sessions={kiln.sessions} />
          <RecentSessions sessions={kiln.sessions} />
        </div>
      </div>
    </main>
  );
}