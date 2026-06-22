"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { DONENESS, PARTY } from "../lib/constants";

export default function HomePage() {
  const router = useRouter();
  const [doneness, setDoneness] = useState(null);
  const [party, setParty] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function submit() {
    if (!doneness || !party) return;
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/responses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ doneness, party }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Something went wrong.");
      }
      router.push("/results?from=vote");
    } catch (e) {
      setError(e.message);
      setSubmitting(false);
    }
  }

  return (
    <div className="wrap" style={{ paddingTop: 56, paddingBottom: 40 }}>
      <p className="eyebrow" style={{ marginBottom: 12 }}>An unscientific national poll</p>
      <h1 style={{ fontSize: 52, maxWidth: 720, marginBottom: 16 }}>
        How you cook it. How you vote.
      </h1>
      <p className="muted" style={{ fontSize: 19, maxWidth: 600, marginBottom: 44 }}>
        We have a hunch the two are related. Cast your vote below and see how the
        country lines up — one steak at a time.
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 28, maxWidth: 620 }}>
        <fieldset style={{ border: "none", padding: 0, margin: 0 }}>
          <legend style={{ fontFamily: "var(--serif)", fontSize: 24, marginBottom: 14, padding: 0 }}>
            1. How do you take your steak?
          </legend>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {DONENESS.map((d) => (
              <Option key={d} label={d} selected={doneness === d} onClick={() => setDoneness(d)} />
            ))}
          </div>
        </fieldset>

        <fieldset style={{ border: "none", padding: 0, margin: 0 }}>
          <legend style={{ fontFamily: "var(--serif)", fontSize: 24, marginBottom: 14, padding: 0 }}>
            2. Where do you land politically?
          </legend>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {PARTY.map((p) => (
              <Option key={p} label={p} selected={party === p} onClick={() => setParty(p)} />
            ))}
          </div>
        </fieldset>

        {error && <p style={{ color: "var(--ember)", margin: 0 }}>{error}</p>}

        <div>
          <button className="btn" onClick={submit} disabled={!doneness || !party || submitting}>
            {submitting ? "Casting your vote…" : "Cast my vote"}
          </button>
          <p className="muted small" style={{ marginTop: 14 }}>
            Anonymous. No account, no email. We only store your two answers.
          </p>
        </div>
      </div>
    </div>
  );
}

function Option({ label, selected, onClick }) {
  return (
    <button
      onClick={onClick}
      aria-pressed={selected}
      style={{
        textAlign: "left",
        padding: "14px 18px",
        fontSize: 16,
        fontFamily: "var(--sans)",
        cursor: "pointer",
        borderRadius: "var(--radius)",
        border: selected ? "2px solid var(--ember)" : "1px solid var(--line)",
        background: selected ? "rgba(181,51,31,0.07)" : "#fbf7ef",
        color: "var(--ink)",
        fontWeight: selected ? 600 : 400,
        transition: "border 0.12s ease, background 0.12s ease",
      }}
    >
      {label}
    </button>
  );
}
