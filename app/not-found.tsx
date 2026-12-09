import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Page Not Found",
  description:
    "The page you requested could not be found on Universal Central School's official website.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col overflow-hidden bg-[var(--ucs-bg-page)] text-[var(--ucs-text-primary)] transition-colors duration-300">
      <Navbar />

      <main
        id="main-content"
        className="flex-1 flex items-center justify-center px-4 sm:px-6 pt-28 pb-20"
      >
        <div className="mx-auto max-w-2xl rounded-[2rem] border border-[var(--ucs-border)] bg-[var(--ucs-bg-card)] p-8 sm:p-12 text-center shadow-xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--ucs-gold-badge-border)] bg-[var(--ucs-gold-badge-bg)] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--ucs-gold-text-contrast)]">
            404 · Page Not Found
          </span>

          <h1 className="mt-6 text-3xl sm:text-5xl font-semibold tracking-tight text-[var(--ucs-text-primary)]">
            We couldn&apos;t find that page.
          </h1>

          <p className="mt-4 text-sm sm:text-base leading-relaxed text-[var(--ucs-text-secondary)]">
            The link you followed may have moved or been mistyped. Explore Universal Central School&apos;s main pages below.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#D4A853] via-[#DFB76C] to-[#C59B3F] px-6 py-3 text-xs sm:text-sm font-bold text-[#0B1733] shadow-md transition hover:-translate-y-0.5"
            >
              Return to Homepage →
            </Link>
            <Link
              href="/admissions"
              className="inline-flex items-center justify-center rounded-full border border-[var(--ucs-border)] bg-[var(--ucs-bg-page)] px-6 py-3 text-xs sm:text-sm font-semibold text-[var(--ucs-text-primary)] transition hover:border-[var(--ucs-gold)]"
            >
              Admissions
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full border border-[var(--ucs-border)] bg-[var(--ucs-bg-page)] px-6 py-3 text-xs sm:text-sm font-semibold text-[var(--ucs-text-primary)] transition hover:border-[var(--ucs-gold)]"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
