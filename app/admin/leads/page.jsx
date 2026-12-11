import LeadsClient from "./LeadsClient";
import JsonLd from "../../../components/JsonLd";
import { buildMetadata } from "../../_lib/metadata";
import { breadcrumbList } from "../../_lib/schema";

const BREADCRUMB = breadcrumbList([
  { name: "Home", path: "/" },
  { name: "Admin", path: "/admin/" },
  { name: "Leads", path: "/admin/leads/" },
]);

export function generateMetadata() {
  return buildMetadata({
    title: "Lead Management & Retail Pilot Inquiries | DarshaAI",
    description:
      "Review, filter, and update incoming retail CCTV AI demo requests, store pilot inquiries, and customer contact records inside the admin portal at DarshaAI.",
    path: "/admin/leads/",
    noIndex: true,
  });
}

export default function AdminLeadsPage() {
  return (
    <>
      <JsonLd data={BREADCRUMB} />
      <LeadsClient />
    </>
  );
}
