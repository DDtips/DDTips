import { NextResponse } from "next/server";
import { fetchRisk } from "@/lib/forex/data-fetchers";
import type { RiskResponse } from "@/lib/forex/types";

export const revalidate = 300;

export async function GET() {
  const response: RiskResponse = {
    risk: await fetchRisk(),
    fetchedAt: new Date().toISOString(),
  };
  return NextResponse.json(response);
}
