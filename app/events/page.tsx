
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  ArrowRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  CalendarDays,
  MapPin,
  Clock,
  Sparkles,
  Users,
  BriefcaseBusiness,
  Camera,
  Globe2,
} from "lucide-react";

const services = [
  { number: "01", title: "E-Commerce Solutions", slug: "ecommerce" },
  { number: "02", title: "Import Services", slug: "import" },
  { number: "03", title: "Export Services", slug: "export" },
  { number: "04", title: "Warehousing", slug: "warehousing" },
  { number: "05", title: "Logistics & Shipping", slug: "logistics" },
  { number: "06", title: "Buyer & Sourcing Support", slug: "buyer-sourcing" },
  { number: "07", title: "Web Development", slug: "web-development" },
];

const pastEvents = [
  {
    title: "Ideoversity Career Expo",
    category: "Recruitment & Hiring",
    description:
      "Our team participated in the Ideoversity Expo to connect with talented candidates, conduct interviews, and explore new opportunities.",
    images: [
      "/events/idoversity-1.jpg",
      "/events/idoversity-2.jpg",
      "/events/idoversity-3.jpg",
      "/events/idoversity-4.jpg",
    ],
    date: "Past Event",
    location: "Ideoversity",
  },
  {
    title: "Young Entrepreneur Fest 2026",
    category: "Career Expo & Recruitment",
    description:
      "Hunters Group set up its own stall at Expo Center to meet candidates, conduct interviews, and discover new talent.",
    images: [
      "/events/expo-center-1.jpg",
      "/events/expo-center-2.jpg",
      "/events/expo-center-3.jpg",
      "/events/expo-center-4.jpg",
    ],
    date: "Past Event",
    location: "Expo Center",
  },
  {
    title: "Hunters Group Seminar — Skardu",
    category: "Business Seminar",
    description:
      "Hunters Group hosted a seminar at Shangrila Resort, Skardu, on 25 October 2026, bringing people together for business discussions and new opportunities.",
    images: [
      "/events/skardu-seminar-1.jpg",
      "/events/skardu-seminar-2.jpg",
      "/events/skardu-seminar-3.jpg",
      "/events/skardu-seminar-4.jpg",
      "/events/skardu-seminar-5.jpg",
      "/events/skardu-seminar-6.jpg",
      "/events/skardu-seminar-7.jpg",
    ],
    date: "25 October 2026",
    location: "Shangrila Resort, Skardu",
  },
];

const showUpcomingEvent = true;

