"use client";

import { useEffect, useRef, useState } from "react";

/* ─────────────────────────── data ─────────────────────────── */

const PHONE = "(805) 541-2345";
const PHONE_HREF = "tel:+18055412345";
const BASE = "3490 Sacramento Dr, San Luis Obispo, CA 93401";
const MAPS_EMBED =
  "https://maps.google.com/maps?q=3490%20Sacramento%20Dr%20San%20Luis%20Obispo%20CA%2093401&output=embed";
const MAPS_LINK =
  "https://www.google.com/maps/search/?api=1&query=3490+Sacramento+Dr+San+Luis+Obispo+CA+93401";

const services = [
  {
    no: "01",
    title: "On-Site Diagnostics",
    detail:
      "We arrive, we plug in, we road-test if it'll run. You get the actual fault diagnosed in your driveway — not a guess over the phone, and not a tow to a shop before anyone has looked at it.",
    tag: "DIAG / DRIVEABILITY",
  },
  {
    no: "02",
    title: "Brakes & Repair",
    detail:
      "Pads, rotors, lines and the mechanical work that keeps a car safe — performed where the car sits. The same repairs a shop does, minus the wait in the lobby.",
    tag: "BRAKE / MECH",
  },
  {
    no: "03",
    title: "Transmission Service",
    detail:
      "Fluid service and transmission repair handled on-site wherever practical. We tell you straight when a job genuinely needs a lift, so you only tow when there's truly no alternative.",
    tag: "TRANS / DRIVETRAIN",
  },
  {
    no: "04",
    title: "Oil & Maintenance",
    detail:
      "Oil, filters, fluids and scheduled maintenance at your home or office on the Central Coast. The routine stuff, done while you keep your day — no appointment lost to a shop visit.",
    tag: "SERVICE / PM",
  },
];

const steps = [
  { n: "01", h: "CALL DISPATCH", p: "Phone the line, day or night. Tell us where the vehicle is and what it's doing." },
  { n: "02", h: "WE ROLL OUT", p: "A mechanic is routed to your location across the 805 Central Coast — no waiting room, no drop-off." },
  { n: "03", h: "DIAGNOSE ON-SITE", p: "We find the real fault in your driveway and tell you the honest fix before any work begins." },
  { n: "04", h: "FIXED + ROLLING", p: "Most jobs are completed where you stand. You skip the tow, the wait, and the rental." },
];

const coverage = [
  "San Luis Obispo",
  "Pismo Beach",
  "Arroyo Grande",
  "Morro Bay",
  "Atascadero",
  "Los Osos",
  "Grover Beach",
  "Nipomo",
];

const testimonials = [
  {
    quote:
      "24/7 mobile service is a game-changer. Didn't have to tow the car anywhere — they showed up at the house and handled it.",
    who: "RESIDENTIAL CALL",
    where: "SAN LUIS OBISPO",
  },
  {
    quote:
      "Excellent diagnostic work on the spot. Saved me a tow and a half-day waiting at a shop. Worth every star.",
    who: "ROADSIDE CALL",
    where: "CENTRAL COAST",
  },
  {
    quote:
      "Called late, half-expecting voicemail. Got a real person and a mechanic on the way. That kind of availability is rare.",
    who: "AFTER-HOURS CALL",
    where: "ARROYO GRANDE",
  },
  {
    quote:
      "Straight answer, fair price, came to my driveway. Four years of car trouble and this is the easiest repair I've ever booked.",
    who: "REPEAT CUSTOMER",
    where: "PISMO BEACH",
  },
];

