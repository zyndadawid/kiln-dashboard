import { NextResponse } from "next/server";
import { getCurrentTemperature } from "@/lib/kilnRepository";

export async function GET() {
  try {
    return NextResponse.json(await getCurrentTemperature());
  } catch {
    return NextResponse.json({ error: "Could not load current temperature" }, { status: 502 });
  }
}
