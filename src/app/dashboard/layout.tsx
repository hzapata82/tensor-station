import type { Metadata } from "next";
import Sidebar from "@/components/layout/Sidebar";
import { requireBusiness } from "@/lib/session";

export const metadata: Metadata = { robots: { index: false } };

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const business = await requireBusiness();
  return (
    <>
      <Sidebar businessName={business.name} />
      <main className="main-content">{children}</main>
    </>
  );
}
