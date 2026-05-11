"use client";

import { Carousel } from "@ark-ui/react/carousel";
import { useState } from "react";

const coastSlides = [
  {
    src: "https://images.unsplash.com/photo-1629468571441-c556429b074e?w=1400&q=85",
    caption: "Coconut palms at first light",
    no: "01",
  },
  {
    src: "/local-1.jpeg",
    caption: "The Kapu lighthouse. Ten minutes up the shore.",
    no: "02",
  },
  {
    src: "/local-2.jpeg",
    caption: "Even the grey days hit different here",
    no: "03",
  },
  {
    src: "/local-3.jpeg",
    caption: "The rocks have been here longer than any of us",
    no: "04",
  },
  {
    src: "/local-4.jpeg",
    caption: "Malpe Beach. Your evening commute, if you want it.",
    no: "05",
  },
  {
    src: "/local-5.jpeg",
    caption: "The rope bridge to the palm groves — your morning walk",
    no: "06",
  },
  {
    src: "/local-6.jpeg",
    caption: "This is the view. Every evening. No filter needed.",
    no: "07",
  },
  {
    src: "/local-7.jpeg",
    caption: "When the sky does this, you stop whatever you were doing",
    no: "08",
  },
  {
    src: "https://images.unsplash.com/photo-1609737175504-47b793e6d6ea?w=1400&q=85",
    caption: "Karnataka coast at golden hour",
    no: "09",
  },
];

const houseSlides = [
  {
    src: "/house-5.jpeg",
    caption: "The blue house. You’ll recognize it when you see it.",
    no: "01",
  },
  {
    src: "/house-6.jpeg",
    caption: "142, Udupi. The one that turns heads on the lane.",
    no: "02",
  },
  {
    src: "/house-9.jpeg",
    caption: "The arched window. Morning light pours through. You’ll want to be here when it does.",
    no: "03",
  },
  {
    src: "/house-1.jpeg",
    caption: "The dining room. Teak, tiles, morning light through sheer curtains.",
    no: "04",
  },
  {
    src: "/house-2.jpeg",
    caption: "Heritage archways, carved teak pillars — the house has history.",
    no: "05",
  },
  {
    src: "/house-4.jpeg",
    caption: "A table set for no occasion in particular. That’s the point.",
    no: "06",
  },
  {
    src: "/house-10.jpeg",
    caption: "Full kitchen. Everything you need. Nothing you don’t.",
    no: "07",
  },
  {
    src: "/house-7.jpeg",
    caption: "Your room. Sea-teal walls, coastal art, the kind of quiet you actually sleep in.",
    no: "08",
  },
  {
    src: "/house-8.jpeg",
    caption: "The second bedroom. Warm light, rich colours, ceiling fan turning slowly.",
    no: "09",
  },
  {
    src: "/house-3.jpeg",
    caption: "The sitting room. Settle in. The afternoon is yours.",
    no: "10",
  },
];

type Tab = "coast" | "house";

export default function BasicCarousel() {
  const [active, setActive] = useState<Tab>("house");
  const slides = active === "coast" ? coastSlides : houseSlides;

  return (
    <div className="w-full">
      {/* Toggle */}
      <div className="flex items-center gap-1 mb-8 p-1 rounded-full border border-[var(--sand)]/20 w-fit">
        <button
          onClick={() => setActive("house")}
          className={`px-6 py-2.5 rounded-full font-mono-tag text-[10px] tracking-[0.25em] uppercase transition-all duration-500 ${
            active === "house"
              ? "bg-[var(--sand)] text-[var(--teal-deep)]"
              : "text-[var(--sand)]/50 hover:text-[var(--sand)]/80"
          }`}
        >
          Where you&apos;ll rest
        </button>
        <button
          onClick={() => setActive("coast")}
          className={`px-6 py-2.5 rounded-full font-mono-tag text-[10px] tracking-[0.25em] uppercase transition-all duration-500 ${
            active === "coast"
              ? "bg-[var(--sand)] text-[var(--teal-deep)]"
              : "text-[var(--sand)]/50 hover:text-[var(--sand)]/80"
          }`}
        >
          Where you&apos;ll wander
        </button>
      </div>

      <Carousel.Root key={active} defaultPage={0} slideCount={slides.length} className="w-full">
        <Carousel.ItemGroup className="overflow-hidden rounded-sm relative">
          {slides.map((slide, index) => (
            <Carousel.Item key={index} index={index} className="relative">
              <img
                src={slide.src}
                alt={slide.caption}
                className="w-full h-[60vh] md:h-[75vh] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a1815]/70 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10 flex items-end justify-between">
                <p className="font-display italic text-xl md:text-3xl text-[var(--warm-white)] max-w-md">
                  {slide.caption}
                </p>
                <span className="font-mono-tag text-[10px] tracking-[0.3em] uppercase text-[var(--sand)]/70 tabular">
                  {slide.no} / {String(slides.length).padStart(2, "0")}
                </span>
              </div>
            </Carousel.Item>
          ))}
        </Carousel.ItemGroup>

        <div className="flex items-center justify-between mt-8">
          <Carousel.IndicatorGroup className="flex items-center gap-1.5">
            {slides.map((_, index) => (
              <Carousel.Indicator
                key={index}
                index={index}
                className="h-px w-8 bg-[var(--sand)]/25 data-[current]:bg-[var(--sand)] data-[current]:w-14 transition-all duration-500 cursor-pointer"
              />
            ))}
          </Carousel.IndicatorGroup>

          <Carousel.Control className="flex items-center gap-2">
            <Carousel.PrevTrigger className="w-10 h-10 rounded-full border border-[var(--sand)]/30 text-[var(--sand)]/80 flex items-center justify-center hover:bg-[var(--sand)]/10 hover:text-[var(--sand)] transition-all duration-300">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
            </Carousel.PrevTrigger>
            <Carousel.NextTrigger className="w-10 h-10 rounded-full border border-[var(--sand)]/30 text-[var(--sand)]/80 flex items-center justify-center hover:bg-[var(--sand)]/10 hover:text-[var(--sand)] transition-all duration-300">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
            </Carousel.NextTrigger>
          </Carousel.Control>
        </div>
      </Carousel.Root>
    </div>
  );
}
