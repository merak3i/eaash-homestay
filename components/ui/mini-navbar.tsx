"use client";

import React, { useState, useEffect } from "react";

const WA_LINK =
  "https://wa.me/918431740835?text=Hi%2C%20I%27d%20like%20to%20book%20a%20stay%20at%20Eaash";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: "Stay", href: "#stay" },
    { label: "Day", href: "#day" },
    { label: "Gallery", href: "#gallery" },
    { label: "Find us", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#0a1815]/85 backdrop-blur-md border-b border-[var(--sand)]/10"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 md:px-12 py-5">
        <a href="#" className="flex items-center gap-3 shrink-0 group">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo.png"
            alt="Eaash"
            className="w-9 h-9 rounded-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <span className="font-display italic text-lg text-[var(--warm-white)] tracking-tight hidden sm:inline">
            Eaash
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-10">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-mono-tag text-[10px] tracking-[0.3em] uppercase text-[var(--sand)]/70 hover:text-[var(--sand)] transition-colors duration-300"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href={WA_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[var(--sand)] text-[var(--teal-deep)] font-mono-tag text-[10px] tracking-[0.25em] uppercase font-medium hover:bg-[var(--warm-white)] transition-all duration-300"
        >
          Book a Stay
        </a>

        <button
          className="md:hidden text-[var(--sand)]"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M6 18L18 6M6 6l12 12" /></svg>
          ) : (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 7h16M4 17h16" /></svg>
          )}
        </button>
      </div>

      <div className={`md:hidden overflow-hidden transition-all duration-500 ${isOpen ? "max-h-80 border-t border-[var(--sand)]/10" : "max-h-0"}`}>
        <div className="bg-[#0a1815]/95 backdrop-blur-md px-6 py-6 flex flex-col gap-5">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setIsOpen(false)}
              className="font-mono-tag text-xs tracking-[0.3em] uppercase text-[var(--sand)]/80 hover:text-[var(--sand)]"
            >
              {l.label}
            </a>
          ))}
          <a
            href={WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsOpen(false)}
            className="mt-2 inline-flex items-center justify-center px-5 py-3 rounded-full bg-[var(--sand)] text-[var(--teal-deep)] font-mono-tag text-xs tracking-[0.25em] uppercase font-medium"
          >
            Book a Stay
          </a>
        </div>
      </div>
    </header>
  );
}
