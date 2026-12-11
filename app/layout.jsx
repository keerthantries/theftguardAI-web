import Script from "next/script";
import { Inter, IBM_Plex_Mono } from "next/font/google";
import JsonLd from "../components/JsonLd";
import { ORGANIZATION } from "./_lib/schema";
import "../src/styles/app.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-inter",
});

const plex = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-plex",
});

export const metadata = {
  title: "DarshaAI — Intelligent security for existing CCTV",
  description:
    "DarshaAI turns the CCTV you already own into an AI loss-prevention layer: real-time concealment, billing and queue alerts with evidence clips, sent to your team in seconds.",
  keywords: [
    "DarshaAI",
    "AI CCTV analytics",
    "retail loss prevention",
    "theft detection CCTV",
    "AI video surveillance India",
    "shrinkage prevention retail",
    "billing fraud detection",
    "VSaaS Technologies",
  ],
  metadataBase: new URL("https://darshaai.com"),
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: { icon: "/favicon.png" },
  verification: {
    google: "oUebrNWIT4lQSezjMrUY5oRGV0jcbNJ_DWkE-WqQlUY",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "DarshaAI",
    title: "DarshaAI — Intelligent security for existing CCTV",
    description:
      "AI loss prevention for Indian retail. Alerts your staff can act on in seconds, using the cameras you already have.",
    url: "https://darshaai.com/",
    images: [
      {
        url: "/darsha-logo.png",
        alt: "DarshaAI — Intelligent security for existing CCTV",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "DarshaAI — Intelligent security for existing CCTV",
    description:
      "AI loss prevention for Indian retail. Alerts your staff can act on in seconds, using the cameras you already have.",
    images: ["/darsha-logo.png"],
  },
};

export const viewport = { themeColor: "#99000e" };

const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "G-Z5CCQCQDNW";

export default function RootLayout({ children }) {
  return (
    <html
      lang="en-IN"
      className={`js ${inter.variable} ${plex.variable}`}
      suppressHydrationWarning
    >
      <head>
        <noscript>
          <style>{`.rv{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body>
        <JsonLd data={ORGANIZATION} />
        {children}
        <Script
          src="https://cloud.umami.is/script.js"
          data-website-id={
            process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID ||
            "14e04833-eb07-49e2-a6f2-e5a6f7841057"
          }
          strategy="lazyOnload"
        />
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
          strategy="lazyOnload"
        />
        <Script id="google-analytics" strategy="lazyOnload">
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
