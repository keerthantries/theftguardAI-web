import HomePageClient from "./HomePageClient";
import JsonLd from "../components/JsonLd";
import { buildMetadata } from "./_lib/metadata";
import {
  WEBSITE,
  SOFTWARE_APPLICATION,
  FAQ_PAGE,
} from "./_lib/schema";

export function generateMetadata() {
  return buildMetadata({
    title: "AI CCTV Loss Prevention & Theft Detection | DarshaAI",
    description:
      "Turn existing CCTV into real-time AI theft detection, billing audit, and queue alerts with instant video clips for retail stores across India by DarshaAI.",
    path: "/",
  });
}

export default function HomePage() {
  return (
    <>
      <JsonLd data={WEBSITE} />
      <JsonLd data={SOFTWARE_APPLICATION} />
      <JsonLd data={FAQ_PAGE} />
      <HomePageClient />
    </>
  );
}
