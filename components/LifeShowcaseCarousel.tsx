"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

interface ShowcaseSlide {
  id: string;
  category: string;
  title: string;
  description: string;
  href: string;
  linkLabel: string;
  mediaType: "image" | "video";
  src: string;
  poster?: string;
  alt: string;
  objectPosition?: string;
}

const SHOWCASE_SLIDES: ShowcaseSlide[] = [
  {
    id: "library-reading",
    category: "Library & Reading",
    title: "Focused Reading in the School Library",
    description:
      "Students reading together in a calm, welcoming library space that nurtures curiosity and comprehension.",
    href: "/student-life#facilities",
    linkLabel: "Explore Library",
    mediaType: "image",
    src: "/images/ucs/facilities/school-library-students-reading.webp",
    alt: "Universal Central School students reading books together around a table in the library",
    objectPosition: "object-center",
  },
  {
    id: "digital-learning",
    category: "Digital Learning",
    title: "Hands-On Sessions in the Computer Laboratory",
    description:
      "Students building practical computing and digital skills at supervised desktop workstations.",
    href: "/student-life#facilities",
    linkLabel: "View Facilities",
    mediaType: "image",
    src: "/images/ucs/computer-lab-students-using-computers.webp",
    alt: "Students working on desktop computers in the Universal Central School computer lab",
    objectPosition: "object-center",
  },
  {
    id: "science-in-action",
    category: "Science in Action",
    title: "Practical Science Model Demonstrations",
    description:
      "Students observing and explaining anatomical and botanical teaching models in the science laboratory.",
    href: "/student-life#facilities",
    linkLabel: "Explore Science Lab",
    mediaType: "image",
    src: "/images/ucs/science-lab-anatomical-model-demonstration.webp",
    alt: "Universal Central School students examining an anatomical model in the science laboratory",
    objectPosition: "object-center",
  },
  {
    id: "sports-physical-activities",
    category: "Sports & Physical Activities",
    title: "Play-Based Coordination & Outdoor Activity",
    description:
      "Young learners participating in cone-based agility and coordination drills in the school courtyard.",
    href: "/student-life#sports",
    linkLabel: "Explore Sports & Activities",
    mediaType: "image",
    src: "/images/ucs/facilities/sports-ground-cone-coordination-activity.webp",
    alt: "Universal Central School students participating in a cone-based coordination activity outdoors",
    objectPosition: "object-center",
  },
  {
    id: "school-assembly",
    category: "School Assembly",
    title: "Morning Assembly & Shared Discipline",
    description:
      "Students gathered in uniform rows for the daily morning assembly in the covered courtyard.",
    href: "/student-life#facilities",
    linkLabel: "See Campus Life",
    mediaType: "image",
    src: "/images/ucs/school-assembly-students-saluting.webp",
    alt: "Students saluting during morning assembly at Universal Central School",
    objectPosition: "object-center",
  },
  {
    id: "school-heritage",
    category: "School Heritage",
    title: "School Day Celebrations 2006",
    description:
      "Preserved archival moments reflecting more than three decades of community trust since 1994.",
    href: "/about#story",
    linkLabel: "Explore Our Story",
    mediaType: "image",
    src: "/images/ucs/historical-school-day-celebrations-2006.webp",
    alt: "Archival photograph from Universal Central School Day Celebrations 2006",
    objectPosition: "object-center",
  },
  {
    id: "student-achievements",
    category: "Student Achievements",
    title: "State Toppers at SKK International Olympiad",
    description:
      "Celebrating UCS students recognized in state-level Olympiads, mathematics contests, and cultural showcases.",
    href: "/achievements",
    linkLabel: "View Achievements",
    mediaType: "image",
    src: "/achievements/skk-olympiad.jpg",
    alt: "Universal Central School students recognized at the SKK International Olympiad",
    objectPosition: "object-center",
  },
];

interface LifeShowcaseCarouselProps {
  topPadded?: boolean;
}

