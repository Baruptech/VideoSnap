import { NextResponse } from "next/server";
import { getSupportedPlatforms } from "@/lib/platforms/registry";

export async function GET() {
  return NextResponse.json({
    success: true,
    data: getSupportedPlatforms(),
  });
}