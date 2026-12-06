import { NextResponse } from "next/server";
import { getKilnData } from "@/lib/kilnRepository";
import { analyseHistory } from "@/core/analysis";
import { splitIntoSessions } from "@/core/sessions";

export async function GET() {
  try {
    const data = await getKilnData();

    const analysis = data.history.length ? analyseHistory(data.history) : null;

    const sessions = splitIntoSessions(data.history);

    return NextResponse.json({
      current: data.current,
      lastUpdate: data.lastUpdate,
      history: data.history,
      historyLimited: data.historyLimited,
      analysis,
      sessions,
    });
  } catch (err) {
    console.error(err);

    return NextResponse.json(
      { error: "Failed to fetch kiln data" },
      { status: 500 },
    );
  }
}
