import type { Metadata } from "next";
import AdminApp from "@/components/admin/AdminApp";
import "./admin.css";

export const metadata: Metadata = {
  title: { absolute: "Admin · AerisQ" },
  robots: { index: false, follow: false },
};

/** New staff admin (10 Dec 2026). The old one stays at /admin.html until this covers everything. */
export default function AdminPage() {
  return <AdminApp />;
}
