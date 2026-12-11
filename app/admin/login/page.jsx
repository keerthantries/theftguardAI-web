import LoginClient from "./LoginClient";
import JsonLd from "../../../components/JsonLd";
import { buildMetadata } from "../../_lib/metadata";
import { breadcrumbList } from "../../_lib/schema";

const BREADCRUMB = breadcrumbList([
  { name: "Home", path: "/" },
  { name: "Admin", path: "/admin/" },
  { name: "Sign in", path: "/admin/login/" },
]);

export function generateMetadata() {
  return buildMetadata({
    title: "Admin Console Sign In & Team Access Portal | DarshaAI",
    description:
      "Securely sign in to the internal administration portal to manage retail CCTV AI leads, store pilot inquiries, and subscription pricing plans at DarshaAI.",
    path: "/admin/login/",
    noIndex: true,
  });
}

export default function AdminLoginPage() {
  return (
    <>
      <JsonLd data={BREADCRUMB} />
      <LoginClient />
    </>
  );
}
