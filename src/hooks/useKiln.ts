"use client";

import { useEffect, useState } from "react";
import type { CurrentTemperatureResponse, KilnResponse } from "@/types/kiln";

// Each resource renders independently and never overlaps its own requests.
function usePolling<T>(url: string, interval: number) {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    let timer: ReturnType<typeof setTimeout>;
    async function poll() {
      try {
        const response = await fetch(url, {
          cache: "no-store",
          signal: AbortSignal.any([controller.signal, AbortSignal.timeout(25000)]),
        });
        if (!response.ok) throw new Error("Request failed");
        const next: T = await response.json();
        if (!controller.signal.aborted) { setData(next); setError(null); }
      } catch {
        if (!controller.signal.aborted) setError("Connection failed. Retrying automatically…");
      } finally {
        if (!controller.signal.aborted) timer = setTimeout(poll, interval);
      }
    }
    void poll();
    return () => { controller.abort(); clearTimeout(timer); };
  }, [url, interval]);
  return { data, error };
}

export function useKiln() {
  const current = usePolling<CurrentTemperatureResponse>("/api/kiln/current", 15000);
  const history = usePolling<KilnResponse>("/api/kiln", 60000);
  const [now, setNow] = useState(0);
  useEffect(() => {
    const tick = () => setNow(Date.now());
    tick();
    const timer = setInterval(tick, 15000);
    return () => clearInterval(timer);
  }, []);
  const lastUpdate = current.data?.lastUpdate;
  const stale = !!lastUpdate && now - new Date(lastUpdate).getTime() > 10 * 60000;
  const historyStale = !!history.data?.lastUpdate && now - new Date(history.data.lastUpdate).getTime() > 10 * 60000;
  return { current, history, stale, historyStale };
}
