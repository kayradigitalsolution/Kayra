import type { Metadata, Viewport } from "next";
import "@fontsource-variable/unbounded";
import "@fontsource-variable/manrope";
import "./globals.css";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Kayra Digital Solution — Creative Digital Growth Agency",
    template: "%s — Kayra Digital Solution",
  },
  description: site.description,
  applicationName: site.name,
  openGraph: {
    type: "website",
    siteName: site.name,
    title: "Kayra Digital Solution — Creative Digital Growth Agency",
    description: site.description,
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#101D3A",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Hide reveal targets before hydration only when motion is allowed and JS runs. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('motion-ok');setTimeout(function(){document.documentElement.classList.add('reveal-failsafe')},4500)}`,
          }}
        />
        <noscript>
          <style>{`html.motion-ok [data-reveal]{visibility:visible!important}`}</style>
        </noscript>
      </head>
      <body>{children}</body>
    </html>
  );
}
