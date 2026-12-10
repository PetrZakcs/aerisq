import type { Metadata } from "next";
import PortalApp from "@/components/portal/PortalApp";
import "../admin/admin.css";
import "./portal.css";

export const metadata: Metadata = {
  title: { absolute: "Klientský portál · AerisQ" },
  robots: { index: false, follow: false },
};

/** New client portal (10 Dec 2026). The old one stays at /portal.html until this one is approved. */
export default function PortalPage() {
  return <PortalApp />;
}
