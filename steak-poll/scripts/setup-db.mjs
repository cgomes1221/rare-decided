// One-time database setup: creates tables and seeds sample steak houses.
// Run locally after setting DATABASE_URL:  node scripts/setup-db.mjs
import { neon } from "@neondatabase/serverless";
import { readFileSync } from "node:fs";

// Load .env manually (no dependency needed).
try {
  const env = readFileSync(new URL("../.env", import.meta.url), "utf8");
  for (const line of env.split("\n")) {
    const m = line.match(/^\s*([A-Z_]+)\s*=\s*"?([^"]*)"?\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2];
  }
} catch {}

const sql = neon(process.env.DATABASE_URL);

const houses = [
  { name: "The Prime Cut", city: "New York", state: "NY", price: "$$$$", blurb: "Dry-aged ribeye in a classic chophouse setting.", website: "https://example.com", bookingUrl: "https://example.com/book", tier: "featured" },
  { name: "Ember & Oak", city: "Austin", state: "TX", price: "$$$", blurb: "Wood-fired Texas cuts and a deep bourbon list.", website: "https://example.com", bookingUrl: "https://example.com/book", tier: "standard" },
  { name: "Cattleman's Table", city: "Chicago", state: "IL", price: "$$$", blurb: "Midwest beef and an award-winning wine cellar.", website: "https://example.com", bookingUrl: null, tier: "standard" },
  { name: "Coastal Grill House", city: "San Francisco", state: "CA", price: "$$$$", blurb: "Grass-fed steaks with seasonal California sides.", website: "https://example.com", bookingUrl: "https://example.com/book", tier: "sponsored" },
  { name: "Smoke & Bone", city: "Kansas City", state: "MO", price: "$$", blurb: "A BBQ-leaning steak joint with burnt-end specials.", website: null, bookingUrl: null, tier: "standard" },
];

async function main() {
  console.log("Creating tables…");

  await sql`
    CREATE TABLE IF NOT EXISTS responses (
      id          TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
      doneness    TEXT NOT NULL,
      party       TEXT NOT NULL,
      created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
    )
  `;
  await sql`CREATE INDEX IF NOT EXISTS idx_responses_dp ON responses (doneness, party)`;

  await sql`
    CREATE TABLE IF NOT EXISTS listings (
      id          TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
      name        TEXT NOT NULL,
      city        TEXT NOT NULL,
      state       TEXT NOT NULL,
      price       TEXT NOT NULL,
      blurb       TEXT NOT NULL,
      website     TEXT,
      booking_url TEXT,
      tier        TEXT NOT NULL DEFAULT 'standard',
      status      TEXT NOT NULL DEFAULT 'pending',
      created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
    )
  `;
  await sql`CREATE INDEX IF NOT EXISTS idx_listings_st ON listings (status, tier)`;

  const existing = await sql`SELECT count(*)::int AS n FROM listings`;
  if (existing[0].n === 0) {
    console.log("Seeding sample steak houses…");
    for (const h of houses) {
      await sql`
        INSERT INTO listings (name, city, state, price, blurb, website, booking_url, tier, status)
        VALUES (${h.name}, ${h.city}, ${h.state}, ${h.price}, ${h.blurb}, ${h.website}, ${h.bookingUrl}, ${h.tier}, 'approved')
      `;
    }
    console.log(`Seeded ${houses.length} listings.`);
  } else {
    console.log(`Listings table already has ${existing[0].n} rows — skipping seed.`);
  }

  console.log("Done.");
}

main().catch((e) => { console.error(e); process.exit(1); });
