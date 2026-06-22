import { NextResponse } from "next/server";
import { getSql } from "../../../lib/db";
import { DONENESS, PARTY } from "../../../lib/constants";

export const dynamic = "force-dynamic";

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const { doneness, party } = body || {};

  if (!DONENESS.includes(doneness) || !PARTY.includes(party)) {
    return NextResponse.json(
      { error: "Please choose a doneness and an affiliation." },
      { status: 400 }
    );
  }

  try {
    const sql = getSql();
    await sql`INSERT INTO responses (doneness, party) VALUES (${doneness}, ${party})`;
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("POST /api/responses failed:", e?.message || e);
    return NextResponse.json(
      { error: "Could not save your vote. Please try again." },
      { status: 500 }
    );
  }
}
