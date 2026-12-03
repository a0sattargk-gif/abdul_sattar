import Image from "next/image";
import Link from "next/link";
import { createMailtoLink, PRIMARY_CONTACT_EMAIL } from "@/constants/email";

interface BlogAuthorBioProps {
  authorName?: string | null;
}

export default function BlogAuthorBio({
  authorName = "Sattar Web Studio Editorial",
}: BlogAuthorBioProps) {
  const name = authorName || "Sattar Web Studio Editorial";

  return (
    <aside
      aria-labelledby="author-bio-heading"
      className="mt-14 overflow-hidden rounded-3xl border border-navy-200 bg-navy-50/80 p-6 shadow-sm sm:p-8"
    >
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
        <div className="relative flex h-20 w-20 flex-shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-emerald-brand-500/40 bg-navy-950 p-3 shadow-md">
          <Image
            src="/images/logo-mark.png"
            alt={`${name} - Sattar Web Studio`}
            width={64}
            height={28}
            className="h-auto w-full object-contain"
          />
        </div>

        <div className="flex-1 text-center sm:text-left">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-brand-700">
                Published by
              </p>
              <h3
                id="author-bio-heading"
                className="text-xl font-extrabold text-navy-950"
              >
                {name}
              </h3>
            </div>

            <div className="flex items-center justify-center sm:justify-start gap-3">
              <Link
                href="/about"
                className="text-xs font-bold text-navy-800 hover:text-emerald-brand-700 underline underline-offset-4 transition"
              >
                About Our Studio
              </Link>
              <span aria-hidden="true" className="text-navy-400">
                •
              </span>
              <a
                href={createMailtoLink(PRIMARY_CONTACT_EMAIL, "Blog Inquiry")}
                className="text-xs font-bold text-navy-800 hover:text-emerald-brand-700 underline underline-offset-4 transition"
              >
                Email
              </a>
              <span aria-hidden="true" className="text-navy-400">
                •
              </span>
              <Link
                href="/contact"
                className="text-xs font-bold text-emerald-brand-700 hover:text-emerald-brand-800 underline underline-offset-4 transition"
              >
                Get in Touch
              </Link>
            </div>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-navy-700">
            Written by the engineering team at{" "}
            <strong className="font-semibold text-navy-950">
              Sattar Web Studio
            </strong>
            . Specializing in high-performance web applications, Shopify &amp; WordPress
            architecture, robust backend systems, and scalable cloud infrastructure.
          </p>
        </div>
      </div>
    </aside>
  );
}

