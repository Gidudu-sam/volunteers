import { NextResponse } from "next/server";
import { packages } from "@/lib/mock-data";

export async function GET() {
  return NextResponse.json({ data: packages });
}
