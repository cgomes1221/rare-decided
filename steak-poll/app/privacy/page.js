export const metadata = { title: "Privacy — Rare & Decided" };

export default function PrivacyPage() {
  return (
    <div className="wrap" style={{ padding: "56px 24px 24px", maxWidth: 720 }}>
      <h1 style={{ fontSize: 40, marginBottom: 20 }}>Privacy</h1>
      <p>
        Rare &amp; Decided collects two pieces of information when you vote: your
        chosen steak doneness and your stated political affiliation. That&apos;s it.
      </p>
      <h2 style={{ fontSize: 24, margin: "28px 0 10px" }}>What we don&apos;t collect</h2>
      <p>
        We do not ask for or store your name, email address, phone number, or any
        account. Votes are not tied to your identity. Political affiliation is
        sensitive information, so we deliberately keep responses anonymous and
        store only aggregate-friendly records.
      </p>
      <h2 style={{ fontSize: 24, margin: "28px 0 10px" }}>How responses are used</h2>
      <p>
        Responses are shown as anonymous, aggregated totals on the results page.
        We never publish or sell individual responses.
      </p>
      <h2 style={{ fontSize: 24, margin: "28px 0 10px" }}>Directory submissions</h2>
      <p>
        If you submit a steak house, the business details you provide are stored
        so we can review and publish the listing. This is business information,
        not personal data about diners.
      </p>
      <p className="muted small" style={{ marginTop: 28 }}>
        This is a starter policy. Before launching publicly, have it reviewed for
        your jurisdiction — especially if you market to EU/UK users (GDPR treats
        political opinions as a special category) or California residents (CCPA/CPRA).
      </p>
    </div>
  );
}
