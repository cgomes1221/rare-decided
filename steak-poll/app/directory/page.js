"use client";

import { useEffect, useState } from "react";

const TIER_BADGE = {
  sponsored: { label: "Sponsored", bg: "var(--ink)", fg: "var(--paper)" },
  featured: { label: "Featured", bg: "var(--ember)", fg: "#fff" },
};

export default function DirectoryPage() {
  const [listings, setListings] = useState(null);
  const [q, setQ] = useState("");

  useEffect(() => {
    fetch("/api/listings")
      .then((r) => r.json())
      .then((d) => setListings(d.listings || []))
      .catch(() => setListings([]));
  }, []);

  const filtered = (listings || []).filter((l) => {
    const hay = `${l.name} ${l.city} ${l.state}`.toLowerCase();
    return hay.includes(q.toLowerCase());
  });

  return (
    <div className="wrap" style={{ padding: "56px 24px 24px" }}>
      <p className="eyebrow" style={{ marginBottom: 12 }}>The directory</p>
      <h1 style={{ fontSize: 44, marginBottom: 12 }}>Steak houses worth the drive</h1>
      <p className="muted" style={{ maxWidth: 600, marginBottom: 28, fontSize: 18 }}>
        Browse spots across the country. Own one?{" "}
        <a href="/submit">Get listed</a>.
      </p>

      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search by name, city, or state…"
        style={{
          width: "100%", maxWidth: 420, padding: "12px 14px", fontSize: 15,
          border: "1px solid var(--line)", borderRadius: "var(--radius)",
          background: "#fbf7ef", marginBottom: 32, fontFamily: "var(--sans)",
        }}
      />

      {listings === null && <p className="muted">Loading…</p>}
      {listings !== null && filtered.length === 0 && (
        <p className="muted">No steak houses match that search yet.</p>
      )}

      <div style={{ display: "grid", gap: 16 }}>
        {filtered.map((l) => {
          const badge = TIER_BADGE[l.tier];
          return (
            <div
              key={l.id}
              className="card"
              style={{
                borderColor: l.tier === "sponsored" ? "var(--ink)" : l.tier === "featured" ? "var(--ember)" : "var(--line)",
                borderWidth: l.tier === "standard" ? 1 : 2,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", gap: 12, flexWrap: "wrap" }}>
                <div style={{ flex: 1, minWidth: 240 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4, flexWrap: "wrap" }}>
                    <h2 style={{ fontSize: 24 }}>{l.name}</h2>
                    {badge && (
                      <span style={{ background: badge.bg, color: badge.fg, fontSize: 11, fontFamily: "var(--mono)", letterSpacing: 1, textTransform: "uppercase", padding: "3px 9px", borderRadius: "var(--radius)" }}>
                        {badge.label}
                      </span>
                    )}
                  </div>
                  <p className="muted small" style={{ margin: "0 0 8px" }}>
                    {l.city}, {l.state} · {l.price}
                  </p>
                  <p style={{ margin: 0 }}>{l.blurb}</p>
                </div>
              </div>
              <div style={{ marginTop: 14, display: "flex", gap: 10, flexWrap: "wrap" }}>
                {l.bookingUrl && (
                  <a className="btn" href={l.bookingUrl} target="_blank" rel="noopener noreferrer" style={{ padding: "9px 16px", fontSize: 14 }}>
                    Book a table
                  </a>
                )}
                {l.website && (
                  <a className="btn btn-ghost" href={l.website} target="_blank" rel="noopener noreferrer" style={{ padding: "9px 16px", fontSize: 14 }}>
                    Website
                  </a>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
