"use client";

import React, { useState, useEffect, useRef } from "react";

const WA_LINK = "https://wa.me/917338151750?text=Hi%2C%20I%27d%20like%20to%20book%20a%20stay%20at%20Eaash";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [headerShapeClass, setHeaderShapeClass] = useState("rounded-full");
  const shapeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (shapeTimeoutRef.current) clearTimeout(shapeTimeoutRef.current);
    if (isOpen) {
      setHeaderShapeClass("rounded-2xl");
    } else {
      shapeTimeoutRef.current = setTimeout(() => setHeaderShapeClass("rounded-full"), 300);
    }
    return () => { if (shapeTimeoutRef.current) clearTimeout(shapeTimeoutRef.current); };
  }, [isOpen]);

  const navLinks = [
    { label: "Stay", href: "#stay" },
    { label: "Experience", href: "#experience" },
    { label: "Gallery", href: "#gallery" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center px-5 py-2.5 backdrop-blur-md border border-teal-400/20 bg-[#0a1f1e]/70 w-[calc(100%-2rem)] sm:w-auto transition-[border-radius] duration-300 ${headerShapeClass}`}
    >
      <div className="flex items-center justify-between w-full gap-x-5 sm:gap-x-8">

        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.png" alt="Eaash" className="w-8 h-8 rounded-full object-cover" />
          <span className="text-white text-sm font-semibold tracking-widest hidden sm:inline">EAASH</span>
        </a>

        {/* Desktop nav — solid white, no animation trick that clips */}
        <nav className="hidden sm:flex items-center gap-6">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-white/80 hover:text-white text-sm transition-colors duration-200 whitespace-nowrap"
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* CTA → WhatsApp */}
        <a
          href={WA_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden sm:inline-flex px-4 py-1.5 rounded-full bg-teal-400 text-teal-950 text-xs font-semibold hover:bg-teal-300 transition-all duration-200 whitespace-nowrap shrink-0"
        >
          Book a Stay
        </a>

        {/* Hamburger */}
        <button
          className="sm:hidden text-white/80 hover:text-white"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
          ) : (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" /></svg>
          )}
        </button>
      </div>

      {/* Mobile dropdown */}
      <div className={`sm:hidden flex flex-col items-center w-full transition-all duration-300 overflow-hidden ${isOpen ? "max-h-64 opacity-100 pt-4" : "max-h-0 opacity-0 pointer-events-none"}`}>
        <nav className="flex flex-col items-center gap-3 w-full">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-white/80 hover:text-white transition-colors text-sm"
              onClick={() => setIsOpen(false)}
            >
              {l.label}
            </a>
          ))}
        </nav>
        <a
          href={WA_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 px-5 py-2 rounded-full bg-teal-400 text-teal-950 text-sm font-semibold hover:bg-teal-300 transition-all"
        >
          Book a Stay
        </a>
      </div>
    </header>
  );
}
