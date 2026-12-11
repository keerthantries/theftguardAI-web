import Link from "next/link";
import { buildMetadata } from "./_lib/metadata";

export const metadata = buildMetadata({
  title: "Page Not Found — Back to CCTV Loss Prevention | DarshaAI",
  description:
    "The page you were looking for may have moved or no longer exists. Return to the DarshaAI homepage to explore AI CCTV loss prevention for retail stores.",
  path: "/404/",
  noIndex: true,
});

export default function NotFound() {
  return (
    <main
      style={{
        minHeight: "75vh",
        display: "grid",
        placeItems: "center",
        padding: "48px 20px",
        textAlign: "center",
      }}
    >
      <div style={{ maxWidth: 480 }}>
        <p
          style={{
            margin: "0 0 10px",
            fontSize: 13,
            fontWeight: 600,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "#99000e",
          }}
        >
          404 — Page Not Found
        </p>
        <h1 style={{ margin: "0 0 12px", fontSize: 32, lineHeight: 1.15 }}>
          We couldn&apos;t find that page.
        </h1>
        <p style={{ margin: "0 0 24px", fontSize: 16, opacity: 0.78 }}>
          The link may be broken or the page may have moved. Head back to the
          DarshaAI homepage to explore our CCTV AI loss-prevention platform.
        </p>
        <Link
          href="/"
          className="btn"
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "12px 22px",
            borderRadius: 10,
            background: "#99000e",
            color: "#fff",
            fontWeight: 600,
            textDecoration: "none",
          }}
        >
          Back to DarshaAI Home
        </Link>
      </div>
    </main>
  );
}
