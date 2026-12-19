import { NextResponse } from "next/server";
import { createDemoAnalysis } from "@/lib/analysis";

export const runtime = "nodejs";

export async function POST() {
  return NextResponse.json(createDemoAnalysis(), {
    headers: { "Cache-Control": "no-store" }
  });
}

export async function GET() {
  return NextResponse.json(
    { service: "TRUSTED analysis API", mode: "demo", mediaAnalysisEnabled: false },
    { headers: { "Cache-Control": "no-store" } }
  );
}
