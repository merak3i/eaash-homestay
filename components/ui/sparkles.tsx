"use client";

import React, { useEffect, useId, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import type { Container } from "@tsparticles/engine";
import { loadSlim } from "@tsparticles/slim";
import { cn } from "@/lib/utils";
import { motion, useAnimation } from "framer-motion";

type ParticlesProps = {
  id?: string;
  className?: string;
  background?: string;
  particleSize?: number;
  minSize?: number;
  maxSize?: number;
  speed?: number;
  particleColor?: string;
  particleDensity?: number;
};

export const SparklesCore = (props: ParticlesProps) => {
  const { id, className, background, minSize, maxSize, speed, particleColor, particleDensity } = props;
  const [init, setInit] = useState(false);
  const controls = useAnimation();

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => setInit(true));
  }, []);

  const particlesLoaded = async (container?: Container) => {
    if (container) {
      controls.start({ opacity: 1, transition: { duration: 1.4 } });
    }
  };

  const generatedId = useId();

  return (
    <motion.div animate={controls} className={cn("opacity-0", className)}>
      {init && (
        <Particles
          id={id || generatedId}
          className="h-full w-full"
          particlesLoaded={particlesLoaded}
          options={{
            background: { color: { value: background || "transparent" } },
            fullScreen: { enable: false, zIndex: 1 },
            fpsLimit: 60,
            interactivity: {
              events: {
                onClick: { enable: false, mode: "push" },
                onHover: { enable: false, mode: "repulse" },
                resize: { enable: true },
              },
            },
            particles: {
              color: { value: particleColor || "#e8d9b6" },
              move: {
                enable: true,
                direction: "none",
                outModes: { default: "out" },
                random: true,
                speed: { min: 0.1, max: speed || 0.6 },
                straight: false,
              },
              number: {
                density: { enable: true, width: 800, height: 800 },
                value: particleDensity || 40,
              },
              opacity: {
                value: { min: 0.05, max: 0.5 },
                animation: {
                  enable: true,
                  speed: 1.2,
                  sync: false,
                  startValue: "random",
                  mode: "auto",
                },
              },
              shape: { type: "circle" },
              size: {
                value: { min: minSize || 0.4, max: maxSize || 1.2 },
              },
            },
            detectRetina: true,
          }}
        />
      )}
    </motion.div>
  );
};
