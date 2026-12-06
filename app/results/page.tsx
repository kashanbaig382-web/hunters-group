
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  X,
  Trophy,
  Menu,
  Sparkles,
  MoveUpRight,
  ChevronRight,
} from "lucide-react";

const achievements = [
  {
    image: "/results/result-1.png",
    title: "Achievement 01",
    description: "Explore one of our achievements at Hunters Group.",
  },
  {
    image: "/results/result-2.png",
    title: "Achievement 02",
    description: "Discover the progress and milestones of our team.",
  },
  {
    image: "/results/result-3.png",
    title: "Achievement 03",
    description: "A closer look at another Hunters Group achievement.",
  },
  {
    image: "/results/result-4.png",
    title: "Achievement 04",
    description: "More milestones from our journey and experience.",
  },
];

export default function ResultsPage() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeViewer = () => setActiveIndex(null);

  const showPrevious = () => {
    setActiveIndex((current) =>
      current === null
        ? null
        : (current - 1 + achievements.length) % achievements.length
    );
  };

  const showNext = () => {
    setActiveIndex((current) =>
      current === null ? null : (current + 1) % achievements.length
    );
  };

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeViewer();
      if (event.key === "ArrowLeft") showPrevious();
      if (event.key === "ArrowRight") showNext();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeIndex]);

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <main className="min-h-screen overflow-hidden bg-[#07182b] text-white">
      {/* NAVIGATION */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#07182b]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <Link
            href="/"
            onClick={closeMenu}
            className="flex items-center gap-3"
          >
            <img
              src="/hunters-logo.png"
              alt="Hunters Group"
              className="h-11 w-11 object-contain"
            />
            <span>
              <strong className="block text-sm font-black tracking-[0.13em]">
                HUNTERS GROUP
              </strong>
              <small className="text-xs text-slate-400">
                Building Global Opportunities
              </small>
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            className="rounded-lg border border-white/15 p-2 lg:hidden"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          <nav
            className={`${
              mobileMenuOpen ? "flex" : "hidden"
            } absolute left-0 right-0 top-full flex-col gap-1 border-b border-white/10 bg-[#091d32] p-5 lg:static lg:flex lg:flex-row lg:items-center lg:gap-8 lg:border-0 lg:bg-transparent lg:p-0`}
          >
            {[
              { label: "Home", href: "/" },
              { label: "About Us", href: "/about" },
              { label: "Events", href: "/events" },
              { label: "Results", href: "/results" },
              { label: "Contact", href: "/contact" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className={`py-2 text-sm transition hover:text-cyan-400 ${
                  item.href === "/results"
                    ? "font-bold text-cyan-400"
                    : "text-slate-300"
                }`}
              >
                {item.label}
              </Link>
            ))}

            <a
              href="https://wa.me/923238874539"
              target="_blank"
              rel="noreferrer"
              onClick={closeMenu}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-1 lg:mt-0"
            >
              Get a Quote <ArrowUpRight size={16} />
            </a>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section className="relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(14,116,204,0.20),transparent_45%)]" />
        <div className="absolute inset-0 opacity-[0.08] [background-image:linear-gradient(rgba(255,255,255,0.15)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.15)_1px,transparent_1px)] [background-size:70px_70px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 md:py-28 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/5 px-4 py-2 text-xs font-bold tracking-[0.18em] text-cyan-300">
              <Sparkles size={14} />
              OUR JOURNEY & MILESTONES
            </div>

            <h1 className="mt-8 max-w-3xl text-5xl font-black leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
              Progress That
              <span className="block bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                Speaks for Itself.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-400 md:text-lg">
              Every milestone represents dedication, growth, and the journey
              of Hunters Group. Explore the moments that reflect our progress
              and achievements.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#our-achievements"
                className="inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-4 text-sm font-bold text-white transition hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-500/20"
              >
                Explore Our Results <ArrowUpRight size={18} />
              </a>

              <Link
                href="/about"
                className="inline-flex items-center gap-3 rounded-xl border border-white/15 px-6 py-4 text-sm font-semibold text-white transition hover:border-cyan-400/40 hover:bg-white/5"
              >
                About Us <ArrowRight size={17} />
              </Link>
            </div>

            <div className="mt-12 grid max-w-lg grid-cols-2 border-t border-white/10 pt-7">
              <div>
                <strong className="text-4xl font-black text-cyan-300">
                  04
                </strong>
                <span className="mt-2 block text-xs font-medium tracking-widest text-slate-400">
                  SHOWCASED ACHIEVEMENTS
                </span>
              </div>
              <div className="border-l border-white/10 pl-7">
                <strong className="text-4xl font-black text-white">2021</strong>
                <span className="mt-2 block text-xs font-medium tracking-widest text-slate-400">
                  OUR JOURNEY BEGAN
                </span>
              </div>
            </div>
          </div>

          {/* HERO VISUAL */}
          <div className="relative mx-auto w-full max-w-lg">
            <div className="absolute -inset-8 rounded-full bg-blue-500/10 blur-3xl" />

            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#153c5d] to-[#091d32] p-7 shadow-2xl sm:p-10">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold tracking-[0.2em] text-cyan-300">
                  HUNTERS GROUP
                </span>
                <Trophy size={22} className="text-cyan-300" />
              </div>

              <div className="relative flex min-h-[290px] items-center justify-center">
                <div className="absolute h-64 w-64 rounded-full border border-cyan-300/10" />
                <div className="absolute h-48 w-48 rounded-full border border-cyan-300/15" />
                <div className="absolute h-36 w-36 rounded-full bg-blue-500/10 blur-2xl" />

                <img
                  src="/hunters-logo.png"
                  alt="Hunters Group Logo"
                  className="relative z-10 h-52 w-52 object-contain drop-shadow-[0_10px_35px_rgba(34,211,238,0.18)]"
                />
              </div>

              <div className="border-t border-white/10 pt-6 text-center">
                <h2 className="text-2xl font-black tracking-wide">
                  Our Journey.
                </h2>
                <p className="mt-2 text-sm text-slate-400">
                  Our Progress. Our Achievements.
                </p>
                <div className="mx-auto mt-5 h-px w-20 bg-gradient-to-r from-blue-500 to-cyan-400" />
                <span className="mt-4 block text-xs tracking-widest text-cyan-300">
                  BUILDING GLOBAL OPPORTUNITIES
                </span>
              </div>
            </div>

            <div className="absolute -bottom-6 -left-3 flex items-center gap-3 rounded-xl border border-white/10 bg-[#102941] p-4 shadow-xl sm:-left-7">
              <div className="rounded-lg bg-cyan-400/10 p-3 text-cyan-300">
                <Trophy size={22} />
              </div>
              <div>
                <strong className="block text-sm">Our Milestones</strong>
                <span className="text-xs text-slate-400">
                  Progress worth celebrating
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* GALLERY INTRO */}
      <section
        id="our-achievements"
        className="scroll-mt-24 bg-[#0a2036] py-24"
      >
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold tracking-[0.2em] text-cyan-400">
                A LOOK AT OUR JOURNEY
              </span>
              <h2 className="mt-4 text-4xl font-black sm:text-5xl">
                Achievements <span className="text-cyan-400">Gallery</span>
              </h2>
            </div>

            <p className="max-w-md text-sm leading-7 text-slate-400">
              A collection of milestones and moments that are part of the
              Hunters Group journey. Select an image to explore it in detail.
            </p>
          </div>

          {/* FEATURED ACHIEVEMENT */}
          <button
            type="button"
            onClick={() => setActiveIndex(0)}
            aria-label="View Achievement 01"
            className="group relative mb-7 block w-full overflow-hidden rounded-3xl border border-white/10 bg-[#102941] text-left"
          >
            <div className="grid lg:grid-cols-[1.25fr_0.75fr]">
              <div className="relative h-[280px] overflow-hidden sm:h-[420px]">
                <img
                  src={achievements[0].image}
                  alt={achievements[0].title}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#07182b]/50 to-transparent" />
                <span className="absolute left-6 top-6 rounded-full border border-white/20 bg-[#07182b]/70 px-4 py-2 text-xs font-bold tracking-widest text-white backdrop-blur">
                  FEATURED MILESTONE
                </span>
              </div>

              <div className="flex flex-col justify-center p-8 sm:p-12">
                <span className="text-xs font-bold tracking-[0.2em] text-cyan-400">
                  01 / 04
                </span>
                <h3 className="mt-5 text-3xl font-black sm:text-4xl">
                  {achievements[0].title}
                </h3>
                <p className="mt-5 text-sm leading-8 text-slate-400">
                  {achievements[0].description}
                </p>

                <span className="mt-8 inline-flex w-fit items-center gap-3 border-b border-cyan-400/40 pb-2 text-sm font-bold text-cyan-300 transition group-hover:gap-5">
                  Explore Achievement <ArrowUpRight size={17} />
                </span>
              </div>
            </div>
          </button>

          {/* REMAINING ACHIEVEMENTS */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {achievements.slice(1).map((achievement, index) => {
              const actualIndex = index + 1;

              return (
                <button
                  key={achievement.image}
                  type="button"
                  onClick={() => setActiveIndex(actualIndex)}
                  aria-label={`View ${achievement.title}`}
                  className="group overflow-hidden rounded-2xl border border-white/10 bg-[#102941] text-left transition duration-300 hover:-translate-y-2 hover:border-cyan-400/40 hover:shadow-2xl hover:shadow-black/20"
                >
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={achievement.image}
                      alt={achievement.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#07182b]/70 via-transparent to-transparent opacity-80" />

                    <span className="absolute left-5 top-5 rounded-full border border-white/20 bg-[#07182b]/70 px-3 py-2 text-xs font-bold tracking-widest text-white backdrop-blur">
                      {String(actualIndex + 1).padStart(2, "0")}
                    </span>

                    <span className="absolute bottom-5 right-5 rounded-full bg-cyan-400 p-3 text-[#07182b] transition group-hover:rotate-45">
                      <ArrowUpRight size={19} />
                    </span>
                  </div>

                  <div className="p-6">
                    <span className="text-xs font-bold tracking-[0.18em] text-cyan-400">
                      HUNTERS GROUP
                    </span>
                    <h3 className="mt-3 text-xl font-bold">
                      {achievement.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-slate-400">
                      {achievement.description}
                    </p>
                    <div className="mt-6 flex items-center gap-2 text-sm font-bold text-cyan-300">
                      View Achievement
                      <ChevronRight
                        size={17}
                        className="transition group-hover:translate-x-1"
                      />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="relative overflow-hidden py-24">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgba(14,116,204,0.22),transparent_60%)]" />

        <div className="relative mx-auto max-w-5xl px-5 text-center">
          <div className="mx-auto mb-7 inline-flex rounded-2xl border border-cyan-300/20 bg-cyan-400/10 p-4 text-cyan-300">
            <Trophy size={34} />
          </div>

          <span className="text-xs font-bold tracking-[0.2em] text-cyan-400">
            THE NEXT CHAPTER STARTS WITH YOU
          </span>

          <h2 className="mt-5 text-4xl font-black leading-tight sm:text-6xl">
            Let's Create More
            <span className="block bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
              Success Stories.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-slate-400 sm:text-base">
            Have a business goal or partnership in mind? Let's discuss how
            Hunters Group can help you explore new opportunities.
          </p>

          <Link
            href="/contact"
            className="mt-9 inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-8 py-4 text-sm font-bold text-white transition hover:-translate-y-1 hover:shadow-xl hover:shadow-cyan-500/20"
          >
            Contact Hunters Group <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-[#061526] py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-5 text-center sm:flex-row sm:text-left lg:px-8">
          <Link href="/" className="flex items-center gap-3">
            <img
              src="/hunters-logo.png"
              alt="Hunters Group"
              className="h-10 w-10 object-contain"
            />
            <span>
              <strong className="block text-xs font-black tracking-widest">
                HUNTERS GROUP
              </strong>
              <small className="text-xs text-slate-500">
                Building Global Opportunities
              </small>
            </span>
          </Link>

          <span className="text-xs text-slate-500">
            © 2026  Hunters Group. All rights reserved.
          </span>

          <Link
            href="/"
            className="text-sm text-slate-400 transition hover:text-cyan-400"
          >
            Back to Home <MoveUpRight size={14} className="ml-1 inline" />
          </Link>
        </div>
      </footer>

      {/* FULLSCREEN IMAGE VIEWER */}
      {activeIndex !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 backdrop-blur-xl"
          role="dialog"
          aria-modal="true"
          aria-label="Achievement image viewer"
          onClick={closeViewer}
        >
          <button
            type="button"
            className="absolute right-5 top-5 z-20 rounded-full border border-white/20 bg-white/10 p-3 text-white transition hover:bg-cyan-400 hover:text-[#07182b]"
            onClick={closeViewer}
            aria-label="Close image"
          >
            <X size={23} />
          </button>

          <button
            type="button"
            className="absolute left-3 z-20 rounded-full border border-white/20 bg-white/10 p-3 text-white transition hover:bg-cyan-400 hover:text-[#07182b] sm:left-8"
            onClick={(event) => {
              event.stopPropagation();
              showPrevious();
            }}
            aria-label="Previous achievement"
          >
            <ArrowLeft size={22} />
          </button>

          <div
            className="flex max-h-[88vh] w-full max-w-6xl flex-col items-center"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={achievements[activeIndex].image}
              alt={achievements[activeIndex].title}
              className="max-h-[75vh] max-w-full rounded-xl object-contain shadow-2xl"
            />

            <div className="mt-5 flex w-full items-center justify-between gap-4 px-2">
              <div>
                <span className="text-xs font-bold tracking-widest text-cyan-400">
                  HUNTERS GROUP ACHIEVEMENTS
                </span>
                <p className="mt-2 text-base font-bold text-white">
                  {achievements[activeIndex].title}
                </p>
              </div>

              <span className="text-sm font-semibold tabular-nums text-slate-400">
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(achievements.length).padStart(2, "0")}
              </span>
            </div>
          </div>

          <button
            type="button"
            className="absolute right-3 z-20 rounded-full border border-white/20 bg-white/10 p-3 text-white transition hover:bg-cyan-400 hover:text-[#07182b] sm:right-8"
            onClick={(event) => {
              event.stopPropagation();
              showNext();
            }}
            aria-label="Next achievement"
          >
            <ArrowRight size={22} />
          </button>
        </div>
      )}
    </main>
  );
}
