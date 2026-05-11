"use client";

import React, { useState, useEffect, useRef } from "react";

const AnimatedNavLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a href={href} className="group relative inline-flex overflow-hidden h-5 items-center text-sm">
    <div className="flex flex-col transition-transform duration-300 ease-out group-hover:-translate-y-1/2">
      <span className="text-teal-200/70">{children}</span>
      <span className="text-teal-100">{children}</span>
    </div>
  </a>
);

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [headerShapeClass, setHeaderShapeClass] = useState("rounded-full");
  const shapeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (shapeTimeoutRef.current) clearTimeout(shapeTimeoutRef.current);
    if (isOpen) {
      setHeaderShapeClass("rounded-xl");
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
      className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center px-6 py-3 backdrop-blur-md border border-teal-400/20 bg-[#0a1f1e]/60 w-[calc(100%-2rem)] sm:w-auto transition-[border-radius] duration-300 ${headerShapeClass}`}
    >
      <div className="flex items-center justify-between w-full gap-x-6 sm:gap-x-10">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.png" alt="Eaash" className="w-8 h-8 rounded-full object-cover" />
          <span className="text-teal-100 text-sm font-semibold tracking-widest hidden sm:inline">EAASH</span>
        </a>

        <nav className="hidden sm:flex items-center space-x-6">
          {navLinks.map((l) => (
            <AnimatedNavLink key={l.href} href={l.href}>{l.label}</AnimatedNavLink>
          ))}
        </nav>

        <a
          href="#contact"
          className="hidden sm:inline-flex px-4 py-1.5 rounded-full border border-teal-400/40 text-teal-300 text-xs hover:bg-teal-400/10 transition-all duration-200"
        >
          Book Now
        </a>

        <button
          className="sm:hidden text-teal-200"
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

      <div className={`sm:hidden flex flex-col items-center w-full transition-all duration-300 overflow-hidden ${isOpen ? "max-h-64 opacity-100 pt-4" : "max-h-0 opacity-0 pointer-events-none"}`}>
        <nav className="flex flex-col items-center space-y-3 w-full">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="text-teal-200/80 hover:text-teal-100 transition-colors text-sm" onClick={() => setIsOpen(false)}>{l.label}</a>
          ))}
        </nav>
        <a href="#contact" className="mt-4 px-5 py-2 rounded-full border border-teal-400/40 text-teal-300 text-sm hover:bg-teal-400/10 transition-all">Book Now</a>
      </div>
    </header>
  );
}
