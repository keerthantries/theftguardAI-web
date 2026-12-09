import Script from "next/script";
import "../src/styles/app.css";

export const metadata = {
  title: "DarshaAI — Intelligent security for existing CCTV",
  description:
    "DarshaAI turns the CCTV you already own into an AI loss-prevention layer: real-time concealment, billing and queue alerts with evidence clips, sent to your team in seconds.",
  metadataBase: new URL("https://darshaai.com"),
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.png" },
  verification: {
    google: "oUebrNWIT4lQSezjMrUY5oRGV0jcbNJ_DWkE-WqQlUY",
  },
  openGraph: {
    type: "website",
    siteName: "DarshaAI",
    title: "DarshaAI — Intelligent security for existing CCTV",
    description:
      "AI loss prevention for Indian retail. Alerts your staff can act on in seconds, using the cameras you already have.",
    url: "/",
  },
  twitter: { card: "summary" },
};

export const viewport = { themeColor: "#99000e" };

const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "G-Z5CCQCQDNW";

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" className="js" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin=""
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=IBM+Plex+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
        <noscript>
          <style>{`.rv{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "DarshaAI",
              url: "https://darshaai.com/",
              description:
                "AI loss prevention for physical retail, built on existing CCTV.",
              email: "info@vsaastechnologies.com",
              telephone: "+91-8125291166",
              address: {
                "@type": "PostalAddress",
                streetAddress:
                  "Capital Park, Capital Pk Rd, Ayyappa Society, VIP Hills, Silicon Valley, Madhapur",
                addressLocality: "Hyderabad",
                addressRegion: "Telangana",
                postalCode: "500081",
                addressCountry: "IN",
              },
              areaServed: "IN",
            }),
          }}
        />
      </head>
      <body>
        {children}
        <Script
          src="https://cloud.umami.is/script.js"
          data-website-id={
            process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID ||
            "14e04833-eb07-49e2-a6f2-e5a6f7841057"
          }
          strategy="afterInteractive"
        />
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_ID}');
          `}
        </Script>
      </body>
    </html>
  );
}
