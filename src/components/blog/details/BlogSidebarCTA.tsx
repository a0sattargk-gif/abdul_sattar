import Image from "next/image";
import Link from "next/link";

export default function BlogSidebarCTA() {
  return (
    <div className="rounded-2xl border border-navy-800 bg-navy-950 p-6 text-white shadow-[0_20px_44px_-12px_rgba(15,23,42,0.3)]">
      <div className="flex flex-col items-start gap-2">
        <Image
          src="/images/sattar-logo-dark.webp"
          alt="Sattar Web Studio"
          width={1484}
          height={308}
          className="h-auto w-[180px] max-w-full"
        />
        <p className="text-xs font-medium text-slate-300">
          Digital Product Agency
        </p>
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

