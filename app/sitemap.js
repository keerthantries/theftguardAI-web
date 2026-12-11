export const dynamic = "force-static";

const BASE_URL = "https://darshaai.com";

const SOLUTION_SLUGS = [
  "retail-theft-detection",
  "cctv-ai-analytics",
  "supermarket-loss-prevention",
  "warehouse-security-ai",
  "pharmacy-shoplifting-prevention",
];

export default function sitemap() {
  const lastModified = new Date();

  return [
    {
      url: `${BASE_URL}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/solutions/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...SOLUTION_SLUGS.map((slug) => ({
      url: `${BASE_URL}/solutions/${slug}/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    })),
  ];
}
