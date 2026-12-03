import Image from "next/image";
import Link from "next/link";

export default function BlogSidebarCTA() {
  return (
    <div className="rounded-2xl border border-navy-800 bg-navy-950 p-6 text-white shadow-[0_20px_44px_-12px_rgba(15,23,42,0.3)]">
      <div className="flex items-center gap-3">
        <div className="relative flex h-12 w-12 flex-shrink-0 items-center justify-center overflow-hidden rounded-full border border-emerald-brand-500/40 bg-navy-900 p-2">
          <Image
            src="/images/logo-mark.png"
            alt="Sattar Web Studio"
            width={40}
            height={18}
            className="h-auto w-full object-contain"
          />
        </div>
        <div>
          <h4 className="text-sm font-bold text-white">Sattar Web Studio</h4>
          <p className="text-xs text-slate-300">Digital Product Agency</p>
        </div>
      </div>

      <p className="mt-4 text-xs leading-relaxed text-slate-200">
        Need help architecting or scaling a web, mobile, or Shopify product? Our
        team is accepting new client engagements.
      </p>

      <div className="mt-5 space-y-2">
        <Link
          href="/contact"
          className="flex w-full items-center justify-center rounded-xl bg-emerald-brand-600 px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-brand-500"
        >
          Discuss Your Project
        </Link>
        <Link
          href="/services"
          className="flex w-full items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2 text-xs font-semibold text-white transition hover:bg-white/15"
        >
          View Services
        </Link>
      </div>
    </div>
  );
}

