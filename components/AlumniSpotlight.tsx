"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

interface AlumniSpotlightProps {
  showAboutLink?: boolean;
  readMoreHref?: string;
  id?: string;
  sectionClassName?: string;
  layout?: "default" | "homepage";
}

export default function AlumniSpotlight({
  showAboutLink = false,
  readMoreHref = "/alumni",
  id = "alumni",
  sectionClassName = "bg-[var(--ucs-bg-page)]",
  layout = "default",
}: AlumniSpotlightProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlayVideo = () => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.play().then(() => {
      setIsPlaying(true);
    }).catch(() => {
      setIsPlaying(true);
    });
  };

  return (
    <section
      id={id}
      className={`relative overflow-hidden ${sectionClassName} px-4 sm:px-6 md:px-8 py-16 sm:py-20 md:py-28 transition-colors duration-300`}
    >
      <div className="pointer-events-none absolute -right-40 top-20 h-80 w-80 sm:h-96 sm:w-96 rounded-full bg-[var(--ucs-glow-gold)] blur-[120px]" />
      <div className="pointer-events-none absolute -left-40 bottom-10 h-80 w-80 sm:h-96 sm:w-96 rounded-full bg-[var(--ucs-glow-blue)] blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--ucs-gold-badge-border)] bg-[var(--ucs-gold-badge-bg)] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--ucs-gold-text-contrast)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--ucs-gold)]" />
              <span>Alumni &amp; Legacy</span>
            </div>

            <h2 className="text-3xl sm:text-5xl md:text-6xl font-semibold leading-[1.05] tracking-[-0.05em] text-[var(--ucs-text-primary)]">
              A Proud UCS Alumna:
              <br />
              <span className="text-[var(--ucs-heading-gradient-via)]">
                Donuru Ananya Reddy, IAS
              </span>
            </h2>
          </div>

          {layout === "default" && showAboutLink && (
            <Link
              href={readMoreHref}
              className="inline-flex items-center justify-center self-start md:self-auto rounded-full border border-[var(--ucs-gold-badge-border)] bg-[var(--ucs-gold-badge-bg)] px-6 py-3 text-xs sm:text-sm font-bold text-[var(--ucs-text-primary)] transition hover:bg-[#D4A853] hover:text-[#0B1733] hover:border-[#D4A853]"
            >
              Read More
              <span className="ml-3">↗</span>
            </Link>
          )}
        </div>

        {/* Homepage Compact Layout: Two slightly smaller photos + Intro + Read More (no video) */}
        {layout === "homepage" ? (
          <div className="mt-10 sm:mt-14 rounded-[2rem] sm:rounded-[2.5rem] border border-[var(--ucs-border)] bg-[var(--ucs-bg-card)] p-6 sm:p-8 md:p-10 shadow-xl">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              {/* Two Balanced Photographs */}
              <div className="lg:col-span-7 grid gap-4 sm:grid-cols-2">
                <figure className="group overflow-hidden rounded-[1.5rem] border border-[var(--ucs-border)] bg-[var(--ucs-bg-card-depth)] shadow-sm">
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <Image
                      src="/images/ucs/alumni/alumna-classroom-interaction.webp"
                      alt="Donuru Ananya Reddy, IAS interacting with Universal Central School students and a school representative in a classroom"
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 28vw"
                      className="object-cover object-[50%_22%] transition duration-700 group-hover:scale-105"
                    />
                  </div>
                  <figcaption className="p-3.5 sm:p-4">
                    <p className="text-xs sm:text-sm font-semibold text-[var(--ucs-text-primary)]">
                      Warm Welcome in the Classroom
                    </p>
                    <p className="mt-1 text-[11px] sm:text-xs text-[var(--ucs-text-muted)]">
                      Interacting with UCS students alongside a school representative.
                    </p>
                  </figcaption>
                </figure>

                <figure className="group overflow-hidden rounded-[1.5rem] border border-[var(--ucs-border)] bg-[var(--ucs-bg-card-depth)] shadow-sm">
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <Image
                      src="/images/ucs/alumni/alumna-student-guidance.webp"
                      alt="Donuru Ananya Reddy, IAS reviewing student notebooks and guiding young learners at Universal Central School"
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 28vw"
                      className="object-cover object-[50%_18%] transition duration-700 group-hover:scale-105"
                    />
                  </div>
                  <figcaption className="p-3.5 sm:p-4">
                    <p className="text-xs sm:text-sm font-semibold text-[var(--ucs-text-primary)]">
                      Encouraging Young Learners
                    </p>
                    <p className="mt-1 text-[11px] sm:text-xs text-[var(--ucs-text-muted)]">
                      Reviewing students&apos; classwork and sharing words of encouragement.
                    </p>
                  </figcaption>
                </figure>
              </div>

              {/* Brief Introduction & Read More Link */}
              <div className="lg:col-span-5 space-y-5">
                <span className="inline-flex rounded-full border border-[var(--ucs-gold-badge-border)] bg-[var(--ucs-gold-badge-bg)] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[var(--ucs-gold-text)]">
                  Classroom Interaction
                </span>

                <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--ucs-text-primary)]">
                  Returning to inspire the next generation of learners.
                </h3>

                <p className="text-sm sm:text-base leading-relaxed text-[var(--ucs-text-secondary)]">
                  During a visit to Universal Central School, alumna{" "}
                  <strong className="font-semibold text-[var(--ucs-text-primary)]">
                    Donuru Ananya Reddy, IAS
                  </strong>{" "}
                  spent time inside the classrooms conversing with young students,
                  looking through their notebooks, and encouraging them in their
                  everyday learning.
                </p>

                <p className="text-xs sm:text-sm leading-relaxed text-[var(--ucs-text-muted)]">
                  Moments like these reflect the lasting bond between UCS students
                  and the school where their early educational foundations began.
                </p>

                <div className="pt-2">
                  <Link
                    href={readMoreHref}
                    className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#D4A853] via-[#DFB76C] to-[#C59B3F] px-6 sm:px-7 py-3 text-xs sm:text-sm font-bold text-[#0B1733] shadow-[0_8px_25px_rgba(212,168,83,0.3)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_35px_rgba(212,168,83,0.45)]"
                  >
                    Read More
                    <span className="ml-2.5">→</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Full Layout (used on /alumni and /about#alumni with video + photos) */
          <div className="mt-10 sm:mt-14 rounded-[2rem] sm:rounded-[2.5rem] border border-[var(--ucs-border)] bg-[var(--ucs-bg-card)] p-6 sm:p-8 md:p-10 shadow-xl">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5 space-y-5">
                <span className="inline-flex rounded-full border border-[var(--ucs-gold-badge-border)] bg-[var(--ucs-gold-badge-bg)] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[var(--ucs-gold-text)]">
                  Classroom Interaction
                </span>

                <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--ucs-text-primary)]">
                  Returning to inspire the next generation of learners.
                </h3>

                <p className="text-sm sm:text-base leading-relaxed text-[var(--ucs-text-secondary)]">
                  During a visit to Universal Central School, alumna{" "}
                  <strong className="font-semibold text-[var(--ucs-text-primary)]">
                    Donuru Ananya Reddy, IAS
                  </strong>{" "}
                  spent time inside the classrooms conversing with young students,
                  looking through their notebooks, and encouraging them in their
                  everyday learning.
                </p>

                <p className="text-xs sm:text-sm leading-relaxed text-[var(--ucs-text-muted)]">
                  Moments like these reflect the lasting bond between UCS students
                  and the school where their early educational foundations began.
                </p>
              </div>

              <div className="lg:col-span-7">
                <div className="relative overflow-hidden rounded-[1.5rem] sm:rounded-[1.75rem] border border-[var(--ucs-border)] bg-[#060E20] shadow-lg">
                  <div className="relative aspect-video w-full">
                    <video
                      ref={videoRef}
                      src="/videos/ucs/alumni/alumna-student-interaction.mp4"
                      poster="/images/ucs/alumni/alumna-student-guidance.webp"
                      controls={isPlaying}
                      playsInline
                      preload="metadata"
                      onPlay={() => setIsPlaying(true)}
                      onEnded={() => setIsPlaying(false)}
                      className="h-full w-full object-cover"
                      aria-label="Video of UCS alumna Donuru Ananya Reddy, IAS interacting with Universal Central School students in the classroom"
                    />

                    {!isPlaying && (
                      <button
                        type="button"
                        onClick={handlePlayVideo}
                        aria-label="Play classroom interaction video"
                        className="group absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-t from-[#060E20]/80 via-[#060E20]/30 to-[#060E20]/20 p-4 text-white transition"
                      >
                        <span className="flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full border-2 border-[#D4A853] bg-[#0B1B3D]/90 text-[#DFB76C] shadow-[0_10px_35px_rgba(0,0,0,0.5)] transition duration-300 group-hover:scale-110 group-hover:bg-[#D4A853] group-hover:text-[#0B1733]">
                          <svg
                            className="ml-1 h-7 w-7 sm:h-8 sm:w-8"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                          >
                            <path d="M8 5.14v14l11-7-11-7z" />
                          </svg>
                        </span>
                        <span className="mt-4 rounded-full border border-white/20 bg-[#0B1B3D]/85 px-4 py-1.5 text-xs font-semibold tracking-wide text-white backdrop-blur-md">
                          Watch Classroom Interaction (~31s)
                        </span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 grid gap-6 sm:grid-cols-2 border-t border-[var(--ucs-border-subtle)] pt-8">
              <figure className="group overflow-hidden rounded-[1.5rem] border border-[var(--ucs-border)] bg-[var(--ucs-bg-card-depth)]">
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src="/images/ucs/alumni/alumna-classroom-interaction.webp"
                    alt="Donuru Ananya Reddy, IAS interacting with Universal Central School students and a school representative in a classroom"
                    fill
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="object-cover object-[50%_22%] transition duration-700 group-hover:scale-105"
                  />
                </div>
                <figcaption className="p-4 sm:p-5">
                  <p className="text-xs sm:text-sm font-semibold text-[var(--ucs-text-primary)]">
                    Warm Welcome in the Classroom
                  </p>
                  <p className="mt-1 text-xs text-[var(--ucs-text-muted)]">
                    Interacting with UCS students alongside a school representative.
                  </p>
                </figcaption>
              </figure>

              <figure className="group overflow-hidden rounded-[1.5rem] border border-[var(--ucs-border)] bg-[var(--ucs-bg-card-depth)]">
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src="/images/ucs/alumni/alumna-student-guidance.webp"
                    alt="Donuru Ananya Reddy, IAS reviewing student notebooks and guiding young learners at Universal Central School"
                    fill
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="object-cover object-[50%_18%] transition duration-700 group-hover:scale-105"
                  />
                </div>
                <figcaption className="p-4 sm:p-5">
                  <p className="text-xs sm:text-sm font-semibold text-[var(--ucs-text-primary)]">
                    Encouraging Young Learners
                  </p>
                  <p className="mt-1 text-xs text-[var(--ucs-text-muted)]">
                    Reviewing students&apos; classwork and sharing words of encouragement.
                  </p>
                </figcaption>
              </figure>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
