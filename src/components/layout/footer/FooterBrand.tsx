import Image from "next/image";
import Link from "next/link";

export default function FooterBrand() {
  return (
    <div className="max-w-sm">
      <Link
        href="/"
        aria-label="Sattar Web Studio home"
        className="group inline-flex flex-col items-start gap-3 rounded-xl transition-opacity duration-200 hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-brand-600"
      >
        <Image
          src="/images/sattar-logo-dark.webp"
          alt="Sattar Web Studio Logo"
          width={1484}
          height={308}
          className="h-auto w-[270px] max-w-full sm:w-[320px]"
        />

        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-navy-300">
          Software Engineering Agency
        </span>
      </Link>

      <p className="mt-4 text-sm leading-7 text-navy-200">
        Engineering scalable web platforms, Shopify &amp; WordPress experiences,
        backend APIs, and resilient cloud products for ambitious brands.
      </p>
    </div>
  );
}
