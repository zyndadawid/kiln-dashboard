"use client";

import { useState } from "react";
import { useKiln } from "@/hooks/useKiln";
import CurrentTemperature from "@/components/CurrentTemperature";
import ProcessIndicator from "@/components/ProcessIndicator";
import TargetTemperature from "@/components/TargetTemperature";
import TemperatureChart from "@/components/TemperatureChart";
import RecentSessions from "@/components/RecentSessions";

export default function Home() {
  const { current, history, stale, historyStale } = useKiln();
  const kiln = history.data;
  const [selectedSessionId, setSelectedSessionId] = useState<number | null>(null);
  const selectedSession = kiln?.sessions.find(s => s.id === selectedSessionId) ?? kiln?.sessions.at(-1) ?? null;
  const status = kiln?.analysis?.currentState;
  return <main className="min-h-screen bg-zinc-950 px-4 py-8 text-white sm:px-8">
    <div className="mx-auto max-w-7xl space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4 pb-2">
        <div><p className="text-xs uppercase tracking-[0.25em] text-orange-300">Studio monitor</p><h1 className="mt-2 text-3xl font-semibold tracking-tight">Kiln dashboard</h1></div>
        <p className="text-sm text-zinc-500">Temperature refreshes every 15 seconds</p>
      </header>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <CurrentTemperature temperature={current.data?.current ?? null} lastUpdate={current.data?.lastUpdate} loading={!current.data && !current.error} stale={stale} error={current.error} />
        <TargetTemperature target={1050} label="Reference peak · bisque" />
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
          {status && !historyStale && !stale && !history.error ? <ProcessIndicator status={status} /> : <><p className="text-xs uppercase tracking-widest text-zinc-500">Process</p><p className="mt-4 text-2xl text-zinc-400">{stale || historyStale ? "Offline" : history.error ? "Unavailable" : kiln ? "No readings" : "Analysing…"}</p></>}
          <p className="mt-5 text-xs leading-relaxed text-zinc-500">Estimated from temperature trends. History refreshes every minute.</p>
        </div>
      </div>
      {history.error && <p role="alert" className="rounded-xl border border-amber-900 p-4 text-sm text-amber-300">History: {history.error} {kiln ? "Showing previously loaded readings." : ""}</p>}
      {kiln?.historyLimited && <p className="text-sm text-amber-200">Showing the latest 8,000 readings. The oldest session may be incomplete.</p>}
      {kiln ? <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_300px]">
        <TemperatureChart session={selectedSession} />
        <RecentSessions sessions={kiln.sessions} selectedId={selectedSession?.id} onSelect={s => setSelectedSessionId(s.id)} />
      </div> : <div role="status" className="flex h-80 items-center justify-center rounded-2xl border border-zinc-800 bg-zinc-900 text-zinc-500">{history.error ? "History is unavailable. Retrying…" : "Loading firing history…"}</div>}
    </div>
  </main>;
}
