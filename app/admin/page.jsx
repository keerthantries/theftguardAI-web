import DashboardClient from "./DashboardClient";
import JsonLd from "../../components/JsonLd";
import { buildMetadata } from "../_lib/metadata";
import { breadcrumbList } from "../_lib/schema";

const BREADCRUMB = breadcrumbList([
  { name: "Home", path: "/" },
  { name: "Admin", path: "/admin/" },
]);

export function generateMetadata() {
  return buildMetadata({
    title: "Operations Dashboard & Lead Overview Console | DarshaAI",
    description:
      "Monitor retail CCTV AI pilot requests, active pricing plans, and incoming store leads from the centralized internal operations console for DarshaAI.",
    path: "/admin/",
    noIndex: true,
  });
}

export default function AdminDashboardPage() {
  return (
    <>
      <JsonLd data={BREADCRUMB} />
      <DashboardClient />
    </>
  );
}
