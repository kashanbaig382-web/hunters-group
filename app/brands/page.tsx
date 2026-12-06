
import Link from "next/link";
import {
  ArrowUpRight,
  ArrowRight,
  Globe2,
  Leaf,
  Handshake,
  ShieldCheck,
  Sparkles,
  Menu,
  Building2,
  Heart,
  Target,
} from "lucide-react";

const brands = [
  {
    name: "Hunters Group",
    category: "BUSINESS & DIGITAL SOLUTIONS",
    logo: "/hunters-logo.png",
    established: "Established 2021",
    description:
      "Hunters Group is a multi-service business and digital solutions company established in 2021, with a vision to empower businesses through innovation, technology, and global trade.",
    details:
      "We specialize in Amazon, eBay, Etsy, Shopify, Digital Marketing, Website Development, and Import & Export Services.",
    mission:
      "Our mission is to help businesses grow locally and internationally by providing innovative e-commerce solutions, digital services, and global business opportunities. We are committed to building long-term partnerships, developing talent, and connecting businesses with new markets.",
    tagline:
      "Building Businesses, Creating Opportunities, Connecting the World.",
    theme: "hunters",
    icon: Globe2,
  },
  {
    name: "Shifa Organic",
    category: "HERBAL WELLNESS & PERSONAL CARE",
    logo: "/shifa.jpg",
    established: "Founded 2004",
    description:
      "Shifa Organic is a herbal wellness and personal care brand founded in 2004 by Hakeem and Dr. Muhammad Abdul Waheed Attari.",
    details:
      "The brand specializes in herbal products, nourishing hair oils, and natural personal care solutions. With a strong foundation in herbal care, Shifa Organic expanded its presence to the digital world in 2022, bringing its products and brand identity to social media and online platforms.",
    mission:
      "Our mission is to combine nature-inspired care with quality, trust, and customer satisfaction.",
    tagline: "Embrace Nature, Elevate Your Care.",
    theme: "shifa",
    icon: Leaf,
  },
];

const strengths = [
  {
    icon: Handshake,
    number: "01",
    title: "Long-Term Partnerships",
    description:
      "We believe in lasting relationships built on trust, communication, and mutual understanding.",
  },
  {
    icon: ShieldCheck,
    number: "02",
    title: "Quality & Trust",
    description:
      "We value professionalism, customer satisfaction, and responsible business practices.",
  },
  {
    icon: Sparkles,
    number: "03",
    title: "Distinct Brand Identities",
    description:
      "Each brand has its own purpose, audience, and identity while reflecting our commitment to quality.",
  },
];

