import { NextResponse } from "next/server";
import { getPublicCompanies } from "@/lib/public-companies";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function GET() {
  try {
    const companies = await getPublicCompanies();
    return NextResponse.json({ companies });
  } catch (error) {
    console.error("Companies API unavailable", error);
    return NextResponse.json({ companies: [] }, { status: 500 });
  }
}
