import { ThingSpeakResponse } from "@/types/thingspeak";
import { KilnReading } from "@/core/types";

const CHANNEL = process.env.THINGSPEAK_CHANNEL_ID!;
const KEY = process.env.THINGSPEAK_READ_KEY!;

export async function getKilnData(): Promise<{
  current: number;
  lastUpdate: Date | null;
  history: KilnReading[];
}> {
  const res = await fetch(
    `https://api.thingspeak.com/channels/${CHANNEL}/fields/1.json?api_key=${KEY}&results=200`,
    {
      cache: "no-store",
    }
  );

  if (!res.ok) {
    throw new Error("ThingSpeak request failed");
  }

  const data: ThingSpeakResponse = await res.json();

  const history: KilnReading[] = data.feeds
    .filter((feed) => feed.field1 !== null)
    .map((feed) => ({
      temp: Number(feed.field1),
      time: new Date(feed.created_at),
    }));

  return {
    current: history.at(-1)?.temp ?? 0,
    lastUpdate: history.at(-1)?.time ?? null,
    history,
  };
}