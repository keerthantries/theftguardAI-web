import PlansClient from "./PlansClient";
import JsonLd from "../../../components/JsonLd";
import { buildMetadata } from "../../_lib/metadata";
import { breadcrumbList } from "../../_lib/schema";

const BREADCRUMB = breadcrumbList([
  { name: "Home", path: "/" },
  { name: "Admin", path: "/admin/" },
  { name: "Plans", path: "/admin/plans/" },
]);

export function generateMetadata() {
  return buildMetadata({
    title: "Pricing Plans & Subscription Configuration | DarshaAI",
    description:
      "Create, edit, and organize retail CCTV AI subscription tiers, per-store pricing labels, and feature lists displayed on the public website for DarshaAI.",
    path: "/admin/plans/",
    noIndex: true,
  });
}

export default function AdminPlansPage() {
  return (
    <>
      <JsonLd data={BREADCRUMB} />
      <PlansClient />
    </>
  );
}
