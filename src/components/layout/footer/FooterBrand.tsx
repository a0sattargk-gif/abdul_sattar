import Image from "next/image";
import Link from "next/link";

import { FOOTER_PRIMARY_CTA } from "@/constants/footer";

export default function FooterBrand() {
  return (
    <div className="max-w-sm">
      <Link
        href="/"
        aria-label="Sattar Web Studio home"
        className="group inline-flex items-center gap-3.5 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-brand-600"
      >
        <div className="flex h-14 items-center justify-center rounded-xl border border-navy-800 bg-navy-900 px-3.5 py-2 shadow-lg transition-all duration-200 group-hover:border-emerald-brand-600">
          <Image
            src="/images/logo.png"
            alt="Sattar Web Studio Logo"
            width={120}
            height={48}
            className="h-10 w-auto object-contain"
          />
        </div>

        <div className="flex flex-col">
          <span className="text-xl font-extrabold tracking-tight text-white">
            Sattar Web Studio
          </span>
          <span className="text-xs font-semibold text-navy-300">
            Software Engineering Agency
          </span>
        </div>
      </Link>

      <p className="mt-5 text-sm leading-7 text-navy-200">
        Engineering scalable web platforms, Shopify &amp; WordPress experiences,
        backend APIs, and resilient cloud products for ambitious brands.
      </p>

      <Link
        href={FOOTER_PRIMARY_CTA.href}
        className="mt-6 inline-flex min-h-11 items-center justify-center rounded-xl bg-emerald-brand-600 px-5 py-2.5 text-sm font-bold text-white shadow-[0_10px_24px_-6px_rgba(5,150,105,0.45)] transition duration-200 hover:-translate-y-0.5 hover:bg-emerald-brand-700"
      >
        {FOOTER_PRIMARY_CTA.label}
      </Link>
    </div>
  );
}
