
"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Phone,
  MessageCircle,
  Send,
  Menu,
  X,
  Globe,
  CheckCircle2,
  Clock3,
  ShieldCheck,
} from "lucide-react";

export default function ContactPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const whatsapp = "923238874539";

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const message = `Hello Hunters Group!

Name: ${form.name}
Email: ${form.email}
Phone: ${form.phone || "Not provided"}
Service: ${form.service}

Message:
${form.message}`;

    window.open(
      `https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <main className="min-h-screen overflow-hidden bg-[#07182b] text-white">
      {/* NAVIGATION */}
      <header className="relative z-50 border-b border-white/[0.08] bg-[#07182b]/95 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <a href="/" className="flex items-center">
            <img
              src="/hunters-logo.png"
              alt="Hunters Group"
              className="h-12 w-auto object-contain"
            />
          </a>

          <div className="hidden items-center gap-8 text-sm font-medium text-slate-300 md:flex">
            <a href="/#home" className="transition hover:text-cyan-300">Home</a>
            <a href="/about" className="transition hover:text-cyan-300">About Us</a>

            <div className="group relative py-3">
              <a href="/#services" className="flex items-center gap-2 transition hover:text-cyan-300">
                Services <span className="text-xs">⌄</span>
              </a>
              <div className="invisible absolute left-0 top-full w-56 translate-y-2 rounded-2xl border border-white/10 bg-[#102a43] p-2 opacity-0 shadow-2xl transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                {[
                  ["E-Commerce", "/services/ecommerce"],
                  ["Import", "/services/import"],
                  ["Export", "/services/export"],
                  ["Warehousing", "/services/warehousing"],
                  ["Logistics", "/services/logistics"],
                  ["Buyer Support", "/services/buyer-sourcing"],
                  ["Web Development", "/services/web-development"],
                ].map(([label, href]) => (
                  <a key={href} href={href} className="block rounded-xl px-4 py-3 text-sm text-slate-300 transition hover:bg-white/10 hover:text-cyan-300">
                    {label}
                  </a>
                ))}
              </div>
            </div>

            <a href="/results" className="transition hover:text-cyan-300">Results</a>
            <a href="/events" className="transition hover:text-cyan-300">Events</a>
            <a href="/brands" className="transition hover:text-cyan-300">Brands</a>
            <a href="/contact" className="text-cyan-300">Contact</a>
          </div>

          <a
            href={`https://wa.me/${whatsapp}`}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-blue-500/20 transition hover:-translate-y-1 md:flex"
          >
            Let's Talk <ArrowUpRight size={17} />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            className="rounded-xl border border-white/10 p-3 text-white md:hidden"
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </nav>

        {menuOpen && (
          <div className="border-t border-white/10 bg-[#0a2036] px-5 py-5 md:hidden">
            <div className="flex flex-col gap-1">
              {[
                ["Home", "/#home"],
                ["About Us", "/about"],
                ["Services", "/#services"],
                ["E-Commerce", "/services/ecommerce"],
                ["Import", "/services/import"],
                ["Export", "/services/export"],
                ["Warehousing", "/services/warehousing"],
                ["Logistics", "/services/logistics"],
                ["Buyer Support", "/services/buyer-sourcing"],
                ["Web Development", "/services/web-development"],
                ["Results", "/results"],
                ["Events", "/events"],
                ["Brands", "/brands"],
                ["Contact", "/contact"],
              ].map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  onClick={closeMenu}
                  className={`rounded-xl px-4 py-3 text-sm transition ${
                    label === "Contact"
                      ? "bg-blue-500/10 text-cyan-300"
                      : "text-slate-300 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {label}
                </a>
              ))}
              <a
                href={`https://wa.me/${whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-3 font-bold text-white"
              >
                Let's Talk <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
        )}
      </header>

      {/* HERO */}
      <section className="relative">
        <div className="absolute -left-40 top-10 h-96 w-96 rounded-full bg-blue-600/10 blur-[120px]" />
        <div className="absolute -right-40 top-20 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 md:py-28 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
          <div>
            <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-cyan-400/20 bg-cyan-400/[0.07] px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_12px_#22d3ee]" />
              <span className="text-xs font-bold tracking-[0.2em] text-cyan-300">
                CONTACT HUNTERS GROUP
              </span>
            </div>

            <h1 className="max-w-3xl text-5xl font-bold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
              Every Great
              <br />
              Partnership
              <br />
              <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-sky-200 bg-clip-text text-transparent">
                Starts Here.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-400 md:text-lg">
              Have a business idea, a project, or a global trade requirement?
              Let's connect and explore how Hunters Group can help move your
              business forward.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#contact-form"
                className="inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-7 py-4 font-bold text-white shadow-xl shadow-blue-600/20 transition hover:-translate-y-1"
              >
                Start a Conversation <ArrowRight size={18} />
              </a>
              <a
                href={`https://wa.me/${whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-7 py-4 font-semibold text-white transition hover:border-cyan-400/40 hover:bg-white/[0.08]"
              >
                <MessageCircle size={18} /> WhatsApp Us
              </a>
            </div>

            <div className="mt-12 flex flex-wrap gap-8 border-t border-white/10 pt-8">
              <div>
                <p className="text-2xl font-bold text-white">Global</p>
                <p className="mt-1 text-xs text-slate-500">Business Connections</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-white">Multiple</p>
                <p className="mt-1 text-xs text-slate-500">Business Solutions</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-white">One</p>
                <p className="mt-1 text-xs text-slate-500">Dedicated Team</p>
              </div>
            </div>
          </div>

          {/* HERO VISUAL */}
          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-blue-500/20 to-cyan-400/10 blur-2xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#163b5c] via-[#0c2944] to-[#07182b] p-7 shadow-2xl md:p-10">
              <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border border-cyan-300/10" />
              <div className="absolute -right-10 -top-10 h-44 w-44 rounded-full border border-cyan-300/10" />

              <div className="relative">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold tracking-[0.2em] text-cyan-300">
                    LET'S CONNECT
                  </span>
                  <Globe className="text-cyan-300" size={25} />
                </div>

                <div className="my-12 flex min-h-52 items-center justify-center">
                  <div className="relative flex h-48 w-48 items-center justify-center rounded-full border border-cyan-300/20 bg-blue-500/[0.07] shadow-[0_0_80px_rgba(34,211,238,0.12)]">
                    <div className="absolute inset-4 rounded-full border border-dashed border-cyan-300/30" />
                    <div className="absolute inset-9 rounded-full border border-cyan-300/20" />
                    <div className="flex h-24 w-24 items-center justify-center rounded-3xl border border-cyan-300/20 bg-gradient-to-br from-blue-500/30 to-cyan-400/20">
                      <MessageCircle size={43} className="text-cyan-200" />
                    </div>
                    <span className="absolute -right-2 top-8 h-4 w-4 rounded-full bg-cyan-300 shadow-[0_0_20px_#22d3ee]" />
                    <span className="absolute -bottom-1 left-8 h-3 w-3 rounded-full bg-blue-400 shadow-[0_0_15px_#60a5fa]" />
                  </div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-5 backdrop-blur">
                  <p className="text-lg font-bold">Your Next Opportunity.</p>
                  <p className="mt-2 text-sm leading-6 text-slate-400">
                    One conversation can open the door to new markets,
                    partnerships, and possibilities.
                  </p>
                  <a
                    href="#contact-form"
                    className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-cyan-300 transition hover:text-white"
                  >
                    Tell us your plans <ArrowRight size={16} />
                  </a>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-5 -left-4 hidden items-center gap-3 rounded-2xl border border-white/10 bg-[#102b45] p-4 shadow-xl sm:flex">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-300">
                <CheckCircle2 size={23} />
              </div>
              <div>
                <p className="text-sm font-bold">Let's Work Together</p>
                <p className="mt-1 text-xs text-slate-400">Your inquiry matters</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT INTRO */}
      <section className="border-y border-white/[0.07] bg-[#0a2036]">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 px-5 py-10 md:flex-row md:items-center lg:px-8">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-cyan-300">GET IN TOUCH</p>
            <h2 className="mt-2 text-2xl font-bold md:text-3xl">
              How Can We Help You?
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-slate-400 md:text-base">
            Choose the best way to reach our team or share your requirements
            through the inquiry form. We're ready to hear from you.
          </p>
        </div>
      </section>

      {/* CONTACT DETAILS + FORM */}
      <section className="relative px-5 py-20 md:py-28" id="contact-form">
        <div className="absolute left-0 top-40 h-72 w-72 rounded-full bg-blue-600/[0.07] blur-[100px]" />

        <div className="relative mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:gap-12">
          {/* CONTACT INFORMATION */}
          <aside className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#153956] to-[#0b2035] p-7 md:p-10">
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border border-cyan-300/10" />
            <div className="relative">
              <span className="text-xs font-bold tracking-[0.2em] text-cyan-300">
                CONTACT DETAILS
              </span>

              <h2 className="mt-5 text-3xl font-bold leading-tight md:text-4xl">
                Let's Start a
                <span className="block text-cyan-300">Conversation.</span>
              </h2>

              <p className="mt-5 text-sm leading-7 text-slate-400">
                Connect with our team for business inquiries, service
                information, and potential partnerships.
              </p>

              <div className="mt-10 space-y-4">
                <a
                  href={`https://wa.me/${whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition hover:border-cyan-300/30 hover:bg-white/[0.08]"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-300">
                    <MessageCircle size={22} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs text-slate-400">WhatsApp</span>
                    <span className="mt-1 block font-bold text-white">+92 323 8874539</span>
                  </span>
                  <ArrowUpRight size={18} className="text-slate-500 transition group-hover:text-cyan-300" />
                </a>

                <a
                  href={`tel:+${whatsapp}`}
                  className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition hover:border-cyan-300/30 hover:bg-white/[0.08]"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-400/10 text-blue-300">
                    <Phone size={22} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs text-slate-400">Call Us</span>
                    <span className="mt-1 block font-bold text-white">+92 323 8874539</span>
                  </span>
                  <ArrowUpRight size={18} className="text-slate-500 transition group-hover:text-cyan-300" />
                </a>

                <a
                  href="https://www.instagram.com/hunters_group71/"
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition hover:border-cyan-300/30 hover:bg-white/[0.08]"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-pink-400/10 text-pink-300">
                    <span className="text-lg font-bold">IG</span>
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs text-slate-400">Instagram</span>
                    <span className="mt-1 block font-bold text-white">@hunters_group71</span>
                  </span>
                  <ArrowUpRight size={18} className="text-slate-500 transition group-hover:text-cyan-300" />
                </a>

                <a
                  href="https://www.facebook.com/Huntersgroup71/"
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition hover:border-cyan-300/30 hover:bg-white/[0.08]"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-400/10 text-blue-300">
                    <span className="text-lg font-bold">f</span>
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs text-slate-400">Facebook</span>
                    <span className="mt-1 block font-bold text-white">Hunters Group</span>
                  </span>
                  <ArrowUpRight size={18} className="text-slate-500 transition group-hover:text-cyan-300" />
                </a>
              </div>

              <div className="mt-9 flex items-start gap-3 border-t border-white/10 pt-7">
                <Globe size={22} className="mt-1 shrink-0 text-cyan-300" />
                <p className="text-sm leading-6 text-slate-400">
                  Connecting businesses to opportunities beyond borders.
                </p>
              </div>
            </div>
          </aside>

          {/* INQUIRY FORM */}
          <div className="rounded-[2rem] border border-white/10 bg-[#0b2035] p-7 shadow-2xl shadow-black/10 md:p-10 lg:p-12">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <span className="text-xs font-bold tracking-[0.2em] text-cyan-300">
                  SEND AN INQUIRY
                </span>
                <h2 className="mt-4 text-3xl font-bold md:text-4xl">
                  Tell Us About Your Project
                </h2>
                <p className="mt-3 text-sm leading-7 text-slate-400">
                  Share a few details and we'll prepare your inquiry for WhatsApp.
                </p>
              </div>
              <div className="hidden h-14 w-14 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-300 sm:flex">
                <Send size={25} />
              </div>
            </div>

            <form onSubmit={handleSubmit} className="mt-10 space-y-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-sm font-semibold text-slate-300">
                    Full Name <span className="text-cyan-300">*</span>
                  </span>
                  <input
                    required
                    autoComplete="name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Enter your full name"
                    className="w-full rounded-xl border border-white/10 bg-[#07182b] px-4 py-4 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/10"
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-semibold text-slate-300">
                    Email Address <span className="text-cyan-300">*</span>
                  </span>
                  <input
                    type="email"
                    required
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-white/10 bg-[#07182b] px-4 py-4 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/10"
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-semibold text-slate-300">
                    Phone Number
                  </span>
                  <input
                    type="tel"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+92 ..."
                    className="w-full rounded-xl border border-white/10 bg-[#07182b] px-4 py-4 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/10"
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-semibold text-slate-300">
                    Service Interested In <span className="text-cyan-300">*</span>
                  </span>
                  <select
                    required
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                    className="w-full rounded-xl border border-white/10 bg-[#07182b] px-4 py-4 text-sm text-white outline-none transition focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/10"
                  >
                    <option value="">Select a service</option>
                    <option value="E-Commerce">E-Commerce</option>
                    <option value="Import">Import</option>
                    <option value="Export">Export</option>
                    <option value="Warehousing">Warehousing</option>
                    <option value="Logistics">Logistics</option>
                    <option value="Buyer Support">Buyer Support</option>
                    <option value="Web Development">Web Development</option>
                    <option value="General Inquiry">General Inquiry</option>
                  </select>
                </label>
              </div>

              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-slate-300">
                  Your Message <span className="text-cyan-300">*</span>
                </span>
                <textarea
                  required
                  rows={6}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell us about your requirements, goals, or project..."
                  className="w-full resize-y rounded-xl border border-white/10 bg-[#07182b] px-4 py-4 text-sm leading-7 text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/10"
                />
              </label>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-4 font-bold text-white shadow-xl shadow-blue-600/20 transition hover:-translate-y-1 hover:shadow-cyan-500/20"
              >
                Continue to WhatsApp <Send size={18} />
              </button>

              <p className="text-center text-xs leading-6 text-slate-500">
                WhatsApp will open with your inquiry ready to send. You'll need
                to press Send in WhatsApp.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="border-y border-white/[0.07] bg-[#0a2036]">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 sm:grid-cols-3 lg:px-8">
          <div className="flex items-center gap-4">
            <ShieldCheck className="shrink-0 text-cyan-300" size={28} />
            <div>
              <p className="font-bold">Professional Support</p>
              <p className="mt-1 text-xs text-slate-500">Business-focused communication</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <MessageCircle className="shrink-0 text-cyan-300" size={28} />
            <div>
              <p className="font-bold">Direct Communication</p>
              <p className="mt-1 text-xs text-slate-500">Connect with our team on WhatsApp</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Clock3 className="shrink-0 text-cyan-300" size={28} />
            <div>
              <p className="font-bold">Inquiry Ready</p>
              <p className="mt-1 text-xs text-slate-500">Share your requirements anytime</p>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-5 py-20 md:py-24">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-cyan-300/20 bg-gradient-to-r from-[#123c65] via-[#105078] to-[#0d3853] px-7 py-14 text-center md:px-14 md:py-20">
          <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-blue-400/10 blur-3xl" />
          <div className="absolute -bottom-28 -right-20 h-72 w-72 rounded-full bg-cyan-300/10 blur-3xl" />
          <div className="relative">
            <span className="text-xs font-bold tracking-[0.2em] text-cyan-200">
              YOUR NEXT STEP STARTS HERE
            </span>
            <h2 className="mx-auto mt-5 max-w-3xl text-3xl font-bold leading-tight md:text-5xl">
              Ready to Explore New Opportunities?
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-blue-100/70 md:text-base">
              Let's discuss your requirements and find the right way forward
              for your business.
            </p>
            <a
              href={`https://wa.me/${whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="mt-9 inline-flex items-center gap-3 rounded-xl bg-white px-7 py-4 font-bold !text-[#0756a5] transition hover:-translate-y-1 hover:bg-blue-50"
            >
              Talk to Our Team <ArrowUpRight size={19} />
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-[#061526] px-5 py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-7 md:flex-row lg:px-3">
          <div className="flex flex-col items-center gap-3 md:items-start">
            <a href="/">
              <img
                src="/hunters-logo.png"
                alt="Hunters Group"
                className="h-12 w-auto object-contain"
              />
            </a>
            <p className="max-w-sm text-center text-xs leading-6 text-slate-500 md:text-left">
              Connecting businesses to opportunities through global trade,
              e-commerce, and logistics.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-sm text-slate-400">
            <a href="/" className="transition hover:text-cyan-300">Home</a>
            <a href="/about" className="transition hover:text-cyan-300">About</a>
            <a href="/services/ecommerce" className="transition hover:text-cyan-300">Services</a>
            <a href="/results" className="transition hover:text-cyan-300">Results</a>
            <a href="/contact" className="text-cyan-300">Contact</a>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="https://www.instagram.com/hunters_group71/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-slate-400 transition hover:border-cyan-300/30 hover:text-cyan-300"
            >
              <span className="text-lg font-bold">IG</span>
            </a>
            <a
              href="https://www.facebook.com/Huntersgroup71/"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-slate-400 transition hover:border-cyan-300/30 hover:text-cyan-300"
            >
              <span className="text-lg font-bold">f</span>
            </a>
            <a
              href={`https://wa.me/${whatsapp}`}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-slate-400 transition hover:border-cyan-300/30 hover:text-cyan-300"
            >
              <MessageCircle size={18} />
            </a>
          </div>
        </div>

        <div className="mx-auto mt-8 max-w-7xl border-t border-white/[0.07] pt-6 text-center">
          <p className="text-xs text-slate-600">
            © 2026 Hunters Group. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
