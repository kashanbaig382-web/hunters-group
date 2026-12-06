
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Store,
  Search,
  Tags,
  Package,
  Palette,
  TrendingUp,
  Headset,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Etsy Shop Services | Hunters Group",
  description:
    "Explore Etsy shop setup, product listings, keyword research, Etsy SEO, product presentation, and shop optimization with Hunters Group.",
  openGraph: {
    title: "Etsy Shop Services | Hunters Group",
    description:
      "Build and improve your Etsy shop with product research, listing support, keyword optimisation and shop services from Hunters Group.",
    type: "website",
  },
};

const whatsappBase = "https://wa.me/923238874539?text=";

const whatsappLink =
  whatsappBase +
  encodeURIComponent(
    "Hello Hunters Group, I am interested in Etsy Shop Services. Please share the available services and pricing."
  );

const services = [
  {
    icon: Store,
    number: "01",
    title: "Etsy Shop Setup",
    description:
      "Get guidance on shop setup, shop organization, and preparing essential details for your Etsy selling journey.",
  },
  {
    icon: Package,
    number: "02",
    title: "Product Listing Creation",
    description:
      "Organize product titles, descriptions, images, variations, and listing details for your shop.",
  },
  {
    icon: Search,
    number: "03",
    title: "Product & Market Research",
    description:
      "Explore relevant product ideas, customer interests, competing listings, and market opportunities.",
  },
  {
    icon: Tags,
    number: "04",
    title: "Tags & Keyword Research",
    description:
      "Identify relevant search phrases and tags to improve the clarity and discoverability of your listings.",
  },
  {
    icon: TrendingUp,
    number: "05",
    title: "Etsy SEO",
    description:
      "Improve listing titles, tags, descriptions, and other relevant elements of your Etsy shop's search presence.",
  },
  {
    icon: Palette,
    number: "06",
    title: "Product Presentation",
    description:
      "Improve product image presentation, listing consistency, and the overall visual appearance of your shop.",
  },
];

const process = [
  {
    number: "01",
    title: "Understand Your Products",
    description:
      "Tell us what you sell, your target customers, and your current shop status.",
  },
  {
    number: "02",
    title: "Review Your Requirements",
    description:
      "Discuss the listing, research, SEO, and shop optimization support you need.",
  },
  {
    number: "03",
    title: "Plan The Next Steps",
    description:
      "Agree on the scope of work, responsibilities, and a suitable workflow.",
  },
];

