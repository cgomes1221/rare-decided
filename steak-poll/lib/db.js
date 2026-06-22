import { neon } from "@neondatabase/serverless";

// A single SQL tag bound to the pooled connection string.
// Neon's driver is pure JS (HTTP-based) — no native binaries, ideal for Vercel.
let _sql;

export function getSql() {
  if (!_sql) {
    const url = process.env.DATABASE_URL;
    if (!url) {
      throw new Error(
        "DATABASE_URL is not set. Add your Neon Postgres connection string."
      );
    }
    _sql = neon(url);
  }
  return _sql;
}
