import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import {
  BRANCHES,
  BRANCH_HOURS,
  SCHOOL_EMAIL,
  buildBranchSchoolJsonLd,
  buildBreadcrumbJsonLd,
  buildWebPageJsonLd,
  getBranchMapsPlaceUrl,
  type Branch,
} from "@/lib/seo";

interface BranchPageProps {
  branch: Branch;
  /** Short place name used in headings, e.g. "Mettugadda". */
  placeName: string;
  /** Fuller name for the H1 and page name, e.g. "Sri Rama Krishna Colony, Yenugonda". Defaults to placeName. */
  headingName?: string;
  /** Page meta description (reused for WebPage JSON-LD). */
  description: string;
}

const FACILITIES = [
  "Science laboratory with anatomical and botanical models",
  "Computer laboratory",
  "School library",
  "Playground and morning assembly courtyard",
  "Round-the-clock CCTV surveillance",
  "School transport across Mahabubnagar",
] as const;

export default function BranchPage({ branch, placeName, headingName, description }: BranchPageProps) {
  const heading = headingName ?? placeName;
  const telHref = `tel:${branch.telephone.replace(/-/g, "")}`;
  const otherBranch = BRANCHES.find((b) => b.id !== branch.id)!;
  const pageTitle = `Universal Central School ${heading} — CBSE School in Mahabubnagar`;

  return (
    <div className="overflow-hidden bg-[var(--ucs-bg-page)] text-[var(--ucs-text-primary)] transition-colors duration-300">
      <JsonLd
        data={[
          buildWebPageJsonLd({
            type: "WebPage",
            name: pageTitle,
            description,
            path: branch.pagePath,
            image: "/school.png",
          }),
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Contact Us", path: "/contact" },
            { name: `${placeName} Branch`, path: branch.pagePath },
          ]),
          buildBranchSchoolJsonLd(branch),
        ]}
      />
      <Navbar />

      <main id="main-content">
        {/* HERO */}
        <section className="relative overflow-hidden bg-[var(--ucs-bg-hero)] pt-24 sm:pt-32 pb-12 sm:pb-16 transition-colors duration-300">
          <div className="pointer-events-none absolute -left-40 top-16 h-[320px] sm:h-[460px] w-[320px] sm:w-[460px] rounded-full bg-[var(--ucs-glow-blue)] blur-[100px] sm:blur-[120px]" />
          <div className="pointer-events-none absolute -right-40 bottom-0 h-[360px] sm:h-[520px] w-[360px] sm:w-[520px] rounded-full bg-[var(--ucs-glow-gold)] blur-[120px] sm:blur-[140px]" />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <Breadcrumbs
                items={[
                  { label: "Home", href: "/" },
                  { label: "Contact Us", href: "/contact" },
                  { label: `${placeName} Branch` },
                ]}
              />
              <div className="mb-5 sm:mb-6 inline-flex items-center gap-2.5 rounded-full border border-[var(--ucs-gold-badge-border)] bg-[var(--ucs-gold-badge-bg)] px-3.5 sm:px-4 py-1.5 sm:py-2 shadow-sm backdrop-blur-md">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[var(--ucs-green)]" />
                <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[var(--ucs-gold-text-contrast)]">
                  Campus · {placeName}, Mahabubnagar
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold leading-[1.1] tracking-[-0.04em] text-[var(--ucs-text-primary)]">
                Universal Central School {heading}{" "}
                <span className="block mt-2 bg-gradient-to-r from-[var(--ucs-heading-gradient-from)] via-[var(--ucs-heading-gradient-via)] to-[var(--ucs-heading-gradient-to)] bg-clip-text text-transparent">
                  — CBSE School in Mahabubnagar
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-sm sm:text-base md:text-lg leading-6 sm:leading-8 text-[var(--ucs-text-secondary)]">
                Looking for a school near {placeName}? The {heading} campus of
                Universal Central School offers CBSE education from Nursery to
                Class 7 in English medium, with Hindi and Telugu, and school
                transport across Mahabubnagar. Serving families in Mahabubnagar
                since 1994.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={telHref}
                  className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#D4A853] via-[#DFB76C] to-[#C59B3F] px-6 sm:px-8 py-3 text-xs sm:text-sm font-bold text-[#0B1733] shadow-[0_10px_30px_rgba(212,168,83,0.35)] transition duration-300 hover:-translate-y-0.5"
                >
                  Call {branch.displayPhone}
                </a>
                <Link
                  href="/admissions"
                  className="inline-flex items-center justify-center rounded-full border border-[var(--ucs-border)] bg-[var(--ucs-bg-card)] px-6 py-3 text-xs sm:text-sm font-semibold text-[var(--ucs-text-primary)] shadow-sm transition hover:border-[var(--ucs-gold)]"
                >
                  Admissions Enquiry →
                </Link>
                <a
                  href={getBranchMapsPlaceUrl(branch)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-[var(--ucs-gold-badge-border)] bg-[var(--ucs-gold-badge-bg)] px-6 py-3 text-xs sm:text-sm font-semibold text-[var(--ucs-gold-text-contrast)] transition hover:bg-[#D4A853] hover:text-[#0B1733]"
                >
                  Open in Google Maps ↗
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* DETAILS */}
        <section className="bg-[var(--ucs-bg-page)] px-4 sm:px-6 md:px-8 py-16 sm:py-20 transition-colors duration-300">
          <div className="mx-auto max-w-7xl grid gap-6 lg:grid-cols-3">
            {/* Address & contact */}
            <div className="rounded-[2rem] border border-[var(--ucs-border)] bg-[var(--ucs-bg-card)] p-6 sm:p-8 shadow-sm">
              <h2 className="text-2xl font-semibold text-[var(--ucs-text-primary)]">
                Address &amp; Contact
              </h2>
              <address className="mt-4 not-italic text-sm leading-relaxed text-[var(--ucs-text-secondary)]">
                Universal Central School — {branch.shortName}
                <br />
                {branch.fullAddress}
              </address>
              <div className="mt-5 space-y-2 text-sm">
                <p>
                  <span className="text-[var(--ucs-text-muted)]">Phone: </span>
                  <a href={telHref} className="font-medium text-[var(--ucs-gold-text)] hover:underline">
                    {branch.displayPhone}
                  </a>
                </p>
                <p>
                  <span className="text-[var(--ucs-text-muted)]">Email: </span>
                  <a href={`mailto:${SCHOOL_EMAIL}`} className="font-medium text-[var(--ucs-gold-text)] hover:underline break-all">
                    {SCHOOL_EMAIL}
                  </a>
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-2.5">
                <a
                  href={branch.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#D4A853] via-[#DFB76C] to-[#C59B3F] px-4 py-2.5 text-xs font-bold text-[#060E20]"
                >
                  Get Directions ↗
                </a>
                <a
                  href={telHref}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--ucs-border)] px-4 py-2.5 text-xs font-semibold text-[var(--ucs-text-primary)] hover:border-[var(--ucs-gold)]"
                >
                  Call Now
                </a>
              </div>
            </div>

            {/* Hours */}
            <div className="rounded-[2rem] border border-[var(--ucs-border)] bg-[var(--ucs-bg-card)] p-6 sm:p-8 shadow-sm">
              <h2 className="text-2xl font-semibold text-[var(--ucs-text-primary)]">Office Hours</h2>
              <dl className="mt-4 space-y-3 text-sm">
                {BRANCH_HOURS.map((h) => (
                  <div key={h.label} className="flex justify-between gap-4 border-b border-[var(--ucs-border-subtle)] pb-3">
                    <dt className="text-[var(--ucs-text-secondary)]">{h.label}</dt>
                    <dd className="font-medium text-[var(--ucs-text-primary)]">{h.time}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-xs text-[var(--ucs-text-muted)]">
                Parents are welcome to visit or call during these hours.
              </p>
            </div>

            {/* Quick facts */}
            <div className="rounded-[2rem] border border-[#D4A853]/30 bg-gradient-to-br from-[#0B1B3D] via-[#0D214D] to-[#071228] p-6 sm:p-8 text-white shadow-xl">
              <h2 className="text-2xl font-semibold text-white">At a Glance</h2>
              <ul className="mt-4 space-y-2.5 text-sm text-white/80">
                <li>Board: CBSE</li>
                <li>Classes: Nursery, LKG, UKG, Class 1 – Class 7</li>
                <li>Medium: English, with Hindi and Telugu</li>
                <li>Established: 1994</li>
              </ul>
            </div>
          </div>
        </section>

        {/* ABOUT THE CAMPUS */}
        <section className="bg-[var(--ucs-bg-section-alt)] px-4 sm:px-6 md:px-8 py-16 sm:py-20 transition-colors duration-300">
          <div className="mx-auto max-w-7xl grid gap-10 lg:grid-cols-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--ucs-gold-text)]">
                About the {placeName} campus
              </p>
              <h2 className="mt-4 text-3xl sm:text-4xl font-semibold tracking-[-0.04em] text-[var(--ucs-text-primary)]">
                Nursery to Class 7 in {placeName}, Mahabubnagar
              </h2>
              <p className="mt-5 text-sm sm:text-base leading-7 text-[var(--ucs-text-secondary)]">
                Universal Central School has guided young learners in
                Mahabubnagar since 1994. The {placeName} campus follows the CBSE
                curriculum in English medium, with Hindi and Telugu language
                study, across the Pre-Primary (Nursery, LKG, UKG), Primary
                (Classes 1–5) and Upper Primary (Classes 6–7) wings. Alongside
                academics, students take part in karate, classical and cultural
                dance, sports and cultural events.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-[var(--ucs-text-primary)]">Facilities</h3>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2 text-sm">
                {FACILITIES.map((f) => (
                  <li
                    key={f}
                    className="rounded-xl border border-[var(--ucs-border)] bg-[var(--ucs-bg-card)] px-4 py-3 text-[var(--ucs-text-secondary)]"
                  >
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-[var(--ucs-admissions-outer-bg)] px-4 sm:px-6 md:px-8 py-16 sm:py-20 transition-colors duration-300">
          <div className="mx-auto max-w-7xl">
            <div className="relative overflow-hidden rounded-[2rem] sm:rounded-[2.5rem] border border-[#D4A853]/30 bg-gradient-to-br from-[#0B1B3D] via-[#0D214D] to-[#071228] p-6 sm:p-10 md:p-14 shadow-2xl">
              <div className="relative z-10 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#DFB76C]">
                    Admissions · Nursery to Class 7
                  </p>
                  <h2 className="mt-4 text-3xl sm:text-4xl font-semibold tracking-tight text-white leading-tight">
                    Enquire at the {placeName} campus.
                  </h2>
                  <p className="mt-4 max-w-xl text-sm sm:text-base text-white/70">
                    Call the branch office or send an online enquiry. Also see
                    our{" "}
                    <Link href={otherBranch.pagePath} className="text-[#DFB76C] underline underline-offset-2">
                      {otherBranch.shortName}
                    </Link>{" "}
                    campus.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto">
                  <a
                    href={telHref}
                    className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#D4A853] via-[#DFB76C] to-[#C59B3F] px-6 sm:px-8 py-3.5 text-xs sm:text-sm font-bold text-[#0B1733] shadow-[0_10px_30px_rgba(212,168,83,0.35)] transition duration-300 hover:-translate-y-0.5 text-center"
                  >
                    Call {branch.displayPhone}
                  </a>
                  <Link
                    href="/admissions"
                    className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-6 sm:px-8 py-3.5 text-xs sm:text-sm font-semibold text-white backdrop-blur-md transition duration-300 hover:-translate-y-0.5 hover:border-[#D4A853]/40 text-center"
                  >
                    Online Enquiry →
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
