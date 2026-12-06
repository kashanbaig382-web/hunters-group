
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Globe2,
  PackageCheck,
  Search,
  ShieldCheck,
  Ship,
  Truck,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Import Services | Hunters Group",
  description:
    "Explore import services from Hunters Group, including supplier sourcing, order coordination, international shipping and import documentation guidance.",
  openGraph: {
    title: "Import Services | Hunters Group",
    description:
      "Discuss product sourcing, import coordination and shipping requirements with Hunters Group.",
    type: "website",
  },
};

const services = [
  {
    icon: Search,
    title: "Supplier Sourcing",
    description:
      "Find suitable international suppliers and explore product options that match your business requirements.",
  },
  {
    icon: PackageCheck,
    title: "Product & Order Coordination",
    description:
      "Get support with product specifications, order details and supplier communication throughout the process.",
  },
  {
    icon: Ship,
    title: "International Shipping",
    description:
      "Coordinate shipping requirements and explore practical transportation options for your imported goods.",
  },
  {
    icon: ShieldCheck,
    title: "Import Documentation Support",
    description:
      "Understand the documentation and compliance requirements that may apply to your import shipment.",
  },
  {
    icon: Truck,
    title: "Delivery Coordination",
    description:
      "Plan the movement of goods from shipment arrival towards the required delivery destination.",
  },
  {
    icon: Globe2,
    title: "Import Process Guidance",
    description:
      "Get guidance on import planning, supplier coordination and the steps involved in international trade.",
  },
];

const steps = [
  {
    number: "01",
    title: "Share Your Requirements",
    description:
      "Tell us which products you need, your target quantity and your preferred sourcing location.",
  },
  {
    number: "02",
    title: "Explore Sourcing Options",
    description:
      "We help you discuss suitable suppliers, product details and available shipping options.",
  },
  {
    number: "03",
    title: "Coordinate Your Order",
    description:
      "Review the order requirements and coordinate the next steps with the relevant parties.",
  },
  {
    number: "04",
    title: "Plan Shipment & Delivery",
    description:
      "Discuss shipping, documentation and delivery arrangements based on your shipment needs.",
  },
];

const faqs = [
  {
    question: "What products can I import through Hunters Group?",
    answer:
      "Share your product details and requirements with our team. We can discuss suitable sourcing options based on the product and destination.",
  },
  {
    question: "Can you help me find international suppliers?",
    answer:
      "Yes, you can enquire about supplier sourcing support. Availability depends on your product category, sourcing market and requirements.",
  },
  {
    question: "Do you provide shipping and documentation support?",
    answer:
      "You can discuss your shipping and documentation needs with our team. Specific arrangements depend on the shipment and applicable regulations.",
  },
  {
    question: "How can I request an import quotation?",
    answer:
      "Contact us on WhatsApp with your product name, quantity, sourcing country and destination so we can discuss your requirements.",
  },
];

const whatsappLink =
  "https://wa.me/923238874539?text=" +
  encodeURIComponent(
    "Hello Hunters Group, I am interested in your Import Services. Please guide me about the process."
  );