const faqs = [
  {
    q: "Do you really come to my location?",
    a: "Yes — that is the entire service. We are a mobile mechanic. We come to your home, office, or wherever the vehicle is stranded across San Luis Obispo and the surrounding Central Coast, so you skip the tow and the shop visit.",
  },
  {
    q: "Are you actually available 24/7?",
    a: "We operate around the clock, seven days a week. Car trouble does not keep business hours, so neither do we. Call the dispatch line any time and you will reach us.",
  },
  {
    q: "What can you fix on-site versus what needs a shop?",
    a: "Diagnostics, brakes, oil and maintenance, and a wide range of mechanical and transmission work are handled right where the car sits. If a repair genuinely requires a lift or specialty equipment, we tell you honestly rather than starting a job we can't finish.",
  },
  {
    q: "What areas do you cover?",
    a: "San Luis Obispo and the surrounding 805 Central Coast — including Pismo Beach, Arroyo Grande, Morro Bay, Atascadero and nearby communities. Call to confirm we can reach your exact location.",
  },
  {
    q: "How much does a mobile call cost?",
    a: "It depends on the vehicle and the work, but you save the cost of a tow and the time of a shop drop-off. We diagnose first and quote before any work begins — no surprises on the invoice.",
  },
  {
    q: "How do I book a mobile mechanic?",
    a: `Call ${PHONE}. Tell dispatch the vehicle, the location and the symptom, and we'll route a mechanic to you.`,
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AutoRepair",
  name: "San Luis Mobile Auto Repair",
  description:
    "24/7 mobile mechanic serving San Luis Obispo and the Central Coast. On-site diagnostics, brakes, transmission and maintenance — we come to you.",
  telephone: PHONE,
  address: {
    "@type": "PostalAddress",
    streetAddress: "3490 Sacramento Dr",
    addressLocality: "San Luis Obispo",
    addressRegion: "CA",
    postalCode: "93401",
    addressCountry: "US",
  },
  areaServed: coverage,
  openingHours: "Mo-Su 00:00-23:59",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "147",
  },
};

/* ─────────────────────────── helpers ─────────────────────────── */

function useReveal() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, cls: shown ? "slm-reveal" : "opacity-0" };
}

function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const { ref, cls } = useReveal();
  return (
    <div ref={ref} className={`${cls} ${className}`}>
      {children}
    </div>
  );
}

/* ─────────────────────────── page ─────────────────────────── */

