import { FOOTER_CONTACT_ITEMS } from "@/constants/footer";

export default function FooterContact() {
  return (
    <section aria-labelledby="footer-contact-heading">
      <h2
        id="footer-contact-heading"
        className="text-sm font-bold uppercase tracking-[0.14em] text-white"
      >
        Contact
      </h2>

      <dl className="mt-5 grid gap-3.5">
        {FOOTER_CONTACT_ITEMS.map((contactItem) => (
          <div
            key={contactItem.id}
            className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5"
          >
            <dt className="text-xs font-semibold uppercase tracking-wider text-navy-300">
              {contactItem.label}:
            </dt>

            <dd className="text-sm leading-6 text-white">
              {contactItem.href ? (
                <a
                  href={contactItem.href}
                  className="break-all rounded-md transition-colors duration-200 hover:text-emerald-brand-500 sm:break-normal"
                >
                  {contactItem.value}
                </a>
              ) : (
                contactItem.value
              )}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
