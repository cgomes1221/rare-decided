import { NextResponse } from "next/server";
import { getSql } from "../../../lib/db";
import { DONENESS, PARTY } from "../../../lib/constants";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const sql = getSql();
    const rows = await sql`
      SELECT doneness, party, count(*)::int AS n
      FROM responses
      GROUP BY doneness, party
    `;

    const total = rows.reduce((s, r) => s + r.n, 0);

    const matrix = DONENESS.map((d) => {
      const cells = PARTY.map((p) => {
        const found = rows.find((r) => r.doneness === d && r.party === p);
        return found ? found.n : 0;
      });
      const rowTotal = cells.reduce((a, c) => a + c, 0);
      return { doneness: d, cells, rowTotal };
    });

    const partyTotals = PARTY.map((p) =>
      rows.filter((r) => r.party === p).reduce((a, r) => a + r.n, 0)
    );

    return NextResponse.json({
      total,
      parties: PARTY,
      doneness: DONENESS,
      matrix,
      partyTotals,
    });
  } catch (e) {
    console.error("GET /api/results failed:", e?.message || e);
    return NextResponse.json(
      { error: "Could not load results." },
      { status: 500 }
    );
  }
}
