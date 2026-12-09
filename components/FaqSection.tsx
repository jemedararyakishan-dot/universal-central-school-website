import type { FAQItem } from "@/lib/seo";

interface FaqSectionProps {
  id?: string;
  eyebrow: string;
  title: string;
  titleAccent: string;
  intro: string;
  faqs: FAQItem[];
  sectionClassName?: string;
}

export default function FaqSection({
  id = "faq",
  eyebrow,
  title,
  titleAccent,
  intro,
  faqs,
  sectionClassName = "bg-[var(--ucs-bg-page)]",
}: FaqSectionProps) {
  return (
    <section
      id={id}
      className={`relative ${sectionClassName} px-4 sm:px-6 md:px-8 py-16 sm:py-20 md:py-24 transition-colors duration-300`}
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--ucs-gold-text)]">
            {eyebrow}
          </p>
          <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.04em] text-[var(--ucs-text-primary)]">
            {title}{" "}
            <span className="text-[var(--ucs-heading-gradient-via)]">{titleAccent}</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-[var(--ucs-text-secondary)]">
            {intro}
          </p>
        </div>

        <div className="mt-10 sm:mt-12 grid gap-4 sm:gap-5 md:grid-cols-2">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              open
              className="group rounded-[1.5rem] sm:rounded-[1.75rem] border border-[var(--ucs-border)] bg-[var(--ucs-bg-card)] p-5 sm:p-7 shadow-sm transition duration-300 hover:border-[var(--ucs-gold)]"
            >
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-base sm:text-lg font-semibold text-[var(--ucs-text-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ucs-gold)] rounded-lg">
                <span>{faq.question}</span>
                <span
                  aria-hidden="true"
                  className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[var(--ucs-gold-badge-border)] bg-[var(--ucs-gold-badge-bg)] text-xs font-bold text-[var(--ucs-gold-text)] transition-transform duration-200 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[var(--ucs-text-secondary)]">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
