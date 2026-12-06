interface Props {
  temperature: number | null;
  lastUpdate?: string | null;
  loading?: boolean;
  stale?: boolean;
  error?: string | null;
}
export default function CurrentTemperature({ temperature, lastUpdate, loading, stale, error }: Props) {
  return <section className="rounded-2xl border border-orange-400/25 bg-gradient-to-br from-orange-950/40 to-zinc-900 p-6 sm:p-8">
    <p className="text-xs uppercase tracking-[0.2em] text-orange-200/70">Current temperature</p>
    <div className="mt-5 flex items-baseline gap-2" aria-live="polite">
      <span className="text-7xl font-semibold tracking-tighter text-orange-300 tabular-nums">{temperature == null ? "—" : temperature.toFixed(0)}</span>
      <span className="text-2xl text-orange-200/50">°C</span>
    </div>
    <p className="mt-5 text-sm text-zinc-400">{loading ? "Connecting to kiln…" : stale ? "Offline · last recorded temperature" : temperature == null ? "No reading available" : "Latest sensor reading"}</p>
    {lastUpdate && <p className="mt-1 text-xs text-zinc-500">{new Date(lastUpdate).toLocaleString()}</p>}
    {error && <p role="alert" className="mt-3 text-sm text-amber-300">{error}</p>}
  </section>;
}
