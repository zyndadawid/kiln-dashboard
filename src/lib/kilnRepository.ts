import { ThingSpeakFeed, ThingSpeakResponse } from "@/types/thingspeak";
import { KilnReading } from "@/core/types";

async function request(path: string) {
  const channel = process.env.THINGSPEAK_CHANNEL_ID;
  const key = process.env.THINGSPEAK_READ_KEY;
  if (!channel || !key) throw new Error("Missing ThingSpeak configuration");
  const url = new URL(`https://api.thingspeak.com/channels/${channel}/fields/${path}`);
  url.searchParams.set("api_key", key);
  const response = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(20000) });
  if (!response.ok) throw new Error("ThingSpeak request failed");
  return response.json();
}

function parseReading(feed: ThingSpeakFeed): KilnReading | null {
  if (feed.field1 == null || feed.field1.trim() === "") return null;
  const temp = Number(feed.field1);
  const time = new Date(feed.created_at);
  return Number.isFinite(temp) && Number.isFinite(time.getTime()) ? { temp, time } : null;
}

export async function getCurrentTemperature() {
  const feed: ThingSpeakFeed = await request("1/last.json");
  const reading = parseReading(feed);
  return { current: reading?.temp ?? null, lastUpdate: reading?.time ?? null };
}

export async function getKilnData() {
  const data: ThingSpeakResponse = await request("1.json?results=8000");
  const history = data.feeds.map(parseReading)
    .filter((reading): reading is KilnReading => reading !== null)
    .sort((a, b) => a.time.getTime() - b.time.getTime());
  return {
    current: history.at(-1)?.temp ?? null,
    lastUpdate: history.at(-1)?.time ?? null,
    history,
    historyLimited: data.feeds.length >= 8000,
  };
}
