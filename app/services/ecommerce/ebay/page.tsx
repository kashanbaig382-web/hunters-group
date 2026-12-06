
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Search,
  Package,
  BarChart3,
  Store,
  TrendingUp,
  Tags,
  Headset,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

export const metadata: Metadata = {
  title: "eBay Seller Services | Hunters Group",
  description:
    "Explore eBay seller support, product research, listing optimization, keyword research, and store performance services with Hunters Group.",
  openGraph: {
    title: "eBay Seller Services | Hunters Group",
    description:
      "Grow your eBay business with seller support, product research, listing optimisation and marketplace services from Hunters Group.",
    type: "website",
  },
};

const whatsappBase = "https://wa.me/923238874539?text=";

const whatsappLink =
  whatsappBase +
  encodeURIComponent(
    "Hello Hunters Group, I am interested in eBay Seller Services. Please share the available services and pricing."
  );

const services = [
  {
    icon: Store,
    number: "01",
    title: "Seller Account Support",
    description:
      "Get guidance on seller account setup, store organization, and essential selling requirements.",
  },
  {
    icon: Search,
    number: "02",
    title: "Product Research",
    description:
      "Research product opportunities, market demand, competition, and relevant selling categories.",
  },
  {
    icon: Tags,
    number: "03",
    title: "Listing Creation & Optimization",
    description:
      "Improve product titles, item specifics, descriptions, images, and listing presentation.",
  },
  {
    icon: BarChart3,
    number: "04",
    title: "eBay SEO & Keywords",
    description:
      "Identify relevant search terms and improve listing structure for marketplace discoverability.",
  },
  {
    icon: Package,
    number: "05",
    title: "Order Management Support",
    description:
      "Organize order workflows, product availability, and customer communication processes.",
  },
  {
    icon: TrendingUp,
    number: "06",
    title: "Store Performance Support",
    description:
      "Review store performance and identify practical opportunities to improve your selling workflow.",
  },
];

const process = [
  {
    number: "01",
    title: "Understand Your Business",
    description:
      "Tell us about your products, selling model, and current eBay store.",
  },
  {
    number: "02",
    title: "Identify Your Requirements",
    description:
      "Discuss the listing, research, SEO, and operational support you need.",
  },
  {
    number: "03",
    title: "Plan The Next Steps",
    description:
      "Agree on deliverables, responsibilities, and a suitable workflow.",
  },
];

export default function EbayPage() {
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
                src="https://cdn.simpleicons.org/ebay/3665F3"
                alt="eBay"
                className="h-8 w-16 object-contain"
              />
              <span className="h-7 w-px bg-white/20" />
              <span className="text-sm font-semibold text-slate-300">
                Seller Services
              </span>
            </div>

            <span className="block text-xs font-extrabold tracking-[0.25em] text-[#38b5ff]">
              EBAY MARKETPLACE SOLUTIONS
            </span>

            <h1 className="mt-5 max-w-2xl text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl lg:text-[62px]">
              Grow your
              <span className="mt-1 block bg-gradient-to-r from-[#1a8fff] to-[#35c7ff] bg-clip-text text-transparent">
                eBay business.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
              Explore practical eBay support for product research, listing
              creation, keyword optimization, and store operations. We help
              you identify the services that fit your business requirements.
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
                href="#ebay-services"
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
                  Seller Support
                </p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-blue-500/10 blur-2xl" />

            <div className="relative overflow-hidden rounded-2xl border border-blue-300/20 bg-[#102a43] p-3 shadow-2xl shadow-blue-950/40">
              <img
                src="/services/ecommerce.png"
                alt="Online seller managing an e-commerce business"
                className="h-[300px] w-full rounded-xl object-cover sm:h-[420px]"
              />

              <div className="absolute inset-x-3 bottom-3 rounded-xl border border-white/10 bg-[#07182b]/90 p-5 backdrop-blur-md sm:p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/15 text-[#36adff]">
                    <TrendingUp size={22} />
                  </div>
                  <div>
                    <p className="font-bold text-white">
                      eBay Seller Support
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      Research, listings and store operations
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute -right-3 -top-5 hidden rounded-xl border border-blue-300/20 bg-[#102a43] px-5 py-4 shadow-xl sm:block">
              <div className="flex items-center gap-2 text-sm font-bold text-white">
                <Sparkles size={16} className="text-[#36adff]" />
                Marketplace Solutions
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="ebay-services" className="relative py-20 md:py-28">
        <div className="pointer-events-none absolute left-1/2 top-1/3 h-96 w-96 -translate-x-1/2 rounded-full bg-blue-600/10 blur-[130px]" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">

          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-extrabold tracking-[0.25em] text-[#27adff]">
                WHAT WE PROVIDE
              </span>

              <h2 className="mt-5 text-3xl font-black leading-tight tracking-tight sm:text-4xl md:text-5xl">
                eBay services for
                <span className="text-[#168fff]"> your business.</span>
              </h2>
            </div>

            <p className="max-w-md text-sm leading-7 text-slate-400">
              Whether you are starting out or improving an existing store,
              explore the support options available for your selling journey.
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
              Practical support for
              <span className="text-[#168fff]"> your selling journey.</span>
            </h2>

            <p className="mt-5 leading-8 text-slate-400">
              We focus on understanding your store and identifying the
              listing, research, SEO and operational support that fits
              your requirements.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              {
                icon: Search,
                title: "Research & Discovery",
                description:
                  "Explore product opportunities, market demand and relevant selling categories.",
              },
              {
                icon: ShieldCheck,
                title: "Listing & Store Support",
                description:
                  "Organise product information, item specifics and store workflows.",
              },
              {
                icon: Headset,
                title: "Ongoing Guidance",
                description:
                  "Discuss operational priorities and practical ways to improve your selling workflow.",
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
              We start by understanding your business, identify your
              priorities, and discuss the scope before work begins.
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
            <div className="mx-auto mb-7 flex h-16 w-36 items-center justify-center rounded-xl bg-white p-4">
              <img
                src="https://cdn.simpleicons.org/ebay/3665F3"
                alt="eBay"
                className="max-h-full max-w-full object-contain"
              />
            </div>

            <h2 className="mx-auto max-w-3xl text-3xl font-black leading-tight sm:text-4xl md:text-5xl">
              Let's discuss your
              <span className="text-[#39b5ff]"> eBay business.</span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-300">
              Tell us about your store and goals, and let's discuss the
              support options that fit your requirements.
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
