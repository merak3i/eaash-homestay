"use client";

import { Navbar } from "@/components/ui/mini-navbar";
import { CoastalHero } from "@/components/ui/prisma-hero";
import { AuroraButton } from "@/components/ui/aurora-button";
import BasicCarousel from "@/components/ui/carousel-1";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Phone, ExternalLink, MapPin, Waves, TreePalm, Wind, Bird } from "lucide-react";

const WA_LINK = "https://wa.me/917338151750?text=Hi%2C%20I%27d%20like%20to%20book%20a%20stay%20at%20Eaash";

const FadeIn = ({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

const amenities = [
  { icon: Waves, label: "5 min to the sea", desc: "Walk through the palms and you're there" },
  { icon: TreePalm, label: "Coconut groves", desc: "Old trees, filtered light, soft ground" },
  { icon: Bird, label: "Peacocks & birds", desc: "They wake you up better than any alarm" },
  { icon: Wind, label: "Coastal air", desc: "No AC needed. Nature handles it." },
];

const phoneNumbers = [
  "+91 73381 51750",
  "+91 76191 31750",
  "+91 72591 81650",
];

export default function Home() {
  return (
    <main className="bg-[#05120f] text-teal-50 font-sans overflow-x-hidden">
      <Navbar />

      {/* Hero */}
      <CoastalHero />

      {/* About */}
      <section id="stay" className="px-6 md:px-20 py-28">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <FadeIn>
            <p className="text-teal-400/70 text-xs tracking-[0.3em] uppercase mb-4">The Homestay</p>
            <h2 className="font-serif text-5xl md:text-6xl leading-tight text-teal-50 mb-6">
              Not a resort.<br />A home in the wild.
            </h2>
            <p className="text-teal-200/60 leading-relaxed text-sm md:text-base max-w-md">
              Eaash sits tucked inside the coastal thickets of Udupi — five minutes on foot from the Arabian Sea. Coconut palms crowd the sky. Peacocks wander the grounds. Birds you don&apos;t know the names of fill the mornings with sound. It&apos;s not a place to &apos;do&apos; things. It&apos;s a place to stop doing them.
            </p>
          </FadeIn>
          <FadeIn delay={0.15}>
            <div className="rounded-2xl overflow-hidden aspect-[4/3]">
              <img
                src="https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=800&q=80"
                alt="Eaash homestay, Udupi"
                className="w-full h-full object-cover"
              />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Amenities */}
      <section id="experience" className="px-6 md:px-20 py-16 border-t border-teal-400/10">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <p className="text-teal-400/70 text-xs tracking-[0.3em] uppercase mb-12 text-center">What you get</p>
          </FadeIn>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {amenities.map((a, i) => (
              <FadeIn key={a.label} delay={i * 0.1}>
                <div className="flex flex-col items-center text-center p-6 rounded-2xl border border-teal-400/10 bg-teal-400/[0.03] hover:bg-teal-400/[0.07] transition-all duration-300 group">
                  <div className="w-10 h-10 rounded-full border border-teal-400/30 flex items-center justify-center mb-4 group-hover:border-teal-400/60 transition-all">
                    <a.icon className="w-4 h-4 text-teal-400" />
                  </div>
                  <p className="text-teal-100 text-sm font-medium mb-1">{a.label}</p>
                  <p className="text-teal-300/50 text-xs leading-relaxed">{a.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="px-6 md:px-20 py-28 border-t border-teal-400/10">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <p className="text-teal-400/70 text-xs tracking-[0.3em] uppercase mb-4">Gallery</p>
            <h2 className="font-serif text-4xl md:text-5xl text-teal-50 mb-12">
              See it before you feel it.
            </h2>
          </FadeIn>
          <FadeIn delay={0.1}>
            <BasicCarousel />
          </FadeIn>
        </div>
      </section>

      {/* Full-bleed quote */}
      <div className="relative h-[50vh] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1545579133-99bb5ad189be?w=1600&q=85"
          alt="Coconut palms at the Karnataka coast"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#05120f] via-teal-950/40 to-[#05120f]" />
        <div className="absolute inset-0 flex items-center justify-center">
          <p className="font-serif text-3xl md:text-5xl text-teal-50/90 text-center leading-relaxed px-8 max-w-3xl">
            &ldquo;The ocean is close. The world feels far. That&apos;s the point.&rdquo;
          </p>
        </div>
      </div>

      {/* Contact */}
      <section id="contact" className="px-6 md:px-20 py-28 border-t border-teal-400/10">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16 items-start">
          <FadeIn>
            <p className="text-teal-400/70 text-xs tracking-[0.3em] uppercase mb-4">Get in touch</p>
            <h2 className="font-serif text-5xl md:text-6xl text-teal-50 mb-4 leading-tight">
              Ready when<br />you are.
            </h2>
            <p className="text-teal-200/50 text-sm leading-relaxed mb-8 max-w-sm">
              Message us on WhatsApp to check availability and book your stay. We&apos;ll sort the rest.
            </p>
            <div className="space-y-5">
              <div className="flex items-start gap-3 text-teal-200/60 text-sm">
                <MapPin className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                <span>House No 142, Udupi, Karnataka, India</span>
              </div>
              {phoneNumbers.map((p) => (
                <a key={p} href={`tel:${p.replace(/\s/g, "")}`} className="flex items-center gap-3 text-teal-200/60 text-sm hover:text-teal-200 transition-colors">
                  <Phone className="w-4 h-4 text-teal-400 shrink-0" />
                  <span>{p}</span>
                </a>
              ))}
              <a
                href="https://www.instagram.com/eaash_homestay/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-teal-200/60 text-sm hover:text-teal-200 transition-colors"
              >
                <ExternalLink className="w-4 h-4 text-teal-400 shrink-0" />
                <span>@eaash_homestay on Instagram</span>
              </a>
            </div>
          </FadeIn>

          <FadeIn delay={0.15} className="flex flex-col gap-6">
            <div className="rounded-2xl overflow-hidden aspect-[4/3]">
              <img
                src="https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=800&q=80"
                alt="Coastal Karnataka at golden hour"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex justify-center">
              <AuroraButton
                onClick={() => window.open(WA_LINK, "_blank")}
                glowClassName="from-teal-400 via-cyan-300 to-emerald-400"
              >
                Book on WhatsApp
              </AuroraButton>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-teal-400/10 px-6 md:px-20 py-10">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.png" alt="Eaash" className="w-7 h-7 rounded-full object-cover opacity-80" />
            <span className="text-teal-200 text-sm tracking-widest font-semibold">EAASH</span>
          </div>
          <p className="text-teal-400/40 text-xs tracking-widest">House No 142, Udupi, Karnataka</p>
          <a
            href="https://www.instagram.com/eaash_homestay/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-teal-400/50 hover:text-teal-300 transition-colors text-xs tracking-widest"
          >
            @eaash_homestay
          </a>
        </div>
      </footer>
    </main>
  );
}
