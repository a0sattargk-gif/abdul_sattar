import { parseServiceTechnologies } from "@/services/parseTechnologies";
import type { ServiceDocument } from "../../../prismicio-types";

interface ServiceTechnologiesProps {
  technologies: ServiceDocument["data"]["technologies"];
}

export default function ServiceTechnologies({
  technologies,
}: ServiceTechnologiesProps) {
  const parsedTechnologies = parseServiceTechnologies(technologies);

  if (parsedTechnologies.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="service-technologies-heading"
      className="border-b border-navy-200 bg-white py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center rounded-full border border-navy-200 bg-navy-50 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.16em] text-navy-950">
            Tech Stack &amp; Ecosystem
          </div>

          <h2
            id="service-technologies-heading"
            className="mt-4 text-2xl font-extrabold tracking-tight text-navy-950 sm:text-3xl lg:text-4xl"
          >
            Engineered with Modern, Production-Grade Tools
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-navy-700 sm:text-base">
            Every technology in this stack is selected for strict type safety,
            predictable maintainability, and optimal Core Web Vitals performance.
          </p>
        </div>

        <ul className="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-2.5 sm:gap-3">
          {parsedTechnologies.map((tech) => (
            <li key={tech} className="max-w-full">
              <span className="inline-flex max-w-full items-center break-words rounded-xl border border-navy-200 bg-navy-50 px-4 py-2 font-mono text-xs font-semibold text-navy-900 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-navy-950 hover:bg-navy-950 hover:text-white sm:text-sm">
                {tech}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
