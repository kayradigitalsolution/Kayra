import { Sidebar } from "@/components/admin/Sidebar";
import { requireAdmin } from "@/lib/admin/auth";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const { supabase, email } = await requireAdmin();
  const { count } = await supabase.from("inquiries").select("id", { count: "exact", head: true }).eq("status", "new");
  return (
    <div className="lg:pl-[264px]">
      <Sidebar email={email} newInquiries={count ?? 0} />
      <main id="main" className="mx-auto max-w-[1400px] px-4 py-8 md:px-8 md:py-10">
        {children}
      </main>
    </div>
  );
}
