"use client";

import { Carousel } from "@ark-ui/react/carousel";

const slides = [
  {
    src: "https://images.unsplash.com/photo-1629468571441-c556429b074e?w=1400&q=85",
    caption: "Coconut palms at first light",
    no: "01",
  },
  {
    src: "https://images.unsplash.com/photo-1668518891186-c07180869132?w=1400&q=85",
    caption: "The Arabian Sea, five minutes away",
    no: "02",
  },
  {
    src: "https://images.unsplash.com/photo-1554787990-fd7a431e3b0a?w=1400&q=85",
    caption: "Footprints, salt air, slow afternoons",
    no: "03",
  },
  {
    src: "https://images.unsplash.com/photo-1641192936002-80e89555786f?w=1400&q=85",
    caption: "Where the day softens — Paradise Beach",
    no: "04",
  },
  {
    src: "https://images.unsplash.com/photo-1609737175504-47b793e6d6ea?w=1400&q=85",
    caption: "Karnataka coast at golden hour",
    no: "05",
  },
];

export default function BasicCarousel() {
  return (
    <Carousel.Root defaultPage={0} slideCount={slides.length} className="w-full">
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
  );
}
