"use client";

import { KilnSessionDto } from "@/types/kiln";

interface RecentSessionsProps {
  sessions: KilnSessionDto[];
}

export default function RecentSessions({
  sessions,
}: RecentSessionsProps) {
  const recent = [...sessions]
    .sort((a, b) => b.id - a.id)
    .slice(0, 5);

  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
      <h2 className="text-lg font-semibold text-white">
        Recent Sessions
      </h2>

      {recent.length === 0 ? (
        <p className="mt-4 text-sm text-zinc-500">
          No firing sessions yet.
        </p>
      ) : (
        <div className="mt-4 space-y-3">
          {recent.map((session) => (
            <div
              key={session.id}
              className="rounded-xl border border-zinc-800 bg-zinc-950 p-4 transition-colors hover:border-zinc-700"
            >
              <div className="flex items-center justify-between">
                <span className="font-medium">
                  Session #{session.id}
                </span>

                <span className="text-sm text-zinc-500">
                  Peak {session.peakTemperature.toFixed(0)}°C
                </span>
              </div>

              <div className="mt-2 flex justify-between text-sm text-zinc-400">
                <span>
                  {new Date(session.start).toLocaleString()}
                </span>

                <span>
                  {new Date(session.end).toLocaleString()}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}