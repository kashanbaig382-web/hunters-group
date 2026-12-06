
"use client";

import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Smartphone,
  Palette,
  Gauge,
  Search,
  MessageCircle,
  Globe2,
  ShoppingCart,
  LayoutTemplate,
  Menu,
  X,
  Monitor,
  Layers,
  Rocket,
} from "lucide-react";

const services = [
  {
    icon: Globe2,
    title: "Business Websites",
    description:
      "Professional websites that build trust and showcase your business online.",
  },
  {
    icon: Smartphone,
    title: "Responsive Web Design",
    description:
      "A smooth browsing experience across phones, tablets and desktops.",
  },
  {
    icon: LayoutTemplate,
    title: "Landing Pages",
    description:
      "Focused landing pages designed to turn visitors into inquiries.",
  },
  {
    icon: Gauge,
    title: "Website Optimization",
    description:
      "Improve website speed, usability and the overall user experience.",
  },
  {
    icon: Search,
    title: "SEO-Friendly Structure",
    description:
      "Organized website pages that are easier for search engines to understand.",
  },
  {
    icon: ShoppingCart,
    title: "E-Commerce Websites",
    description:
      "Online stores that showcase products and make shopping easier.",
  },
];

const process = [
  {
    number: "01",
    title: "Discovery",
    description: "We understand your business, goals and requirements.",
  },
  {
    number: "02",
    title: "Design",
    description: "We plan a modern design that matches your brand.",
  },
  {
    number: "03",
    title: "Development",
    description: "We build a responsive and user-friendly website.",
  },
  {
    number: "04",
    title: "Launch",
    description: "We review your website and prepare it to go live.",
  },
];

const serviceLinks = [
  { label: "E-Commerce", href: "/services/ecommerce" },
  { label: "Import", href: "/services/import" },
  { label: "Export", href: "/services/export" },
  { label: "Warehousing", href: "/services/warehousing" },
  { label: "Logistics", href: "/services/logistics" },
  { label: "Buyer Sourcing", href: "/services/buyer-sourcing" },
  { label: "Web Development", href: "/services/web-development" },
];

const whatsappLink =
  "https://wa.me/923238874539?text=" +
  encodeURIComponent(
    "Hi Hunters Group, I want to discuss a website project."
  );

