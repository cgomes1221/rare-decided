import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Rare & Decided — steak doneness vs. politics",
  description:
    "A tongue-in-cheek poll on how Americans cook their steak and how they vote, plus a directory of steak houses.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <nav className="nav">
          <div className="nav-inner">
            <Link href="/" className="brand">
              Rare<span className="dot">&amp;</span>Decided
            </Link>
            <div className="nav-links">
              <Link href="/">Poll</Link>
              <Link href="/results">Results</Link>
              <Link href="/directory">Steak houses</Link>
              <Link href="/submit">List yours</Link>
            </div>
          </div>
        </nav>
        <main>{children}</main>
        <footer className="site">
          <div className="wrap">
            <p style={{ margin: "0 0 6px" }}>
              Rare &amp; Decided is for entertainment. Survey data is self-selected and not a scientific sample.
            </p>
            <p style={{ margin: 0 }}>
              Responses are anonymous. We never collect names, emails, or accounts.{" "}
              <Link href="/privacy">Privacy</Link>
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
