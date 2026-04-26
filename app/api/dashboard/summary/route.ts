import { NextResponse } from "next/server";
import { activeSessions, dashboardMetrics, recentTransactions, revenueSeries } from "@/lib/mock-data";

export async function GET() {
  return NextResponse.json({
    metrics: dashboardMetrics,
    sessions: activeSessions,
    recentTransactions,
    revenueSeries
  });
}
