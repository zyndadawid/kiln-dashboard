import { NextResponse } from "next/server";
import { getKilnData } from "@/lib/kilnRepository";
import { analyseHistory } from "@/core/analysis";
import { splitIntoSessions } from "@/core/sessions";

export async function GET() {
  try {
    const data = await getKilnData();

    const analysis = analyseHistory(data.history);

    const sessions = splitIntoSessions(data.history);

    return NextResponse.json({
      current: data.current,
      lastUpdate: data.lastUpdate,
      history: data.history,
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
