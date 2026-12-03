import type { HomeFAQItem as HomeFAQItemType } from "@/types/home";

interface FAQItemProps {
  item: HomeFAQItemType;
}

export default function FAQItem({ item }: FAQItemProps) {
  return (
    <details className="group rounded-2xl border border-navy-200 bg-white open:border-emerald-brand-600/50 open:shadow-[0_12px_28px_-10px_rgba(5,150,105,0.18)]">
      <summary className="flex min-h-15 cursor-pointer list-none items-center justify-between gap-5 rounded-2xl px-5 py-4">
        <span className="font-bold leading-6 text-navy-950 group-hover:text-emerald-brand-700">
          {item.question}
        </span>

        <span
          aria-hidden="true"
          className="grid size-8 shrink-0 place-items-center rounded-full bg-navy-100 text-navy-800 transition duration-200 group-open:rotate-45 group-open:bg-emerald-brand-600 group-open:text-white"
        >
          <PlusIcon />
        </span>
      </summary>

      <div className="px-5 pb-5">
        <p className="border-t border-navy-200 pt-4 text-sm leading-6 text-navy-700">
          {item.answer}
        </p>
      </div>
    </details>
  );
}

function PlusIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="size-5">
      <path
        d="M10 4v12M4 10h12"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}
