"use client";
import { KilnSessionDto } from "@/types/kiln";
interface Props { sessions: KilnSessionDto[]; selectedId?: number; onSelect: (session: KilnSessionDto) => void }
export default function RecentSessions({ sessions, selectedId, onSelect }: Props) {
  return <aside className="rounded-2xl border border-zinc-800 bg-zinc-900 p-5">
    <h2 className="font-semibold">Recent sessions</h2>
    <p className="mt-1 text-xs text-zinc-500">Short recording gaps stay in the same session</p>
    <div className="mt-5 space-y-2">
      {[...sessions].reverse().slice(0, 5).map(s => <button key={s.id} type="button" aria-pressed={s.id === selectedId} onClick={() => onSelect(s)} className={`w-full rounded-xl border p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-orange-300 ${s.id === selectedId ? "border-orange-400/50 bg-orange-950/30" : "border-zinc-800 hover:border-zinc-600"}`}>
        <span className="block text-sm font-medium">{new Date(s.start).toLocaleDateString(undefined, { month: "short", day: "numeric" })} · {new Date(s.start).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</span>
        <span className="mt-2 block text-xs text-zinc-400">Peak {s.peakTemperature.toFixed(0)}°C · {s.readings.length.toLocaleString()} readings</span>
      </button>)}
      {!sessions.length && <p className="text-sm text-zinc-500">No sessions recorded yet.</p>}
    </div>
  </aside>;
}
