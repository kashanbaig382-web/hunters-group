
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Store,
  Package,
  Search,
  Video,
  BarChart3,
  TrendingUp,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

export const metadata = {
  title: "TikTok Shop Services | Hunters Group",
  description:
    "Explore TikTok Shop setup guidance, product listings, product content planning, catalog organization, and store optimization services.",
};

const services = [
  {
    icon: Store,
    title: "TikTok Shop Setup",
    description:
      "Get guidance on shop onboarding requirements, account organization, and preparing your shop for selling.",
  },
  {
    icon: Package,
    title: "Product Listing Support",
    description:
      "Organize product titles, descriptions, images, pricing details, and product variations.",
  },
  {
    icon: Video,
    title: "Product Content Planning",
    description:
      "Plan product-focused video ideas and content concepts that present your products clearly to potential customers.",
  },
  {
    icon: Search,
    title: "Product Research",
    description:
      "Explore product opportunities, customer interests, competition, and relevant market trends.",
  },
  {
    icon: BarChart3,
    title: "Catalog Organization",
    description:
      "Organize product information, categories, variations, and inventory details for easier shop management.",
  },
  {
    icon: TrendingUp,
    title: "Shop Optimization",
    description:
      "Review product presentation, shop organization, and customer shopping workflows to identify improvements.",
  },
];

const process = [
  {
    number: "01",
    title: "Understand your business",
    description:
      "Tell us about your products, target audience, and current TikTok Shop status.",
  },
  {
    number: "02",
    title: "Identify your requirements",
    description:
      "Discuss the listing, content planning, research, and operational support you need.",
  },
  {
    number: "03",
    title: "Plan the next steps",
    description:
      "Agree on the project scope, responsibilities, and a suitable workflow.",
  },
];

const whatsappLink =
  "https://wa.me/923238874539?text=" +
  encodeURIComponent(
    "Hello Hunters Group, I am interested in TikTok Shop Services. Please share the available services and pricing."
  );

