const SITE_URL = "https://darshaai.com";

export const ORGANIZATION = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "DarshaAI",
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/darsha-logo.png`,
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "customer service",
      telephone: "+91 8125291166",
      email: "info@vsaastechnologies.com",
      areaServed: "IN",
      availableLanguage: ["en", "hi"],
    },
  ],
};

export const WEBSITE = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "DarshaAI",
  url: `${SITE_URL}/`,
  publisher: {
    "@type": "Organization",
    name: "DarshaAI",
  },
};

export const SOFTWARE_APPLICATION = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "DarshaAI",
  applicationCategory: "BusinessApplication",
  description:
    "Turn your existing security cameras into intelligent eyes. Darsha AI detects suspicious activities, identifies potential losses and sends real-time video alerts directly to your phone — helping your team act before it's too late.",
  operatingSystem: "Web, Edge, IP CCTV / RTSP / ONVIF",
  url: `${SITE_URL}/`,
};

/* Visible FAQ answers, copied exactly from app/HomePageClient.jsx */
export const FAQ_ITEMS = [
  {
    question: "Do I need new cameras?",
    answer:
      "No. DarshaAI connects to existing IP cameras and recorders. Image quality and angle affect accuracy, and we check them during setup.",
  },
  {
    question: "How accurate is detection?",
    answer:
      "Our target is 90%+ for theft and behaviour patterns, measured per store during the pilot and tuned from your feedback.",
  },
  {
    question: "Will I get video proof?",
    answer:
      "Yes. Each alert carries a short clip with time, camera and location.",
  },
  {
    question: "Does it work offline?",
    answer:
      "Yes. Processing runs on site and syncs to the cloud when the connection returns.",
  },
  {
    question: "Can I manage all stores from one place?",
    answer: "Yes. One dashboard with role-based access across branches.",
  },
  {
    question: "What can it detect?",
    answer:
      "Pocketing and bag concealment, billing gaps, intrusions, queues, idle zones, table status, hygiene and service delays.",
  },
  {
    question: "How fast can we go live?",
    answer: "Typically days per store, since there is nothing to replace.",
  },
  {
    question: "Is my footage secure?",
    answer:
      "Yes. Access is role-based, and video stays on your network unless you opt into cloud sync.",
  },
];

export const FAQ_PAGE = faqPage(FAQ_ITEMS);

export function faqPage(items) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(({ q, a, question, answer }) => ({
      "@type": "Question",
      name: q || question,
      acceptedAnswer: {
        "@type": "Answer",
        text: a || answer,
      },
    })),
  };
}

export function breadcrumbList(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: new URL(item.path, SITE_URL).toString(),
    })),
  };
}
