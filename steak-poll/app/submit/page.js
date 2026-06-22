"use client";

import { useState } from "react";
import { PRICE_TIERS, LISTING_PLANS } from "../../lib/constants";

export default function SubmitPage() {
  const [form, setForm] = useState({
    name: "", city: "", state: "", price: "$$$", blurb: "",
    website: "", bookingUrl: "", tier: "standard",
  });
  const [status, setStatus] = useState("idle"); // idle | sending | done | error
  const [error, setError] = useState("");

  function set(key, val) { setForm((f) => ({ ...f, [key]: val })); }

  async function submit() {
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/listings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const d = await res.json().catch(() => ({}));
        throw new Error(d.error || "Submission failed.");
      }
      setStatus("done");
    } catch (e) {
      setError(e.message);
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div className="wrap" style={{ padding: "56px 24px" }}>
        <h1 style={{ fontSize: 40, marginBottom: 14 }}>Submission received</h1>
        <p className="muted" style={{ maxWidth: 520, fontSize: 18 }}>
          Thanks — your listing is pending review. For a paid plan, we&apos;ll send
          a payment link before it goes live. You can{" "}
          <a href="/directory">browse the directory</a> in the meantime.
        </p>
      </div>
    );
  }

  const inputStyle = {
    width: "100%", padding: "11px 13px", fontSize: 15,
    border: "1px solid var(--line)", borderRadius: "var(--radius)",
    background: "#fbf7ef", fontFamily: "var(--sans)", marginTop: 6,
  };
  const labelStyle = { fontWeight: 500, fontSize: 14, display: "block" };

  return (
    <div className="wrap" style={{ padding: "56px 24px 24px" }}>
      <p className="eyebrow" style={{ marginBottom: 12 }}>For owners</p>
      <h1 style={{ fontSize: 44, marginBottom: 12 }}>List your steak house</h1>
      <p className="muted" style={{ maxWidth: 580, marginBottom: 36, fontSize: 18 }}>
        Reach diners who take their steak — and their opinions — seriously.
        Pick a plan, tell us about your spot, and we&apos;ll review it.
      </p>

      <h2 style={{ fontSize: 26, marginBottom: 16 }}>Choose a plan</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 14, marginBottom: 40 }}>
        {LISTING_PLANS.map((plan) => {
          const active = form.tier === plan.tier;
          return (
            <button
              key={plan.tier}
              onClick={() => set("tier", plan.tier)}
              style={{
                textAlign: "left", padding: 20, cursor: "pointer",
                borderRadius: "var(--radius)",
                border: active ? "2px solid var(--ember)" : "1px solid var(--line)",
                background: active ? "rgba(181,51,31,0.06)" : "#fbf7ef",
              }}
            >
              <div style={{ fontFamily: "var(--serif)", fontSize: 22, fontWeight: 700 }}>{plan.label}</div>
              <div style={{ fontFamily: "var(--mono)", fontSize: 20, margin: "6px 0 12px" }}>
                {plan.price === 0 ? "Free" : `$${plan.price}/mo`}
              </div>
              <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13, color: "var(--ink-soft)" }}>
                {plan.perks.map((perk) => <li key={perk} style={{ marginBottom: 4 }}>{perk}</li>)}
              </ul>
            </button>
          );
        })}
      </div>

      <h2 style={{ fontSize: 26, marginBottom: 16 }}>Your details</h2>
      <div style={{ display: "grid", gap: 16, maxWidth: 560 }}>
        <div>
          <label style={labelStyle}>Restaurant name *</label>
          <input style={inputStyle} value={form.name} onChange={(e) => set("name", e.target.value)} />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: 12 }}>
          <div>
            <label style={labelStyle}>City *</label>
            <input style={inputStyle} value={form.city} onChange={(e) => set("city", e.target.value)} />
          </div>
          <div>
            <label style={labelStyle}>State *</label>
            <input style={inputStyle} value={form.state} onChange={(e) => set("state", e.target.value)} placeholder="TX" />
          </div>
          <div>
            <label style={labelStyle}>Price *</label>
            <select style={inputStyle} value={form.price} onChange={(e) => set("price", e.target.value)}>
              {PRICE_TIERS.map((p) => <option key={p} value={p}>{p}</option>)}
            </select>
          </div>
        </div>
        <div>
          <label style={labelStyle}>Short description *</label>
          <textarea style={{ ...inputStyle, minHeight: 90, resize: "vertical" }} maxLength={400} value={form.blurb} onChange={(e) => set("blurb", e.target.value)} />
        </div>
        <div>
          <label style={labelStyle}>Website</label>
          <input style={inputStyle} value={form.website} onChange={(e) => set("website", e.target.value)} placeholder="https://" />
        </div>
        <div>
          <label style={labelStyle}>Booking link</label>
          <input style={inputStyle} value={form.bookingUrl} onChange={(e) => set("bookingUrl", e.target.value)} placeholder="https://" />
        </div>

        {error && <p style={{ color: "var(--ember)", margin: 0 }}>{error}</p>}

        <div>
          <button className="btn" onClick={submit} disabled={status === "sending"}>
            {status === "sending" ? "Submitting…" : "Submit for review"}
          </button>
          <p className="muted small" style={{ marginTop: 12 }}>
            Free listings publish after a quick review. Paid plans get a payment link first.
          </p>
        </div>
      </div>
    </div>
  );
}
