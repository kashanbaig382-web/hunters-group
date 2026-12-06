
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Menu,
  X,
  ChevronDown,
  ArrowUpRight,
  ArrowRight,
  Target,
  Eye,
  ShieldCheck,
  Handshake,
  TrendingUp,
  Globe2,
  Sparkles,
  MoveUpRight,
  Building2,
  Users,
  Lightbulb,
} from "lucide-react";

const services = [
  { label: "E-Commerce Solutions", href: "/services/ecommerce" },
  { label: "Import Services", href: "/services/import" },
  { label: "Export Services", href: "/services/export" },
  { label: "Warehousing", href: "/services/warehousing" },
  { label: "Logistics & Shipping", href: "/services/logistics" },
  { label: "Buyer & Sourcing", href: "/services/buyer-sourcing" },
  { label: "Web Development", href: "/services/web-development" },
];

const leaders = [
  {
    name: "Dr Salam Ahmad Raza",
    role: "CEO",
    image: "/team-salam.jpg",
    description:
      "Leads Hunters Group's vision, strategy, and business direction. Focused on sustainable growth, strong partnerships, and global opportunities.",
  },
  {
    name: "M Huzaifa Attari",
    role: "Founder",
    image: "/team-huzaifa.jpg",
    description:
      "Founded Hunters Group in 2021 with a vision to connect businesses and create new opportunities.",
  },
  {
    name: "M Matiullah Sultani",
    role: "Co-Founder",
    image: "/team-matiullah.jpg",
    description:
      "Shares the vision of growing Hunters Group through partnership, teamwork, and business development.",
  },
];

const teamMembers = [
  {
    name: "Zhang Yun (张云)",
    role: "Head of Import & Export",
    image: "/team-zhang-yun.jpg",
    description:
      "Leads import and export operations, focusing on international trade and cross-border coordination.",
  },
  {
    name: "Mirza Kashan Ali",
    role: "Head of IT",
    image: "/team-kashan.jpg",
    description:
      "Leads technology and digital development, focusing on website experience and technical solutions.",
  },
];

const values = [
  {
    icon: Handshake,
    number: "01",
    title: "Long-Term Partnerships",
    description:
      "We value lasting business relationships built on communication, trust, and mutual understanding.",
  },
  {
    icon: ShieldCheck,
    number: "02",
    title: "Professional Integrity",
    description:
      "We approach our work with responsibility, transparency, and respect for our business partners.",
  },
  {
    icon: TrendingUp,
    number: "03",
    title: "Business Growth",
    description:
      "We help businesses explore opportunities, strengthen their digital presence, and reach new markets.",
  },
];

type Person = (typeof leaders)[number] | (typeof teamMembers)[number];

