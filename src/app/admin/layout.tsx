import type { Metadata } from "next";
import { Suspense } from "react";
import { ToastProvider, FlashToast } from "@/components/admin/Toaster";

export const metadata: Metadata = {
  title: { default: "Admin", template: "%s · Kayra Admin" },
  robots: { index: false, follow: false, nocache: true },
};

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <ToastProvider>
      <Suspense fallback={null}>
        <FlashToast />
      </Suspense>
      <div className="min-h-svh bg-offwhite text-ink">{children}</div>
    </ToastProvider>
  );
}
