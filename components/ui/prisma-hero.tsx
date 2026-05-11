"use client";

import { motion } from "framer-motion";
import { CosmicParallaxBg } from "./parallax-cosmic-background";

const WA_LINK =
  "https://wa.me/918431740835?text=Hi%2C%20I%27d%20like%20to%20book%20a%20stay%20at%20Eaash";

export const CoastalHero = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Cosmic background fills the whole hero */}
      <div className="absolute inset-0">
        <CosmicParallaxBg head="Eaash" text="Slow, Salt, Stars" loop className="absolute inset-0" />
      </div>

      {/* Top GPS strip */}
      <div className="absolute inset-x-0 top-0 z-20 px-6 md:px-12 pt-28 md:pt-32 flex justify-between items-start pointer-events-none">
        <motion.span
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="font-mono-tag text-[10px] tracking-[0.3em] uppercase text-[var(--sand)]/65"
        >
          13°20&apos;N · 74°45&apos;E
        </motion.span>
        <motion.span
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="font-mono-tag text-[10px] tracking-[0.3em] uppercase text-[var(--sand)]/65 text-right"
        >
          Est. on the<br />Karnataka coast
        </motion.span>
      </div>

      {/* Bottom — coastal label + CTAs */}
      <div className="absolute inset-x-0 bottom-0 z-20 px-6 md:px-12 pb-10 md:pb-12 flex flex-col md:flex-row items-start md:items-end justify-between gap-6">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.6 }}
          className="font-mono-tag text-[10px] tracking-[0.4em] uppercase text-[var(--sand)]/55 max-w-xs"
        >
          — Five minutes from the sea.<br />
          A slow stay on the Karnataka coast.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.8 }}
          className="flex items-center gap-3"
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

      {/* Side scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 1.2 }}
        className="absolute right-6 md:right-12 top-1/2 -translate-y-1/2 z-20 hidden md:flex flex-col items-center gap-3 pointer-events-none"
      >
        <div className="font-mono-tag text-[9px] tracking-[0.3em] uppercase text-[var(--sand)]/40 rotate-180" style={{ writingMode: "vertical-rl" }}>
          Scroll to wander
        </div>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-12 bg-gradient-to-b from-transparent via-[var(--sand)]/40 to-transparent"
        />
      </motion.div>
    </section>
  );
};