export default function BrandsPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#07182b] text-white">
      {/* NAVIGATION */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#07182b]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <Link href="/" className="flex items-center gap-3">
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

          <nav className="hidden items-center gap-7 lg:flex">
            <Link
              href="/"
              className="text-sm text-slate-300 transition hover:text-cyan-400"
            >
              Home
            </Link>
            <Link
              href="/about"
              className="text-sm text-slate-300 transition hover:text-cyan-400"
            >
              About Us
            </Link>
            <Link
              href="/services/ecommerce"
              className="text-sm text-slate-300 transition hover:text-cyan-400"
            >
              Services
            </Link>
            <Link
              href="/events"
              className="text-sm text-slate-300 transition hover:text-cyan-400"
            >
              Events
            </Link>
            <Link
              href="/results"
              className="text-sm text-slate-300 transition hover:text-cyan-400"
            >
              Results
            </Link>
            <Link
              href="/brands"
              className="text-sm font-bold text-cyan-400"
            >
              Brands
            </Link>
            <Link
              href="/contact"
              className="text-sm text-slate-300 transition hover:text-cyan-400"
            >
              Contact
            </Link>
          </nav>

          <a
            href="https://wa.me/923238874539"
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-1 lg:inline-flex"
          >
            Get a Quote <ArrowUpRight size={16} />
          </a>

          <Link
            href="/contact"
            className="rounded-lg border border-white/15 p-2 text-white lg:hidden"
            aria-label="Contact us"
          >
            <ArrowUpRight size={21} />
          </Link>
        </div>
      </header>

      {/* HERO */}
      <section className="relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_25%,rgba(14,116,204,0.20),transparent_45%)]" />
        <div className="absolute inset-0 opacity-[0.06] [background-image:linear-gradient(rgba(255,255,255,0.15)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.15)_1px,transparent_1px)] [background-size:70px_70px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 md:py-28 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/5 px-4 py-2 text-xs font-bold tracking-[0.18em] text-cyan-300">
              <Sparkles size={14} />
              OUR BRAND PORTFOLIO
            </div>

            <h1 className="mt-8 max-w-3xl text-5xl font-black leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
              Two Brands.
              <span className="block bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                Distinct Identities.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-400 md:text-lg">
              Discover the brands behind our journey — from global business
              solutions to nature-inspired personal care. Each brand has its
              own purpose, identity, and commitment.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#our-brands"
                className="inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-4 text-sm font-bold text-white transition hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-500/20"
              >
                Explore Our Brands <ArrowUpRight size={18} />
              </a>

              <Link
                href="/contact"
                className="inline-flex items-center gap-3 rounded-xl border border-white/15 px-6 py-4 text-sm font-semibold text-white transition hover:border-cyan-400/50 hover:bg-white/5"
              >
                Partner With Us <ArrowRight size={17} />
              </Link>
            </div>

            <div className="mt-12 grid max-w-xl grid-cols-3 border-t border-white/10 pt-7">
              <div>
                <strong className="text-3xl font-black text-cyan-300 sm:text-4xl">
                  02
                </strong>
                <span className="mt-2 block text-[10px] font-bold tracking-widest text-slate-400 sm:text-xs">
                  DISTINCT BRANDS
                </span>
              </div>
              <div className="border-l border-white/10 pl-4 sm:pl-6">
                <strong className="text-3xl font-black text-white sm:text-4xl">
                  2021
                </strong>
                <span className="mt-2 block text-[10px] font-bold tracking-widest text-slate-400 sm:text-xs">
                  HUNTERS GROUP
                </span>
              </div>
              <div className="border-l border-white/10 pl-4 sm:pl-6">
                <strong className="text-3xl font-black text-white sm:text-4xl">
                  2004
                </strong>
                <span className="mt-2 block text-[10px] font-bold tracking-widest text-slate-400 sm:text-xs">
                  SHIFA ORGANIC
                </span>
              </div>
            </div>
          </div>

          {/* BRAND SHOWCASE */}
          <div className="relative mx-auto w-full max-w-lg">
            <div className="absolute -inset-8 rounded-full bg-blue-500/10 blur-3xl" />

            <div className="relative space-y-4">
              <div className="group relative overflow-hidden rounded-3xl border border-blue-300/20 bg-gradient-to-br from-[#163d68] to-[#0b2035] p-7 transition duration-300 hover:-translate-y-1 sm:p-9">
                <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-blue-400/10 blur-3xl" />

                <div className="relative flex items-center justify-between">
                  <span className="text-xs font-bold tracking-[0.2em] text-blue-300">
                    BRAND 01
                  </span>
                  <Globe2 size={22} className="text-blue-300" />
                </div>

                <div className="relative flex min-h-[175px] items-center justify-center">
                  <img
                    src="/hunters-logo.png"
                    alt="Hunters Group logo"
                    className="h-40 w-40 object-contain drop-shadow-[0_10px_30px_rgba(59,130,246,0.22)]"
                  />
                </div>

                <div className="relative border-t border-white/10 pt-5">
                  <h2 className="text-2xl font-black">Hunters Group</h2>
                  <p className="mt-2 text-xs font-semibold tracking-widest text-blue-300">
                    BUSINESS & DIGITAL SOLUTIONS
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-center gap-3 py-1">
                <span className="h-px flex-1 bg-white/10" />
                <span className="text-[10px] font-bold tracking-[0.3em] text-slate-500">
                  OUR BRAND FAMILY
                </span>
                <span className="h-px flex-1 bg-white/10" />
              </div>

              <div className="group relative overflow-hidden rounded-3xl border border-emerald-300/20 bg-gradient-to-br from-[#183e37] to-[#0c282b] p-7 transition duration-300 hover:-translate-y-1 sm:p-9">
                <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-emerald-400/10 blur-3xl" />

                <div className="relative flex items-center justify-between">
                  <span className="text-xs font-bold tracking-[0.2em] text-emerald-300">
                    BRAND 02
                  </span>
                  <Leaf size={22} className="text-emerald-300" />
                </div>

                <div className="relative flex min-h-[175px] items-center justify-center">
                  <div className="flex h-36 w-36 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-white/95 p-3 shadow-xl">
                    <img
                      src="/shifa.jpg"
                      alt="Shifa Organic logo"
                      className="h-full w-full object-contain"
                    />
                  </div>
                </div>

                <div className="relative border-t border-white/10 pt-5">
                  <h2 className="text-2xl font-black">Shifa Organic</h2>
                  <p className="mt-2 text-xs font-semibold tracking-widest text-emerald-300">
                    HERBAL WELLNESS & PERSONAL CARE
                  </p>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-5 -right-2 flex items-center gap-3 rounded-xl border border-white/10 bg-[#102941] p-4 shadow-xl sm:-right-6">
              <div className="rounded-lg bg-cyan-400/10 p-3 text-cyan-300">
                <Building2 size={21} />
              </div>
              <div>
                <strong className="block text-sm">One Portfolio</strong>
                <span className="text-xs text-slate-400">
                  Different identities
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BRAND INTRO */}
      <section id="our-brands" className="scroll-mt-24 bg-[#0a2036] py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mb-14 max-w-2xl">
            <span className="text-xs font-bold tracking-[0.2em] text-cyan-400">
              MEET OUR BRANDS
            </span>
            <h2 className="mt-4 text-4xl font-black sm:text-5xl">
              Our Brands, <span className="text-cyan-400">Our Identity.</span>
            </h2>
            <p className="mt-5 text-sm leading-7 text-slate-400">
              Explore what each brand stands for, what it offers, and the
              mission that guides its journey.
            </p>
          </div>

          <div className="space-y-8">
            {brands.map((brand, index) => {
              const Icon = brand.icon;
              const isShifa = brand.theme === "shifa";

              return (
                <article
                  key={brand.name}
                  className={`group relative overflow-hidden rounded-3xl border ${
                    isShifa
                      ? "border-emerald-300/20 bg-gradient-to-br from-[#173d37] via-[#102e32] to-[#0b2035]"
                      : "border-blue-300/20 bg-gradient-to-br from-[#153d66] via-[#102d4b] to-[#0b2035]"
                  }`}
                >
                  <div
                    className={`absolute -right-20 -top-20 h-80 w-80 rounded-full blur-3xl ${
                      isShifa ? "bg-emerald-400/10" : "bg-blue-400/10"
                    }`}
                  />

                  <div className="relative grid lg:grid-cols-[0.75fr_1.25fr]">
                    {/* BRAND IDENTITY */}
                    <div
                      className={`flex flex-col justify-between border-b p-8 sm:p-10 lg:border-b-0 lg:border-r ${
                        isShifa
                          ? "border-emerald-200/10"
                          : "border-blue-200/10"
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span
                            className={`text-xs font-bold tracking-[0.2em] ${
                              isShifa ? "text-emerald-300" : "text-blue-300"
                            }`}
                          >
                            BRAND 0{index + 1}
                          </span>
                          <Icon
                            size={23}
                            className={
                              isShifa ? "text-emerald-300" : "text-blue-300"
                            }
                          />
                        </div>

                        <div className="my-10 flex min-h-[210px] items-center justify-center">
                          {isShifa ? (
                            <div className="flex h-44 w-44 items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-white/95 p-4 shadow-2xl">
                              <img
                                src={brand.logo}
                                alt={`${brand.name} logo`}
                                className="h-full w-full object-contain"
                              />
                            </div>
                          ) : (
                            <img
                              src={brand.logo}
                              alt={`${brand.name} logo`}
                              className="h-44 w-44 object-contain drop-shadow-[0_10px_30px_rgba(59,130,246,0.20)]"
                            />
                          )}
                        </div>
                      </div>

                      <div className="border-t border-white/10 pt-6">
                        <p
                          className={`text-xs font-bold tracking-[0.16em] ${
                            isShifa ? "text-emerald-300" : "text-blue-300"
                          }`}
                        >
                          {brand.category}
                        </p>
                        <h3 className="mt-3 text-3xl font-black sm:text-4xl">
                          {brand.name}
                        </h3>
                        <span className="mt-4 inline-flex rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs text-slate-300">
                          {brand.established}
                        </span>
                      </div>
                    </div>

                    {/* BRAND STORY */}
                    <div className="p-8 sm:p-10 lg:p-12">
                      <span className="text-xs font-bold tracking-[0.2em] text-slate-400">
                        THE BRAND STORY
                      </span>

                      <p className="mt-5 text-base leading-8 text-slate-200">
                        {brand.description}
                      </p>

                      <div className="mt-7 border-t border-white/10 pt-7">
                        <span
                          className={`text-xs font-bold tracking-[0.2em] ${
                            isShifa ? "text-emerald-300" : "text-blue-300"
                          }`}
                        >
                          WHAT WE DO
                        </span>
                        <p className="mt-3 text-sm leading-8 text-slate-400">
                          {brand.details}
                        </p>
                      </div>

                      <div className="mt-7 rounded-2xl border border-white/10 bg-[#07182b]/35 p-6">
                        <div className="flex items-center gap-3">
                          <Target
                            size={19}
                            className={
                              isShifa ? "text-emerald-300" : "text-blue-300"
                            }
                          />
                          <span
                            className={`text-xs font-bold tracking-[0.2em] ${
                              isShifa ? "text-emerald-300" : "text-blue-300"
                            }`}
                          >
                            OUR MISSION
                          </span>
                        </div>

                        <p className="mt-4 text-sm leading-8 text-slate-300">
                          {brand.mission}
                        </p>
                      </div>

                      <div className="mt-7 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                        <div>
                          <span className="text-xs font-bold tracking-widest text-slate-500">
                            BRAND TAGLINE
                          </span>
                          <p className="mt-2 text-lg font-bold text-white">
                            “{brand.tagline}”
                          </p>
                        </div>

                        <Link
                          href="/contact"
                          className={`inline-flex w-fit shrink-0 items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition hover:-translate-y-1 ${
                            isShifa
                              ? "bg-emerald-400 text-[#092720] hover:bg-emerald-300"
                              : "bg-gradient-to-r from-blue-600 to-cyan-500 text-white"
                          }`}
                        >
                          Connect With Us <ArrowUpRight size={17} />
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SHARED VALUES */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold tracking-[0.2em] text-cyan-400">
                WHAT WE STAND FOR
              </span>
              <h2 className="mt-4 text-4xl font-black sm:text-5xl">
                Values Behind <span className="text-cyan-400">Our Brands</span>
              </h2>
            </div>

            <p className="max-w-md text-sm leading-7 text-slate-400">
              Different brand identities, guided by a commitment to
              relationships, trust, and continuous improvement.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {strengths.map((strength) => {
              const Icon = strength.icon;

              return (
                <article
                  key={strength.title}
                  className="group rounded-2xl border border-white/10 bg-[#102941] p-8 transition duration-300 hover:-translate-y-2 hover:border-cyan-400/40 hover:bg-[#12314c]"
                >
                  <div className="flex items-center justify-between">
                    <div className="rounded-xl bg-cyan-400/10 p-4 text-cyan-300 transition group-hover:bg-cyan-400 group-hover:text-[#07182b]">
                      <Icon size={27} />
                    </div>
                    <span className="text-4xl font-black text-white/10">
                      {strength.number}
                    </span>
                  </div>

                  <h3 className="mt-8 text-xl font-bold">
                    {strength.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-slate-400">
                    {strength.description}
                  </p>
                  <div className="mt-7 h-1 w-12 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 transition-all group-hover:w-20" />
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-[#0a2036] py-24">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgba(14,116,204,0.20),transparent_60%)]" />

        <div className="relative mx-auto max-w-5xl px-5 text-center">
          <div className="mx-auto mb-7 inline-flex rounded-2xl border border-cyan-300/20 bg-cyan-400/10 p-4 text-cyan-300">
            <Heart size={34} />
          </div>

          <span className="text-xs font-bold tracking-[0.2em] text-cyan-400">
            LET'S CONNECT
          </span>

          <h2 className="mt-5 text-4xl font-black leading-tight sm:text-6xl">
            Interested in
            <span className="block bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
              Our Brands?
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-slate-400 sm:text-base">
            Get in touch with Hunters Group to discuss business opportunities,
            partnerships, or brand-related enquiries.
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

          <Link
            href="/"
            className="text-sm text-slate-400 transition hover:text-cyan-400"
          >
            Back to Home <ArrowUpRight size={14} className="ml-1 inline" />
          </Link>
        </div>
      </footer>
    </main>
  );
}
