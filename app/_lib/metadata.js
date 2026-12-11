const SITE_URL = "https://darshaai.com";
const SITE_NAME = "DarshaAI";
const OG_IMAGE = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "DarshaAI — AI loss prevention for existing CCTV",
};

/**
 * Build consistent Next.js Metadata for every route.
 * @param {object} opts
 * @param {string} opts.title - Unique page title (50-60 chars, keyword first, brand last)
 * @param {string} opts.description - Unique meta description (140-160 chars, keyword first, brand last)
 * @param {string} [opts.path="/"] - Canonical route path (e.g. "/" or "/admin/leads/")
 * @param {boolean} [opts.noIndex=false] - Set true for private/admin routes
 */
export function buildMetadata({
  title,
  description,
  path = "/",
  noIndex = false,
}) {
  const canonicalPath = path.startsWith("/") ? path : `/${path}`;
  const fullUrl = new URL(canonicalPath, SITE_URL).toString();

  return {
    title,
    description,
    alternates: {
      canonical: canonicalPath,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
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
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: SITE_NAME,
      title,
      description,
      url: fullUrl,
      images: [
        {
          ...OG_IMAGE,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE.url],
    },
  };
}
