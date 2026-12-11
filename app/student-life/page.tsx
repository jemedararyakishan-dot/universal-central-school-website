import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import FaqSection from "@/components/FaqSection";
import JsonLd from "@/components/JsonLd";
import {
  STUDENT_LIFE_FAQS,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildImageObjectsJsonLd,
  buildPageMetadata,
  buildWebPageJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Student Life, Facilities & Transport | UCS Mahabubnagar",
  description:
    "Library, computer and science labs, karate, dance, sports, CCTV and school transport across Mahabubnagar at Universal Central School.",
  path: "/student-life",
  keywords: [
    "Universal Central School facilities Mahabubnagar",
    "School science lab and computer lab Mahabubnagar",
    "Karate and classical dance school Mahabubnagar",
    "School with transport in Mahabubnagar",
  ],
  image: {
    url: "/activity.jpeg",
    width: 1280,
    height: 720,
    alt: "Students participating in co-curricular activities at Universal Central School, Mahabubnagar",
  },
});

const CO_CURRICULARS = [
  {
    title: "Karate & Self-Discipline",
    tag: "Martial Arts",
    description:
      "Karate training instills self-discipline, mental focus, resilience, and physical fitness. Students learn structured kata routines, building posture, alertness, and confidence.",
    benefits: ["Mental focus & concentration", "Physical balance and agility", "Self-defense & personal discipline"],
  },
  {
    title: "Classical & Cultural Dance",
    tag: "Creative Expression",
    description:
      "Dance forms allow students to explore rhythmic movement, graceful coordination, and Indian cultural heritage. Group rehearsals build teamwork and eliminate stage fear.",
    benefits: ["Rhythmic poise and posture", "Confidence in front of audiences", "Celebration of cultural heritage"],
  },
  {
    title: "Sports & Physical Play",
    tag: "Athletics & Games",
    description:
      "Healthy bodies nurture active minds. Daily physical exercises, assembly drills, team games, and annual athletic meets encourage fair play, stamina, and camaraderie.",
    benefits: ["Motor skill development", "Team spirit & sportsmanship", "Healthy daily energy habits"],
  },
  {
    title: "Cultural Events & Balotsavam",
    tag: "Showcase & Arts",
    description:
      "UCS students regularly participate in regional cultural celebrations, poetry recitations (Padyam Bhavam), Telugu storytelling (Katha Rachana), and group song ensembles.",
    benefits: ["Artistic self-expression", "Language appreciation", "State & district festival participation"],
  },
];

const SCIENCE_LAB_GALLERY = [
  {
    src: "/images/ucs/science-lab-anatomical-model-demonstration.webp",
    title: "Anatomical Model Demonstration",
    alt: "Universal Central School students demonstrating an anatomical excretory system model in the science laboratory",
    aspect: "aspect-[16/9]",
  },
  {
    src: "/images/ucs/science-lab-flower-model-demonstration.webp",
    title: "Flower Structure Model Demonstration",
    alt: "Universal Central School students explaining a flower structure model in the science laboratory",
    aspect: "aspect-[16/9]",
  },
  {
    src: "/images/ucs/science-lab-respiratory-system-demonstration-portrait-alternative.webp",
    title: "Respiratory System Demonstration",
    alt: "Universal Central School students demonstrating a human respiratory system model in the science laboratory",
    aspect: "aspect-[3/4]",
  },
  {
    src: "/images/ucs/science-lab-skeleton-demonstration.webp",
    title: "Human Skeleton Demonstration",
    alt: "Universal Central School students studying and pointing to a human skeleton model in the science laboratory",
    aspect: "aspect-[3/4]",
  },
];

