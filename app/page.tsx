"use client";

import { useState } from "react";

import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Globe2,
  Headphones,
  Menu,
  PackageCheck,
  ShieldCheck,
  Ship,
  ShoppingCart,
  Truck,
  Warehouse,
  X,
  Plane,
  Boxes,
  Handshake,
  MoveUpRight,
  MessageCircle,
  Code2,
} from "lucide-react";

const services = [
  {
    number: "01",
    title: "E-Commerce Solutions",
    slug: "ecommerce",
    description:
      "Build, manage and grow your online business with reliable sourcing and end-to-end fulfilment support.",
    icon: ShoppingCart,
  },
  {
    number: "02",
    title: "Import Services",
    slug: "import",
    description:
      "Source products from international suppliers and navigate the import process with greater confidence.",
    icon: PackageCheck,
  },
  {
    number: "03",
    title: "Export Services",
    slug: "export",
    description:
      "Take your products into new markets with export coordination and international trade support.",
    icon: Plane,
  },
  {
    number: "04",
    title: "Logistics & Shipping",
    slug: "logistics",
    description:
      "Coordinate the movement of goods with practical shipping and supply-chain solutions.",
    icon: Truck,
  },
  {
    number: "05",
    title: "Buyer & Sourcing Support",
    slug: "buyer-sourcing",
    description:
      "Connect with suitable suppliers, evaluate sourcing options and simplify your purchasing process.",
    icon: Handshake,
  },

  {
    number: "06",
    title: "Web Development",
    description:
      "Modern, responsive websites and professional digital solutions designed to strengthen your brand and grow your business online.",
    icon: Code2,
    slug: "web-development",
  },

];

const serviceVisuals = [
  {
    image: "/services/ecommerce.png",
    description:
      "Build and grow your online business through marketplace management and e-commerce solutions.",
  },
  {
    image: "/services/import.png",
    description:
      "Discover reliable suppliers and simplify your international product sourcing journey.",
  },
  {
    image: "/services/export.png",
    description:
      "Connect your products with international markets through export support and trade solutions.",
  },
  {
    image: "/services/logistics.png",
    description:
      "Coordinate shipping and logistics to move your products efficiently across markets.",
  },
  {
    image: "/services/buyer-support.jpg",
    description:
      "Find the right suppliers, products and business opportunities through sourcing support.",
  },
  {
    image: "/services/web-development.png",
    description:
      "Build a powerful digital presence with modern websites and tailored web solutions.",
  },
];


const advantages = [
  {
    icon: Globe2,
    title: "Global Perspective",
    text: "Solutions designed for businesses working across borders.",
  },
  {
    icon: ShieldCheck,
    title: "Dependable Support",
    text: "A professional approach to every stage of the process.",
  },
  {
    icon: Boxes,
    title: "Connected Services",
    text: "Trade, sourcing and warehousing under one roof.",
  },
  {
    icon: Headphones,
    title: "Personal Assistance",
    text: "Clear communication and support when you need it.",
  },
];

const steps = [
  {
    number: "01",
    title: "Tell Us Your Needs",
    text: "Share your product, sourcing, shipping or business requirements.",
  },
  {
    number: "02",
    title: "Plan the Solution",
    text: "We discuss suitable options, requirements and the next steps.",
  },
  {
    number: "03",
    title: "Move Forward",
    text: "Coordinate the agreed services with clear communication.",
  },
  {
    number: "04",
    title: "Grow Your Business",
    text: "Build stronger operations and explore new opportunities.",
  },
];
const tradeFlagsImage =
  "https://placehold.co/600x300/ffffff/0b1b35.png?text=PAKISTAN+%E2%9C%95+CHINA";



