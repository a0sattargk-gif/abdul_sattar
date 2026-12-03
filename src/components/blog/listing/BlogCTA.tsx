import Link from "next/link";

export default function BlogCTA() {
  return (
    <section className="relative bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-navy-800 bg-navy-950 px-6 py-10 text-center shadow-[0_30px_70px_-15px_rgba(15,23,42,0.35)] sm:px-10 sm:py-14">
          <div className="relative">
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Need help building your software product?
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-navy-200">
              Let&apos;s discuss the architecture, implementation, and delivery
              plan.
            </p>

            <Link
              href="/contact"
              className="mt-7 inline-flex min-h-12 items-center justify-center rounded-xl bg-emerald-brand-600 px-7 py-3 font-bold text-white shadow-[0_10px_24px_-6px_rgba(5,150,105,0.45)] transition duration-200 hover:-translate-y-0.5 hover:bg-emerald-brand-700"
            >
              Discuss Your Project →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
