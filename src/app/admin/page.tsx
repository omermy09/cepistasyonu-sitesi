import type { Metadata } from "next";
import AdminPanel from "@/components/AdminPanel";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return (
    <main id="icerik" className="container-x py-10 sm:py-14">
      <AdminPanel />
    </main>
  );
}