export default function ImportServicesPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#07182b] text-white">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#07182b]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-5">
          <Link href="/" className="flex items-center gap-3">
            <img
              src="/hunters-logo.png"
              alt="Hunters Group"
              className="h-10 w-10 object-contain"
            />
            <span className="text-lg font-extrabold tracking-tight">
              HUNTERS <span className="text-[#299cff]">GROUP</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-7 text-sm font-medium text-slate-300 md:flex">
            <Link href="/" className="transition hover:text-cyan-400">
              Home
            </Link>
            <Link href="/#services" className="transition hover:text-cyan-400">
              All Services
            </Link>
            <Link href="/about" className="transition hover:text-cyan-400">
              About Us
            </Link>
            <Link href="/#contact" className="transition hover:text-cyan-400">
              Contact
            </Link>
          </nav>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-4 py-3 text-sm font-semibold !text-white transition hover:-translate-y-0.5"
          >
            <span>Get a Quote</span>
            <ArrowUpRight size={16} />
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#0b2541] via-[#07182b] to-[#0b3049]" />
        <div className="absolute -right-40 -top-32 -z-10 h-[500px] w-[500px] rounded-full bg-blue-600/15 blur-[130px]" />
        <div className="absolute -bottom-40 -left-40 -z-10 h-[400px] w-[400px] rounded-full bg-cyan-500/10 blur-[120px]" />

        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-20 md:grid-cols-2 md:py-28">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-sm font-semibold text-cyan-300">
              <Globe2 size={16} />
              International Trade Support
            </div>

            <h1 className="mt-7 max-w-2xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Import Solutions for Your{" "}
              <span className="bg-gradient-to-r from-[#168bff] to-[#35c7ff] bg-clip-text text-transparent">
                Growing Business.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-400 sm:text-lg">
              Simplify your import journey with supplier sourcing, order
              coordination, shipping guidance and support throughout the
              process. Hunters Group helps you explore practical solutions
              for your business needs.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-4 font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-1"
              >
                Discuss Your Import Needs
                <ArrowRight size={18} />
              </a>

              <a
                href="#our-services"
                className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] px-6 py-4 font-semibold text-slate-200 transition hover:border-blue-400/50 hover:bg-white/[0.08]"
              >
                Explore Services
              </a>
            </div>

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-400">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-cyan-400" />
                Business-focused support
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-cyan-400" />
                Tailored import enquiries
              </span>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-blue-500/20 to-cyan-400/10 blur-2xl" />
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#102941] p-3 shadow-2xl shadow-black/30">
              <img
                src="/services/import.png"
                alt="Shipping containers and international cargo logistics"
                className="h-[300px] w-full rounded-2xl object-cover sm:h-[390px]"
              />

              <div className="grid grid-cols-2 gap-3 p-3 pt-5 sm:p-5">
                <div className="rounded-xl border border-blue-400/15 bg-[#0a2036] p-4">
                  <PackageCheck className="mb-3 text-cyan-400" size={25} />
                  <p className="font-bold">Product Sourcing</p>
                  <p className="mt-1 text-sm leading-6 text-slate-400">
                    Explore suitable suppliers
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
                  <Ship className="mb-3 text-cyan-400" size={25} />
                  <p className="font-bold">Cargo Coordination</p>
                  <p className="mt-1 text-sm leading-6 text-slate-400">
                    Plan your shipment needs
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Intro Strip */}
      <section className="border-y border-white/10 bg-[#0a2036]">
        <div className="mx-auto grid max-w-7xl gap-6 px-6 py-10 md:grid-cols-3">
          <div className="flex gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-cyan-400">
              <Search size={23} />
            </div>
            <div>
              <h2 className="font-bold">Supplier Discovery</h2>
              <p className="mt-1 text-sm leading-6 text-slate-400">
                Explore sourcing options for your requirements.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-cyan-400">
              <PackageCheck size={23} />
            </div>
            <div>
              <h2 className="font-bold">Order Coordination</h2>
              <p className="mt-1 text-sm leading-6 text-slate-400">
                Keep product and order details organised.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-cyan-400">
              <Truck size={23} />
            </div>
            <div>
              <h2 className="font-bold">Shipping Guidance</h2>
              <p className="mt-1 text-sm leading-6 text-slate-400">
                Discuss suitable shipping and delivery options.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section
        id="our-services"
        className="scroll-mt-24 px-6 py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-400">
              What We Offer
            </p>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Import Support, From Sourcing to Shipment
            </h2>
            <p className="mt-4 leading-8 text-slate-400">
              Explore the areas where we can discuss support for your
              international purchasing and import requirements.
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
                    href={whatsappLink}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 inline-flex items-center gap-2 font-semibold text-cyan-400 transition hover:text-white"
                  >
                    Enquire Now
                    <ArrowUpRight size={17} />
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="border-y border-white/5 bg-[#0a2036] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-400">
              How It Works
            </p>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
              A Clearer Path to Importing
            </h2>
            <p className="mt-4 leading-8 text-slate-400">
              Start with your requirements and discuss the next steps with
              our team.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <div
                key={step.number}
                className="rounded-2xl border border-white/10 bg-gradient-to-br from-[#142f49] to-[#0b2035] p-6 transition hover:-translate-y-1 hover:border-blue-400/30"
              >
                <span className="text-3xl font-extrabold text-cyan-400">
                  {step.number}
                </span>
                <h3 className="mt-5 text-lg font-bold text-white">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-400">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-6 py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-400">
              FAQs
            </p>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Questions About Importing?
            </h2>
            <p className="mt-5 leading-8 text-slate-400">
              Every import requirement is different. Contact our team to
              discuss your products, sourcing market and shipment needs.
            </p>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-3 font-semibold text-white transition hover:-translate-y-0.5"
            >
              Ask Us on WhatsApp
              <ArrowRight size={17} />
            </a>
          </div>

          <div className="space-y-4">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-xl border border-white/10 bg-[#102941] p-5 open:border-blue-400/30 open:bg-[#142f49]"
              >
                <summary className="cursor-pointer list-none font-bold leading-7 marker:hidden">
                  <span className="flex items-center justify-between gap-4">
                    {faq.question}
                    <span className="text-xl text-cyan-400 transition group-open:rotate-45">
                      +
                    </span>
                  </span>
                </summary>
                <p className="mt-3 pr-6 text-sm leading-7 text-slate-400">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-20 sm:pb-24">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-blue-300/20 bg-gradient-to-br from-[#1053a0] via-[#1167bd] to-[#087eaa] px-6 py-12 shadow-2xl shadow-blue-950/30 sm:px-12 sm:py-16 lg:px-16">
          <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full border-[40px] border-white/10" />
          <div className="absolute -bottom-28 right-1/3 h-64 w-64 rounded-full bg-blue-300/20 blur-3xl" />

          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-100">
                Let&apos;s Discuss Your Requirements
              </p>
              <h2 className="mt-4 text-3xl font-extrabold leading-tight text-white sm:text-4xl">
                Planning Your Next Import?
              </h2>
              <p className="mt-4 max-w-xl leading-8 text-blue-100">
                Share your product requirements with Hunters Group and
                discuss the options available for your business.
              </p>
            </div>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl !bg-white px-6 py-4 !font-bold !text-[#0756a5] transition hover:-translate-y-1 hover:!bg-blue-50"
            >
              Contact Our Team
              <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#061526]">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-8 md:flex-row md:items-center md:justify-between">
          <Link href="/" className="flex items-center gap-3">
            <img
              src="/hunters-logo.png"
              alt="Hunters Group"
              className="h-9 w-9 object-contain"
            />
            <span className="font-extrabold tracking-tight">
              HUNTERS <span className="text-[#299cff]">GROUP</span>
            </span>
          </Link>

          <p className="text-sm text-slate-500">
            © 2026 Hunters Group. All rights reserved.
          </p>

          <div className="flex flex-wrap gap-5 text-sm font-medium text-slate-400">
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
    </main>
  );
}