export default function TikTokShopPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#07182b] text-white">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#07182b]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-5">
          <Link href="/" className="flex items-center gap-3">
            <img
              src="/hunters-logo.png"
              alt="Hunters Group logo"
              className="h-10 w-10 object-contain"
            />
            <span className="text-lg font-bold tracking-wide">
              HUNTER$ <span className="text-[#299cff]">GROUP</span>
            </span>
          </Link>

          <Link
            href="/services/ecommerce"
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-300 transition hover:text-[#35c7ff]"
          >
            <ArrowLeft size={16} />
            <span className="hidden sm:inline">All E-Commerce Services</span>
            <span className="sm:hidden">Back</span>
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-blue-600/15 blur-[130px]" />
        <div className="absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full bg-cyan-500/10 blur-[120px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 py-20 md:grid-cols-2 md:py-28">
          <div>
            <div className="mb-7 inline-flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3">
              <img
                src="https://cdn.simpleicons.org/tiktok/ffffff"
                alt="TikTok"
                className="h-8 w-8 object-contain"
              />
              <span className="h-7 w-px bg-white/15" />
              <span className="text-sm font-semibold text-slate-300">
                TikTok Shop Services
              </span>
            </div>

            <h1 className="max-w-2xl text-4xl font-bold leading-tight tracking-tight md:text-6xl">
              Build your
              <span className="block bg-gradient-to-r from-[#168bff] to-[#35c7ff] bg-clip-text text-transparent">
                TikTok Shop.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-400">
              Explore TikTok Shop support for product listings, content
              planning, product research, and shop operations. We&apos;ll
              discuss the services that fit your business goals.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-4 font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-1 hover:shadow-blue-500/30"
              >
                Discuss Your Requirements
                <ArrowUpRight size={18} />
              </a>

              <a
                href="#tiktok-services"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-6 py-4 font-semibold text-slate-200 transition hover:border-blue-400/50 hover:bg-white/[0.08]"
              >
                Explore Services
                <ArrowRight size={18} />
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-6 text-sm text-slate-400">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-cyan-400" />
                Shop Setup
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-cyan-400" />
                Product Listings
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-cyan-400" />
                Content Planning
              </span>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-blue-500/20 to-cyan-400/10 blur-2xl" />
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#102941] p-3 shadow-2xl shadow-black/30">
              <img
                src="/services/ecommerce.png"
                alt="Online business owner managing an e-commerce store"
                className="h-72 w-full rounded-2xl object-cover md:h-[430px]"
              />

              <div className="grid grid-cols-2 gap-3 p-4">
                <div className="rounded-xl border border-white/10 bg-[#0a2036] p-4">
                  <p className="text-sm text-slate-400">Product content</p>
                  <p className="mt-1 font-bold text-white">Listings & Videos</p>
                </div>
                <div className="rounded-xl border border-blue-400/20 bg-blue-500/10 p-4">
                  <p className="text-sm text-cyan-300">Shop support</p>
                  <p className="mt-1 font-bold text-white">Research & Operations</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section
        id="tiktok-services"
        className="mx-auto max-w-7xl px-6 py-20 md:py-24"
      >
        <div className="max-w-3xl">
          <span className="text-sm font-bold tracking-[0.2em] text-cyan-400">
            WHAT WE PROVIDE
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
            TikTok Shop services for your business
          </h2>
          <p className="mt-5 leading-8 text-slate-400">
            Explore the support options that match your products, shop
            requirements, and current business priorities.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <article
                key={service.title}
                className="group rounded-2xl border border-white/10 bg-gradient-to-br from-[#142f49] to-[#0b2035] p-7 transition duration-300 hover:-translate-y-1 hover:border-blue-400/40 hover:shadow-xl hover:shadow-blue-950/30"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-cyan-400 transition group-hover:bg-blue-500 group-hover:text-white">
                  <Icon size={23} />
                </div>

                <p className="mt-6 text-sm font-semibold text-cyan-400">
                  {String(index + 1).padStart(2, "0")}
                </p>

                <h3 className="mt-2 text-xl font-bold text-white">
                  {service.title}
                </h3>

                <p className="mt-3 leading-7 text-slate-400">
                  {service.description}
                </p>

                <a
                  href={
                    "https://wa.me/923238874539?text=" +
                    encodeURIComponent(
                      `Hello Hunters Group, I am interested in ${service.title}. Please share more details.`
                    )
                  }
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex items-center gap-2 font-semibold text-cyan-400 transition hover:text-white"
                >
                  Enquire About This Service
                  <ArrowUpRight size={17} />
                </a>
              </article>
            );
          })}
        </div>
      </section>

      {/* Process */}
      <section className="border-y border-white/5 bg-[#0a2036] py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-2">
          <div>
            <span className="text-sm font-bold tracking-[0.2em] text-cyan-400">
              HOW WE WORK
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
              A clear process, built around your requirements.
            </h2>
            <p className="mt-5 leading-8 text-slate-400">
              We review your products and goals, identify the relevant support
              areas, and discuss the scope before work begins.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-slate-300">
                <ShieldCheck size={17} className="text-cyan-400" />
                Clear Requirements
              </div>
              <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-slate-300">
                <Sparkles size={17} className="text-cyan-400" />
                Tailored Solutions
              </div>
            </div>
          </div>

          <div className="space-y-6">
            {process.map((step) => (
              <div
                key={step.number}
                className="flex gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition hover:border-blue-400/30"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 font-bold text-white shadow-lg shadow-blue-600/20">
                  {step.number}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 leading-7 text-slate-400">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-20">
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl border border-blue-300/20 bg-gradient-to-br from-[#1053a0] via-[#1167bd] to-[#087eaa] px-7 py-12 text-center shadow-2xl shadow-blue-950/30 md:px-14 md:py-16">
          <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-cyan-300/20 blur-3xl" />
          <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-blue-300/20 blur-3xl" />

          <div className="relative">
            <img
              src="/tiktok.png"
              alt="TikTok"
              className="mx-auto mb-6 h-12 w-12 rounded-lg bg-white p-2 object-contain"
            />

            <h2 className="text-3xl font-bold md:text-4xl">
              Let&apos;s discuss your TikTok Shop.
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-7 text-blue-100">
              Tell us about your products and shop goals so we can discuss
              suitable services for your business.
            </p>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center justify-center gap-2 rounded-xl !bg-white !text-[#0756a5] !font-bold !opacity-100 px-6 py-4 transition hover:-translate-y-1 hover:!bg-blue-50"
            >
              Contact Us on WhatsApp
              <ArrowUpRight size={18} />
            </a>

            <div className="mt-8">
              <Link
                href="/services/ecommerce"
                className="inline-flex items-center gap-2 text-sm font-medium text-blue-100 transition hover:text-white"
              >
                <ArrowLeft size={15} />
                Explore other e-commerce services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-7">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 text-sm text-slate-500 sm:flex-row">
          <span>© 2026 Hunters Group. All rights reserved.</span>
          <Link href="/" className="font-semibold transition hover:text-cyan-400">
            Back to homepage
          </Link>
        </div>
      </footer>
    </main>
  );
}