export default function StudentLifePage() {
  return (
    <div className="overflow-hidden bg-[var(--ucs-bg-page)] text-[var(--ucs-text-primary)] transition-colors duration-300">
      <JsonLd
        data={[
          buildWebPageJsonLd({
            type: "WebPage",
            name: "Student Life & Campus Facilities — Universal Central School, Mahabubnagar",
            description:
              "Co-curricular programmes, library, science lab, computer lab, assembly courtyard, and safe campuses in Mahabubnagar.",
            path: "/student-life",
            image: "/activity.jpeg",
          }),
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Student Life", path: "/student-life" },
          ]),
          buildImageObjectsJsonLd([
            {
              src: "/images/ucs/facilities/school-library-students-reading.webp",
              name: "School Library at Universal Central School, Mahabubnagar",
              caption: "Students reading books together around a library table.",
            },
            {
              src: "/images/ucs/computer-lab-students-using-computers.webp",
              name: "Computer Laboratory at Universal Central School, Mahabubnagar",
              caption: "Students using desktop computers during supervised computing sessions.",
            },
            {
              src: "/images/ucs/science-lab-anatomical-model-demonstration.webp",
              name: "Science Laboratory at Universal Central School, Mahabubnagar",
              caption: "Students demonstrating anatomical models in the science laboratory.",
            },
          ]),
          buildFaqJsonLd(STUDENT_LIFE_FAQS),
        ]}
      />
      <Navbar />

      <main id="main-content">

      {/* =========================================================
          HERO — STUDENT LIFE & CAMPUS
      ========================================================= */}
      <section className="relative min-h-[75svh] sm:min-h-[85svh] overflow-hidden bg-[var(--ucs-bg-hero)] pt-24 sm:pt-32 transition-colors duration-300">
        <div className="pointer-events-none absolute -left-40 top-16 h-[350px] sm:h-[500px] w-[350px] sm:w-[500px] rounded-full bg-[var(--ucs-glow-blue)] blur-[100px] sm:blur-[120px]" />
        <div className="pointer-events-none absolute -right-40 bottom-10 h-[400px] sm:h-[600px] w-[400px] sm:w-[600px] rounded-full bg-[var(--ucs-glow-gold)] blur-[120px] sm:blur-[140px]" />

        <div
          className="pointer-events-none absolute inset-0 opacity-[var(--ucs-grid-opacity)]"
          style={{
            backgroundImage:
              "linear-gradient(var(--ucs-grid-color) 1px, transparent 1px), linear-gradient(90deg, var(--ucs-grid-color) 1px, transparent 1px)",
            backgroundSize: "70px 70px",
          }}
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 py-12 sm:py-16 md:py-20 lg:px-8">
          <div className="max-w-3xl">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Student Life" },
              ]}
            />
            <div className="mb-5 sm:mb-6 inline-flex items-center gap-2.5 rounded-full border border-[var(--ucs-gold-badge-border)] bg-[var(--ucs-gold-badge-bg)] px-3.5 sm:px-4 py-1.5 sm:py-2 shadow-sm backdrop-blur-md">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[var(--ucs-green)]" />
              <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[var(--ucs-gold-text-contrast)]">
                Student Life · Campus · Facilities
              </span>
            </div>

            <h1 className="text-4xl xs:text-5xl sm:text-6xl lg:text-[5.5rem] font-semibold leading-[1] sm:leading-[0.95] tracking-[-0.05em] text-[var(--ucs-text-primary)]">
              <span className="mb-4 block text-base sm:text-lg md:text-xl font-semibold tracking-normal leading-snug text-[var(--ucs-text-secondary)]">
                Facilities, Activities &amp; School Transport in Mahabubnagar
              </span>
              More ways
              <br />
              <span className="bg-gradient-to-r from-[var(--ucs-heading-gradient-from)] via-[var(--ucs-heading-gradient-via)] to-[var(--ucs-heading-gradient-to)] bg-clip-text text-transparent">
                to discover & grow.
              </span>
            </h1>

            <p className="mt-6 sm:mt-8 max-w-2xl text-sm sm:text-base md:text-lg leading-6 sm:leading-8 text-[var(--ucs-text-secondary)]">
              A child’s formative education is shaped just as much by movement, expression, and camaraderie as it is by books. Through karate, dance, sports, cultural festivals, and welcoming campus facilities, life at UCS is vibrant and well-rounded — and as a school with transport in Mahabubnagar, getting here is easy too.
            </p>

            <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto">
              <a
                href="#activities"
                className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#D4A853] via-[#DFB76C] to-[#C59B3F] px-6 sm:px-7 py-3 sm:py-3.5 text-xs sm:text-sm font-bold text-[#0B1733] shadow-[0_8px_25px_rgba(212,168,83,0.3)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_35px_rgba(212,168,83,0.45)] text-center"
              >
                Explore Co-Curriculars ↓
              </a>

              <a
                href="#facilities"
                className="inline-flex items-center justify-center rounded-full border border-[var(--ucs-border)] bg-[var(--ucs-bg-card)] px-6 sm:px-7 py-3 sm:py-3.5 text-xs sm:text-sm font-semibold text-[var(--ucs-text-primary)] shadow-sm backdrop-blur-md transition duration-300 hover:-translate-y-0.5 hover:border-[var(--ucs-gold)] text-center"
              >
                Campus Facilities →
              </a>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-20 sm:h-28 bg-gradient-to-t from-[var(--ucs-bg-page)] to-transparent" />
      </section>

      {/* =========================================================
          SECTION 01: CO-CURRICULAR ACTIVITIES (Movement & Arts)
      ========================================================= */}
      <section id="activities" className="relative bg-[var(--ucs-bg-page)] px-4 sm:px-6 md:px-8 py-16 sm:py-20 md:py-28 transition-colors duration-300">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--ucs-gold-text)]">
                01 / Movement & Expression
              </p>
              <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold tracking-[-0.05em] text-[var(--ucs-text-primary)]">
                Building confidence through
                <br />
                <span className="text-[var(--ucs-heading-gradient-via)]">movement and art.</span>
              </h2>
            </div>
            <p className="text-sm sm:text-base leading-relaxed text-[var(--ucs-text-secondary)]">
              Discipline and creativity reinforce each other. Our activity program provides regular weekly instruction in physical fitness, martial discipline, and cultural performing arts.
            </p>
          </div>

          {/* Feature Showcase Banner */}
          <div className="mt-12 sm:mt-16 overflow-hidden rounded-[2rem] sm:rounded-[2.5rem] border-2 border-[var(--ucs-3d-photo-border)] bg-[var(--ucs-3d-photo-frame)] p-2 shadow-xl">
            <div className="relative h-[260px] sm:h-[360px] md:h-[460px] w-full overflow-hidden rounded-[1.65rem] sm:rounded-[2.15rem]">
              <Image
                src="/activity.jpeg"
                alt="Universal Central School students engaged in a school activity"
                fill
                sizes="(max-width: 1024px) 100vw, 85vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#060E20]/85 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 sm:bottom-10 sm:left-10 sm:right-10">
                <span className="rounded-full border border-[#D4A853]/40 bg-[#0B1B3D]/80 px-3.5 py-1 text-[11px] sm:text-xs font-semibold uppercase tracking-widest text-[#DFB76C] backdrop-blur-md">
                  Active Learning Community
                </span>
                <p className="mt-3 text-xl sm:text-3xl font-medium text-white max-w-2xl">
                  Where practice builds poise, and every stage gives children a voice.
                </p>
              </div>
            </div>
          </div>

          {/* Activity Cards Grid */}
          <div className="mt-10 sm:mt-16 grid gap-6 sm:grid-cols-2">
            {CO_CURRICULARS.map((item, i) => (
              <div
                key={item.title}
                className="group relative flex flex-col justify-between rounded-[2rem] border border-[var(--ucs-border)] bg-[var(--ucs-bg-card)] p-6 sm:p-8 shadow-sm transition duration-500 hover:-translate-y-1.5 hover:border-[var(--ucs-gold)] hover:shadow-xl"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex rounded-full border border-[var(--ucs-gold-badge-border)] bg-[var(--ucs-gold-badge-bg)] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[var(--ucs-gold-text)]">
                      {item.tag}
                    </span>
                    <span className="text-xs font-mono text-[var(--ucs-text-subtle)]">0{i + 1}</span>
                  </div>

                  <h3 className="mt-5 text-2xl sm:text-3xl font-semibold text-[var(--ucs-text-primary)]">
                    {item.title}
                  </h3>

                  <p className="mt-3.5 text-xs sm:text-sm leading-relaxed text-[var(--ucs-text-secondary)]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-[var(--ucs-border-subtle)]">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--ucs-text-muted)] mb-2.5">
                    Developmental Benefits
                  </p>
                  <ul className="space-y-1.5">
                    {item.benefits.map((b, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-xs text-[var(--ucs-text-secondary)]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[var(--ucs-gold)]" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {/* Sports & Physical Activities Feature Card */}
          <div
            id="sports"
            className="mt-8 sm:mt-10 overflow-hidden rounded-[2rem] border border-[var(--ucs-border)] bg-[var(--ucs-bg-card)] p-6 sm:p-8 md:p-10 shadow-md transition duration-500 hover:border-[var(--ucs-gold)] hover:shadow-xl"
          >
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <span className="inline-flex rounded-full border border-[var(--ucs-gold-badge-border)] bg-[var(--ucs-gold-badge-bg)] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[var(--ucs-gold-text)]">
                  Play &amp; Coordination
                </span>

                <h3 className="mt-4 text-2xl sm:text-3xl font-semibold text-[var(--ucs-text-primary)]">
                  Sports &amp; Physical Activities
                </h3>

                <p className="mt-3.5 text-xs sm:text-sm md:text-base leading-relaxed text-[var(--ucs-text-secondary)]">
                  Structured outdoor activities and cone-based movement drills help young learners develop physical coordination, agility, balance, and teamwork through active, play-based learning in the school courtyard.
                </p>
              </div>

              <div className="lg:col-span-7">
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[var(--ucs-border)] bg-[var(--ucs-bg-card-depth)]">
                  <Image
                    src="/images/ucs/facilities/sports-ground-cone-coordination-activity.webp"
                    alt="Universal Central School students participating in a cone-based coordination and physical play activity"
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover object-center"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060E20]/75 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4 text-white">
                    <p className="text-xs font-semibold">Outdoor Agility &amp; Coordination</p>
                    <p className="text-[10px] text-white/75">Active play-based physical movement in the school courtyard</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          SECTION 02: CAMPUS & FACILITIES (Practical & Verified)
      ========================================================= */}
      <section id="facilities" className="relative bg-[var(--ucs-bg-section-alt)] px-4 sm:px-6 md:px-8 py-16 sm:py-20 md:py-28 transition-colors duration-300">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--ucs-gold-text)]">
              02 / Campus Environment
            </p>
            <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold tracking-[-0.05em] text-[var(--ucs-text-primary)]">
              Spaces designed for
              <br />
              <span className="text-[var(--ucs-heading-gradient-via)]">safety and growth.</span>
            </h2>
            <p className="mt-5 text-sm sm:text-base text-[var(--ucs-text-secondary)]">
              Our campus infrastructure focuses on providing comfortable, clean, and safe facilities where children can learn and interact with peace of mind.
            </p>
          </div>

          <div className="mt-12 sm:mt-16 grid gap-6 sm:grid-cols-2">
            {/* 1. Flagship Facility: Library */}
            <div className="sm:col-span-2 group relative overflow-hidden rounded-[2rem] border border-[var(--ucs-border)] bg-[var(--ucs-bg-card)] p-6 sm:p-8 md:p-10 shadow-md transition duration-500 hover:border-[var(--ucs-gold)] hover:shadow-xl">
              <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-5">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[var(--ucs-gold-badge-border)] bg-[var(--ucs-gold-badge-bg)] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[var(--ucs-gold-text)]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--ucs-gold)]" />
                    Flagship Facility
                  </span>

                  <h3 className="mt-4 text-2xl sm:text-3xl md:text-4xl font-semibold text-[var(--ucs-text-primary)]">
                    Library
                  </h3>
                  <p className="mt-1 text-xs uppercase tracking-wider text-[var(--ucs-gold-text)]">
                    Reading, Reflection &amp; Quiet Study
                  </p>

                  <p className="mt-4 text-xs sm:text-sm md:text-base leading-relaxed text-[var(--ucs-text-secondary)]">
                    The school library offers a calm, focused environment dedicated to reading and thoughtful study. Designed to nurture early curiosity, comprehension, and independent learning habits, it encourages students to engage deeply with books and ideas beyond daily textbooks.
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-[var(--ucs-border-subtle)] pt-5">
                    <li className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--ucs-text-secondary)]">
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[var(--ucs-gold-badge-bg)] text-[var(--ucs-gold-text)] font-bold text-[10px]">
                        ✓
                      </span>
                      <span>Quiet, structured setting for reading and study</span>
                    </li>
                    <li className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--ucs-text-secondary)]">
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[var(--ucs-gold-badge-bg)] text-[var(--ucs-gold-text)] font-bold text-[10px]">
                        ✓
                      </span>
                      <span>Supports vocabulary, comprehension, and curiosity</span>
                    </li>
                    <li className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--ucs-text-secondary)]">
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[var(--ucs-gold-badge-bg)] text-[var(--ucs-gold-text)] font-bold text-[10px]">
                        ✓
                      </span>
                      <span>Encourages lifelong reading habits from early grades</span>
                    </li>
                  </ul>
                </div>

                <div className="lg:col-span-7">
                  <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[var(--ucs-border)] bg-[var(--ucs-bg-card-depth)]">
                    <Image
                      src="/images/ucs/facilities/school-library-students-reading.webp"
                      alt="Universal Central School students reading books together around a library table"
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-cover object-center transition duration-700 group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060E20]/75 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-4 right-4 text-white">
                      <p className="text-xs font-semibold">School Reading Room</p>
                      <p className="text-[10px] text-white/75">Students engaged in quiet, collaborative reading</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 2. Computer Laboratory */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-[2rem] border border-[var(--ucs-border)] bg-[var(--ucs-bg-card)] p-6 sm:p-8 shadow-md transition duration-500 hover:border-[var(--ucs-gold)] hover:shadow-xl">
              <div>
                <span className="inline-flex rounded-full border border-[var(--ucs-gold-badge-border)] bg-[var(--ucs-gold-badge-bg)] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[var(--ucs-gold-text)]">
                  UCS Facility · Digital Learning
                </span>

                <h3 className="mt-4 text-2xl font-semibold text-[var(--ucs-text-primary)]">
                  Computer Laboratory
                </h3>
                <p className="mt-1 text-xs uppercase tracking-wider text-[var(--ucs-gold-text)]">
                  Practical Digital Foundations
                </p>

                <p className="mt-3.5 text-xs sm:text-sm leading-relaxed text-[var(--ucs-text-secondary)]">
                  A dedicated, teacher-guided computer learning environment where students practice fundamental computing, keyboard skills, logic building, and software literacy.
                </p>
              </div>

              <div className="mt-6 relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[var(--ucs-border)] bg-[var(--ucs-bg-card-depth)]">
                <Image
                  src="/images/ucs/computer-lab-students-using-computers.webp"
                  alt="Universal Central School students actively using desktop computers in the computer laboratory"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-center transition duration-700 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060E20]/75 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 text-white">
                  <p className="text-xs font-semibold">Supervised Computing Sessions</p>
                  <p className="text-[10px] text-white/75">Hands-on digital skills at individual workstations</p>
                </div>
              </div>
            </div>

            {/* 3. Playground & Assembly Courtyard */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-[2rem] border border-[var(--ucs-border)] bg-[var(--ucs-bg-card)] p-6 sm:p-8 shadow-md transition duration-500 hover:border-[var(--ucs-gold)] hover:shadow-xl">
              <div>
                <span className="inline-flex rounded-full border border-[var(--ucs-gold-badge-border)] bg-[var(--ucs-gold-badge-bg)] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[var(--ucs-gold-text)]">
                  UCS Facility · Assembly & Play
                </span>

                <h3 className="mt-4 text-2xl font-semibold text-[var(--ucs-text-primary)]">
                  Playground & Assembly Courtyard
                </h3>
                <p className="mt-1 text-xs uppercase tracking-wider text-[var(--ucs-gold-text)]">
                  Morning Assembly & Outdoor Activity
                </p>

                <p className="mt-3.5 text-xs sm:text-sm leading-relaxed text-[var(--ucs-text-secondary)]">
                  Spacious grounds for daily morning school assembly, physical education drills, sports matches, karate sessions, and active student participation.
                </p>
              </div>

              <div className="mt-6 relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[var(--ucs-border)] bg-[var(--ucs-bg-card-depth)]">
                <Image
                  src="/images/ucs/school-assembly-students-saluting.webp"
                  alt="Universal Central School students saluting during morning assembly in the school courtyard"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-center transition duration-700 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060E20]/75 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 text-white">
                  <p className="text-xs font-semibold">Daily School Assembly</p>
                  <p className="text-[10px] text-white/75">Discipline, unity, and shared morning routines</p>
                </div>
              </div>
            </div>

            {/* 4. Science Laboratory (4 distinct demonstrations) */}
            <div className="sm:col-span-2 group relative overflow-hidden rounded-[2rem] border border-[var(--ucs-border)] bg-[var(--ucs-bg-card)] p-6 sm:p-8 md:p-10 shadow-md transition duration-500 hover:border-[var(--ucs-gold)] hover:shadow-xl">
              <div className="max-w-3xl">
                <span className="inline-flex rounded-full border border-[var(--ucs-gold-badge-border)] bg-[var(--ucs-gold-badge-bg)] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[var(--ucs-gold-text)]">
                  UCS Facility · Practical Exploration
                </span>

                <h3 className="mt-4 text-2xl sm:text-3xl font-semibold text-[var(--ucs-text-primary)]">
                  Science Laboratory
                </h3>
                <p className="mt-1 text-xs uppercase tracking-wider text-[var(--ucs-gold-text)]">
                  Observation & Hands-On Model Demonstrations
                </p>

                <p className="mt-3.5 text-xs sm:text-sm md:text-base leading-relaxed text-[var(--ucs-text-secondary)]">
                  A practical learning space equipped with anatomical models, botanical specimens, charts, and classroom apparatus where students actively examine and explain scientific concepts.
                </p>
              </div>

              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {SCIENCE_LAB_GALLERY.map((photo) => (
                  <div
                    key={photo.src}
                    className="overflow-hidden rounded-2xl border border-[var(--ucs-border)] bg-[var(--ucs-bg-card-depth)]"
                  >
                    <div className={`relative ${photo.aspect} w-full overflow-hidden`}>
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover object-center transition duration-700 hover:scale-105"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060E20]/75 via-transparent to-transparent" />
                      <p className="absolute bottom-3 left-4 right-4 text-xs sm:text-sm font-semibold text-white">
                        {photo.title}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 5. Safe & Secure Campuses */}
            <div className="sm:col-span-2 group relative overflow-hidden rounded-[2rem] border border-[var(--ucs-border)] bg-[var(--ucs-bg-card)] p-6 sm:p-8 shadow-md transition duration-500 hover:border-[var(--ucs-gold)]">
              <div className="grid gap-6 lg:grid-cols-2 items-center">
                <div>
                  <span className="inline-flex rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                    Campus Locations
                  </span>

                  <h3 className="mt-4 text-2xl sm:text-3xl font-semibold text-[var(--ucs-text-primary)]">
                    Safe &amp; Secure Campuses
                  </h3>
                  <p className="mt-1 text-xs uppercase tracking-wider text-[var(--ucs-gold-text)]">
                    Mettugadda &amp; Sri Rama Krishna Colony
                  </p>

                  <p className="mt-3.5 text-xs sm:text-sm md:text-base leading-relaxed text-[var(--ucs-text-secondary)]">
                    Two welcoming locations in Mahabubnagar providing well-ventilated classrooms, round-the-clock CCTV surveillance, clean drinking water, and caring supervision.
                  </p>
                </div>

                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[var(--ucs-border)]">
                  <Image
                    src="/school.png"
                    alt="Universal Central School campus grounds in Mahabubnagar, Telangana"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-center"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1B3D]/80 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-4 text-white">
                    <p className="text-xs font-semibold">Mahabubnagar, Telangana</p>
                    <p className="text-[10px] text-white/70">Mettugadda &amp; Sri Rama Krishna Colony</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FaqSection
        id="campus-faq"
        eyebrow="03 / Campus & Facilities FAQ"
        title="Life at UCS"
        titleAccent="Mahabubnagar."
        intro="Common questions from parents regarding campus facilities, safety, and co-curricular activities at Universal Central School."
        faqs={STUDENT_LIFE_FAQS}
        sectionClassName="bg-[var(--ucs-bg-page)]"
      />

      {/* =========================================================
          SECTION 04: CTA
      ========================================================= */}
      <section className="bg-[var(--ucs-admissions-outer-bg)] px-4 sm:px-6 md:px-8 py-16 sm:py-20 md:py-28 transition-colors duration-300">
        <div className="mx-auto max-w-7xl">
          <div className="relative overflow-hidden rounded-[2rem] sm:rounded-[2.5rem] border border-[#D4A853]/30 bg-gradient-to-br from-[#0B1B3D] via-[#0D214D] to-[#071228] p-6 sm:p-10 md:p-14 lg:p-18 shadow-2xl">
            <div className="relative z-10 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#DFB76C]">
                  Admissions
                </p>
                <h2 className="mt-4 text-3xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-white leading-tight">
                  Experience school life
                  <br />
                  firsthand.
                </h2>
                <p className="mt-4 max-w-xl text-sm sm:text-base text-white/70">
                  Visit our branches in Mahabubnagar to explore our classrooms, playground, and learning atmosphere.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto">
                <Link
                  href="/admissions"
                  className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#D4A853] via-[#DFB76C] to-[#C59B3F] px-6 sm:px-8 py-3.5 sm:py-4 text-xs sm:text-sm font-bold text-[#0B1733] shadow-[0_10px_30px_rgba(212,168,83,0.35)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_15px_40px_rgba(212,168,83,0.5)] text-center"
                >
                  Admissions Process →
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-6 sm:px-8 py-3.5 sm:py-4 text-xs sm:text-sm font-semibold text-white backdrop-blur-md transition duration-300 hover:-translate-y-0.5 hover:border-[#D4A853]/40 text-center"
                >
                  Contact School Office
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
