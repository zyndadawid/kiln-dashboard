import { KilnState } from "@/core/types";

interface ProcessIndicatorProps {
  status: KilnState;
}

const config: Record<
  KilnState,
  {
    label: string;
    color: string;
    dot: string;
  }
> = {
  IDLE: {
    label: "IDLE",
    color: "text-zinc-400",
    dot: "bg-zinc-500",
  },

  STARTING: {
    label: "STARTING",
    color: "text-yellow-400",
    dot: "bg-yellow-500 animate-pulse",
  },

  FIRING: {
    label: "FIRING",
    color: "text-orange-400",
    dot: "bg-orange-500 animate-pulse",
  },

  COOLING: {
    label: "COOLING",
    color: "text-blue-400",
    dot: "bg-blue-500",
  },

  FINISHED: {
    label: "FINISHED",
    color: "text-emerald-400",
    dot: "bg-emerald-500",
  },
};

export default function ProcessIndicator({
  status,
}: ProcessIndicatorProps) {
  const state = config[status];

  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
      <p className="text-xs uppercase tracking-widest text-zinc-500">
        Process
      </p>

      <div className="mt-3 flex items-center gap-3">
        <span
          className={`h-3 w-3 rounded-full ${state.dot}`}
        />

        <span
          className={`text-3xl font-semibold ${state.color}`}
        >
          {state.label}
        </span>
      </div>
    </div>
  );
}