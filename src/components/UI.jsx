import React from "react";
import { Loader2, Sparkles } from "./Icons.jsx";

export function Sticker({ children, color = "pink", tilt = "", className = "" }) {
  const colors = {
    pink: "bg-pop-pink text-ink",
    yellow: "bg-pop-yellow text-ink",
    lime: "bg-pop-lime text-ink",
    sky: "bg-pop-sky text-ink",
    lavender: "bg-pop-lavender text-ink",
    black: "bg-ink text-pop-yellow",
    white: "bg-white text-ink"
  };
  const tilts = {
    left: "-rotate-2",
    right: "rotate-2",
    "": ""
  };
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 border-[2.5px] border-ink rounded shadow-nb-sm font-display text-[11px] tracking-[0.08em] uppercase leading-tight ${colors[color] || colors.yellow} ${tilts[tilt] || ""} ${className}`}
    >
      {children}
    </span>
  );
}

export function NbButton({
  children,
  variant = "yellow",
  size = "md",
  className = "",
  full = false,
  ...props
}) {
  const variants = {
    yellow: "bg-pop-yellow text-ink",
    pink: "bg-pop-pink text-ink",
    lime: "bg-pop-lime text-ink",
    sky: "bg-pop-sky text-ink",
    lavender: "bg-pop-lavender text-ink",
    white: "bg-white text-ink",
    black: "bg-ink text-pop-yellow"
  };
  const sizes = {
    sm: "px-3.5 py-2 text-xs",
    md: "px-5 py-3 text-sm",
    lg: "px-7 py-3.5 text-[15px]"
  };
  return (
    <button
      {...props}
      className={`inline-flex items-center justify-center gap-2 border-[3px] border-ink rounded shadow-nb font-bold uppercase tracking-wider transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-nb-lg active:translate-x-[3px] active:translate-y-[3px] active:shadow-nb-xs disabled:opacity-60 disabled:pointer-events-none ${variants[variant] || variants.yellow} ${sizes[size] || sizes.md} ${full ? "w-full" : ""} ${className}`}
    >
      {children}
    </button>
  );
}

export function SectionHeader({ badge, badgeColor = "pink", title, lead }) {
  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-9">
      <div>
        <Sticker color={badgeColor}>{badge}</Sticker>
        <h2 className="mt-3 font-display text-[clamp(2rem,4.2vw,3.4rem)] leading-[0.98] uppercase tracking-tight">
          {title}
        </h2>
      </div>
      {lead && <p className="max-w-[440px] text-[15.5px] font-medium leading-relaxed">{lead}</p>}
    </div>
  );
}

export function LoadingOutfitCard() {
  return (
    <div className="border-[4px] border-ink rounded-lg bg-white shadow-nb-lg overflow-hidden">
      <div className="px-5 py-4 bg-pop-yellow border-b-[4px] border-ink flex items-center justify-between">
        <div className="flex items-center gap-2 font-display text-lg uppercase">
          <Loader2 className="w-5 h-5 animate-spin" />
          <span>Styling Your Look...</span>
        </div>
        <Sticker color="black">
          <Sparkles className="w-3.5 h-3.5" />
          MIXING
        </Sticker>
      </div>
      <div className="p-6 space-y-4">
        <div className="grid sm:grid-cols-[220px_1fr] gap-5">
          <div className="h-64 rounded border-[3px] border-ink bg-tint-lavender animate-pulse flex items-center justify-center font-display text-xs uppercase tracking-widest">
            Curating Fit
          </div>
          <div className="space-y-3">
            <div className="h-16 rounded border-[2.5px] border-ink bg-tint-yellow animate-pulse" />
            <div className="h-16 rounded border-[2.5px] border-ink bg-tint-sky animate-pulse" />
            <div className="h-16 rounded border-[2.5px] border-ink bg-tint-pink animate-pulse" />
          </div>
        </div>
        <div className="h-12 rounded border-[2.5px] border-ink bg-tint-lime animate-pulse" />
      </div>
    </div>
  );
}

export function Toast({ message }) {
  if (!message) return null;
  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed left-1/2 bottom-6 -translate-x-1/2 z-[300] px-5 py-3 bg-ink text-pop-yellow border-[3px] border-pop-yellow rounded shadow-nb-pink font-bold text-xs sm:text-sm uppercase tracking-wider flex items-center gap-2 whitespace-nowrap max-w-[92vw] truncate"
    >
      <Sparkles className="w-4 h-4 shrink-0" />
      <span className="truncate">{message}</span>
    </div>
  );
}
