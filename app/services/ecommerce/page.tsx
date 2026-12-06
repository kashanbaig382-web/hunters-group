
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ShoppingCart,
  Store,
  Package,
  BarChart3,
  Boxes,
  Headset,
  TrendingUp,
  Sparkles,
  ShieldCheck,
  Globe2,
} from "lucide-react";

export const metadata: Metadata = {
  title: "E-Commerce Solutions | Hunters Group",
  description:
    "Explore Amazon, eBay, Etsy, Shopify, Walmart and TikTok Shop services from Hunters Group. Get marketplace setup, optimisation and seller support.",
  openGraph: {
    title: "E-Commerce Solutions | Hunters Group",
    description:
      "Build and grow your online business with Hunters Group e-commerce solutions.",
    type: "website",
  },
};

const whatsappBase = "https://wa.me/923238874539?text=";

const services = [
  {
    number: "01",
    title: "Amazon Seller Services",
    description:
      "Build and grow your Amazon business with seller account support, product research, listing optimisation and marketplace management.",
    logo: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
    features: [
      "Seller Account Setup & Guidance",
      "Product Research & Validation",
      "Product Listing & SEO",
      "Amazon PPC Campaign Management",
      "FBA & FBM Support",
      "Account Health & Store Management",
    ],
    href: "/services/ecommerce/amazon",
  },
  {
    number: "02",
    title: "eBay Seller Services",
    description:
      "Manage your eBay selling journey with organised listings, product optimisation and practical marketplace support.",
    logo: "https://cdn.simpleicons.org/ebay/3665F3",
    features: [
      "Seller Account Setup Guidance",
      "Product Research",
      "Listing Creation & Optimisation",
      "eBay SEO & Keywords",
      "Order Management Support",
      "Store Performance Optimisation",
    ],
    href: "/services/ecommerce/ebay",
  },
  {
    number: "03",
    title: "Etsy Shop Services",
    description:
      "Create a stronger Etsy shop presence with product listings, keyword research and shop optimisation.",
    logo: "https://cdn.simpleicons.org/etsy/F1641E",
    features: [
      "Shop Setup Guidance",
      "Product Listing Creation",
      "Tags & Keyword Research",
      "Etsy SEO",
      "Product Presentation",
      "Shop Optimisation",
    ],
    href: "/services/ecommerce/etsy",
  },
  {
    number: "04",
    title: "Shopify Store Services",
    description:
      "Launch and improve your Shopify store with professional design, product organisation and essential integrations.",
    logo: "https://cdn.simpleicons.org/shopify/7AB55C",
    features: [
      "Shopify Store Setup",
      "Store Design & Theme Customisation",
      "Product Upload & Organisation",
      "Payment & App Integration",
      "Conversion Rate Optimisation",
      "Store Management Support",
    ],
    href: "/services/ecommerce/shopify",
  },
  {
    number: "05",
    title: "Walmart Marketplace Services",
    description:
      "Build your Walmart marketplace presence with seller setup guidance, product research, listing optimisation and performance support.",
    logo: "/walmart.png",
    features: [
      "Seller Account Setup Guidance",
      "Product Research & Validation",
      "Product Listing Optimisation",
      "Marketplace SEO",
      "Catalog Management Support",
      "Store Performance Review",
    ],
    href: "/services/ecommerce/walmart",
  },
  {
    number: "06",
    title: "TikTok Shop Services",
    description:
      "Explore TikTok Shop support for shop setup, product listings, product presentation and social commerce operations.",
    logo: "/tiktok.png",
    features: [
      "Shop Setup Guidance",
      "Product Listing Support",
      "Product Content Planning",
      "Catalog Organisation",
      "Shop Operations Support",
      "Performance Review",
    ],
    href: "/services/ecommerce/tiktok-shop",
  },
];

const process = [
  {
    number: "01",
    title: "Understand Your Business",
    description:
      "We learn about your products, business model, target customers and current marketplace challenges.",
  },
  {
    number: "02",
    title: "Identify The Right Solutions",
    description:
      "We discuss suitable platforms, services and operational requirements for your business.",
  },
  {
    number: "03",
    title: "Plan & Move Forward",
    description:
      "We agree on the project scope, responsibilities and a practical way forward.",
  },
];

function makeWhatsAppLink(message: string) {
  return `${whatsappBase}${encodeURIComponent(message)}`;
}