export default function EtsyPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#07182b] text-white">

      {/* HEADER */}
      <header className="relative z-20 border-b border-white/10 bg-[#07182b]/95">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-5 py-5 sm:px-8">

          <Link href="/" className="flex shrink-0 items-center gap-3">
            <img
              src="/hunters-logo.png"
              alt="Hunters Group logo"
              className="h-10 w-10 object-contain"
            />
            <span className="text-lg font-extrabold tracking-wide">
              HUNTER$ <span className="text-[#168cff]">GROUP</span>
            </span>
          </Link>

          <Link
            href="/services/ecommerce"
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-300 transition hover:text-[#38b5ff]"
          >
            <ArrowLeft size={16} />
            <span className="hidden sm:inline">All E-Commerce Services</span>
            <span className="sm:hidden">All Services</span>
          </Link>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#087cf0] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#1697ff] sm:px-5"
          >
            Get a Quote <ArrowUpRight size={16} />
          </a>
        </div>
      </header>

      {/* HERO */}
      <section className="relative border-b border-white/10">
        <div className="pointer-events-none absolute -right-40 -top-32 h-[500px] w-[500px] rounded-full bg-blue-600/15 blur-[130px]" />
        <div className="pointer-events-none absolute -bottom-40 left-0 h-[350px] w-[350px] rounded-full bg-cyan-500/10 blur-[120px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 md:grid-cols-2 md:py-28">

          <div>
            <div className="mb-7 inline-flex items-center gap-3 border border-blue-400/30 bg-blue-500/10 px-4 py-3">
              <img
                src="https://cdn.simpleicons.org/etsy/F1641E"
                alt="Etsy"
                className="h-8 w-8 object-contain"
              />
              <span className="h-7 w-px bg-white/20" />
              <span className="text-sm font-semibold text-slate-300">
                Shop Services
              </span>
            </div>

            <span className="block text-xs font-extrabold tracking-[0.25em] text-[#38b5ff]">
              ETSY MARKETPLACE SOLUTIONS
            </span>

            <h1 className="mt-5 max-w-2xl text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl lg:text-[62px]">
              Build a stronger
              <span className="mt-1 block bg-gradient-to-r from-[#1a8fff] to-[#35c7ff] bg-clip-text text-transparent">
                Etsy shop.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
              Explore practical Etsy support for shop setup, product listings,
              keyword research, search optimization, and product presentation.
              Let's identify the right services for your business.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 rounded-lg bg-[#087cf0] px-6 py-4 font-bold text-white transition hover:bg-[#1697ff]"
              >
                Discuss Your Requirements
                <ArrowUpRight size={18} />
              </a>

              <a
                href="#etsy-services"
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-6 py-4 font-semibold text-slate-200 transition hover:border-blue-400 hover:text-white"
              >
                Explore Services
                <ArrowRight size={18} />
              </a>
            </div>

            <div className="mt-12 grid max-w-lg grid-cols-2 gap-5 border-t border-white/10 pt-7">
              <div>
                <p className="text-2xl font-black text-white">06</p>
                <p className="mt-1 text-xs tracking-wide text-slate-400">
                  Service Areas
                </p>
              </div>
              <div>
                <p className="text-2xl font-black text-white">360°</p>
                <p className="mt-1 text-xs tracking-wide text-slate-400">
                  Shop Support
                </p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-blue-500/10 blur-2xl" />

            <div className="relative overflow-hidden rounded-2xl border border-blue-300/20 bg-[#102a43] p-3 shadow-2xl shadow-blue-950/40">
              <img
                src="/services/ecommerce.png"
                alt="Online business owner managing an e-commerce store"
                className="h-[300px] w-full rounded-xl object-cover sm:h-[420px]"
              />

              <div className="absolute inset-x-3 bottom-3 rounded-xl border border-white/10 bg-[#07182b]/90 p-5 backdrop-blur-md sm:p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/15 text-[#36adff]">
                    <Palette size={22} />
                  </div>
                  <div>
                    <p className="font-bold text-white">
                      Etsy Shop Support
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      Listings, visuals and discoverability
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute -right-3 -top-5 hidden rounded-xl border border-blue-300/20 bg-[#102a43] px-5 py-4 shadow-xl sm:block">
              <div className="flex items-center gap-2 text-sm font-bold text-white">
                <Sparkles size={16} className="text-[#36adff]" />
                Shop Optimisation
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="etsy-services" className="relative py-20 md:py-28">
        <div className="pointer-events-none absolute left-1/2 top-1/3 h-96 w-96 -translate-x-1/2 rounded-full bg-blue-600/10 blur-[130px]" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">

          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-extrabold tracking-[0.25em] text-[#27adff]">
                WHAT WE PROVIDE
              </span>

              <h2 className="mt-5 text-3xl font-black leading-tight tracking-tight sm:text-4xl md:text-5xl">
                Etsy services for
                <span className="text-[#168fff]"> your business.</span>
              </h2>
            </div>

            <p className="max-w-md text-sm leading-7 text-slate-400">
              Whether you are preparing a new shop or improving existing
              listings, explore support options tailored to your requirements.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <article
                  key={service.number}
                  className="group relative overflow-hidden rounded-2xl border border-blue-300/15 bg-gradient-to-br from-[#142f49] to-[#0b2035] p-7 transition duration-300 hover:-translate-y-1 hover:border-blue-400/60 hover:shadow-2xl hover:shadow-blue-950/40"
                >
                  <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-blue-500/10 blur-3xl transition group-hover:bg-blue-400/20" />

                  <div className="relative flex items-center justify-between">
                    <span className="text-xs font-extrabold tracking-[0.2em] text-[#36b5ff]">
                      SERVICE / {service.number}
                    </span>

                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-300/20 bg-blue-500/10 text-[#38b5ff] transition group-hover:bg-blue-500 group-hover:text-white">
                      <Icon size={22} />
                    </div>
                  </div>

                  <h3 className="relative mt-7 text-xl font-extrabold text-white">
                    {service.title}
                  </h3>

                  <p className="relative mt-3 min-h-[84px] text-sm leading-7 text-slate-400">
                    {service.description}
                  </p>

                  <a
                    href={
                      whatsappBase +
                      encodeURIComponent(
                        `Hello Hunters Group, I am interested in ${service.title}. Please share more details.`
                      )
                    }
                    target="_blank"
                    rel="noreferrer"
                    className="relative mt-7 inline-flex items-center gap-2 border-t border-white/10 pt-5 text-sm font-bold text-[#39b5ff] transition hover:text-white"
                  >
                    Enquire About This Service
                    <ArrowUpRight size={16} />
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* APPROACH */}
      <section className="border-y border-white/10 bg-[#0a2036] py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">

          <div className="max-w-2xl">
            <span className="text-xs font-extrabold tracking-[0.25em] text-[#27adff]">
              OUR APPROACH
            </span>

            <h2 className="mt-5 text-3xl font-black leading-tight sm:text-4xl">
              Thoughtful support for
              <span className="text-[#168fff]"> your Etsy shop.</span>
            </h2>

            <p className="mt-5 leading-8 text-slate-400">
              We focus on understanding your products and identifying the
              listing, research, SEO and visual support that fits your
              requirements.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              {
                icon: Search,
                title: "Research & Discovery",
                description:
                  "Explore product ideas, customer interests and relevant market opportunities.",
              },
              {
                icon: ShieldCheck,
                title: "Shop & Listing Support",
                description:
                  "Organise product details, listing content, tags and shop presentation.",
              },
              {
                icon: Headset,
                title: "Practical Guidance",
                description:
                  "Discuss your priorities and identify suitable ways to improve your shop.",
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-blue-300/15 bg-[#102a43] p-7 transition hover:border-blue-400/50"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/15 text-[#36b5ff]">
                    <Icon size={23} />
                  </div>

                  <h3 className="mt-6 text-lg font-extrabold text-white">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-400">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 md:grid-cols-2">

          <div>
            <span className="text-xs font-extrabold tracking-[0.25em] text-[#27adff]">
              HOW WE WORK
            </span>

            <h2 className="mt-5 text-3xl font-black leading-tight sm:text-4xl">
              A clear process,
              <span className="text-[#168fff]"> built around you.</span>
            </h2>

            <p className="mt-5 max-w-lg leading-8 text-slate-400">
              We begin by understanding your products and goals, then discuss
              the work required before agreeing on the next steps.
            </p>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center gap-2 font-bold text-[#38b5ff] transition hover:text-white"
            >
              Start a Conversation <ArrowUpRight size={17} />
            </a>
          </div>

          <div className="space-y-7">
            {process.map((step) => (
              <div
                key={step.number}
                className="flex gap-5 border-b border-white/10 pb-7 last:border-0"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-blue-400/30 bg-blue-500/10 font-extrabold text-[#36b5ff]">
                  {step.number}
                </div>

                <div>
                  <h3 className="text-lg font-extrabold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-400">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 py-20 sm:px-8 md:py-28">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl border border-blue-300/20 bg-gradient-to-br from-[#123b60] via-[#0b2b4a] to-[#07182b] px-7 py-14 text-center shadow-2xl shadow-blue-950/30 md:px-16 md:py-20">

          <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full bg-blue-500/20 blur-[100px]" />
          <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-cyan-400/10 blur-[100px]" />

          <div className="relative">
            <div className="mx-auto mb-7 flex h-16 w-16 items-center justify-center rounded-xl bg-white p-3">
              <img
                src="https://cdn.simpleicons.org/etsy/F1641E"
                alt="Etsy"
                className="max-h-full max-w-full object-contain"
              />
            </div>

            <h2 className="mx-auto max-w-3xl text-3xl font-black leading-tight sm:text-4xl md:text-5xl">
              Let's discuss your
              <span className="text-[#39b5ff]"> Etsy shop.</span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-300">
              Tell us about your products and shop goals so we can discuss
              suitable services for your business.
            </p>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="mt-9 inline-flex items-center gap-3 rounded-lg bg-[#087cf0] px-7 py-4 font-bold text-white transition hover:bg-[#1697ff]"
            >
              Contact Us on WhatsApp
              <ArrowUpRight size={18} />
            </a>

            <div className="mt-8">
              <Link
                href="/services/ecommerce"
                className="inline-flex items-center gap-2 text-sm font-semibold text-slate-400 transition hover:text-white"
              >
                <ArrowLeft size={15} />
                Explore Other E-Commerce Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-[#061526] py-7">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 text-sm text-slate-500 sm:flex-row sm:px-8">
          <span>© 2026 Hunters Group. All rights reserved.</span>

          <Link
            href="/"
            className="font-semibold text-slate-300 transition hover:text-[#38b5ff]"
          >
            Back to Homepage
          </Link>
        </div>
      </footer>

    </main>
  );
}
