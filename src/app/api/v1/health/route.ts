import { NextResponse } from "next/server";

export function GET() {
  return NextResponse.json({
    status: "ok",
    service: "trusted-learning-ai",
    mode: "prototype-demo",
    mediaProcessingEnabled: false,
    timestamp: new Date().toISOString()
  });
}