const registrations = [
  { name: "State Administration for Market Regulation", short: "SAMR" },
  { name: "Administration for Market Regulation", short: "AMR" },
  { name: "Ministry of Commerce", short: "MOFCOM" },
  { name: "Lahore Chamber of Commerce & Industry", short: "LCCI" },
  { name: "Federal Board of Revenue", short: "FBR" },
  { name: "Pakistan Single Window", short: "PSW" },
  { name: "Trade Development Authority of Pakistan", short: "TDAP" },
];
export default function Home() {
  const [selectedMember, setSelectedMember] = useState<{
    name: string;
    role: string;
    image: string;
    description?: string;
  } | null>(null);

  const [menuOpen, setMenuOpen] = useState(false);
  const [serviceOpen, setServiceOpen] = useState(false);
  const [aiOpen, setAiOpen] = useState(false);
  const [aiMessage, setAiMessage] = useState("");
  const [aiMessages, setAiMessages] = useState([
    {
      role: "assistant",
      content:
        "Hello! Welcome to Hunters Group. I'm your AI assistant. How can I help you today?",
    },
  ]);
  const [aiLoading, setAiLoading] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
    setServiceOpen(false);

  };
  const [leadFormOpen, setLeadFormOpen] = useState(false);
  const [leadConfirmed, setLeadConfirmed] = useState(false);
  const [leadSaving, setLeadSaving] = useState(false);

  const [leadData, setLeadData] = useState({
    name: "",
    email: "",
    whatsapp: "",
    service: "",
    requirements: "",
  });

  return (
    <main>
      <header
        className="site-header"
        style={{
          position: "absolute",
          top: "10px",
          left: 0,
          width: "100%",
          zIndex: 1000,
          padding: "0 45px",
          background: "transparent",
          border: "none",
        }}
      >
        <div
          className="nav-shell container"
          style={{
            maxWidth: "1380px",
            width: "100%",
            minHeight: "76px",
            margin: "0 auto",
            padding: "8px 22px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "18px",
            border: "1px solid rgba(255,255,255,0.14)",
            borderRadius: "999px",
            background: "rgba(5,19,34,0.92)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            boxShadow: "0 15px 45px rgba(0,0,0,0.25)",
          }}
        >
          
          <a href="#home" className="brand" aria-label="Hunters Group home">
            <img
              src="/hunters-logo.png"
              alt="Hunters Group logo"
              className="brand-image"
            />
            <span className="brand-copy">
              <strong>HUNTER$</strong>
              <span>GROUP</span>
            </span>
          </a>

          <button
            className="mobile-toggle"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>

          <nav className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
            <a href="#home" onClick={closeMenu}>Home</a>
            <a href="/about" onClick={closeMenu}>About Us</a>

            <div className="nav-dropdown">
              <button
                className="nav-dropdown-trigger"
                onClick={() => setServiceOpen(!serviceOpen)}
                aria-expanded={serviceOpen}
              >
                Services <ChevronDown size={14} />
              </button>

              {serviceOpen && (
                <div className="dropdown-panel">
                  {services.map((service) => (
                    <a
                      key={service.number}
                      href={`/services/${service.slug}`}
                      onClick={closeMenu}
                    >
                      {service.title}
                    </a>
                  ))}
                </div>
              )}
            </div>
            <a href="/results">Results</a>
            <a href="/events" onClick={closeMenu}>
              Events
            </a>
            <a href="/brands">Brands</a>
            <a href="/contact" onClick={closeMenu}>Contact</a>
          </nav>

          <a
            href="https://wa.me/923238874539?text=Hello%20Hunters%20Group%2C%20I%20would%20like%20to%20discuss%20your%20services."
            target="_blank"
            rel="noreferrer"
            className="button button-primary nav-cta">
            Get a Quote <ArrowUpRight size={16} />
          </a>
        </div>
      </header>

      {/* Homepage update */}
      <section className="hero hero-premium hg-hero" id="home">
        <div className="hero-premium-image" aria-hidden="true" />

        <div className="hero-premium-content container">
          <div className="hero-premium-copy">
            <div className="eyebrow">
              <span className="eyebrow-line" />
              GLOBAL TRADE · E-COMMERCE · LOGISTICS
            </div>

            <h1>
              Building Businesses.
              <br />
              Connecting <span>The World.</span>
            </h1>

            <p className="hero-description">
              From e-commerce and international sourcing to import, export,
              logistics and web development — we turn opportunities
              into real business growth.
            </p>

            <div className="hero-actions">
              <a href="#services" className="button button-primary">
                Explore Our Services <ArrowUpRight size={17} />
              </a>

              <a
                href="https://wa.me/923238874539"
                target="_blank"
                rel="noreferrer"
                className="button button-secondary"
              >
                <MessageCircle size={17} /> Get a Consultation
              </a>
            </div>

            <div className="hg-hero-stats">
              <div className="hg-stat">
                <Boxes size={29} />
                <div><strong>6+</strong><span>Core Services</span></div>
              </div>
              <div className="hg-stat">
                <Globe2 size={29} />
                <div><strong>Global</strong><span>Trade Network</span></div>
              </div>
              <div className="hg-stat">
                <Handshake size={29} />
                <div><strong>Business</strong><span>Partnerships</span></div>
              </div>
            </div>
          </div>
        </div>

        <div className="trade-partnership-card hg-partnership-card">
          <div className="trade-partnership-image">
            <img
              src="/pakistan-china.png"
              alt="Pakistan and China flags representing international trade"
            />
          </div>

          <div className="trade-partnership-content">
            <span className="trade-partnership-label">
              INTERNATIONAL PARTNERSHIP
            </span>

            <h3>Pakistan × China</h3>

            <p>Connecting Markets. Creating Opportunities.</p>
          </div>
        </div>

        <div className="hero-premium-caption">
          <span className="caption-dot" />
          CONNECTING BUSINESS TO OPPORTUNITY
        </div>
      </section>

      <section className="overflow-hidden border-y border-white/10 bg-[#07182b] py-5">
        <style jsx>{`
    .temp-marquee {
      display: flex;
      width: max-content;
      animation: tempLeft 25s linear infinite;
    }

    .temp-marquee.reverse {
      animation-name: tempRight;
      animation-duration: 30s;
    }

    .temp-group {
      display: flex;
      align-items: center;
      gap: 55px;
      padding-right: 55px;
    }

    .temp-item {
      display: flex;
      align-items: center;
      gap: 12px;
      white-space: nowrap;
      color: #dbeafe;
      font-size: 15px;
      font-weight: 600;
    }

    .temp-dot {
      width: 9px;
      height: 9px;
      border-radius: 50%;
      flex-shrink: 0;
      background: #22d3ee;
      box-shadow: 0 0 12px #22d3ee;
    }

    @keyframes tempLeft {
      from { transform: translateX(0); }
      to { transform: translateX(-50%); }
    }

    @keyframes tempRight {
      from { transform: translateX(-50%); }
      to { transform: translateX(0); }
    }

    .temp-marquee:hover {
      animation-play-state: paused;
    }
  `}</style>

        <div className="overflow-hidden">
          <div className="temp-marquee">
            {[1, 2].map((n) => (
              <div className="temp-group" key={n}>
                {[
                  "Global Trade Support",
                  "Professional Approach",
                  "Shipping Coordination",
                  "Storage Solutions",
                  "E-Commerce Solutions",
                  "Import & Export Services",
                ].map((item) => (
                  <div className="temp-item" key={item}>
                    <span className="temp-dot" />
                    {item}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-5 overflow-hidden">
          <div className="temp-marquee reverse">
            {[1, 2].map((n) => (
              <div className="temp-group" key={n}>
                {[
                  "Business Growth",
                  "Reliable Partnerships",
                  "Global Opportunities",
                  "Logistics Management",
                  "Buyer Support",
                  "Professional Solutions",
                ].map((item) => (
                  <div className="temp-item" key={item}>
                    <span className="temp-dot" />
                    {item}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="hg-services-v3" id="services">

        <div className="hg-services-v3-wrap">

          {/* HEADER */}

          <div className="hg-services-v3-header">

            <div className="hg-services-v3-heading">
              <span className="hg-services-v3-eyebrow">
                <span />
                WHAT WE DO
              </span>

              <h2>
                Business Solutions
                <br />
                Built for <span>Global Growth.</span>
              </h2>
            </div>

            <div className="hg-services-v3-intro">
              <p>
                From e-commerce and international sourcing to
                logistics and web development, we bring the
                right solutions together to move your business forward.
              </p>

              <a href="/contact">
                Discuss your requirements
                <ArrowUpRight size={19} />
              </a>
            </div>

          </div>

          {/* SERVICES */}

          <div className="hg-services-v3-grid">

            {services.map((service, index) => {
              const visual = serviceVisuals[index];

              return (
                <a
                  href={`/services/${service.slug}`}
                  className="hg-services-v3-card"
                  key={service.number}
                >

                  <img
                    src={visual.image}
                    alt={service.title}
                    className="hg-services-v3-image"
                  />

                  <div className="hg-services-v3-image-overlay" />

                  <div className="hg-services-v3-content">

                    <div className="hg-services-v3-top">
                      <span>
                        SERVICE / 0{index + 1}
                      </span>

                      <ArrowUpRight size={19} />
                    </div>

                    <div className="hg-services-v3-info">

                      <h3>{service.title}</h3>

                      <p>{visual.description}</p>

                      <span className="hg-services-v3-link">
                        EXPLORE SERVICE
                        <ArrowUpRight size={15} />
                      </span>

                    </div>

                  </div>

                </a>
              );
            })}

          </div>

        </div>

      </section>

      {/* Registrations & Affiliations */}
      <section className="registrations-section section" id="registrations">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">OUR OFFICIAL REGISTRATIONS</span>
              <h2>
                Registrations & <span>Affiliations.</span>
              </h2>
            </div>
          </div>

          <div className="registrations-marquee">
            <div className="registrations-marquee-track">

              {[0, 1].map((group) => (
                <div
                  className="registrations-marquee-group"
                  key={group}
                  aria-hidden={group === 1}
                >
                  {registrations.map((org) => (
                    <div className="registration-marquee-card" key={org.short}>
                      <div className="registration-marquee-logo">
                        <img
                          src={`/${org.short.toLowerCase()}.png`}
                          alt={group === 0 ? `${org.name} logo` : ""}
                          loading="lazy"
                        />
                      </div>

                      <h3>{org.name}</h3>
                    </div>
                  ))}
                </div>
              ))}

            </div>
          </div>
        </div>
      </section>

      <section className="why-section section" id="why-us">
        <div className="container why-layout">
          <div className="why-intro">
            <span className="eyebrow">WHY HUNTERS GROUP</span>
            <h2>
              Business is complex.
              <br />
              Your support shouldn&apos;t be.
            </h2>
            <p>
              We bring related services together, so you can spend less time
              coordinating separate moving parts and more time focusing on
              your business.
            </p>
            <a
              href="https://wa.me/923238874539?text=Hello%20Hunters%20Group%2C%20I%20would%20like%20to%20discuss%20your%20services."
              target="_blank"
              rel="noreferrer"
              className="text-link">
              Let&apos;s work together <ArrowRight size={16} />
            </a>
          </div>

          <div className="advantages-grid">
            {advantages.map((item, index) => {
              const Icon = item.icon;
              return (
                <article className="advantage" key={item.title}>
                  <span className="advantage-icon"><Icon size={22} /></span>
                  <div>
                    <span className="advantage-index">
                      0{index + 1} / BENEFIT
                    </span>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="process-section section" id="process">
        <div className="container">
          <div className="section-heading process-heading">
            <div>
              <span className="eyebrow">A CLEAR WAY FORWARD</span>
              <h2>Simple steps. <span>Real progress.</span></h2>
            </div>
            <p>
              A straightforward process designed around your requirements
              and the services you need.
            </p>
          </div>

          <div className="process-grid">
            {steps.map((step, index) => (
              <article className="process-step" key={step.number}>
                <div className="step-top">
                  <span className="step-number">{step.number}</span>
                  {index !== steps.length - 1 && (
                    <span className="step-connector" />
                  )}
                </div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="container contact-panel">
          <div className="contact-orb orb-one" />
          <div className="contact-orb orb-two" />
          <div className="contact-copy">
            <span className="eyebrow">LET&apos;S START A CONVERSATION</span>
            <h2>
              Have a business goal
              <br />
              <span>in mind?</span>
            </h2>
            <p>
              Tell us what you need. Let&apos;s explore the right solution for
              your business together.
            </p>
          </div>

          <a
            href="https://wa.me/923238874539?text=Hello%20Hunters%20Group%2C%20I%20would%20like%20to%20discuss%20your%20services."
            target="_blank"
            rel="noreferrer"
            className="button button-white"
          >
            Discuss Your Project <ArrowUpRight size={17} />
          </a>

        </div>
      </section>


      <footer className="site-footer">
        <div className="container footer-main">
          {/* Brand */}
          <div className="footer-brand-column">
            <a href="#home" className="brand footer-brand">
              <img
                src="/hunters-logo.png"
                alt="Hunters Group logo"
                className="brand-image"
              />
              <span className="brand-copy">
                <strong>HUNTERS</strong>
                <span>GROUP</span>
              </span>
            </a>

            <p className="footer-description">
              Connecting businesses with practical trade, sourcing and
              logistics solutions across global markets.
            </p>

            <div className="social-links">
              <a
                href="https://www.instagram.com/hunters_group71/"
                target="_blank"
                rel="noreferrer"
              >
                Instagram <ArrowUpRight size={15} />
              </a>
              <a
                href="https://www.facebook.com/Huntersgroup71/"
                target="_blank"
                rel="noreferrer"
              >
                Facebook <ArrowUpRight size={15} />
              </a>
            </div>

            <a className="footer-phone" href="tel:+923238874539">
              +92 323 8874539
            </a>
          </div>

          {/* Explore */}
          <div className="footer-column">
            <h4>Explore</h4>
            <a href="#home">Home</a>
            <a href="/about">About Us</a>
            <a href="#why-us">Why Hunters</a>
            <a href="#process">Our Process</a>
          </div>

          {/* Services */}
          <div className="footer-column">
            <h4>Our Services</h4>
            <a href="/services/ecommerce">E-Commerce</a>
            <a href="/services/import">Import Services</a>
            <a href="/services/export">Export Services</a>
            <a href="/services/logistics">Logistics</a>
            <a href="/services/buyer-sourcing">Buyer Sourcing</a>
          </div>

          {/* Contact */}
          <div className="footer-column footer-contact">
            <span className="footer-eyebrow">LET&apos;S CONNECT</span>
            <h4>Have a project in mind?</h4>
            <p>
              Tell us about your business requirements. Let&apos;s explore
              how Hunters Group can help.
            </p>

            <a
              href="https://wa.me/923238874539?text=Hello%20Hunters%20Group%2C%20I%20would%20like%20to%20discuss%20your%20services"
              target="_blank"
              rel="noreferrer"
              className="footer-contact-link"
            >
              Chat on WhatsApp <ArrowUpRight size={17} />
            </a>
          </div>
        </div>

        <div className="container footer-bottom">
          <span>
            © 2026 Hunters Group. All rights reserved.
          </span>
          <div className="footer-bottom-links">
            <a href="#home">Back to top ↑</a>
          </div>
        </div>
      </footer>
      {aiOpen && (
        <div
          style={{
            position: "fixed",
            right: "24px",
            bottom: "170px",
            width: "min(390px, calc(100vw - 32px))",
            height: "540px",
            maxHeight: "calc(100vh - 190px)",
            background: "#ffffff",
            borderRadius: "20px",
            boxShadow: "0 20px 60px rgba(0,0,0,0.22)",
            zIndex: 9999,
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
            border: "1px solid #e5eaf1",
          }}
        >
          {/* HEADER */}
          <div
            style={{
              background: "linear-gradient(135deg, #102b52, #183e70)",
              color: "#ffffff",
              padding: "17px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "11px" }}>
              <div
                style={{
                  width: "42px",
                  height: "42px",
                  borderRadius: "50%",
                  background: "#ffffff",
                  display: "grid",
                  placeItems: "center",
                  overflow: "hidden",
                }}
              >
                <img
                  src="/hunters-logo.png"
                  alt="Hunters Group"
                  style={{ width: "34px", height: "34px", objectFit: "contain" }}
                />
              </div>

              <div>
                <strong style={{ fontSize: "15px" }}>
                  Hunters AI Assistant
                </strong>
                <div
                  style={{
                    fontSize: "11px",
                    opacity: 0.85,
                    marginTop: "4px",
                    display: "flex",
                    alignItems: "center",
                    gap: "5px",
                  }}
                >
                  <span
                    style={{
                      width: "7px",
                      height: "7px",
                      borderRadius: "50%",
                      background: "#4ade80",
                    }}
                  />
                  Here to help your business
                </div>
              </div>
            </div>

            <button
              onClick={() => setAiOpen(false)}
              aria-label="Close chat"
              style={{
                background: "rgba(255,255,255,0.12)",
                border: "none",
                color: "#ffffff",
                cursor: "pointer",
                width: "34px",
                height: "34px",
                borderRadius: "9px",
                display: "grid",
                placeItems: "center",
              }}
            >
              <X size={20} />
            </button>
          </div>

          {/* CHAT MESSAGES */}
          <div
            style={{
              flex: 1,
              padding: "16px",
              overflowY: "auto",
              background: "#f5f7fb",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
            }}
          >
            {aiMessages.map((message, index) => (
              <div
                key={index}
                style={{
                  alignSelf:
                    message.role === "user" ? "flex-end" : "flex-start",
                  maxWidth: "88%",
                  padding: "11px 14px",
                  borderRadius:
                    message.role === "user"
                      ? "14px 14px 3px 14px"
                      : "14px 14px 14px 3px",
                  background:
                    message.role === "user" ? "#102b52" : "#ffffff",
                  color: message.role === "user" ? "#ffffff" : "#26364a",
                  fontSize: "13px",
                  lineHeight: 1.65,
                  boxShadow: "0 3px 10px rgba(0,0,0,0.045)",
                  whiteSpace: "pre-wrap",
                  overflowWrap: "anywhere",
                }}
              >
                {message.content}
              </div>
            ))}

            {/* QUICK QUESTIONS */}
            {aiMessages.length === 1 && (
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {[
                  "What services do you offer?",
                  "Tell me about import and export.",
                  "I need logistics and shipping support.",
                  "How can I get a quotation?",
                  "Request a quotation",
                ].map((question) => (
                  <button
                    key={question}
                    type="button"
                    onClick={() => {
                      if (question === "Request a quotation") {
                        setLeadFormOpen(true);
                      } else {
                        setAiMessage(question);
                      }
                    }}
                    style={{
                      background: "#ffffff",
                      border: "1px solid #d8e1ed",
                      borderRadius: "20px",
                      padding: "9px 12px",
                      color: "#102b52",
                      fontSize: "12px",
                      cursor: "pointer",
                      textAlign: "left",
                    }}
                  >
                    {question}
                  </button>
                ))}
              </div>
            )}

            {/* QUOTATION FORM */}
            {leadFormOpen && (
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  if (leadSaving) return;

                  setLeadSaving(true);

                  try {
                    const response = await fetch("/api/leads", {
                      method: "POST",
                      headers: {
                        "Content-Type": "application/json",
                      },
                      body: JSON.stringify(leadData),
                    });

                    const data = await response.json();

                    if (!response.ok) {
                      throw new Error(data.error || "Submission failed.");
                    }

                    setAiMessages((previous) => [
                      ...previous,
                      {
                        role: "assistant",
                        content:
                          "Thank you! Your quotation request has been submitted successfully. Our team will contact you soon.",
                      },
                    ]);

                    setLeadData({
                      name: "",
                      email: "",
                      whatsapp: "",
                      service: "",
                      requirements: "",
                    });

                    setLeadFormOpen(false);
                    setLeadConfirmed(true);
                  } catch (error) {
                    setAiMessages((previous) => [
                      ...previous,
                      {
                        role: "assistant",
                        content:
                          error instanceof Error
                            ? error.message
                            : "Something went wrong. Please try again.",
                      },
                    ]);
                  } finally {
                    setLeadSaving(false);
                  }
                }}
                style={{
                  background: "#ffffff",
                  border: "1px solid #dce5ef",
                  borderRadius: "14px",
                  padding: "14px",
                  display: "grid",
                  gap: "10px",
                }}
              >
                <div>
                  <strong style={{ color: "#102b52", fontSize: "14px" }}>
                    Request a Quotation
                  </strong>
                  <p
                    style={{
                      color: "#64748b",
                      fontSize: "11px",
                      margin: "4px 0 0",
                    }}
                  >
                    Share your details and our team will get in touch.
                  </p>
                </div>

                {[
                  { key: "name", placeholder: "Full name", required: true },
                  { key: "email", placeholder: "Email address", required: true },
                  {
                    key: "whatsapp",
                    placeholder: "WhatsApp number (optional)",
                    required: false,
                  },
                  {
                    key: "service",
                    placeholder: "Service required",
                    required: true,
                  },
                ].map((field) => (
                  <input
                    key={field.key}
                    required={field.required}
                    type={field.key === "email" ? "email" : "text"}
                    placeholder={field.placeholder}
                    value={leadData[field.key as keyof typeof leadData]}
                    onChange={(e) =>
                      setLeadData((previous) => ({
                        ...previous,
                        [field.key]: e.target.value,
                      }))
                    }
                    style={{
                      width: "100%",
                      boxSizing: "border-box",
                      padding: "11px 12px",
                      border: "1px solid #dce3ec",
                      borderRadius: "9px",
                      fontSize: "12px",
                      color: "#172b46",
                      outlineColor: "#102b52",
                    }}
                  />
                ))}

                <textarea
                  required
                  placeholder="Describe your business requirements"
                  value={leadData.requirements}
                  onChange={(e) =>
                    setLeadData((previous) => ({
                      ...previous,
                      requirements: e.target.value,
                    }))
                  }
                  rows={3}
                  style={{
                    width: "100%",
                    boxSizing: "border-box",
                    padding: "11px 12px",
                    border: "1px solid #dce3ec",
                    borderRadius: "9px",
                    fontSize: "12px",
                    resize: "vertical",
                    color: "#172b46",
                  }}
                />

                <button
                  type="submit"
                  disabled={leadSaving}
                  style={{
                    background: "#102b52",
                    color: "#ffffff",
                    border: "none",
                    borderRadius: "9px",
                    padding: "12px",
                    cursor: leadSaving ? "wait" : "pointer",
                    fontWeight: 600,
                    opacity: leadSaving ? 0.7 : 1,
                  }}
                >
                  {leadSaving ? "Submitting..." : "Submit Quotation Request"}
                </button>

                <button
                  type="button"
                  onClick={() => setLeadFormOpen(false)}
                  style={{
                    background: "transparent",
                    border: "none",
                    color: "#64748b",
                    cursor: "pointer",
                    fontSize: "12px",
                  }}
                >
                  Cancel
                </button>
              </form>
            )}

            {aiLoading && (
              <div
                style={{
                  alignSelf: "flex-start",
                  background: "#ffffff",
                  color: "#64748b",
                  padding: "11px 14px",
                  borderRadius: "14px",
                  fontSize: "12px",
                }}
              >
                Assistant is typing...
              </div>
            )}
          </div>

          {/* MESSAGE INPUT */}
          <form
            onSubmit={async (e) => {
              e.preventDefault();

              const message = aiMessage.trim();
              if (!message || aiLoading || leadSaving) return;

              const updatedMessages = [
                ...aiMessages,
                { role: "user", content: message },
              ];

              setAiMessages(updatedMessages);
              setAiMessage("");
              setAiLoading(true);

              try {
                const response = await fetch("/api/chat", {
                  method: "POST",
                  headers: {
                    "Content-Type": "application/json",
                  },
                  body: JSON.stringify({
                    messages: updatedMessages,
                  }),
                });

                const data = await response.json();

                if (!response.ok) {
                  throw new Error(data.error || "AI request failed");
                }

                setAiMessages((previous) => [
                  ...previous,
                  {
                    role: "assistant",
                    content: data.reply,
                  },
                ]);
              } catch (error) {
                setAiMessages((previous) => [
                  ...previous,
                  {
                    role: "assistant",
                    content:
                      "Sorry, I couldn't connect right now. Please try again.",
                  },
                ]);
                console.error(error);
              } finally {
                setAiLoading(false);
              }
            }}
            style={{
              display: "flex",
              gap: "8px",
              padding: "12px",
              background: "#ffffff",
              borderTop: "1px solid #e8edf3",
            }}
          >
            <input
              value={aiMessage}
              onChange={(e) => setAiMessage(e.target.value)}
              placeholder="Ask us anything..."
              disabled={aiLoading}
              style={{
                flex: 1,
                minWidth: 0,
                border: "1px solid #dce3ec",
                borderRadius: "10px",
                padding: "12px",
                outline: "none",
                fontSize: "13px",
                color: "#172b46",
              }}
            />

            <button
              type="submit"
              disabled={aiLoading || !aiMessage.trim()}
              aria-label="Send message"
              style={{
                width: "44px",
                flexShrink: 0,
                border: "none",
                borderRadius: "10px",
                background: "#102b52",
                color: "#ffffff",
                cursor: "pointer",
                display: "grid",
                placeItems: "center",
                opacity: aiLoading || !aiMessage.trim() ? 0.6 : 1,
              }}
            >
              <ArrowUpRight size={20} />
            </button>
          </form>
        </div>
      )}

      {/* CHAT TOGGLE BUTTON */}
      <button
        onClick={() => setAiOpen(!aiOpen)}
        aria-label="Open Hunters AI Assistant"
        style={{
          position: "fixed",
          right: "24px",
          bottom: "90px",
          width: "60px",
          height: "60px",
          borderRadius: "50%",
          border: "none",
          background: "#102b52",
          color: "#ffffff",
          boxShadow: "0 8px 25px rgba(16,43,82,0.3)",
          cursor: "pointer",
          zIndex: 10000,
          display: "grid",
          placeItems: "center",
        }}
      >
        {aiOpen ? <X size={26} /> : <MessageCircle size={27} />}
      </button>

      <a
        href="https://wa.me/923238874539?text=Assalam-o-Alaikum%2C%20I%20want%20to%20know%20more%20about%20Hunters%20Group%20services."
        className="floating-whatsapp"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Hunters Group on WhatsApp"
      >
        <svg
          viewBox="0 0 24 24"
          width="28"
          height="28"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M20.52 3.48A11.8 11.8 0 0 0 12.1 0C5.55 0 .2 5.34.2 11.9c0 2.1.55 4.15 1.6 5.96L.1 24l6.3-1.65a11.9 11.9 0 0 0 5.7 1.45h.01c6.56 0 11.9-5.34 11.9-11.9a11.8 11.8 0 0 0-3.49-8.42ZM12.1 21.8a9.9 9.9 0 0 1-5.05-1.38l-.36-.21-3.74.98 1-3.64-.23-.38a9.85 9.85 0 0 1-1.51-5.27C2.21 6.46 6.67 2 12.11 2a9.87 9.87 0 0 1 9.88 9.9c0 5.45-4.44 9.9-9.89 9.9Zm5.42-7.4c-.3-.15-1.77-.87-2.05-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.47-2.4-1.48-.9-.8-1.5-1.78-1.67-2.08-.18-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.02-.53-.08-.15-.68-1.63-.93-2.23-.24-.58-.48-.5-.67-.5h-.57c-.2 0-.53.08-.8.38-.28.3-1.05 1.02-1.05 2.5s1.08 2.9 1.23 3.1c.15.2 2.12 3.24 5.14 4.55.72.31 1.28.5 1.72.64.72.23 1.37.2 1.88.12.58-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
        </svg>
      </a>

    </main>
  );
}