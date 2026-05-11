"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface WordsPullUpProps {
  text: string;
  className?: string;
}

export const WordsPullUp = ({ text, className = "" }: WordsPullUpProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });
  const words = text.split(" ");

  return (
    <div ref={ref} className={`inline-flex flex-wrap ${className}`}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ y: 40, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="inline-block"
          style={{ marginRight: "0.2em" }}
        >
          {word}
        </motion.span>
      ))}
    </div>
  );
};

export const CoastalHero = () => {
  return (
    <section className="h-screen w-full">
      <div className="relative h-full w-full overflow-hidden">
        {/* Background — coastal ocean + coconut scene */}
        <img
          src="https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=1600&q=85"
          alt="Coastal ocean with coconut palms"
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* Teal tint overlay */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-teal-950/60 via-teal-900/20 to-teal-950/80" />

        {/* Noise texture */}
        <div className="pointer-events-none absolute inset-0 opacity-[0.04] mix-blend-overlay"
          style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")" }}
        />

        {/* Hero content */}
        <div className="absolute inset-0 flex flex-col justify-end px-6 pb-10 md:px-16 md:pb-14">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-teal-300/80 text-xs tracking-[0.35em] uppercase mb-4 font-light"
          >
            Karnataka Coast · India
          </motion.p>

          <h1 className="font-serif text-[18vw] sm:text-[14vw] md:text-[12vw] leading-[0.85] tracking-tight text-teal-50 mb-6">
            <WordsPullUp text="EAASH" />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="text-teal-100/70 text-sm md:text-base max-w-sm leading-relaxed mb-8"
          >
            A coastal forest escape where ocean breeze meets swaying palms. Slow mornings, warm light, and the sound of waves.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="flex items-center gap-3"
          >
            <a
              href="#gallery"
              className="px-7 py-3 rounded-full bg-teal-400/15 border border-teal-400/40 text-teal-200 text-sm tracking-widest hover:bg-teal-400/25 transition-all duration-300"
            >
              Explore
            </a>
            <a
              href="#contact"
              className="px-7 py-3 rounded-full bg-teal-400 text-teal-950 text-sm tracking-widest font-semibold hover:bg-teal-300 transition-all duration-300"
            >
              Book Stay
            </a>
          </motion.div>
        </div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 1 }}
          className="absolute bottom-8 right-8 flex flex-col items-center gap-2"
        >
          <div className="w-px h-12 bg-gradient-to-b from-transparent to-teal-400/60" />
          <span className="text-teal-400/60 text-[10px] tracking-widest rotate-90 translate-y-3">scroll</span>
        </motion.div>
      </div>
    </section>
  );
};
