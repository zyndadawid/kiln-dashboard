"use client";

import { useEffect, useState } from "react";
import { KilnResponse } from "@/types/kiln";

const STALE_TIMEOUT = 10 * 60 * 1000; // 10 minutes

function applyStaleCheck(data: KilnResponse): KilnResponse {
  const lastUpdate = new Date(data.lastUpdate).getTime();
  const now = Date.now();

  const isStale = now - lastUpdate > STALE_TIMEOUT;

  if (!isStale) {
    return data;
  }

  return {
    ...data,
    analysis: {
      ...data.analysis,
      currentState: "IDLE",
    },
  };
}

export function useKiln() {
  const [data, setData] = useState<KilnResponse | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchKiln() {
      try {
        const res = await fetch("/api/kiln", {
          cache: "no-store",
        });

        if (!res.ok) {
          throw new Error("Failed to fetch kiln data");
        }

        const json: KilnResponse = await res.json();

        if (!cancelled) {
          setData(applyStaleCheck(json));
        }
      } catch (err) {
        console.error(err);
      }
    }

    void fetchKiln();

    const interval = setInterval(() => {
      void fetchKiln();
    }, 30000);

    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, []);

  return data;
}
