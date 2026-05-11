"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface AuroraButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  className?: string;
  children: React.ReactNode;
  glowClassName?: string;
  as?: "button" | "a";
  href?: string;
}

export function AuroraButton({ className, children, glowClassName, as: Tag = "button", href, ...props }: AuroraButtonProps) {
  const inner = (
    <div className="relative group">
      <div className={cn(
        "absolute -inset-[2px] rounded-full bg-gradient-to-r from-teal-400 via-cyan-300 to-emerald-400 opacity-60 blur-md transition-all",
        "group-hover:opacity-90 group-hover:blur-xl",
        glowClassName
      )} />
      <button
        className={cn(
          "relative rounded-full bg-[#0a1f1e]/90 px-8 py-3",
          "text-teal-100 shadow-xl text-sm tracking-widest font-medium",
          "transition-all hover:bg-[#0a1f1e]/70",
          "border border-teal-400/30",
          className
        )}
        {...props}
      >
        {children}
      </button>
    </div>
  );

  if (Tag === "a" && href) {
    return <a href={href}>{inner}</a>;
  }
  return inner;
}