export default function EventsPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [serviceOpen, setServiceOpen] = useState(false);
  const [activeGallery, setActiveGallery] = useState<number | null>(null);
  const [activeImage, setActiveImage] = useState(0);

  const currentEvent =
    activeGallery !== null ? pastEvents[activeGallery] : null;

  const closeMenu = () => {
    setMenuOpen(false);
    setServiceOpen(false);
  };

  const closeGallery = () => setActiveGallery(null);

  const showNext = () => {
    if (!currentEvent) return;
    setActiveImage((current) => (current + 1) % currentEvent.images.length);
  };

  const showPrevious = () => {
    if (!currentEvent) return;
    setActiveImage(
      (current) =>
        (current - 1 + currentEvent.images.length) %
        currentEvent.images.length
    );
  };

  useEffect(() => {
    if (activeGallery === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeGallery();
      if (event.key === "ArrowRight") showNext();
      if (event.key === "ArrowLeft") showPrevious();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeGallery, activeImage]);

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
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="rounded-lg border border-white/15 p-2 lg:hidden"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          <nav
            className={`${
              menuOpen ? "flex" : "hidden"
            } absolute left-0 right-0 top-full flex-col gap-1 border-b border-white/10 bg-[#091d32] p-5 lg:static lg:flex lg:flex-row lg:items-center lg:gap-7 lg:border-0 lg:bg-transparent lg:p-0`}
          >
            <Link
              href="/"
              onClick={closeMenu}
              className="py-2 text-sm text-slate-300 transition hover:text-cyan-400"
            >
              Home
            </Link>

            <Link
              href="/about"
              onClick={closeMenu}
              className="py-2 text-sm text-slate-300 transition hover:text-cyan-400"
            >
              About Us
            </Link>

            <div className="relative">
              <button
                type="button"
                onClick={() => setServiceOpen(!serviceOpen)}
                aria-expanded={serviceOpen}
                className="flex items-center gap-2 py-2 text-sm text-slate-300 transition hover:text-cyan-400"
              >
                Services
                <ChevronDown
                  size={15}
                  className={`transition-transform ${
                    serviceOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {serviceOpen && (
                <div className="mt-2 min-w-60 overflow-hidden rounded-xl border border-white/10 bg-[#102941] shadow-2xl lg:absolute lg:left-0 lg:top-full lg:mt-4">
                  {services.map((service) => (
                    <Link
                      key={service.slug}
                      href={`/services/${service.slug}`}
                      onClick={closeMenu}
                      className="flex items-center justify-between px-4 py-3 text-sm text-slate-300 transition hover:bg-blue-500/10 hover:text-cyan-300"
                    >
                      {service.title}
                      <ArrowUpRight size={14} />
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/#results"
              onClick={closeMenu}
              className="py-2 text-sm text-slate-300 transition hover:text-cyan-400"
            >
              Results
            </Link>

            <Link
              href="/#why-us"
              onClick={closeMenu}
              className="py-2 text-sm text-slate-300 transition hover:text-cyan-400"
            >
              Why Hunters
            </Link>

            <Link
              href="/#process"
              onClick={closeMenu}
              className="py-2 text-sm text-slate-300 transition hover:text-cyan-400"
            >
              Our Process
            </Link>

            <Link
              href="/events"
              onClick={closeMenu}
              className="py-2 text-sm font-bold text-cyan-400"
            >
              Events
            </Link>

            <Link
              href="/contact"
              onClick={closeMenu}
              className="py-2 text-sm text-slate-300 transition hover:text-cyan-400"
            >
              Contact
            </Link>

            <a
              href="https://wa.me/923238874539?text=Hello%20Hunters%20Group%2C%20I%20would%20like%20to%20discuss%20your%20services"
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

      {/* UPCOMING EVENT FLOATING REMINDER */}
      {showUpcomingEvent && (
        <button
          type="button"
          onClick={() =>
            document.getElementById("upcoming-events")?.scrollIntoView({
              behavior: "smooth",
              block: "start",
            })
          }
          className="fixed bottom-5 right-5 z-40 flex max-w-[calc(100%-2.5rem)] items-center gap-3 rounded-2xl border border-cyan-400/25 bg-[#102941]/95 px-4 py-3 text-left shadow-2xl shadow-black/30 backdrop-blur-xl transition hover:-translate-y-1 hover:border-cyan-400/60"
          aria-label="View upcoming event: PNY Job Fair 2026"
        >
          <span className="relative flex h-3 w-3 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-50" />
            <span className="relative inline-flex h-3 w-3 rounded-full bg-cyan-400" />
          </span>

          <span>
            <strong className="block text-xs font-bold text-cyan-300">
              UPCOMING EVENT
            </strong>
            <span className="mt-1 block text-xs text-white">
              PNY Job Fair · 19 Dec
            </span>
          </span>

          <ArrowUpRight size={17} className="shrink-0 text-cyan-300" />
        </button>
      )}

      {/* HERO */}
      <section className="relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_20%,rgba(14,116,204,0.22),transparent_45%)]" />
        <div className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(rgba(255,255,255,0.15)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.15)_1px,transparent_1px)] [background-size:70px_70px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 md:py-28 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/5 px-4 py-2 text-xs font-bold tracking-[0.18em] text-cyan-300">
              <Sparkles size={14} />
              HUNTERS GROUP EXPERIENCES
            </div>

            <h1 className="mt-8 max-w-3xl text-5xl font-black leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
              Where Ideas
              <span className="block bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                Meet Opportunity.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-400 md:text-lg">
              Discover the events, career expos, seminars, and recruitment
              activities where our team connects with talent, builds
              relationships, and explores new opportunities.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#past-events"
                className="inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-4 text-sm font-bold text-white transition hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-500/20"
              >
                Explore Our Events <ArrowUpRight size={18} />
              </a>

              <a
                href="#upcoming-events"
                className="inline-flex items-center gap-3 rounded-xl border border-white/15 px-6 py-4 text-sm font-semibold text-white transition hover:border-cyan-400/50 hover:bg-white/5"
              >
                What's Next? <ArrowRight size={17} />
              </a>
            </div>

            <div className="mt-12 grid max-w-lg grid-cols-2 border-t border-white/10 pt-7">
              <div>
                <strong className="text-4xl font-black text-cyan-300">
                  03
                </strong>
                <span className="mt-2 block text-xs font-medium tracking-widest text-slate-400">
                  FEATURED PAST EVENTS
                </span>
              </div>
              <div className="border-l border-white/10 pl-7">
                <strong className="text-4xl font-black text-white">
                  2026
                </strong>
                <span className="mt-2 block text-xs font-medium tracking-widest text-slate-400">
                  A YEAR OF CONNECTIONS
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
                  BEYOND BUSINESS
                </span>
                <Globe2 size={22} className="text-cyan-300" />
              </div>

              <div className="relative flex min-h-[280px] items-center justify-center">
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
                  HUNTERS GROUP
                </h2>
                <p className="mt-2 text-sm text-slate-400">
                  Connecting People. Creating Opportunities.
                </p>
                <div className="mx-auto mt-5 h-px w-20 bg-gradient-to-r from-blue-500 to-cyan-400" />
                <span className="mt-4 block text-xs tracking-widest text-cyan-300">
                  EVENTS · NETWORKING · GROWTH
                </span>
              </div>
            </div>

            <div className="absolute -bottom-6 -left-3 flex items-center gap-3 rounded-xl border border-white/10 bg-[#102941] p-4 shadow-xl sm:-left-7">
              <div className="rounded-lg bg-cyan-400/10 p-3 text-cyan-300">
                <Users size={22} />
              </div>
              <div>
                <strong className="block text-sm">People & Ideas</strong>
                <span className="text-xs text-slate-400">
                  Building connections
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PAST EVENTS */}
      <section id="past-events" className="scroll-mt-24 bg-[#0a2036] py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold tracking-[0.2em] text-cyan-400">
                MOMENTS THAT MATTER
              </span>
              <h2 className="mt-4 text-4xl font-black sm:text-5xl">
                Our Event <span className="text-cyan-400">Highlights</span>
              </h2>
            </div>

            <p className="max-w-md text-sm leading-7 text-slate-400">
              A look back at the events where our team connected with
              candidates, conducted recruitment activities, and represented
              Hunters Group.
            </p>
          </div>

          <div className="space-y-10">
            {pastEvents.map((event, eventIndex) => (
              <article
                key={event.title}
                className="group overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#142f49] to-[#0b2035] transition duration-300 hover:border-cyan-400/30"
              >
                <div className="grid lg:grid-cols-[1fr_0.9fr]">
                  {/* EVENT PHOTOS */}
                  <div className="relative p-4 sm:p-6">
                    <div className="absolute left-6 top-6 z-10 rounded-full border border-white/20 bg-[#07182b]/80 px-4 py-2 text-xs font-bold tracking-widest text-cyan-300 backdrop-blur">
                      EVENT 0{eventIndex + 1}
                    </div>

                    <div
                      className={`grid gap-2 overflow-hidden rounded-2xl ${
                        event.images.length > 4
                          ? "grid-cols-3"
                          : "grid-cols-2"
                      }`}
                    >
                      {event.images.map((image, imageIndex) => (
                        <button
                          key={image}
                          type="button"
                          onClick={() => {
                            setActiveGallery(eventIndex);
                            setActiveImage(imageIndex);
                          }}
                          aria-label={`Open photo ${imageIndex + 1} of ${event.title}`}
                          className={`group/photo relative overflow-hidden rounded-xl bg-[#07182b] focus:outline-none focus:ring-2 focus:ring-cyan-400 ${
                            event.images.length > 4 && imageIndex === 0
                              ? "col-span-2 row-span-2 aspect-square"
                              : "aspect-[4/3]"
                          }`}
                        >
                          <img
                            src={image}
                            alt={`${event.title} photo ${imageIndex + 1}`}
                            loading="lazy"
                            className="h-full w-full object-cover transition duration-700 group-hover/photo:scale-110"
                          />

                          <span className="absolute inset-0 flex items-center justify-center bg-[#07182b]/0 text-xs font-bold text-white opacity-0 transition group-hover/photo:bg-[#07182b]/45 group-hover/photo:opacity-100">
                            <Camera size={19} />
                          </span>
                        </button>
                      ))}
                    </div>

                    <div className="mt-4 flex items-center justify-between text-xs text-slate-400">
                      <span className="flex items-center gap-2">
                        <Camera size={14} className="text-cyan-400" />
                        {event.images.length} event photos
                      </span>
                      <span>Click to explore gallery</span>
                    </div>
                  </div>

                  {/* EVENT INFORMATION */}
                  <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-xs font-bold text-cyan-300">
                        {event.category}
                      </span>
                      <span className="text-xs text-slate-500">
                        {event.date}
                      </span>
                    </div>

                    <h3 className="mt-7 text-3xl font-black leading-tight sm:text-4xl">
                      {event.title}
                    </h3>

                    <p className="mt-5 text-sm leading-8 text-slate-400">
                      {event.description}
                    </p>

                    <div className="mt-7 flex items-center gap-3 border-t border-white/10 pt-6 text-sm text-slate-400">
                      <MapPin size={17} className="shrink-0 text-cyan-400" />
                      {event.location}
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setActiveGallery(eventIndex);
                        setActiveImage(0);
                      }}
                      className="mt-8 inline-flex w-fit items-center gap-3 rounded-xl border border-cyan-400/30 px-5 py-3 text-sm font-bold text-cyan-300 transition hover:bg-cyan-400 hover:text-[#07182b]"
                    >
                      Explore Event Gallery
                      <ArrowUpRight size={17} />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* UPCOMING EVENTS */}
      <section
        id="upcoming-events"
        className="scroll-mt-24 py-24"
      >
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mb-12">
            <span className="text-xs font-bold tracking-[0.2em] text-cyan-400">
              THE NEXT CHAPTER
            </span>
            <h2 className="mt-4 text-4xl font-black sm:text-5xl">
              Upcoming <span className="text-cyan-400">Events</span>
            </h2>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-400">
              Explore upcoming events where Hunters Group connects with
              industry professionals, talented individuals, and new
              opportunities.
            </p>
          </div>

          {/* FEATURED PNY EVENT */}
          <article className="overflow-hidden rounded-3xl border border-cyan-400/20 bg-[#0c2239] shadow-2xl shadow-black/20">
            <div className="relative overflow-hidden bg-gradient-to-br from-[#123d68] via-[#102b52] to-[#07182b] px-7 py-12 sm:px-12 sm:py-16">
              <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full border border-white/10" />
              <div className="absolute -right-8 -top-12 h-52 w-52 rounded-full border border-white/10" />
              <div className="absolute bottom-0 right-0 h-72 w-72 bg-cyan-400/10 blur-3xl" />

              <div className="relative z-10 max-w-3xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-400/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-cyan-200">
                  <span className="h-2 w-2 rounded-full bg-cyan-400" />
                  Upcoming Event · 2026
                </span>

                <p className="mt-8 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">
                  PNY Trainings
                </p>

                <h3 className="mt-3 text-4xl font-black leading-tight sm:text-6xl">
                  PNY Job Fair
                  <span className="block bg-gradient-to-r from-blue-300 to-cyan-300 bg-clip-text text-transparent">
                    2026
                  </span>
                </h3>

                <p className="mt-5 max-w-xl text-base leading-8 text-blue-100/80">
                  Hunters Group is attending PNY Job Fair 2026 to connect
                  with emerging talent, meet professionals, and explore
                  new opportunities.
                </p>
              </div>

              <div className="relative z-10 mt-12 grid gap-7 border-t border-white/15 pt-8 sm:grid-cols-3">
                <div className="flex items-start gap-3">
                  <CalendarDays className="mt-1 text-cyan-300" size={22} />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-cyan-200">
                      Date
                    </p>
                    <p className="mt-2 text-base font-bold sm:text-lg">
                      19 December 2026
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-1 text-cyan-300" size={22} />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-cyan-200">
                      Time
                    </p>
                    <p className="mt-2 text-base font-bold sm:text-lg">
                      9 AM – 5 PM
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="mt-1 text-cyan-300" size={22} />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-cyan-200">
                      Venue
                    </p>
                    <p className="mt-2 text-base font-bold sm:text-lg">
                      Arfa Karim Tower, 3rd Floor
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid gap-8 p-7 md:grid-cols-[1fr_auto] md:items-center md:p-10">
              <div>
                <span className="text-xs font-bold tracking-[0.2em] text-cyan-400">
                  MEET US THERE
                </span>

                <h4 className="mt-3 text-2xl font-black">
                  Hunters Group will be attending.
                </h4>

                <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">
                  Join us at the event for professional networking, career
                  discussions, and potential opportunities.
                </p>
              </div>

              <a
                href="https://wa.me/923238874539?text=Hello%20Hunters%20Group%2C%20I%20would%20like%20more%20details%20about%20your%20participation%20in%20PNY%20Job%20Fair%202026."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-7 py-4 text-sm font-bold text-white transition hover:-translate-y-1 hover:shadow-xl hover:shadow-cyan-500/20"
              >
                Contact for Details
                <ArrowUpRight size={18} />
              </a>
            </div>
          </article>
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="relative overflow-hidden bg-[#0a2036] py-24">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgba(14,116,204,0.20),transparent_60%)]" />

        <div className="relative mx-auto max-w-5xl px-5 text-center">
          <div className="mx-auto mb-7 inline-flex rounded-2xl border border-cyan-300/20 bg-cyan-400/10 p-4 text-cyan-300">
            <BriefcaseBusiness size={34} />
          </div>

          <span className="text-xs font-bold tracking-[0.2em] text-cyan-400">
            BE PART OF OUR JOURNEY
          </span>

          <h2 className="mt-5 text-4xl font-black leading-tight sm:text-6xl">
            Let's Connect.
            <span className="block bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
              Let's Grow Together.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-slate-400 sm:text-base">
            Interested in working with Hunters Group or exploring a
            partnership? We'd love to hear from you.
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
            © 2026 Hunters Group. All rights reserved.
          </span>

          <div className="flex items-center gap-5 text-sm text-slate-400">
            <a
              href="https://www.instagram.com/hunters_group71/"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-cyan-400"
            >
              Instagram
            </a>
            <a
              href="https://www.facebook.com/Huntersgroup71/"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-cyan-400"
            >
              Facebook
            </a>
            <a
              href="https://wa.me/923238874539"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-cyan-400"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </footer>

      {/* EVENT PHOTO GALLERY */}
      {currentEvent && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 backdrop-blur-xl sm:p-8"
          onClick={closeGallery}
          role="dialog"
          aria-modal="true"
          aria-label={`${currentEvent.title} photo gallery`}
        >
          <div
            className="relative w-full max-w-6xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-5 flex items-center justify-between gap-4 text-white">
              <div>
                <span className="text-xs font-bold tracking-[0.2em] text-cyan-400">
                  EVENT PHOTO GALLERY
                </span>
                <h3 className="mt-2 text-lg font-bold sm:text-2xl">
                  {currentEvent.title}
                </h3>
                <p className="mt-1 text-sm text-white/55">
                  Photo {activeImage + 1} of {currentEvent.images.length}
                </p>
              </div>

              <button
                type="button"
                onClick={closeGallery}
                aria-label="Close gallery"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/10 transition hover:bg-cyan-400 hover:text-[#07182b]"
              >
                <X size={23} />
              </button>
            </div>

            <div className="relative flex h-[55vh] min-h-[260px] max-h-[680px] items-center justify-center sm:h-[68vh]">
              <img
                key={currentEvent.images[activeImage]}
                src={currentEvent.images[activeImage]}
                alt={`${currentEvent.title} photo ${activeImage + 1}`}
                className="max-h-full max-w-full rounded-xl object-contain shadow-2xl"
              />

              {currentEvent.images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrevious}
                    aria-label="Previous photo"
                    className="absolute left-2 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white transition hover:bg-cyan-500 hover:text-[#07182b] sm:left-4 sm:h-14 sm:w-14"
                  >
                    <ChevronLeft size={28} />
                  </button>

                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next photo"
                    className="absolute right-2 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white transition hover:bg-cyan-500 hover:text-[#07182b] sm:right-4 sm:h-14 sm:w-14"
                  >
                    <ChevronRight size={28} />
                  </button>
                </>
              )}
            </div>

            <div className="mt-5 flex justify-center gap-3 overflow-x-auto pb-2">
              {currentEvent.images.map((image, index) => (
                <button
                  key={image}
                  type="button"
                  onClick={() => setActiveImage(index)}
                  aria-label={`View photo ${index + 1}`}
                  className={`h-14 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition sm:h-16 sm:w-24 ${
                    activeImage === index
                      ? "border-cyan-400 opacity-100"
                      : "border-white/20 opacity-50 hover:opacity-100"
                  }`}
                >
                  <img
                    src={image}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>

            <p className="mt-3 text-center text-xs text-white/45">
              Use arrow keys to navigate · Press Esc to close
            </p>
          </div>
        </div>
      )}
    </main>
  );
}
