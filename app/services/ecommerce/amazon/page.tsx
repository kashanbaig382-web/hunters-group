
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Search,
  BarChart3,
  Package,
  Store,
  TrendingUp,
  ShieldCheck,
  Target,
  Headset,
  Sparkles,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Amazon Seller Services | Hunters Group",
  description:
    "Explore Amazon seller support, product research, listing optimization, Amazon PPC, and FBA/FBM assistance with Hunters Group.",
  openGraph: {
    title: "Amazon Seller Services | Hunters Group",
    description:
      "Build and grow your Amazon business with Hunters Group seller support and marketplace services.",
    type: "website",
  },
};

const whatsappBase = "https://wa.me/923238874539?text=";

const whatsappLink =
  whatsappBase +
  encodeURIComponent(
    "Hello Hunters Group, I am interested in Amazon Seller Services. Please share the available services and pricing."
  );

const services = [
  {
    icon: Store,
    number: "01",
    title: "Seller Account Support",
    description:
      "Get guidance on seller account setup, store requirements, and account organization.",
  },
  {
    icon: Search,
    number: "02",
    title: "Product Research",
    description:
      "Explore product opportunities using market research, competition analysis, and demand indicators.",
  },
  {
    icon: BarChart3,
    number: "03",
    title: "Listing Optimization",
    description:
      "Improve product titles, bullet points, descriptions, and keyword relevance.",
  },
  {
    icon: TrendingUp,
    number: "04",
    title: "Amazon PPC Support",
    description:
      "Plan and optimize advertising campaigns around your products and business goals.",
  },
  {
    icon: Package,
    number: "05",
    title: "FBA & FBM Assistance",
    description:
      "Get operational guidance for Fulfillment by Amazon and seller-fulfilled orders.",
  },
  {
    icon: CheckCircle2,
    number: "06",
    title: "Store Performance Support",
    description:
      "Review store performance and identify practical opportunities for improvement.",
  },
];

const process = [
  {
    number: "01",
    title: "Understand Your Business",
    description:
      "Tell us about your products, current store, and business objectives.",
  },
  {
    number: "02",
    title: "Review Your Requirements",
    description:
      "We discuss the services, priorities, and support relevant to your situation.",
  },
  {
    number: "03",
    title: "Plan The Next Steps",
    description:
      "Agree on the scope of work, responsibilities, and proposed workflow.",
  },
];

export default function AmazonPage() {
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
                src="https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg"
                alt="Amazon"
                className="h-7 w-20 object-contain"
              />
              <span className="h-7 w-px bg-white/20" />
              <span className="text-sm font-semibold text-slate-300">
                Seller Services
              </span>
            </div>

            <span className="block text-xs font-extrabold tracking-[0.25em] text-[#38b5ff]">
              AMAZON MARKETPLACE SOLUTIONS
            </span>

            <h1 className="mt-5 max-w-2xl text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl lg:text-[62px]">
              Build and grow your
              <span className="mt-1 block bg-gradient-to-r from-[#1a8fff] to-[#35c7ff] bg-clip-text text-transparent">
                Amazon business.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
              Explore practical Amazon seller support, from product research
              and listing optimization to advertising and store operations.
              We start by understanding your goals and requirements.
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
                href="#amazon-services"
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
                <p className="text-2xl font-black text-white">FBA / FBM</p>
                <p className="mt-1 text-xs tracking-wide text-slate-400">
                  Fulfilment Support
                </p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-blue-500/10 blur-2xl" />

            <div className="relative overflow-hidden rounded-2xl border border-blue-300/20 bg-[#102a43] p-3 shadow-2xl shadow-blue-950/40">
              <img
                src="/services/ecommerce.png"
                alt="Business owner working on an online store"
                className="h-[300px] w-full rounded-xl object-cover sm:h-[420px]"
              />

              <div className="absolute inset-x-3 bottom-3 rounded-xl border border-white/10 bg-[#07182b]/90 p-5 backdrop-blur-md sm:p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/15 text-[#36adff]">
                    <TrendingUp size={22} />
                  </div>
                  <div>
                    <p className="font-bold text-white">
                      Amazon Seller Support
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      Research, listings and operations
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute -right-3 -top-5 hidden rounded-xl border border-blue-300/20 bg-[#102a43] px-5 py-4 shadow-xl sm:block">
              <div className="flex items-center gap-2 text-sm font-bold text-white">
                <Sparkles size={16} className="text-[#36adff]" />
                Marketplace Support
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="amazon-services" className="relative py-20 md:py-28">
        <div className="pointer-events-none absolute left-1/2 top-1/3 h-96 w-96 -translate-x-1/2 rounded-full bg-blue-600/10 blur-[130px]" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-extrabold tracking-[0.25em] text-[#27adff]">
                WHAT WE PROVIDE
              </span>

              <h2 className="mt-5 text-3xl font-black leading-tight tracking-tight sm:text-4xl md:text-5xl">
                Amazon support for
                <span className="text-[#168fff]"> your business.</span>
              </h2>
            </div>

            <p className="max-w-md text-sm leading-7 text-slate-400">
              Choose the areas where you need support. We can discuss your
              requirements and agree on a suitable scope of work.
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

      {/* PROCESS */}
      <section className="border-y border-white/10 bg-[#0a2036] py-20 md:py-24">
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
              We begin with your business goals, identify your priorities,
              and discuss a suitable plan before work starts.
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
                src="https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg"
                alt="Amazon"
                className="max-h-full max-w-full object-contain"
              />
            </div>

            <h2 className="mx-auto max-w-3xl text-3xl font-black leading-tight sm:text-4xl md:text-5xl">
              Let's discuss your
              <span className="text-[#39b5ff]"> Amazon business.</span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-300">
              Tell us about your store and goals, and let's discuss the
              services that best match your requirements.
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
