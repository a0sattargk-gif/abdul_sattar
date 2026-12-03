import type { RichTextField } from "@prismicio/client";

import PortfolioRichText from "@/components/prismic/PortfolioRichText";

interface CaseStudyTextSectionProps {
  heading: string | null;
  content: RichTextField;
  background?: "white" | "gray" | "dark";
}

function getEyebrow(heading: string | null, background: string) {
  if (!heading) {
    return background === "dark" ? "Technical Architecture" : "Deep Dive";
  }

  const lower = heading.toLowerCase();
  if (lower.includes("challenge") || lower.includes("problem")) {
    return "The Challenge & Constraints";
  }
  if (lower.includes("architect") || lower.includes("system")) {
    return "Technical Architecture";
  }
  if (lower.includes("solution") || lower.includes("approach")) {
    return "Implementation & Solution";
  }
  if (lower.includes("process") || lower.includes("workflow")) {
    return "Engineering Workflow";
  }

  return background === "dark" ? "Deep Dive" : "Case Study Overview";
}

export default function CaseStudyTextSection({
  heading,
  content,
  background = "white",
}: CaseStudyTextSectionProps) {
  const isDark = background === "dark";
  const eyebrow = getEyebrow(heading, background);

  const sectionClasses = {
    white: "border-b border-navy-200 bg-white text-navy-800",
    gray: "border-b border-navy-200 bg-navy-50/70 text-navy-800",
    dark: "border-y border-navy-800 bg-navy-950 text-white relative overflow-hidden",
  };

  return (
    <section
      className={[
        sectionClasses[background],
        "py-16 sm:py-20 lg:py-24",
      ].join(" ")}
    >
      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <p className={`text-xs font-bold uppercase tracking-[0.18em] ${isDark ? "text-navy-300" : "text-emerald-brand-700"}`}>
          {eyebrow}
        </p>

        {heading && (
          <h2 className={`mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-4xl ${isDark ? "text-white" : "text-navy-950"}`}>
            {heading}
          </h2>
        )}

        <span
          aria-hidden="true"
          className="mt-4 block h-1 w-12 rounded-full bg-emerald-brand-600"
        />

        <div className="mt-8">
          <PortfolioRichText
            field={content}
            dark={isDark}
            className={isDark ? "leading-relaxed text-navy-200" : "leading-relaxed text-navy-800"}
          />
        </div>
      </div>
    </section>
  );
}