export default function LifeShowcaseCarousel({
  topPadded = true,
}: LifeShowcaseCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isUserPaused, setIsUserPaused] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const videoRef = useRef<HTMLVideoElement>(null);
  const touchStartX = useRef<number | null>(null);
  const pillRowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPrefersReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Keep active category pill horizontally visible on mobile without vertical scrolling
  useEffect(() => {
    const container = pillRowRef.current;
    if (!container) return;
    const activePill = container.children[activeIndex] as HTMLElement | undefined;
    if (!activePill) return;
    const targetLeft =
      activePill.offsetLeft - container.clientWidth / 2 + activePill.clientWidth / 2;
    container.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
  }, [activeIndex]);

  const currentSlide = SHOWCASE_SLIDES[activeIndex];

  const pauseActiveVideo = () => {
    if (videoRef.current && !videoRef.current.paused) {
      videoRef.current.pause();
    }
    setIsVideoPlaying(false);
  };

  const goToSlide = (index: number) => {
    pauseActiveVideo();
    const wrapped = (index + SHOWCASE_SLIDES.length) % SHOWCASE_SLIDES.length;
    setActiveIndex(wrapped);
  };

  // Automatically rotate at 6-second intervals unless paused, hovered, or playing video
  useEffect(() => {
    if (isUserPaused || isHovering || isVideoPlaying || prefersReducedMotion) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SHOWCASE_SLIDES.length);
    }, 6000);

    return () => window.clearInterval(timer);
  }, [activeIndex, isUserPaused, isHovering, isVideoPlaying, prefersReducedMotion]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const diff = touchStartX.current - endX;
    touchStartX.current = null;

    if (Math.abs(diff) >= 40) {
      if (diff > 0) {
        goToSlide(activeIndex + 1);
      } else {
        goToSlide(activeIndex - 1);
      }
    }
  };

  const handlePlaySlideVideo = () => {
    const vid = videoRef.current;
    if (!vid) return;
    setIsUserPaused(true);
    vid.play().then(() => {
      setIsVideoPlaying(true);
    }).catch(() => {
      setIsVideoPlaying(true);
    });
  };

  return (
    <section
      id="showcase"
      aria-label="Life Beyond the Classroom"
      className={`relative bg-[var(--ucs-bg-section-alt)] px-4 sm:px-6 md:px-8 ${
        topPadded ? "pt-24 sm:pt-32 pb-16 sm:pb-20 md:pb-24" : "py-16 sm:py-20 md:py-28"
      } transition-colors duration-300`}
    >
      <div className="mx-auto max-w-7xl">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--ucs-gold-text)]">
              Featured School Experiences
            </p>
            <h2 className="mt-3 sm:mt-4 text-3xl sm:text-5xl md:text-6xl font-semibold tracking-[-0.05em] text-[var(--ucs-text-primary)]">
              Life Beyond
              <br />
              <span className="text-[var(--ucs-heading-gradient-via)]">
                the Classroom.
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-3 self-start md:self-auto">
            <button
              type="button"
              onClick={() => setIsUserPaused((prev) => !prev)}
              aria-label={isUserPaused ? "Resume slideshow" : "Pause slideshow"}
              className="rounded-full border border-[var(--ucs-border)] bg-[var(--ucs-bg-card)] px-4 py-2 text-xs font-semibold text-[var(--ucs-text-secondary)] transition hover:border-[var(--ucs-gold)] hover:text-[var(--ucs-gold-text)]"
            >
              {isUserPaused ? "▶ Auto-Play" : "❚❚ Pause"}
            </button>

            <button
              type="button"
              onClick={() => goToSlide(activeIndex - 1)}
              aria-label="Previous featured experience"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--ucs-border)] bg-[var(--ucs-bg-card)] text-[var(--ucs-text-primary)] transition hover:border-[var(--ucs-gold)] hover:text-[var(--ucs-gold-text)]"
            >
              ←
            </button>

            <button
              type="button"
              onClick={() => goToSlide(activeIndex + 1)}
              aria-label="Next featured experience"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--ucs-border)] bg-[var(--ucs-bg-card)] text-[var(--ucs-text-primary)] transition hover:border-[var(--ucs-gold)] hover:text-[var(--ucs-gold-text)]"
            >
              →
            </button>
          </div>
        </div>

        {/* Category Selectors: Single-row horizontal scroll on mobile, wrapped on desktop */}
        <div
          ref={pillRowRef}
          className="mt-5 sm:mt-8 flex flex-nowrap overflow-x-auto gap-2 pb-1 no-scrollbar sm:flex-wrap sm:overflow-visible sm:pb-0"
        >
          {SHOWCASE_SLIDES.map((slide, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => goToSlide(idx)}
                className={`shrink-0 whitespace-nowrap rounded-full px-3 sm:px-3.5 py-1.5 text-[11px] sm:text-xs font-medium transition-all duration-300 ${
                  active
                    ? "bg-gradient-to-r from-[#D4A853] via-[#DFB76C] to-[#C59B3F] font-bold text-[#0B1733] shadow-sm"
                    : "border border-[var(--ucs-border)] bg-[var(--ucs-bg-card)] text-[var(--ucs-text-secondary)] hover:border-[var(--ucs-gold)] hover:text-[var(--ucs-gold-text)]"
                }`}
              >
                {slide.category}
              </button>
            );
          })}
        </div>

        {/* Main Carousel Frame */}
        <div
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="mt-6 overflow-hidden rounded-[2rem] sm:rounded-[2.5rem] border border-[var(--ucs-border)] bg-[var(--ucs-bg-card)] shadow-xl"
        >
          <div className="grid lg:grid-cols-12 items-stretch">
            {/* Smooth Crossfade Media Viewport */}
            <div className="relative lg:col-span-8 bg-[#060E20]">
              <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden">
                {SHOWCASE_SLIDES.map((slide, idx) => {
                  const isActive = idx === activeIndex;
                  if (slide.mediaType === "video") {
                    if (!isActive) return null;
                    return (
                      <div key={slide.id} className="absolute inset-0">
                        <video
                          ref={videoRef}
                          src={slide.src}
                          poster={slide.poster}
                          controls={isVideoPlaying}
                          playsInline
                          preload="metadata"
                          onPlay={() => {
                            setIsVideoPlaying(true);
                            setIsUserPaused(true);
                          }}
                          onPause={() => setIsVideoPlaying(false)}
                          onEnded={() => setIsVideoPlaying(false)}
                          className="h-full w-full object-cover"
                          aria-label={slide.alt}
                        />
                        {!isVideoPlaying && (
                          <button
                            type="button"
                            onClick={handlePlaySlideVideo}
                            aria-label="Play featured video"
                            className="group absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-t from-[#060E20]/80 via-[#060E20]/25 to-transparent p-4 text-white"
                          >
                            <span className="flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full border-2 border-[#D4A853] bg-[#0B1B3D]/90 text-[#DFB76C] shadow-2xl transition duration-300 group-hover:scale-110 group-hover:bg-[#D4A853] group-hover:text-[#0B1733]">
                              <svg
                                className="ml-1 h-7 w-7 sm:h-8 sm:w-8"
                                viewBox="0 0 24 24"
                                fill="currentColor"
                              >
                                <path d="M8 5.14v14l11-7-11-7z" />
                              </svg>
                            </span>
                            <span className="mt-3 rounded-full border border-white/20 bg-[#0B1B3D]/85 px-4 py-1 text-xs font-semibold text-white backdrop-blur-md">
                              Play Video
                            </span>
                          </button>
                        )}
                      </div>
                    );
                  }

                  return (
                    <div
                      key={slide.id}
                      aria-hidden={!isActive}
                      className={`absolute inset-0 transition-all duration-700 ease-out ${
                        isActive
                          ? "opacity-100 scale-100 z-10"
                          : "opacity-0 scale-[1.02] pointer-events-none z-0"
                      }`}
                    >
                      <Image
                        src={slide.src}
                        alt={slide.alt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 66vw"
                        className={`object-cover ${slide.objectPosition || "object-center"}`}
                      />
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Caption & Controls Panel */}
            <div className="lg:col-span-4 flex flex-col justify-between p-6 sm:p-8 md:p-10">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex rounded-full border border-[var(--ucs-gold-badge-border)] bg-[var(--ucs-gold-badge-bg)] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[var(--ucs-gold-text)]">
                    {currentSlide.category}
                  </span>
                  <span className="font-mono text-xs text-[var(--ucs-text-muted)]">
                    0{activeIndex + 1} / 0{SHOWCASE_SLIDES.length}
                  </span>
                </div>

                <h3 className="mt-5 text-2xl sm:text-3xl font-semibold leading-snug tracking-tight text-[var(--ucs-text-primary)]">
                  {currentSlide.title}
                </h3>

                <p className="mt-3.5 text-xs sm:text-sm leading-relaxed text-[var(--ucs-text-secondary)]">
                  {currentSlide.description}
                </p>
              </div>

              <div className="mt-8 space-y-5 border-t border-[var(--ucs-border-subtle)] pt-6">
                <Link
                  href={currentSlide.href}
                  className="inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-[#D4A853] via-[#DFB76C] to-[#C59B3F] px-6 py-3 text-xs sm:text-sm font-bold text-[#0B1733] shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-md"
                >
                  {currentSlide.linkLabel}
                  <span className="ml-2">→</span>
                </Link>

                {/* Slide Indicator Dots */}
                <div className="flex items-center justify-center gap-2">
                  {SHOWCASE_SLIDES.map((slide, idx) => (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => goToSlide(idx)}
                      aria-label={`Show ${slide.category}`}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        idx === activeIndex
                          ? "w-7 bg-[#D4A853]"
                          : "w-2 bg-[var(--ucs-border)] hover:bg-[var(--ucs-gold)]"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
