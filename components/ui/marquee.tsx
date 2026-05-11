"use client";

const items = [
  "Peacocks at dawn",
  "Filter coffee on the verandah",
  "Sand between your toes",
  "Cicada nights",
  "Banana leaf meals",
  "Hammock under coconut palms",
  "Tide pools at low tide",
  "Fresh catch by sundown",
  "Stars without city light",
  "Rain on a tin roof",
  "Slow mornings",
];

export const Marquee = () => {
  return (
    <div className="relative overflow-hidden border-y border-[var(--sand)]/10 bg-[#0a1815]/60 py-6">
      <div className="flex w-max animate-marquee gap-12 whitespace-nowrap">
        {[...items, ...items].map((item, i) => (
          <span
            key={i}
            className="font-display italic text-2xl md:text-4xl text-[var(--sand)]/80 inline-flex items-center gap-12"
          >
            {item}
            <span className="text-[var(--sand)]/30">·</span>
          </span>
        ))}
      </div>
    </div>
  );
};
