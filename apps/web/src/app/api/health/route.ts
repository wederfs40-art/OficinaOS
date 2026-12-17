import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    service: "OficinaOS API",
    timestamp: new Date().toISOString(),
  });
}
