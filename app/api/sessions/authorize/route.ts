import { NextResponse } from "next/server";
import { activateHotspotSession, buildHotspotAdapterNotes } from "@/lib/hotspot";

export async function POST(request: Request) {
  const body = await request.json();
  const activation = await activateHotspotSession(body);

  return NextResponse.json({
    activation,
    adapters: buildHotspotAdapterNotes()
  });
}