export default function EcommercePage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#07182b] text-white">

      {/* HEADER */}
      <header className="relative z-20 border-b border-white/10 bg-[#07182b]/95">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-5 py-5 sm:px-8">

          <Link href="/" className="flex shrink-0 items-center gap-3">
            <img
              src="/hunters-logo.png"
              alt="Hunters Group"
              className="h-10 w-10 object-contain"
            />
            <span className="text-lg font-extrabold tracking-wide">
              HUNTER$ <span className="text-[#168cff]">GROUP</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-8 text-sm font-medium text-slate-300 md:flex">
            <Link href="/" className="transition hover:text-[#28a4ff]">
              Home
            </Link>
            <Link href="/#services" className="transition hover:text-[#28a4ff]">
              All Services
            </Link>
            <Link href="/about" className="transition hover:text-[#28a4ff]">
              About Us
            </Link>
            <Link href="/#contact" className="transition hover:text-[#28a4ff]">
              Contact
            </Link>
          </nav>

          <a
            href={makeWhatsAppLink(
              "Hello Hunters Group, I am interested in your E-Commerce Solutions."
            )}
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#087cf0] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#1697ff]"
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
            <div className="mb-7 inline-flex items-center gap-2 border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[#38b6ff]">
              <ShoppingCart size={15} />
              E-Commerce Solutions
            </div>

            <h1 className="max-w-2xl text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl lg:text-[62px]">
              Build a stronger
              <span className="mt-1 block bg-gradient-to-r from-[#1a8fff] to-[#35c7ff] bg-clip-text text-transparent">
                online business.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
              From marketplace management to professional online stores,
              we bring the right e-commerce solutions together to help
              your business move forward.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href={makeWhatsAppLink(
                  "Hello Hunters Group, I am interested in your E-Commerce Solutions. Please share more details."
                )}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 rounded-lg bg-[#087cf0] px-6 py-4 font-bold text-white transition hover:bg-[#1697ff]"
              >
                Discuss Your Requirements
                <ArrowUpRight size={18} />
              </a>

              <a
                href="#platforms"
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-6 py-4 font-semibold text-slate-200 transition hover:border-blue-400 hover:text-white"
              >
                Explore Platforms
                <ArrowRight size={17} />
              </a>
            </div>

            <div className="mt-12 grid max-w-lg grid-cols-2 gap-5 border-t border-white/10 pt-7">
              <div>
                <p className="text-2xl font-black text-white">06</p>
                <p className="mt-1 text-xs tracking-wide text-slate-400">
                  E-Commerce Platforms
                </p>
              </div>
              <div>
                <p className="text-2xl font-black text-white">360°</p>
                <p className="mt-1 text-xs tracking-wide text-slate-400">
                  Business Support
                </p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-blue-500/10 blur-2xl" />

            <div className="relative overflow-hidden rounded-2xl border border-blue-300/20 bg-[#102a43] p-3 shadow-2xl shadow-blue-950/40">
              <img
                src="/services/ecommerce.png"
                alt="E-commerce business and online store management"
                className="h-[300px] w-full rounded-xl object-cover sm:h-[420px]"
              />

              <div className="absolute inset-x-3 bottom-3 rounded-xl border border-white/10 bg-[#07182b]/90 p-5 backdrop-blur-md sm:p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/15 text-[#36adff]">
                    <TrendingUp size={22} />
                  </div>
                  <div>
                    <p className="font-bold text-white">
                      Your Online Business
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      The right support for your next step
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

      {/* PLATFORMS */}
      <section id="platforms" className="relative py-20 md:py-28">
        <div className="pointer-events-none absolute left-1/2 top-1/3 h-96 w-96 -translate-x-1/2 rounded-full bg-blue-600/10 blur-[130px]" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">

          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-extrabold tracking-[0.25em] text-[#27adff]">
                OUR E-COMMERCE PLATFORMS
              </span>
              <h2 className="mt-5 text-3xl font-black leading-tight tracking-tight sm:text-4xl md:text-5xl">
                Everything your
                <span className="text-[#168fff]"> online business </span>
                needs.
              </h2>
            </div>

            <p className="max-w-md text-sm leading-7 text-slate-400">
              Explore our platform-specific services and find the right
              support for your online business requirements.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <article
                key={service.number}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-blue-300/15 bg-gradient-to-br from-[#142f49] to-[#0b2035] p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-400/60 hover:shadow-2xl hover:shadow-blue-950/40 sm:p-7"
              >
                <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-blue-500/10 blur-3xl transition group-hover:bg-blue-400/20" />

                <div className="relative flex items-center justify-between">
                  <span className="text-xs font-extrabold tracking-[0.2em] text-[#36b5ff]">
                    PLATFORM / {service.number}
                  </span>

                  <div className="flex h-14 w-20 items-center justify-center rounded-xl border border-white/10 bg-white/95 p-3">
                    <img
                      src={service.logo}
                      alt={`${service.title} logo`}
                      className="max-h-10 max-w-full object-contain"
                    />
                  </div>
                </div>

                <h3 className="relative mt-7 text-xl font-extrabold text-white">
                  {service.title}
                </h3>

                <p className="relative mt-3 min-h-[84px] text-sm leading-7 text-slate-400">
                  {service.description}
                </p>

                <div className="relative mt-5 border-t border-white/10 pt-5">
                  <h4 className="mb-4 text-xs font-extrabold uppercase tracking-[0.18em] text-[#42b7ff]">
                    What We Offer
                  </h4>

                  <ul className="space-y-3">
                    {service.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm leading-6 text-slate-300"
                      >
                        <CheckCircle2
                          size={16}
                          className="mt-1 shrink-0 text-[#27a9ff]"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="relative mt-auto flex flex-wrap items-center gap-4 pt-7">
                  <Link
                    href={service.href}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#087cf0] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#1697ff]"
                  >
                    Explore Platform
                    <ArrowRight size={16} />
                  </Link>

                  <a
                    href={makeWhatsAppLink(
                      `Hello Hunters Group, I am interested in your ${service.title}. Please share more details.`
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-bold text-[#39b5ff] transition hover:text-white"
                  >
                    Enquire <ArrowUpRight size={16} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="border-y border-white/10 bg-[#0a2036] py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">

          <div className="max-w-2xl">
            <span className="text-xs font-extrabold tracking-[0.25em] text-[#27adff]">
              OUR APPROACH
            </span>
            <h2 className="mt-5 text-3xl font-black leading-tight sm:text-4xl">
              The right support for
              <span className="text-[#168fff]"> every stage.</span>
            </h2>
            <p className="mt-5 leading-8 text-slate-400">
              Whether you are launching a new store or improving an existing
              marketplace operation, our services are designed around your
              business requirements.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              {
                icon: Globe2,
                title: "Platform Knowledge",
                description:
                  "Explore support across leading online marketplaces and e-commerce platforms.",
              },
              {
                icon: ShieldCheck,
                title: "Organised Operations",
                description:
                  "Get practical support for store setup, listings, optimisation and day-to-day operations.",
              },
              {
                icon: Headset,
                title: "Business-Focused Support",
                description:
                  "Discuss your requirements and identify services that fit your business goals.",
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
              We start by understanding your business, discuss suitable
              service options and help you plan the next steps.
            </p>

            <a
              href={makeWhatsAppLink(
                "Hello Hunters Group, I would like to discuss my e-commerce business requirements."
              )}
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
      <section className="px-5 pb-20 sm:px-8 md:pb-28">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl border border-blue-300/20 bg-gradient-to-br from-[#123b60] via-[#0b2b4a] to-[#07182b] px-7 py-14 text-center shadow-2xl shadow-blue-950/30 md:px-16 md:py-20">

          <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full bg-blue-500/20 blur-[100px]" />
          <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-cyan-400/10 blur-[100px]" />

          <div className="relative">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-300/30 bg-blue-500/15 text-[#49bdff]">
              <ShoppingCart size={25} />
            </div>

            <h2 className="mx-auto mt-7 max-w-3xl text-3xl font-black leading-tight sm:text-4xl md:text-5xl">
              Let's discuss your
              <span className="text-[#39b5ff]"> e-commerce goals.</span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-300">
              Tell us about your business requirements and let's explore
              the right way forward with Hunters Group.
            </p>

            <a
              href={makeWhatsAppLink(
                "Hello Hunters Group, I would like to discuss E-Commerce Solutions."
              )}
              target="_blank"
              rel="noreferrer"
              className="mt-9 inline-flex items-center gap-3 rounded-lg bg-[#087cf0] px-7 py-4 font-bold text-white transition hover:bg-[#1697ff]"
            >
              Contact Us on WhatsApp
              <ArrowUpRight size={18} />
            </a>

            <div className="mt-8">
              <Link
                href="/#services"
                className="inline-flex items-center gap-2 text-sm font-semibold text-slate-400 transition hover:text-white"
              >
                <ArrowRight size={15} className="rotate-180" />
                Explore Other Services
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