export default function WebDevelopmentPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
    setServicesOpen(false);
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#07182b] text-white">

      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#07182b]/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-10">
          <a href="/" className="flex items-center gap-3">
            <img
              src="/hunters-logo.png"
              alt="Hunters Group"
              className="h-10 w-10 object-contain"
            />
            <span className="text-lg font-extrabold tracking-tight">
              HUNTERS <span className="text-[#35c7ff]">GROUP</span>
            </span>
          </a>

          <button
            type="button"
            className="rounded-lg border border-white/10 p-2 text-white md:hidden"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>

          <nav
            className={`${
              menuOpen
                ? "absolute left-0 right-0 top-full flex flex-col items-stretch border-b border-white/10 bg-[#07182b] p-5 shadow-2xl"
                : "hidden"
            } md:static md:flex md:flex-row md:items-center md:gap-7 md:border-0 md:bg-transparent md:p-0 md:shadow-none`}
          >
            <a
              href="/#home"
              onClick={closeMenu}
              className="py-3 text-sm font-medium text-slate-300 transition hover:text-[#35c7ff] md:py-0"
            >
              Home
            </a>

            <a
              href="/about"
              onClick={closeMenu}
              className="py-3 text-sm font-medium text-slate-300 transition hover:text-[#35c7ff] md:py-0"
            >
              About Us
            </a>

            <a
              href="/#team"
              onClick={closeMenu}
              className="py-3 text-sm font-medium text-slate-300 transition hover:text-[#35c7ff] md:py-0"
            >
              Our Team
            </a>

            <div className="relative">
              <button
                type="button"
                className="flex w-full items-center justify-between gap-2 py-3 text-left text-sm font-medium text-slate-300 transition hover:text-[#35c7ff] md:w-auto md:py-0"
                aria-expanded={servicesOpen}
                onClick={() => setServicesOpen(!servicesOpen)}
              >
                Services
                <span className={`transition ${servicesOpen ? "rotate-180" : ""}`}>
                  ⌄
                </span>
              </button>

              {servicesOpen && (
                <div className="mt-2 max-h-64 overflow-y-auto rounded-xl border border-white/10 bg-[#102943] p-2 shadow-xl md:absolute md:left-0 md:top-full md:mt-4 md:w-56">
                  {serviceLinks.map((service) => (
                    <a
                      key={service.href}
                      href={service.href}
                      onClick={closeMenu}
                      className="block rounded-lg px-4 py-3 text-sm text-slate-300 transition hover:bg-blue-500/10 hover:text-[#35c7ff]"
                    >
                      {service.label}
                    </a>
                  ))}
                </div>
              )}
            </div>

            <a
              href="/contact"
              onClick={closeMenu}
              className="py-3 text-sm font-medium text-slate-300 transition hover:text-[#35c7ff] md:py-0"
            >
              Contact
            </a>

            <a
              href="https://wa.me/923238874539"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-3 text-sm font-bold !text-white transition hover:-translate-y-0.5 md:mt-0"
            >
              Let's Talk <ArrowRight size={16} />
            </a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="relative isolate">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(0,126,255,0.17),transparent_45%)]" />
        <div className="absolute -left-40 top-32 -z-10 h-96 w-96 rounded-full bg-blue-600/10 blur-[120px]" />

        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-2 lg:px-10">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-sm font-semibold text-[#35c7ff]">
              <Code2 size={17} />
              WEB DEVELOPMENT SERVICES
            </span>

            <h1 className="mt-7 max-w-2xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Websites That Make Your
              <span className="block bg-gradient-to-r from-[#168bff] to-[#35c7ff] bg-clip-text text-transparent">
                Business Stand Out.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-400 sm:text-lg">
              We create modern, responsive and user-friendly websites
              that strengthen your brand, showcase your services and
              help your business grow online.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-4 font-bold !text-white shadow-lg shadow-blue-950/30 transition hover:-translate-y-1"
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                Discuss Your Project <ArrowRight size={18} />
              </a>

              <a
                className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/5 px-6 py-4 font-semibold text-white transition hover:border-cyan-400/40 hover:bg-white/10"
                href="#wd-services"
              >
                Explore Services
              </a>
            </div>

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-400">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-cyan-400" />
                Modern Design
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-cyan-400" />
                Mobile Friendly
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-cyan-400" />
                Business Focused
              </span>
            </div>
          </div>

          {/* Website Preview */}
          <div className="relative">
            <div className="absolute -inset-5 rounded-3xl bg-blue-500/15 blur-3xl" />

            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#102943] p-3 shadow-2xl shadow-black/30">
              <div className="flex items-center gap-2 rounded-t-xl border-b border-white/10 bg-[#0b2035] px-4 py-4">
                <span className="h-3 w-3 rounded-full bg-red-400" />
                <span className="h-3 w-3 rounded-full bg-yellow-400" />
                <span className="h-3 w-3 rounded-full bg-green-400" />
                <div className="ml-4 flex-1 rounded-md bg-white/5 px-4 py-2 text-center text-xs text-slate-400">
                  yourbusiness.com
                </div>
              </div>

              <div className="rounded-b-xl bg-gradient-to-br from-[#102f50] to-[#07182b] p-5 sm:p-8">
                <div className="flex items-center justify-between border-b border-white/10 pb-5">
                  <strong className="text-sm tracking-wider text-white">
                    YOUR BRAND
                  </strong>
                  <span className="hidden text-[10px] tracking-wider text-slate-400 sm:block">
                    HOME&nbsp;&nbsp; ABOUT&nbsp;&nbsp; SERVICES
                  </span>
                  <Menu size={20} className="text-[#35c7ff] sm:hidden" />
                </div>

                <div className="py-12 sm:py-16">
                  <span className="text-xs font-bold tracking-[0.2em] text-[#35c7ff]">
                    WELCOME TO YOUR WEBSITE
                  </span>
                  <h2 className="mt-4 max-w-sm text-3xl font-extrabold leading-tight sm:text-4xl">
                    Build Your Digital Presence.
                  </h2>
                  <p className="mt-4 text-sm leading-6 text-slate-400">
                    A better online experience starts here.
                  </p>
                  <div className="mt-6 inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-3 text-sm font-bold text-white">
                    Get Started <ArrowUpRight size={15} />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div className="h-20 rounded-lg border border-white/10 bg-white/5" />
                  <div className="h-20 rounded-lg border border-white/10 bg-white/5" />
                  <div className="h-20 rounded-lg border border-white/10 bg-white/5" />
                </div>
              </div>
            </div>

            <div className="absolute -bottom-7 -left-3 flex items-center gap-3 rounded-2xl border border-white/10 bg-[#142f49] p-4 shadow-2xl sm:-left-8">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/15 text-[#35c7ff]">
                <Code2 size={23} />
              </div>
              <div>
                <strong className="text-sm text-white">
                  Built for Your Business
                </strong>
                <p className="mt-1 text-xs text-slate-400">
                  Design · Development · Growth
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="wd-services" className="scroll-mt-24 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#35c7ff]">
              WHAT WE OFFER
            </p>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Everything Your Website{" "}
              <span className="text-[#35c7ff]">Needs to Succeed</span>
            </h2>
            <p className="mt-4 leading-8 text-slate-400">
              From your first business website to a complete online store,
              we turn your ideas into a professional digital experience.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <article
                  className="group rounded-2xl border border-white/10 bg-gradient-to-br from-[#142f49] to-[#0b2035] p-7 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:shadow-xl hover:shadow-blue-950/30"
                  key={service.title}
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-[#35c7ff] transition group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-cyan-500 group-hover:text-white">
                    <Icon size={25} />
                  </div>

                  <p className="mt-6 text-sm font-semibold text-[#35c7ff]">
                    {String(index + 1).padStart(2, "0")}
                  </p>

                  <h3 className="mt-2 text-xl font-bold text-white">
                    {service.title}
                  </h3>

                  <p className="mt-3 leading-7 text-slate-400">
                    {service.description}
                  </p>

                  <a
                    href="/contact"
                    className="mt-6 inline-flex items-center gap-2 font-semibold text-[#35c7ff] transition hover:text-white"
                  >
                    Discuss Your Project <ArrowRight size={16} />
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="border-y border-white/5 bg-[#0a2036] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#35c7ff]">
              OUR WORK PROCESS
            </p>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
              From Idea to <span className="text-[#35c7ff]">Launch</span>
            </h2>
            <p className="mt-4 leading-8 text-slate-400">
              A straightforward process to keep your project organized.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((step) => (
              <article
                className="rounded-2xl border border-white/10 bg-gradient-to-br from-[#142f49] to-[#0b2035] p-6 transition hover:border-cyan-400/30"
                key={step.number}
              >
                <span className="text-3xl font-extrabold text-[#35c7ff]">
                  {step.number}
                </span>
                <h3 className="mt-5 text-lg font-bold text-white">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-400">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-2 lg:px-10">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#35c7ff]">
            WHY HUNTERS GROUP
          </p>

          <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
            A Website That Works{" "}
            <span className="text-[#35c7ff]">for Your Business</span>
          </h2>

          <p className="mt-5 leading-8 text-slate-400">
            Your website is often the first impression customers have
            of your business. We focus on creating an online presence
            that looks professional and is easy to use.
          </p>

          <ul className="mt-8 space-y-4">
            {[
              "Modern and professional design",
              "Responsive layouts for different screens",
              "Clear navigation and user-friendly structure",
              "SEO-friendly website structure",
              "Solutions tailored to your goals",
            ].map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 text-sm text-slate-300 sm:text-base"
              >
                <CheckCircle2
                  size={19}
                  className="shrink-0 text-[#35c7ff]"
                />
                {item}
              </li>
            ))}
          </ul>

          <a
            href="/contact"
            className="mt-9 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-4 font-bold !text-white transition hover:-translate-y-1"
          >
            Start Your Project <ArrowRight size={18} />
          </a>
        </div>

        <div className="relative">
          <div className="absolute -inset-5 rounded-3xl bg-blue-500/10 blur-3xl" />

          <div className="relative rounded-3xl border border-white/10 bg-gradient-to-br from-[#142f49] to-[#0b2035] p-8 sm:p-12">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white">
              <Palette size={34} />
            </div>

            <h3 className="mt-8 text-3xl font-extrabold text-white">
              Your Vision.
              <span className="block text-[#35c7ff]">
                Our Expertise.
              </span>
            </h3>

            <p className="mt-5 leading-8 text-slate-400">
              A digital experience designed around your brand,
              your audience and your goals.
            </p>

            <div className="mt-9 grid grid-cols-3 gap-3">
              <div className="rounded-xl border border-white/10 bg-white/5 p-4 text-center">
                <Monitor className="mx-auto text-[#35c7ff]" size={25} />
                <p className="mt-3 text-xs font-semibold text-slate-300">
                  Design
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-4 text-center">
                <Layers className="mx-auto text-[#35c7ff]" size={25} />
                <p className="mt-3 text-xs font-semibold text-slate-300">
                  Development
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-4 text-center">
                <Rocket className="mx-auto text-[#35c7ff]" size={25} />
                <p className="mt-3 text-xs font-semibold text-slate-300">
                  Performance
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 pb-20 sm:px-8 sm:pb-24 lg:px-10">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-blue-400/20 bg-gradient-to-r from-[#0756a5] via-[#087fc9] to-[#087fae] px-6 py-14 text-center sm:px-12 sm:py-20">
          <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full border-[40px] border-white/10" />
          <div className="absolute -bottom-28 left-1/4 h-64 w-64 rounded-full bg-cyan-300/20 blur-3xl" />

          <div className="relative mx-auto max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-100">
              LET'S BUILD SOMETHING GREAT
            </p>

            <h2 className="mt-5 text-3xl font-extrabold leading-tight text-white sm:text-5xl">
              Ready to Take Your Business Online?
            </h2>

            <p className="mt-5 leading-8 text-blue-100">
              Tell us about your idea and let's discuss a website
              that fits your business needs.
            </p>

            <a
              className="mt-8 inline-flex items-center justify-center gap-2 rounded-xl !bg-white px-7 py-4 font-bold !text-[#0756a5] transition hover:-translate-y-1 hover:!bg-blue-50"
              href="https://wa.me/923238874539?text=Hi%20Hunters%20Group%2C%20I%20am%20interested%20in%20your%20web%20development%20services."
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={18} />
              Chat With Our Team
              <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#061526]">
        <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:px-10">
          <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div>
              <a href="/" className="inline-flex items-center gap-3">
                <img
                  src="/hunters-logo.png"
                  alt="Hunters Group"
                  className="h-10 w-10 object-contain"
                />
                <span className="font-extrabold tracking-tight text-white">
                  HUNTERS <span className="text-[#35c7ff]">GROUP</span>
                </span>
              </a>

              <p className="mt-4 max-w-sm text-sm leading-7 text-slate-400">
                Connecting businesses with opportunities through
                professional services and digital solutions.
              </p>
            </div>

            <div className="flex flex-wrap gap-5 text-sm font-medium text-slate-400">
              <a href="/" className="transition hover:text-[#35c7ff]">
                Home
              </a>
              <a href="/#services" className="transition hover:text-[#35c7ff]">
                Services
              </a>
              <a href="/contact" className="transition hover:text-[#35c7ff]">
                Contact
              </a>
              <a
                href="https://www.instagram.com/hunters_group71/"
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-[#35c7ff]"
              >
                Instagram
              </a>
              <a
                href="https://www.facebook.com/Huntersgroup71/"
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-[#35c7ff]"
              >
                Facebook
              </a>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
            <span>© 2026 Hunters Group. All rights reserved.</span>
            <a
              href="https://wa.me/923238874539"
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-[#35c7ff]"
            >
              WhatsApp: +92 323 8874539
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
