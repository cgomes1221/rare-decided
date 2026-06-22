"use client";

import { useEffect, useState } from "react";

export default function ResultsPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/results")
      .then((r) => r.json())
      .then((d) => { setData(d); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className="wrap" style={{ padding: "56px 24px" }}><p className="muted">Tallying the votes…</p></div>;
  }
  if (!data || data.total === 0) {
    return (
      <div className="wrap" style={{ padding: "56px 24px" }}>
        <h1 style={{ fontSize: 40, marginBottom: 12 }}>No votes yet</h1>
        <p className="muted">Be the first — <a href="/">cast your vote</a>.</p>
      </div>
    );
  }

  const { total, parties, doneness, matrix, partyTotals } = data;

  // Color scale for heat cells (share within column / party).
  function heat(count, party) {
    const idx = parties.indexOf(party);
    const colTotal = partyTotals[idx] || 1;
    const share = count / colTotal;
    const alpha = share === 0 ? 0 : 0.12 + share * 0.7;
    return `rgba(181,51,31,${alpha.toFixed(3)})`;
  }

  return (
    <div className="wrap" style={{ padding: "56px 24px 24px" }}>
      <p className="eyebrow" style={{ marginBottom: 12 }}>{total.toLocaleString()} votes and counting</p>
      <h1 style={{ fontSize: 44, marginBottom: 12 }}>The results so far</h1>
      <p className="muted" style={{ maxWidth: 600, marginBottom: 40, fontSize: 18 }}>
        Each cell shows how many people in that group chose that doneness. Darker
        means a bigger share of that party&apos;s voters.
      </p>

      <div style={{ overflowX: "auto", marginBottom: 48 }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14, minWidth: 520 }}>
          <thead>
            <tr>
              <th style={{ textAlign: "left", padding: "10px 12px", borderBottom: "2px solid var(--ink)" }}>Doneness</th>
              {parties.map((p) => (
                <th key={p} style={{ padding: "10px 12px", borderBottom: "2px solid var(--ink)", fontFamily: "var(--mono)", fontSize: 12, textTransform: "uppercase", letterSpacing: 1 }}>{p}</th>
              ))}
              <th style={{ padding: "10px 12px", borderBottom: "2px solid var(--ink)" }}>Total</th>
            </tr>
          </thead>
          <tbody>
            {matrix.map((row) => (
              <tr key={row.doneness}>
                <td style={{ padding: "10px 12px", borderBottom: "1px solid var(--line)", fontWeight: 500 }}>{row.doneness}</td>
                {row.cells.map((c, i) => (
                  <td key={i} style={{ textAlign: "center", padding: "10px 12px", borderBottom: "1px solid var(--line)", background: heat(c, parties[i]) }}>{c}</td>
                ))}
                <td style={{ textAlign: "center", padding: "10px 12px", borderBottom: "1px solid var(--line)", fontWeight: 600 }}>{row.rowTotal}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 style={{ fontSize: 28, marginBottom: 18 }}>How the country likes it overall</h2>
      <div style={{ maxWidth: 620 }}>
        {matrix.map((row) => {
          const pct = total ? Math.round((row.rowTotal / total) * 100) : 0;
          return (
            <div key={row.doneness} style={{ marginBottom: 14 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14, marginBottom: 5 }}>
                <span style={{ fontWeight: 500 }}>{row.doneness}</span>
                <span className="muted">{pct}% · {row.rowTotal}</span>
              </div>
              <div style={{ background: "var(--paper-dim)", borderRadius: "var(--radius)", height: 22, overflow: "hidden" }}>
                <div style={{ height: "100%", width: `${pct}%`, background: "var(--ember)" }} />
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ marginTop: 44 }}>
        <a className="btn" href="/">Cast another vote</a>{" "}
        <a className="btn btn-ghost" href="/directory" style={{ marginLeft: 8 }}>Find a steak house</a>
      </div>
    </div>
  );
}
