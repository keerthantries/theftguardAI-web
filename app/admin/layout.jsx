import AdminShell from "./AdminShell";

export const metadata = {
  title: "Admin Console — DarshaAI",
  robots: { index: false, follow: false },
  alternates: { canonical: "/admin/" },
};

export default function AdminLayout({ children }) {
  return <AdminShell>{children}</AdminShell>;
}