export default function AboutPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [selectedPerson, setSelectedPerson] = useState<Person | null>(null);

  const closeMenu = () => {
    setMobileMenuOpen(false);
    setServicesOpen(false);
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#07182b] text-white">
      {/* NAVIGATION */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#07182b]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <Link href="/" onClick={closeMenu} className="flex items-center gap-3">
            <img
              src="/hunters-logo.png"
              alt="Hunters Group"
              className="h-12 w-12 object-contain"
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
            className="rounded-lg border border-white/15 p-2 text-white lg:hidden"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>

          <nav
            className={`${
              mobileMenuOpen ? "flex" : "hidden"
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
              className="py-2 text-sm font-semibold text-cyan-400"
            >
              About Us
            </Link>

            <div className="relative">
              <button
                type="button"
                onClick={() => setServicesOpen(!servicesOpen)}
                className="flex items-center gap-2 py-2 text-sm text-slate-300 transition hover:text-cyan-400"
              >
                Services
                <ChevronDown
                  size={15}
                  className={`transition-transform ${
                    servicesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {servicesOpen && (
                <div className="mt-2 min-w-60 overflow-hidden rounded-xl border border-white/10 bg-[#102941] shadow-2xl lg:absolute lg:left-0 lg:top-full lg:mt-4">
                  {services.map((service) => (
                    <Link
                      key={service.href}
                      href={service.href}
                      onClick={closeMenu}
                      className="flex items-center justify-between px-4 py-3 text-sm text-slate-300 transition hover:bg-blue-500/10 hover:text-cyan-300"
                    >
                      {service.label}
                      <ArrowUpRight size={14} />
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/#why-us"
              onClick={closeMenu}
              className="py-2 text-sm text-slate-300 transition hover:text-cyan-400"
            >
              Why Us
            </Link>

            <Link
              href="/events"
              onClick={closeMenu}
              className="py-2 text-sm text-slate-300 transition hover:text-cyan-400"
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
              href="https://wa.me/923238874539"
              target="_blank"
              rel="noreferrer"
              onClick={closeMenu}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-1 hover:shadow-lg hover:shadow-cyan-500/20 lg:mt-0"
            >
              Get a Quote <ArrowUpRight size={16} />
            </a>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section className="relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_30%,rgba(14,116,204,0.20),transparent_45%)]" />
        <div className="absolute right-0 top-0 h-full w-px bg-gradient-to-b from-transparent via-cyan-400/30 to-transparent" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 md:py-28 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/5 px-4 py-2 text-xs font-bold tracking-[0.18em] text-cyan-300">
              <Sparkles size={14} />
              GET TO KNOW US
            </div>

            <h1 className="max-w-3xl text-5xl font-black leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
              Building Businesses.
              <span className="mt-2 block bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                Connecting the World.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-400 md:text-lg">
              Empowering businesses through innovation, technology,
              e-commerce solutions, digital services, and global trade.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-4 text-sm font-bold text-white transition hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-500/20"
              >
                Let's Work Together <ArrowUpRight size={18} />
              </Link>

              <a
                href="#about-hunters"
                className="inline-flex items-center gap-3 rounded-xl border border-white/15 px-6 py-4 text-sm font-semibold text-white transition hover:border-cyan-400/50 hover:bg-white/5"
              >
                Discover Our Story <ArrowRight size={17} />
              </a>
            </div>

            <div className="mt-12 flex items-center gap-3 border-t border-white/10 pt-7">
              <span className="h-2.5 w-2.5 rounded-full bg-cyan-400 shadow-[0_0_15px_#22d3ee]" />
              <span className="text-sm text-slate-400">
                Building Global Opportunities Since 2021
              </span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-lg">
            <div className="absolute -inset-8 rounded-full bg-blue-500/10 blur-3xl" />

            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#153c5d] to-[#091d32] p-7 shadow-2xl shadow-black/30 sm:p-10">
              <div className="absolute right-0 top-0 h-48 w-48 rounded-full bg-cyan-400/10 blur-3xl" />

              <div className="relative flex items-center justify-between">
                <span className="text-xs font-bold tracking-[0.2em] text-cyan-300">
                  OUR IDENTITY
                </span>
                <Globe2 className="text-cyan-300" size={23} />
              </div>

              <div className="relative flex min-h-[290px] items-center justify-center py-8">
                <div className="absolute h-64 w-64 rounded-full border border-cyan-300/10" />
                <div className="absolute h-48 w-48 rounded-full border border-cyan-300/15" />
                <div className="absolute h-36 w-36 rounded-full bg-blue-500/10 blur-2xl" />

                <img
                  src="/hunters-logo.png"
                  alt="Hunters Group Logo"
                  className="relative z-10 h-52 w-52 object-contain drop-shadow-[0_10px_35px_rgba(34,211,238,0.18)]"
                />
              </div>

              <div className="relative border-t border-white/10 pt-6 text-center">
                <h2 className="text-2xl font-black tracking-[0.15em]">
                  HUNTERS GROUP
                </h2>
                <p className="mt-2 text-sm text-slate-400">
                  Building Global Opportunities
                </p>
                <div className="mx-auto mt-5 h-px w-20 bg-gradient-to-r from-blue-500 to-cyan-400" />
                <p className="mt-4 text-xs tracking-widest text-cyan-300">
                  INNOVATION · TECHNOLOGY · GLOBAL TRADE
                </p>
              </div>
            </div>

            <div className="absolute -bottom-6 -left-3 flex items-center gap-3 rounded-xl border border-white/10 bg-[#102941] p-4 shadow-xl sm:-left-8">
              <div className="rounded-lg bg-cyan-400/10 p-3 text-cyan-300">
                <Globe2 size={22} />
              </div>
              <div>
                <strong className="block text-sm">Global Vision</strong>
                <span className="text-xs text-slate-400">Local Expertise</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OUR STORY */}
      <section id="about-hunters" className="scroll-mt-24 bg-[#0a2036] py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:px-8">
          <div>
            <span className="text-xs font-bold tracking-[0.2em] text-cyan-400">
              WHO WE ARE
            </span>

            <h2 className="mt-5 text-4xl font-black leading-tight sm:text-5xl">
              More Than a
              <span className="block text-cyan-400">Business Partner.</span>
            </h2>

            <div className="mt-7 h-1 w-20 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400" />

            <div className="mt-10 rounded-2xl border border-white/10 bg-[#102941] p-6">
              <span className="text-sm font-bold text-cyan-300">
                ESTABLISHED
              </span>
              <div className="mt-2 text-5xl font-black">2021</div>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                A vision to connect businesses and create global opportunities.
              </p>
            </div>
          </div>

          <div className="space-y-6 text-base leading-8 text-slate-400">
            <p>
              <strong className="text-white">Hunters Group</strong> is a
              multi-service business and digital solutions company established
              in 2021, with a vision to empower businesses through innovation,
              technology, and global trade. We specialize in Amazon, eBay,
              Etsy, Shopify, Digital Marketing, Website Development, and
              Import & Export Services.
            </p>

            <p>
              Our mission is to help businesses grow locally and internationally
              by providing innovative e-commerce solutions, digital services,
              and global business opportunities. We are committed to building
              long-term partnerships, developing talent, and connecting
              businesses with new markets.
            </p>

            <div className="rounded-r-2xl border-l-4 border-cyan-400 bg-[#102941] p-6">
              <p className="text-lg font-bold leading-8 text-white">
                "Building Businesses, Creating Opportunities, Connecting the
                World."
              </p>
              <span className="mt-3 block text-xs font-bold tracking-widest text-cyan-400">
                THE HUNTERS GROUP PROMISE
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* LEADERSHIP */}
      <section id="leadership" className="py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold tracking-[0.2em] text-cyan-400">
                THE PEOPLE BEHIND THE VISION
              </span>
              <h2 className="mt-4 text-4xl font-black sm:text-5xl">
                Meet Our <span className="text-cyan-400">Leadership</span>
              </h2>
            </div>

            <p className="max-w-md text-sm leading-7 text-slate-400">
              The people guiding Hunters Group's vision, management, and
              business direction.
            </p>
          </div>

          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {leaders.map((leader, index) => (
              <article
                key={leader.name}
                role="button"
                tabIndex={0}
                aria-label={`View ${leader.name}'s profile`}
                onClick={() => setSelectedPerson(leader)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setSelectedPerson(leader);
                  }
                }}
                className={`group cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-[#142f49] to-[#0b2035] transition duration-300 hover:-translate-y-2 hover:border-cyan-400/40 hover:shadow-2xl hover:shadow-blue-950/50 ${
                  index === 0 ? "lg:-translate-y-3" : ""
                }`}
              >
                <div className="relative h-[340px] overflow-hidden bg-[#102941]">
                  <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#0b2035] via-transparent to-transparent" />
                  <img
                    src={leader.image}
                    alt={leader.name}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-105"
                  />
                  <span className="absolute left-5 top-5 z-20 rounded-full border border-cyan-300/30 bg-[#07182b]/80 px-4 py-2 text-xs font-bold tracking-widest text-cyan-300 backdrop-blur">
                    {leader.role}
                  </span>
                  <div className="absolute bottom-5 right-5 z-20 rounded-full bg-cyan-400 p-3 text-[#07182b] transition group-hover:rotate-45">
                    <ArrowUpRight size={19} />
                  </div>
                </div>

                <div className="p-7">
                  <h3 className="text-xl font-bold">{leader.name}</h3>
                  <p className="mt-3 min-h-[78px] text-sm leading-7 text-slate-400">
                    {leader.description}
                  </p>
                  <div className="mt-6 flex items-center gap-2 border-t border-white/10 pt-5 text-sm font-bold text-cyan-400">
                    View Profile <ArrowUpRight size={16} />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* TEAM MEMBERS */}
      <section id="team-members" className="bg-[#0a2036] py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mb-14 text-center">
            <span className="text-xs font-bold tracking-[0.2em] text-cyan-400">
              OUR PEOPLE
            </span>
            <h2 className="mt-4 text-4xl font-black sm:text-5xl">
              Meet Our <span className="text-cyan-400">Team Members</span>
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-400">
              Meet the department heads supporting our trade operations and
              technology.
            </p>
          </div>

          <div className="mx-auto grid max-w-4xl gap-7 md:grid-cols-2">
            {teamMembers.map((member) => (
              <article
                key={member.name}
                role="button"
                tabIndex={0}
                aria-label={`View ${member.name}'s profile`}
                onClick={() => setSelectedPerson(member)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setSelectedPerson(member);
                  }
                }}
                className="group cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-[#102941] transition duration-300 hover:-translate-y-2 hover:border-cyan-400/40"
              >
                <div className="relative h-[330px] overflow-hidden">
                  <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#102941] to-transparent" />
                  <img
                    src={member.image}
                    alt={member.name}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-105"
                  />
                  <span className="absolute left-5 top-5 z-20 rounded-full border border-cyan-300/30 bg-[#07182b]/80 px-4 py-2 text-xs font-bold text-cyan-300 backdrop-blur">
                    {member.role}
                  </span>
                </div>

                <div className="p-7">
                  <h3 className="text-xl font-bold">{member.name}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-400">
                    {member.description}
                  </p>
                  <div className="mt-5 flex items-center gap-2 text-sm font-bold text-cyan-400">
                    View Profile <ArrowUpRight size={16} />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="py-24">
        <div className="mx-auto grid max-w-7xl gap-7 px-5 md:grid-cols-2 lg:px-8">
          <article className="group relative overflow-hidden rounded-3xl border border-blue-400/20 bg-gradient-to-br from-[#123d68] to-[#0b2035] p-9 sm:p-12">
            <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-blue-400/10 blur-3xl transition group-hover:bg-blue-400/20" />
            <div className="relative">
              <div className="mb-9 inline-flex rounded-2xl border border-blue-300/20 bg-blue-400/10 p-4 text-blue-300">
                <Target size={30} />
              </div>
              <span className="block text-xs font-bold tracking-[0.2em] text-blue-300">
                OUR MISSION
              </span>
              <h3 className="mt-4 text-3xl font-black sm:text-4xl">
                Helping Businesses Grow
              </h3>
              <p className="mt-5 max-w-lg text-sm leading-8 text-slate-300">
                To help businesses grow locally and internationally through
                innovative e-commerce solutions, digital services, and global
                business opportunities.
              </p>
            </div>
          </article>

          <article className="group relative overflow-hidden rounded-3xl border border-cyan-400/20 bg-gradient-to-br from-[#12445a] to-[#0b2035] p-9 sm:p-12">
            <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-cyan-400/10 blur-3xl transition group-hover:bg-cyan-400/20" />
            <div className="relative">
              <div className="mb-9 inline-flex rounded-2xl border border-cyan-300/20 bg-cyan-400/10 p-4 text-cyan-300">
                <Eye size={30} />
              </div>
              <span className="block text-xs font-bold tracking-[0.2em] text-cyan-300">
                OUR VISION
              </span>
              <h3 className="mt-4 text-3xl font-black sm:text-4xl">
                Connecting the World
              </h3>
              <p className="mt-5 max-w-lg text-sm leading-8 text-slate-300">
                To build lasting partnerships, develop talent, and connect
                businesses with opportunities across international markets.
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* VALUES */}
      <section className="bg-[#0a2036] py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mb-14 max-w-2xl">
            <span className="text-xs font-bold tracking-[0.2em] text-cyan-400">
              WHAT GUIDES US
            </span>
            <h2 className="mt-4 text-4xl font-black sm:text-5xl">
              The Values <span className="text-cyan-400">Behind Our Work</span>
            </h2>
            <p className="mt-5 text-sm leading-7 text-slate-400">
              The principles that shape how we work with our clients and
              business partners.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {values.map((value) => {
              const Icon = value.icon;

              return (
                <article
                  key={value.title}
                  className="group rounded-2xl border border-white/10 bg-[#102941] p-8 transition duration-300 hover:-translate-y-2 hover:border-cyan-400/40 hover:bg-[#12314c]"
                >
                  <div className="flex items-center justify-between">
                    <div className="rounded-xl bg-cyan-400/10 p-4 text-cyan-300 transition group-hover:bg-cyan-400 group-hover:text-[#07182b]">
                      <Icon size={27} />
                    </div>
                    <span className="text-4xl font-black text-white/10">
                      {value.number}
                    </span>
                  </div>
                  <h3 className="mt-8 text-xl font-bold">{value.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-slate-400">
                    {value.description}
                  </p>
                  <div className="mt-7 h-1 w-12 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 transition-all group-hover:w-20" />
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="relative overflow-hidden py-24">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgba(14,116,204,0.22),transparent_60%)]" />

        <div className="relative mx-auto max-w-5xl px-5 text-center">
          <div className="mx-auto mb-7 inline-flex rounded-2xl border border-cyan-300/20 bg-cyan-400/10 p-4 text-cyan-300">
            <Building2 size={34} />
          </div>

          <span className="text-xs font-bold tracking-[0.2em] text-cyan-400">
            LET'S CREATE SOMETHING GREAT
          </span>

          <h2 className="mt-5 text-4xl font-black leading-tight sm:text-6xl">
            Let's Build New
            <span className="block bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
              Opportunities.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-slate-400 sm:text-base">
            Have a business requirement or want to explore a partnership?
            Let's start a conversation and take your next step forward.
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

          <p className="text-xs text-slate-500">
            © 2026 Hunters Group. All rights reserved.
          </p>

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

      {/* PROFILE MODAL */}
      {selectedPerson && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-md"
          onClick={() => setSelectedPerson(null)}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedPerson.name} profile`}
            onClick={(event) => event.stopPropagation()}
            className="relative my-auto grid w-full max-w-3xl overflow-hidden rounded-3xl border border-white/10 bg-[#102941] shadow-2xl md:grid-cols-2"
          >
            <button
              type="button"
              aria-label="Close profile"
              onClick={() => setSelectedPerson(null)}
              className="absolute right-4 top-4 z-20 rounded-full border border-white/20 bg-[#07182b]/80 p-2 text-white transition hover:bg-cyan-400 hover:text-[#07182b]"
            >
              <X size={20} />
            </button>

            <div className="h-80 bg-[#0a2036] md:h-full">
              <img
                src={selectedPerson.image}
                alt={selectedPerson.name}
                className="h-full w-full object-cover object-top"
              />
            </div>

            <div className="flex flex-col justify-center p-8 sm:p-10">
              <span className="text-xs font-bold tracking-[0.2em] text-cyan-400">
                {selectedPerson.role}
              </span>

              <h2 className="mt-4 text-3xl font-black">
                {selectedPerson.name}
              </h2>

              <div className="mt-5 h-1 w-16 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400" />

              <p className="mt-6 text-sm leading-8 text-slate-400">
                {selectedPerson.description}
              </p>

              <a
                href="https://wa.me/923238874539"
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-flex w-fit items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-3 text-sm font-bold text-white transition hover:-translate-y-1"
              >
                Contact Hunters Group <ArrowUpRight size={17} />
              </a>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}
