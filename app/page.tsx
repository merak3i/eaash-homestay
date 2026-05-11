"use client";

import { Navbar } from "@/components/ui/mini-navbar";
import { CoastalHero } from "@/components/ui/prisma-hero";
import BasicCarousel from "@/components/ui/carousel-1";
import { Marquee } from "@/components/ui/marquee";
import { SparklesCore } from "@/components/ui/sparkles";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Phone, MapPin } from "lucide-react";

const IgIcon = ({ className = "" }: { className?: string }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
  </svg>
);

const WA_LINK =
  "https://wa.me/917338151750?text=Hi%2C%20I%27d%20like%20to%20book%20a%20stay%20at%20Eaash";

const FadeIn = ({
  children,
  delay = 0,
  className = "",
  y = 32,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 1, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

const SectionLabel = ({ num, label }: { num: string; label: string }) => (
  <div className="flex items-center gap-3 mb-6">
    <span className="font-mono-tag text-[10px] tracking-[0.3em] uppercase text-[var(--sand)]/50 tabular">
      {num}
    </span>
    <span className="w-8 h-px bg-[var(--sand)]/25" />
    <span className="font-mono-tag text-[10px] tracking-[0.3em] uppercase text-[var(--sand)]/80">
      {label}
    </span>
  </div>
);

const day = [
  {
    time: "Morning",
    hours: "06 — 11",
    desc: "Filter coffee on the verandah. Peacocks calling. Light filtering through palms. A walk to the sea before the heat.",
  },
  {
    time: "Afternoon",
    hours: "11 — 17",
    desc: "Banana leaf lunch. A hammock with a book. Cicadas, ceiling fan, the sound of nothing in particular.",
  },
  {
    time: "Evening",
    hours: "17 — late",
    desc: "Golden hour through the thickets. Dinner under stars. The kind of quiet that makes a city sound like a memory.",
  },
];

const phoneNumbers = [
  "+91 73381 51750",
  "+91 76191 31750",
  "+91 72591 81650",
];

export default function Home() {
  return (
    <main className="relative bg-[var(--teal-deep)] text-[var(--warm-white)] overflow-x-hidden">
      {/* Ambient sparkles background — site-wide */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <SparklesCore
          id="ambient"
          background="transparent"
          particleColor="#e8d9b6"
          minSize={0.3}
          maxSize={1.1}
          particleDensity={28}
          speed={0.4}
          className="w-full h-full"
        />
      </div>

      <div className="relative z-10">
        <Navbar />
        <CoastalHero />

        {/* 01 — The home */}
        <section id="stay" className="px-6 md:px-12 py-24 md:py-36 max-w-7xl mx-auto">
          <div className="grid md:grid-cols-12 gap-10 md:gap-16 items-start">
            <FadeIn className="md:col-span-5 md:sticky md:top-32">
              <SectionLabel num="01" label="The home" />
              <h2 className="font-display text-5xl md:text-7xl leading-[0.95] tracking-tight text-[var(--warm-white)] font-light">
                Not a resort.<br />
                <em className="italic text-[var(--sand)]">A home in the wild.</em>
              </h2>
            </FadeIn>

            <FadeIn delay={0.15} className="md:col-span-7 md:col-start-7 md:pt-4 space-y-6">
              <p className="text-[var(--warm-white)]/75 text-base md:text-lg leading-[1.7] font-light max-w-lg">
                Eaash sits tucked inside the coastal thickets of Udupi — five minutes on foot from
                the Arabian Sea. Coconut palms crowd the sky. Peacocks wander the grounds. Birds you
                don&apos;t know the names of fill the mornings with sound.
              </p>
              <p className="text-[var(--warm-white)]/60 text-base leading-[1.7] font-light max-w-lg">
                It is not a place to <em className="italic text-[var(--sand)]/90">do</em> things.
                It is a place to <em className="italic text-[var(--sand)]/90">stop</em> doing them.
              </p>

              <div className="pt-8 grid grid-cols-3 gap-6 max-w-md border-t border-[var(--sand)]/10">
                <div className="pt-6">
                  <p className="font-display text-3xl md:text-4xl text-[var(--sand)] font-light italic">5</p>
                  <p className="font-mono-tag text-[9px] tracking-[0.25em] uppercase text-[var(--warm-white)]/50 mt-1">
                    Min to sea
                  </p>
                </div>
                <div className="pt-6">
                  <p className="font-display text-3xl md:text-4xl text-[var(--sand)] font-light italic">∞</p>
                  <p className="font-mono-tag text-[9px] tracking-[0.25em] uppercase text-[var(--warm-white)]/50 mt-1">
                    Bird species
                  </p>
                </div>
                <div className="pt-6">
                  <p className="font-display text-3xl md:text-4xl text-[var(--sand)] font-light italic">0</p>
                  <p className="font-mono-tag text-[9px] tracking-[0.25em] uppercase text-[var(--warm-white)]/50 mt-1">
                    Crowds
                  </p>
                </div>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* Full bleed image strip */}
        <FadeIn className="relative h-[55vh] md:h-[75vh] overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1586078074298-05dca4848695?w=2000&q=90"
            alt="Coconut palms against the Udupi sky"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--teal-deep)] via-transparent to-transparent" />
          <div className="absolute inset-0 flex items-end p-6 md:p-12">
            <p className="font-display italic text-2xl md:text-5xl text-[var(--warm-white)]/90 max-w-2xl leading-tight">
              &ldquo;The ocean is close.<br />
              The world feels far.<br />
              That&apos;s the point.&rdquo;
            </p>
          </div>
        </FadeIn>

        <Marquee />

        {/* 02 — A day at Eaash */}
        <section id="day" className="px-6 md:px-12 py-24 md:py-36 max-w-7xl mx-auto">
          <FadeIn>
            <SectionLabel num="02" label="A day at Eaash" />
            <h2 className="font-display text-5xl md:text-7xl leading-[0.95] tracking-tight text-[var(--warm-white)] font-light mb-16 md:mb-24 max-w-3xl">
              The rhythm <em className="italic text-[var(--sand)]">slows.</em> You catch up.
            </h2>
          </FadeIn>

          <div className="grid md:grid-cols-3 gap-12 md:gap-16">
            {day.map((d, i) => (
              <FadeIn key={d.time} delay={i * 0.12}>
                <div className="border-t border-[var(--sand)]/15 pt-6">
                  <div className="flex items-baseline justify-between mb-4">
                    <h3 className="font-display italic text-3xl md:text-4xl text-[var(--sand)] font-light">
                      {d.time}
                    </h3>
                    <span className="font-mono-tag text-[10px] tracking-[0.2em] uppercase text-[var(--warm-white)]/40 tabular">
                      {d.hours}
                    </span>
                  </div>
                  <p className="text-[var(--warm-white)]/70 text-sm md:text-base leading-[1.7] font-light">
                    {d.desc}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </section>

        {/* 03 — Gallery */}
        <section id="gallery" className="px-6 md:px-12 py-24 md:py-32 max-w-7xl mx-auto">
          <FadeIn>
            <SectionLabel num="03" label="Glimpses" />
            <h2 className="font-display text-5xl md:text-7xl leading-[0.95] tracking-tight text-[var(--warm-white)] font-light mb-12 md:mb-16">
              See it before <em className="italic text-[var(--sand)]">you feel it.</em>
            </h2>
          </FadeIn>
          <FadeIn delay={0.1}>
            <BasicCarousel />
          </FadeIn>
        </section>

        {/* 04 — Contact */}
        <section id="contact" className="relative">
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1590610984984-06f49070a6ed?w=2000&q=85"
              alt="Aerial view of Udupi beach and palms"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-[var(--teal-deep)]/85 backdrop-blur-[2px]" />
          </div>

          <div className="relative px-6 md:px-12 py-24 md:py-36 max-w-7xl mx-auto">
            <div className="grid md:grid-cols-12 gap-12 md:gap-16">
              <FadeIn className="md:col-span-6">
                <SectionLabel num="04" label="Find your way" />
                <h2 className="font-display text-5xl md:text-7xl leading-[0.95] tracking-tight text-[var(--warm-white)] font-light mb-8">
                  Ready when<br />
                  <em className="italic text-[var(--sand)]">you are.</em>
                </h2>
                <p className="text-[var(--warm-white)]/60 text-base md:text-lg leading-[1.7] font-light max-w-md mb-10">
                  Message us on WhatsApp to check availability. We&apos;ll sort the rest — directions,
                  meals, anything you need to make the trip simple.
                </p>

                <a
                  href={WA_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-3 px-7 py-4 rounded-full bg-[var(--sand)] text-[var(--teal-deep)] font-mono-tag text-xs tracking-[0.25em] uppercase font-medium hover:bg-[var(--warm-white)] transition-all duration-300"
                >
                  Book on WhatsApp
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="transition-transform duration-300 group-hover:translate-x-1">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </a>
              </FadeIn>

              <FadeIn delay={0.15} className="md:col-span-5 md:col-start-8 space-y-8">
                <div>
                  <p className="font-mono-tag text-[9px] tracking-[0.3em] uppercase text-[var(--sand)]/60 mb-3">
                    Where
                  </p>
                  <p className="flex items-start gap-3 text-[var(--warm-white)]/80 text-base font-light leading-relaxed">
                    <MapPin className="w-4 h-4 text-[var(--sand)] shrink-0 mt-1.5" />
                    <span>
                      Eaash, House No 142<br />
                      Udupi, Karnataka<br />
                      India
                    </span>
                  </p>
                </div>

                <div>
                  <p className="font-mono-tag text-[9px] tracking-[0.3em] uppercase text-[var(--sand)]/60 mb-3">
                    Call
                  </p>
                  <div className="space-y-2.5">
                    {phoneNumbers.map((p) => (
                      <a
                        key={p}
                        href={`tel:${p.replace(/\s/g, "")}`}
                        className="flex items-center gap-3 text-[var(--warm-white)]/80 hover:text-[var(--sand)] transition-colors text-base font-light"
                      >
                        <Phone className="w-4 h-4 text-[var(--sand)] shrink-0" />
                        <span className="tabular">{p}</span>
                      </a>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="font-mono-tag text-[9px] tracking-[0.3em] uppercase text-[var(--sand)]/60 mb-3">
                    Follow
                  </p>
                  <a
                    href="https://www.instagram.com/eaash_homestay/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 text-[var(--warm-white)]/80 hover:text-[var(--sand)] transition-colors text-base font-light"
                  >
                    <IgIcon className="w-4 h-4 text-[var(--sand)]" />
                    <span>@eaash_homestay</span>
                  </a>
                </div>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-[var(--sand)]/10 px-6 md:px-12 py-12">
          <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8 items-center">
            <div className="flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo.png" alt="Eaash" className="w-9 h-9 rounded-full object-cover opacity-90" />
              <div>
                <p className="font-display italic text-xl text-[var(--warm-white)]">Eaash</p>
                <p className="font-mono-tag text-[9px] tracking-[0.25em] uppercase text-[var(--sand)]/50 mt-0.5">
                  House No 142, Udupi
                </p>
              </div>
            </div>

            <p className="font-mono-tag text-[10px] tracking-[0.3em] uppercase text-[var(--sand)]/50 text-center">
              Karnataka coast · India
            </p>

            <a
              href="https://www.instagram.com/eaash_homestay/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center md:justify-end gap-2.5 text-[var(--sand)]/70 hover:text-[var(--sand)] transition-colors"
            >
              <IgIcon className="w-4 h-4" />
              <span className="font-mono-tag text-[10px] tracking-[0.25em] lowercase">@eaash_homestay</span>
            </a>
          </div>
        </footer>
      </div>
    </main>
  );
}
