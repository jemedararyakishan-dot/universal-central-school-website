import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AlumniSpotlight from "@/components/AlumniSpotlight";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import {
  buildAlumniJsonLd,
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  buildWebPageJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Alumni | Donuru Ananya Reddy, IAS | UCS Mahabubnagar",
  description:
    "Universal Central School alumna Donuru Ananya Reddy, IAS returns to UCS classrooms in Mahabubnagar, Telangana, to interact with young learners.",
  path: "/alumni",
  keywords: [
    "Donuru Ananya Reddy IAS Universal Central School",
    "Universal Central School alumni Mahabubnagar",
  ],
  image: {
    url: "/images/ucs/alumni/alumna-classroom-interaction.webp",
    alt: "Donuru Ananya Reddy, IAS interacting with students at Universal Central School, Mahabubnagar",
  },
});

export default function AlumniPage() {
  return (
    <div className="overflow-hidden bg-[var(--ucs-bg-page)] text-[var(--ucs-text-primary)] transition-colors duration-300">
      <JsonLd
        data={[
          buildWebPageJsonLd({
            type: "WebPage",
            name: "Alumni & Legacy — Donuru Ananya Reddy, IAS | Universal Central School",
            description:
              "Alumni story of Donuru Ananya Reddy, IAS visiting classrooms at Universal Central School in Mahabubnagar.",
            path: "/alumni",
            image: "/images/ucs/alumni/alumna-classroom-interaction.webp",
          }),
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Alumni & Legacy", path: "/alumni" },
          ]),
          buildAlumniJsonLd(),
        ]}
      />
      <Navbar />

      <main id="main-content">

      {/* =========================================================
          HERO — ALUMNI & LEGACY
      ========================================================= */}
      <section className="relative overflow-hidden bg-[var(--ucs-bg-hero)] pt-24 sm:pt-32 pb-12 sm:pb-16 transition-colors duration-300">
        <div className="pointer-events-none absolute -left-40 top-16 h-[320px] sm:h-[460px] w-[320px] sm:w-[460px] rounded-full bg-[var(--ucs-glow-blue)] blur-[100px] sm:blur-[120px]" />
        <div className="pointer-events-none absolute -right-40 bottom-0 h-[360px] sm:h-[520px] w-[360px] sm:w-[520px] rounded-full bg-[var(--ucs-glow-gold)] blur-[120px] sm:blur-[140px]" />

        <div
          className="pointer-events-none absolute inset-0 opacity-[var(--ucs-grid-opacity)]"
          style={{
            backgroundImage:
              "linear-gradient(var(--ucs-grid-color) 1px, transparent 1px), linear-gradient(90deg, var(--ucs-grid-color) 1px, transparent 1px)",
            backgroundSize: "70px 70px",
          }}
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Alumni & Legacy" },
              ]}
            />
            <div className="mb-5 sm:mb-6 inline-flex items-center gap-2.5 rounded-full border border-[var(--ucs-gold-badge-border)] bg-[var(--ucs-gold-badge-bg)] px-3.5 sm:px-4 py-1.5 sm:py-2 shadow-sm backdrop-blur-md">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[var(--ucs-green)]" />
              <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[var(--ucs-gold-text-contrast)]">
                UCS Alumni &amp; Legacy
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[5rem] font-semibold leading-[1] sm:leading-[0.95] tracking-[-0.05em] text-[var(--ucs-text-primary)]">
              <span className="mb-4 block text-base sm:text-lg md:text-xl font-semibold tracking-normal leading-snug text-[var(--ucs-text-secondary)]">
                UCS Mahabubnagar Alumni
              </span>
              Foundations that
              <br />
              <span className="bg-gradient-to-r from-[var(--ucs-heading-gradient-from)] via-[var(--ucs-heading-gradient-via)] to-[var(--ucs-heading-gradient-to)] bg-clip-text text-transparent">
                inspire futures.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-sm sm:text-base md:text-lg leading-6 sm:leading-8 text-[var(--ucs-text-secondary)]">
              Since 1994, Universal Central School has nurtured young learners
              in Mahabubnagar with strong academic habits, curiosity, and
              character. Welcoming past students back to our classrooms reminds
              every child of what dedicated early learning makes possible.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/about"
                className="inline-flex items-center justify-center rounded-full border border-[var(--ucs-border)] bg-[var(--ucs-bg-card)] px-6 py-3 text-xs sm:text-sm font-semibold text-[var(--ucs-text-primary)] shadow-sm transition hover:border-[var(--ucs-gold)]"
              >
                Explore Our Heritage →
              </Link>
              <Link
                href="/"
                className="inline-flex items-center justify-center rounded-full border border-[var(--ucs-gold-badge-border)] bg-[var(--ucs-gold-badge-bg)] px-6 py-3 text-xs sm:text-sm font-semibold text-[var(--ucs-gold-text-contrast)] transition hover:bg-[#D4A853] hover:text-[#0B1733]"
              >
                ← Back to Home
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          FULL ALUMNI SPOTLIGHT (WITH INTERACTION VIDEO & PHOTOS)
      ========================================================= */}
      <AlumniSpotlight id="story" sectionClassName="bg-[var(--ucs-bg-page)]" />

      {/* =========================================================
          CLOSING NOTE / ADMISSIONS CTA
      ========================================================= */}
      <section className="bg-[var(--ucs-admissions-outer-bg)] px-4 sm:px-6 md:px-8 py-16 sm:py-20 transition-colors duration-300">
        <div className="mx-auto max-w-7xl">
          <div className="relative overflow-hidden rounded-[2rem] sm:rounded-[2.5rem] border border-[#D4A853]/30 bg-gradient-to-br from-[#0B1B3D] via-[#0D214D] to-[#071228] p-6 sm:p-10 md:p-14 shadow-2xl">
            <div className="relative z-10 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#DFB76C]">
                  Admissions · Nursery to Grade VII
                </p>
                <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-white leading-tight">
                  Begin your child&apos;s
                  <br />
                  journey at UCS.
                </h2>
                <p className="mt-4 max-w-xl text-sm sm:text-base text-white/70">
                  Connect with Universal Central School to learn more about our
                  classrooms, teachers, and admissions process.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto">
                <Link
                  href="/admissions"
                  className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#D4A853] via-[#DFB76C] to-[#C59B3F] px-6 sm:px-8 py-3.5 text-xs sm:text-sm font-bold text-[#0B1733] shadow-[0_10px_30px_rgba(212,168,83,0.35)] transition duration-300 hover:-translate-y-0.5 text-center"
                >
                  Admissions Enquiry →
                </Link>
                <Link
                  href="/student-life"
                  className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-6 sm:px-8 py-3.5 text-xs sm:text-sm font-semibold text-white backdrop-blur-md transition duration-300 hover:-translate-y-0.5 hover:border-[#D4A853]/40 text-center"
                >
                  Explore Student Life
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      </main>

      <Footer />
    </div>
  );
}
