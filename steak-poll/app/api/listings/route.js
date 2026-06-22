import { NextResponse } from "next/server";
import { getSql } from "../../../lib/db";
import { PRICE_TIERS } from "../../../lib/constants";

export const dynamic = "force-dynamic";

// GET: public directory — only approved listings, ordered by tier then recency.
export async function GET() {
  try {
    const sql = getSql();
    const rows = await sql`
      SELECT id, name, city, state, price, blurb, website,
             booking_url AS "bookingUrl", tier
      FROM listings
      WHERE status = 'approved'
      ORDER BY
        CASE tier WHEN 'sponsored' THEN 0 WHEN 'featured' THEN 1 ELSE 2 END,
        created_at DESC
    `;
    return NextResponse.json({ listings: rows });
  } catch (e) {
    console.error("GET /api/listings failed:", e?.message || e);
    return NextResponse.json({ error: "Could not load listings." }, { status: 500 });
  }
}

// POST: an owner submits a listing — lands as "pending" for you to approve.
export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const { name, city, state, price, blurb, website, bookingUrl, tier } = body || {};

  if (!name || !city || !state || !blurb) {
    return NextResponse.json(
      { error: "Name, city, state, and description are required." },
      { status: 400 }
    );
  }
  if (!PRICE_TIERS.includes(price)) {
    return NextResponse.json({ error: "Pick a valid price range." }, { status: 400 });
  }

  const chosenTier = ["standard", "featured", "sponsored"].includes(tier)
    ? tier
    : "standard";

  try {
    const sql = getSql();
    const rows = await sql`
      INSERT INTO listings (name, city, state, price, blurb, website, booking_url, tier, status)
      VALUES (
        ${String(name).slice(0, 120)},
        ${String(city).slice(0, 80)},
        ${String(state).slice(0, 40)},
        ${price},
        ${String(blurb).slice(0, 400)},
        ${website ? String(website).slice(0, 200) : null},
        ${bookingUrl ? String(bookingUrl).slice(0, 200) : null},
        ${chosenTier},
        'pending'
      )
      RETURNING id
    `;
    return NextResponse.json({ ok: true, id: rows[0].id });
  } catch (e) {
    console.error("POST /api/listings failed:", e?.message || e);
    return NextResponse.json(
      { error: "Could not submit your listing. Please try again." },
      { status: 500 }
    );
  }
}
