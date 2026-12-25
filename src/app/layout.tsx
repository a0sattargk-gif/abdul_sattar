import type { Metadata } from "next";
import Script from "next/script";
import type { ReactNode } from "react";

import Footer from "@/components/layout/footer/Footer";
import Navbar from "@/components/layout/navbar/Navbar";
import JsonLdScript from "@/components/shared/JsonLdScript";
import { buildRootJsonLd } from "@/lib/seo/jsonLd";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ||
      process.env.APP_URL ||
      "https://sattarwebstudio.com"
  ),
  title: {
    default: "Sattar Web Studio",
    template: "%s | Sattar Web Studio",
  },
  description:
    "Full-cycle software engineering agency building scalable web platforms, Shopify & WordPress solutions, mobile apps, and cloud systems.",
};

interface RootLayoutProps {
  children: ReactNode;
}

function getGtmConfig(rawUrl: string | undefined) {
  if (!rawUrl) return null;

  try {
    const parsed = new URL(rawUrl.trim());
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return null;
    }

    const containerId = parsed.searchParams.get("id");
    const dataLayerName = parsed.searchParams.get("l") || "dataLayer";

    let noscriptUrl: string | null = null;
    if (
      containerId &&
      /^GTM-[A-Z0-9]+$/i.test(containerId) &&
      parsed.pathname.endsWith("/gtm.js")
    ) {
      const ns = new URL(parsed.toString());
      ns.pathname = ns.pathname.replace(/\/gtm\.js$/, "/ns.html");
      noscriptUrl = ns.toString();
    }

    return {
      scriptUrl: parsed.toString(),
      noscriptUrl,
      dataLayerName,
    };
  } catch {
    return null;
  }
}

export default function RootLayout({ children }: Readonly<RootLayoutProps>) {
  const gtm = getGtmConfig(process.env.GTM_URL);

  return (
    <html lang="en">
      <body className="relative min-h-screen overflow-x-hidden bg-white text-navy-900 antialiased selection:bg-emerald-brand-200 selection:text-navy-950">
        {gtm?.noscriptUrl ? (
          <noscript>
            <iframe
              src={gtm.noscriptUrl}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
              title="Google Tag Manager"
            />
          </noscript>
        ) : null}
        {gtm ? (
          <Script id="google-tag-manager" strategy="afterInteractive">
            {`
              (function(w,d,l,u){
                w[l]=w[l]||[];
                w[l].push({'gtm.start': new Date().getTime(), event: 'gtm.js'});
                var j=d.createElement('script');
                j.async=true;
                j.src=u;
                d.head.appendChild(j);
              })(window,document,${JSON.stringify(gtm.dataLayerName)},${JSON.stringify(gtm.scriptUrl)});
            `}
          </Script>
        ) : null}
        <JsonLdScript data={buildRootJsonLd()} />
        <a
          href="#main-content"
          className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-lg bg-navy-950 px-4 py-3 font-bold text-white transition-transform focus:translate-y-0 shadow-lg"
        >
          Skip to main content
        </a>

        <div className="relative z-10 flex min-h-screen flex-col">
          <Navbar />

          <main id="main-content" className="flex-1">{children}</main>

          <Footer />
        </div>
      </body>
    </html>
  );
}
