"use client";

import { Carousel } from "@ark-ui/react/carousel";

const images = [
  "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80",
  "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=800&q=80",
  "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=800&q=80",
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80",
  "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?w=800&q=80",
];

export default function BasicCarousel() {
  return (
    <Carousel.Root
      defaultPage={0}
      slideCount={images.length}
      className="w-full"
    >
      <Carousel.ItemGroup className="overflow-hidden rounded-2xl relative">
        {images.map((image, index) => (
          <Carousel.Item key={index} index={index}>
            <img
              src={image}
              alt={`EAASH Homestay - View ${index + 1}`}
              className="w-full h-[420px] md:h-[560px] object-cover"
            />
          </Carousel.Item>
        ))}
      </Carousel.ItemGroup>

      <div className="flex items-center justify-between mt-5">
        <Carousel.IndicatorGroup className="flex items-center gap-2">
          {images.map((_, index) => (
            <Carousel.Indicator
              key={index}
              index={index}
              className="w-2 h-2 rounded-full bg-teal-200/40 data-[current]:bg-teal-400 data-[current]:w-6 transition-all duration-300 cursor-pointer"
            />
          ))}
        </Carousel.IndicatorGroup>

        <Carousel.Control className="flex items-center gap-3">
          <Carousel.PrevTrigger className="px-5 py-2 rounded-full border border-teal-400/40 text-teal-300 text-sm hover:bg-teal-400/10 transition-all duration-200">
            ← Prev
          </Carousel.PrevTrigger>
          <Carousel.NextTrigger className="px-5 py-2 rounded-full border border-teal-400/40 text-teal-300 text-sm hover:bg-teal-400/10 transition-all duration-200">
            Next →
          </Carousel.NextTrigger>
        </Carousel.Control>
      </div>
    </Carousel.Root>
  );
}
