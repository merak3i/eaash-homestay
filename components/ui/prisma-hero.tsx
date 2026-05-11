"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const WA_LINK =
  "https://wa.me/917338151750?text=Hi%2C%20I%27d%20like%20to%20book%20a%20stay%20at%20Eaash";

export const CoastalHero = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="h-screen w-full relative overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1500099817043-86d46000d58f?w=2000&q=90"
          alt="Coconut palms along the Karnataka coast at dawn"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a1815]/40 via-[#0a1815]/10 to-[#0a1815]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a1815]/60 via-transparent to-transparent" />
      </motion.div>

      <motion.div style={{ opacity }} className="relative z-10 h-full flex flex-col">
        {/* Top meta row */}
        <div className="flex justify-between items-start px-6 md:px-12 pt-32 md:pt-36">
          <motion.span
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="font-mono-tag text-[10px] tracking-[0.3em] uppercase text-[var(--sand)]/70"
          >
            13°20&apos;N · 74°45&apos;E
          </motion.span>
          <motion.span
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="font-mono-tag text-[10px] tracking-[0.3em] uppercase text-[var(--sand)]/70 text-right"
          >
            Est. on the<br />Karnataka coast
          </motion.span>
        </div>

        {/* Title block — bottom anchored */}
        <div className="mt-auto px-6 md:px-12 pb-12 md:pb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="font-mono-tag text-[10px] tracking-[0.4em] uppercase text-[var(--sand)]/60 mb-6"
          >
            — A coastal homestay
          </motion.p>

          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: 120 }}
              animate={{ y: 0 }}
              transition={{ duration: 1.4, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-[28vw] sm:text-[22vw] md:text-[19vw] leading-[0.82] tracking-[-0.04em] text-[var(--warm-white)] font-light italic"
            >
              Eaash
            </motion.h1>
          </div>

          <div className="mt-8 md:mt-12 grid md:grid-cols-3 gap-6 md:gap-12 items-end">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1 }}
              className="md:col-span-2 text-[var(--warm-white)]/75 text-sm md:text-base leading-relaxed max-w-md font-light"
            >
              Five minutes from the sea. Tucked inside coastal thickets, surrounded by coconut palms,
              peacocks, and birdsong. This is what unhurried feels like.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.2 }}
              className="flex items-center gap-3 justify-start md:justify-end"
            >
              <a
                href="#stay"
                className="px-6 py-3 rounded-full border border-[var(--sand)]/30 text-[var(--sand)] text-xs tracking-[0.2em] uppercase font-mono-tag hover:bg-[var(--sand)]/10 transition-all duration-300"
              >
                Explore
              </a>
              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-full bg-[var(--sand)] text-[var(--teal-deep)] text-xs tracking-[0.2em] uppercase font-mono-tag font-medium hover:bg-[var(--warm-white)] transition-all duration-300"
              >
                Book Stay
              </a>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Side scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute right-6 md:right-12 top-1/2 -translate-y-1/2 z-20 hidden md:flex flex-col items-center gap-3"
      >
        <div className="font-mono-tag text-[9px] tracking-[0.3em] uppercase text-[var(--sand)]/50 rotate-180" style={{ writingMode: "vertical-rl" }}>
          Scroll to wander
        </div>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-12 bg-gradient-to-b from-transparent via-[var(--sand)]/60 to-transparent"
        />
      </motion.div>
    </section>
  );
};