export default function Page() {
  const [menu, setMenu] = useState(false);
  const [open, setOpen] = useState<number | null>(0);

  const nav: [string, string][] = [
    ["SERVICES", "#services"],
    ["PROCESS", "#process"],
    ["COVERAGE", "#coverage"],
    ["CONTACT", "#contact"],
  ];

  return (
    <main className="relative overflow-x-hidden">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* scanline / grain */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[60] opacity-[0.04] mix-blend-multiply"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />

      {/* ── top bar ── */}
      <header className="sticky top-0 z-50 border-b-2 border-ink bg-paper/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
          <a href="#top" className="flex items-center gap-2 font-display text-xl uppercase tracking-tight text-ink">
            <span className="h-2.5 w-2.5 bg-steel slm-pulse" />
            SLO MOBILE
          </a>
          <nav className="hidden items-center gap-7 md:flex">
            {nav.map(([label, href]) => (
              <a
                key={href}
                href={href}
                className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-soft transition-colors duration-200 hover:text-steel"
              >
                {label}
              </a>
            ))}
          </nav>
          <a
            href={PHONE_HREF}
            className="hidden bg-ink px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-paper transition-colors duration-200 hover:bg-steel md:block"
          >
            DISPATCH 24/7 ↗
          </a>
          <button
            aria-label="Toggle menu"
            onClick={() => setMenu((m) => !m)}
            className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 md:hidden"
          >
            <span className={`h-0.5 w-6 bg-ink transition-all duration-300 ${menu ? "translate-y-[4px] rotate-45" : ""}`} />
            <span className={`h-0.5 w-6 bg-ink transition-all duration-300 ${menu ? "-translate-y-[4px] -rotate-45" : ""}`} />
          </button>
        </div>
      </header>

      {menu && (
        <div className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-8 bg-paper/97 md:hidden">
          {nav.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setMenu(false)} className="font-display text-4xl uppercase text-ink">
              {label}
            </a>
          ))}
          <a href={PHONE_HREF} onClick={() => setMenu(false)} className="mt-2 bg-ink px-7 py-3 font-mono text-xs uppercase tracking-[0.16em] text-paper">
            {PHONE}
          </a>
        </div>
      )}

      {/* ── hero ── */}
      <section id="top" className="relative mx-auto max-w-7xl px-4 pt-16 pb-10 md:pt-24">
        <div className="slm-reveal flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-line pb-4 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-soft">
          <span className="text-steel">[ STATUS: ON CALL ]</span>
          <span>UNIT / SLO-805</span>
          <span className="hidden sm:inline">CENTRAL COAST, CA</span>
          <span className="ml-auto">REV 4.9 / 147</span>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h1 className="font-display text-[clamp(3.2rem,13vw,11rem)] uppercase leading-[0.82] tracking-[-0.02em] text-ink">
              We come
              <br />
              to <span className="text-steel">you.</span>
            </h1>
          </div>
          <div className="flex flex-col justify-end lg:col-span-4">
            <p className="font-body text-lg leading-relaxed text-ink-soft">
              The Central Coast&apos;s 24/7 mobile mechanic. Diagnostics, brakes, transmission and
              maintenance — performed wherever your vehicle sits. No tow. No waiting room. Just a
              mechanic at your door, any hour.
            </p>
            <a
              href={PHONE_HREF}
              className="group mt-7 flex items-center justify-between gap-3 bg-steel px-5 py-4 text-paper transition-colors duration-200 hover:bg-steel-deep"
            >
              <span className="font-display text-2xl uppercase tracking-tight">{PHONE}</span>
              <span className="font-mono text-lg transition-transform duration-300 group-hover:translate-x-1">↗</span>
            </a>
            <span className="mt-2 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-soft">
              Tap to dispatch · Open 24 / 7 / 365
            </span>
          </div>
        </div>

        {/* telemetry strip */}
        <div className="mt-12 grid grid-cols-2 border-2 border-ink md:grid-cols-4">
          {[
            ["4.9", "AVG RATING"],
            ["147", "GOOGLE REVIEWS"],
            ["24/7", "DISPATCH HOURS"],
            ["805", "CENTRAL COAST"],
          ].map(([big, small], i) => (
            <div
              key={small}
              className={`px-5 py-7 ${i % 2 === 0 ? "border-r-2 border-ink" : ""} ${i < 2 ? "border-b-2 border-ink md:border-b-0" : ""} ${i === 2 ? "md:border-r-2 md:border-ink" : ""}`}
            >
              <div className="font-display text-5xl uppercase leading-none text-ink md:text-6xl">{big}</div>
              <div className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-soft">{small}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── marquee ── */}
      <div className="border-y-2 border-ink bg-ink py-3 text-paper">
        <div className="flex whitespace-nowrap">
          <div className="slm-marquee flex shrink-0">
            {Array.from({ length: 2 }).map((_, i) => (
              <span key={i} className="flex items-center">
                {["NO TOW REQUIRED", "ON-SITE DIAGNOSTICS", "24/7 DISPATCH", "WE COME TO YOU", "4.9 STARS", "CENTRAL COAST"].map((w) => (
                  <span key={w} className="flex items-center font-mono text-sm uppercase tracking-[0.18em]">
                    <span className="px-6">{w}</span>
                    <span className="text-steel">///</span>
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ── services ── */}
      <section id="services" className="mx-auto max-w-7xl px-4 py-20 md:py-28">
        <Reveal className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-ink pb-5">
          <h2 className="font-display text-[clamp(2.2rem,6vw,4.5rem)] uppercase leading-[0.9] text-ink">
            What we<br />handle on-site
          </h2>
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-steel">[ SERVICE INDEX ]</span>
        </Reveal>
        <div className="grid border-l-2 border-r-2 border-b-2 border-ink md:grid-cols-2">
          {services.map((s, i) => (
            <Reveal key={s.no}>
              <article
                className={`group h-full px-6 py-9 transition-colors duration-300 hover:bg-paper-2 md:px-9 md:py-11 ${i % 2 === 0 ? "md:border-r-2 md:border-ink" : ""} border-b-2 border-ink md:[&:nth-last-child(-n+2)]:border-b-0`}
              >
                <div className="flex items-baseline justify-between">
                  <span className="font-display text-5xl text-line transition-colors duration-300 group-hover:text-steel">{s.no}</span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-soft">{s.tag}</span>
                </div>
                <h3 className="mt-5 font-display text-2xl uppercase leading-none text-ink md:text-3xl">{s.title}</h3>
                <p className="mt-4 font-body text-base leading-relaxed text-ink-soft">{s.detail}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── process ── */}
      <section id="process" className="border-y-2 border-ink bg-paper-2 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4">
          <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-[clamp(2.2rem,6vw,4.5rem)] uppercase leading-[0.9] text-ink">
              Dispatch<br />sequence
            </h2>
            <span className="max-w-xs font-mono text-[11px] uppercase tracking-[0.14em] text-ink-soft">
              [ FOUR STEPS FROM CALL TO ROLLING ]
            </span>
          </Reveal>
          <div className="grid border-2 border-ink md:grid-cols-4">
            {steps.map((s, i) => (
              <Reveal key={s.n}>
                <div className={`h-full bg-paper px-6 py-8 ${i < 3 ? "border-b-2 border-ink md:border-b-0 md:border-r-2" : ""}`}>
                  <span className="font-mono text-xs uppercase tracking-[0.16em] text-steel">STEP {s.n}</span>
                  <h3 className="mt-4 font-display text-xl uppercase leading-none text-ink">{s.h}</h3>
                  <p className="mt-3 font-body text-sm leading-relaxed text-ink-soft">{s.p}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── coverage ── */}
      <section id="coverage" className="mx-auto max-w-7xl px-4 py-20 md:py-28">
        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-steel">[ SERVICE RADIUS ]</span>
            <h2 className="mt-4 font-display text-[clamp(2.2rem,6vw,4rem)] uppercase leading-[0.88] text-ink">
              The whole<br />Central Coast
            </h2>
            <p className="mt-6 font-body text-lg leading-relaxed text-ink-soft">
              If you&apos;re on the 805, we can come to you. We run from San Luis Obispo out across
              the surrounding coast and valley — call dispatch to confirm your exact location is in
              range.
            </p>
          </Reveal>
          <Reveal className="lg:col-span-7">
            <div className="grid grid-cols-2 border-l-2 border-t-2 border-ink sm:grid-cols-2">
              {coverage.map((c) => (
                <div key={c} className="border-b-2 border-r-2 border-ink px-5 py-6">
                  <span className="font-mono text-[10px] text-steel">+</span>
                  <div className="mt-1 font-display text-xl uppercase text-ink">{c}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── standards band ── */}
      <section className="border-y-2 border-ink bg-ink py-20 text-paper md:py-32">
        <div className="mx-auto max-w-5xl px-4">
          <Reveal>
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-steel">[ OPERATING STANDARD ]</span>
            <blockquote className="mt-7 font-display text-[clamp(1.9rem,5vw,3.6rem)] uppercase leading-[0.98]">
              A breakdown doesn&apos;t wait for business hours. Neither do we. We find the real fault
              where you stand, quote it straight, and most of the time you&apos;re rolling again
              without ever calling a tow truck.
            </blockquote>
            <div className="mt-8 flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.16em] text-paper/60">
              <span className="h-px w-12 bg-steel" />
              San Luis Mobile Auto Repair · 24/7 Dispatch
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── testimonials ── */}
      <section className="mx-auto max-w-7xl px-4 py-20 md:py-28">
        <Reveal className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-ink pb-5">
          <h2 className="font-display text-[clamp(2.2rem,6vw,4.5rem)] uppercase leading-[0.9] text-ink">
            Logged<br />calls
          </h2>
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-steel">4.9 ★ / 147 REVIEWS</span>
        </Reveal>
        <div className="grid border-l-2 border-ink md:grid-cols-2">
          {testimonials.map((t, i) => (
            <Reveal key={i}>
              <figure
                className={`flex h-full flex-col justify-between border-b-2 border-r-2 border-ink px-6 py-9 md:px-9 md:py-11 ${i === 0 ? "bg-steel text-paper" : "bg-paper"}`}
              >
                <blockquote className={`font-body text-lg leading-snug md:text-xl ${i === 0 ? "text-paper" : "text-ink"}`}>
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-7 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em]">
                  <span className={i === 0 ? "text-paper" : "text-ink"}>{t.who}</span>
                  <span className={i === 0 ? "text-paper/70" : "text-ink-soft"}>{t.where}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
        <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-soft/70">
          * Comments paraphrased from public Google review themes; individual names withheld for privacy.
        </p>
      </section>

      {/* ── faq ── */}
      <section className="border-t-2 border-ink bg-paper-2 py-20 md:py-28">
        <div className="mx-auto max-w-4xl px-4">
          <Reveal>
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-steel">[ BEFORE YOU CALL ]</span>
            <h2 className="mt-4 font-display text-[clamp(2.2rem,6vw,4rem)] uppercase leading-[0.9] text-ink">
              Field manual
            </h2>
          </Reveal>
          <div className="mt-10 border-t-2 border-ink">
            {faqs.map((f, i) => (
              <div key={i} className="border-b-2 border-ink">
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left"
                  aria-expanded={open === i}
                >
                  <span className="font-display text-lg uppercase leading-tight text-ink md:text-2xl">{f.q}</span>
                  <span className={`font-mono text-2xl text-steel transition-transform duration-300 ${open === i ? "rotate-45" : ""}`}>+</span>
                </button>
                <div
                  className="grid overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]"
                  style={{ gridTemplateRows: open === i ? "1fr" : "0fr" }}
                >
                  <div className="overflow-hidden">
                    <p className="pb-7 font-body text-base leading-relaxed text-ink-soft">{f.a}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── contact ── */}
      <section id="contact" className="mx-auto max-w-7xl px-4 py-20 md:py-28">
        <div className="grid gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-steel">[ DISPATCH LINE ]</span>
            <h2 className="mt-4 font-display text-[clamp(2.4rem,7vw,5rem)] uppercase leading-[0.86] text-ink">
              Stranded?<br />Call now.
            </h2>
            <a
              href={PHONE_HREF}
              className="group mt-8 flex items-center justify-between gap-3 border-2 border-ink bg-ink px-6 py-6 text-paper transition-colors duration-200 hover:bg-steel"
            >
              <span className="font-display text-3xl uppercase tracking-tight md:text-4xl">{PHONE}</span>
              <span className="font-mono text-2xl transition-transform duration-300 group-hover:translate-x-1">↗</span>
            </a>
            <dl className="mt-8 grid gap-5 font-body text-base text-ink sm:grid-cols-2">
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-soft">HOURS</dt>
                <dd className="mt-1 font-display text-xl uppercase">Open 24 / 7 / 365</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-soft">BASE</dt>
                <dd className="mt-1">
                  <a href={MAPS_LINK} target="_blank" rel="noopener noreferrer" className="hover:text-steel">
                    {BASE}
                  </a>
                </dd>
              </div>
            </dl>
          </Reveal>
          <Reveal className="lg:col-span-6">
            <div className="border-2 border-ink p-1.5">
              <iframe
                title="San Luis Mobile Auto Repair service area"
                src={MAPS_EMBED}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[340px] w-full md:h-[440px]"
                style={{ filter: "grayscale(0.6) contrast(1.1)" }}
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── footer ── */}
      <footer className="border-t-2 border-ink bg-ink text-paper">
        <div className="mx-auto max-w-7xl px-4 py-14">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <div className="flex items-center gap-2 font-display text-3xl uppercase">
                <span className="h-2.5 w-2.5 bg-steel slm-pulse" />
                San Luis Mobile
              </div>
              <p className="mt-3 max-w-sm font-body text-sm leading-relaxed text-paper/60">
                24/7 mobile auto repair across San Luis Obispo and the Central Coast. We come to you.
              </p>
            </div>
            <a href={PHONE_HREF} className="group flex w-max items-center gap-3 bg-steel px-5 py-3 text-paper transition-colors duration-200 hover:bg-steel-deep">
              <span className="font-mono text-xs uppercase tracking-[0.16em]">{PHONE}</span>
              <span className="transition-transform duration-300 group-hover:translate-x-1">↗</span>
            </a>
          </div>
          <div className="mt-10 flex flex-col justify-between gap-3 border-t border-paper/15 pt-6 font-mono text-[10px] uppercase tracking-[0.16em] text-paper/50 md:flex-row">
            <span>© {new Date().getFullYear()} San Luis Mobile Auto Repair</span>
            <span>SLO · 805 · CENTRAL COAST</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
