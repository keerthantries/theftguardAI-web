import "../src/styles/app.css";

export const metadata = {
  title: "VSAAS Surveillance — Intelligent security for existing CCTV",
  description:
    "VSAAS Surveillance turns the CCTV you already own into an AI loss-prevention layer: real-time concealment, billing and queue alerts with evidence clips, sent to your team in seconds.",
  metadataBase: new URL("https://your-domain.com"),
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.svg" },
  openGraph: {
    type: "website",
    siteName: "VSAAS Surveillance",
    title: "VSAAS Surveillance — Intelligent security for existing CCTV",
    description:
      "AI loss prevention for Indian retail. Alerts your staff can act on in seconds, using the cameras you already have.",
    url: "/",
    images: [
      {
        url: "https://res.cloudinary.com/doqbjnliq/image/upload/v1794996001/logo-black_acmx2e.png",
        alt: "VSAAS Surveillance",
      },
    ],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport = { themeColor: "#99000e" };

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=IBM+Plex+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add("js");`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "VSAAS Surveillance",
              url: "https://your-domain.com/",
              logo: "https://res.cloudinary.com/doqbjnliq/image/upload/v1794996001/logo-black_acmx2e.png",
              description:
                "AI loss prevention for physical retail, built on existing CCTV.",
              email: "Shivanid@vsaastechnologies.com",
              telephone: "+91-8142446556",
              address: {
                "@type": "PostalAddress",
                "streetAddress": "Capital Park, Capital Pk Rd, Ayyappa Society, VIP Hills, Silicon Valley, Madhapur",
                "addressLocality": "Hyderabad",
                "addressRegion": "Telangana",
                "postalCode": "500081",
                "addressCountry": "IN"
              },
              areaServed: "IN",
            }),
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
