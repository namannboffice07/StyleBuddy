import React from "react";
import { ArrowRight, Sparkles } from "./Icons.jsx";
import { Sticker } from "./UI.jsx";
import { LOOK_PHOTOS } from "../data/mockData.js";

const STATS = [
  { value: "23+", label: "Outfit Combos", bg: "bg-pop-lavender" },
  { value: "08", label: "Aesthetics", bg: "bg-pop-sky" },
  { value: "08", label: "Hairstyles", bg: "bg-pop-pink" },
  { value: "09", label: "Acc. Categories", bg: "bg-pop-lime" }
];

const MARQUEE_ITEMS = [
  "OUTFIT STUDIO",
  "COLOR YOUR LOOK",
  "HAIR THAT MATCHES",
  "THE FINAL TOUCH",
  "MY COMPLETE LOOK",
  "BE BOLD",
  "STYLE IT!",
  "NEW LOOK"
];

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative pt-10 lg:pt-14 bg-cream border-b-[4px] border-ink overflow-x-clip nb-grid-bg"
    >
      <div className="max-w-[1280px] mx-auto px-5 pb-12 lg:pb-16 grid lg:grid-cols-[1.04fr_0.96fr] gap-10 lg:gap-12 items-center">
        <div>
          <div className="flex flex-wrap gap-2.5 mb-6">
            <Sticker color="pink" tilt="left">
              <Sparkles className="w-3.5 h-3.5" />
              STYLE IT!
            </Sticker>
            <Sticker color="lime" tilt="right">NEW LOOK</Sticker>
            <Sticker color="sky">2026 EDIT</Sticker>
          </div>

          <h1 className="font-display uppercase tracking-tight leading-[0.96] text-[clamp(2.25rem,5.8vw,4.9rem)] mb-6">
            YOUR STYLE.
            <br />
            <span className="inline-block mt-2 bg-pop-yellow px-3 py-1 pb-2 border-[4px] border-ink shadow-nb -rotate-1">
              YOUR RULES.
            </span>
          </h1>

          <p className="max-w-[520px] text-base sm:text-[17.5px] font-medium leading-relaxed mb-7">
            Discover outfits, experiment with colors, find your perfect hairstyle, and complete your look with the right accessories.
          </p>

          <div className="flex flex-wrap gap-3.5 mb-8">
            <a
              href="#outfit-studio"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-pop-yellow text-ink border-[3px] border-ink rounded shadow-nb font-bold text-[15px] uppercase tracking-wider transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-nb-lg active:translate-x-[3px] active:translate-y-[3px] active:shadow-nb-xs"
            >
              Create My Look
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#hairstyle-guide"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-white text-ink border-[3px] border-ink rounded shadow-nb font-bold text-[15px] uppercase tracking-wider transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-nb-lg active:translate-x-[3px] active:translate-y-[3px] active:shadow-nb-xs"
            >
              Explore Styles
            </a>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {STATS.map((s) => (
              <div
                key={s.label}
                className={`${s.bg} border-[3px] border-ink rounded shadow-nb-sm p-3 text-center`}
              >
                <strong className="block font-display text-2xl leading-none">{s.value}</strong>
                <span className="block mt-1 text-[10.5px] font-extrabold uppercase tracking-wide">
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Asymmetrical Editorial Collage */}
        <div className="relative grid grid-cols-[1.18fr_0.92fr] grid-rows-[205px_205px] sm:grid-rows-[225px_225px] gap-4 py-4 px-1">
          <Sticker color="yellow" tilt="right" className="absolute -top-1 right-3 z-10 text-xs">
            BE BOLD!
          </Sticker>
          <Sticker color="pink" tilt="left" className="absolute -bottom-1 left-2 z-10 text-[11px]">
            MIX &amp; MATCH
          </Sticker>

          <figure className="row-span-2 relative p-2 bg-pop-lavender border-[4px] border-ink rounded-lg shadow-nb overflow-hidden -rotate-[1.5deg] transition-all duration-200 hover:rotate-0 hover:-translate-x-1 hover:-translate-y-1 hover:shadow-nb-lg hover:z-10">
            <img
              src={LOOK_PHOTOS.ivory}
              alt="Old Money tailored ivory overcoat over charcoal knit"
              className="w-full h-full object-cover object-top border-[2.5px] border-ink rounded"
            />
            <figcaption className="absolute left-3.5 bottom-3.5 px-2.5 py-1 bg-ink text-pop-yellow border-2 border-white font-display text-[10px] tracking-widest uppercase">
              OLD MONEY
            </figcaption>
          </figure>

          <figure className="relative p-2 bg-pop-lime border-[4px] border-ink rounded-lg shadow-nb overflow-hidden rotate-2 transition-all duration-200 hover:rotate-0 hover:-translate-x-1 hover:-translate-y-1 hover:shadow-nb-lg hover:z-10">
            <img
              src={LOOK_PHOTOS.street}
              alt="Boxy charcoal streetwear jacket with wide slate denim"
              className="w-full h-full object-cover object-top border-[2.5px] border-ink rounded"
            />
            <figcaption className="absolute left-3 bottom-3 px-2 py-0.5 bg-ink text-pop-yellow border-2 border-white font-display text-[10px] tracking-widest uppercase">
              STREETWEAR
            </figcaption>
          </figure>

          <figure className="relative p-2 bg-pop-yellow border-[4px] border-ink rounded-lg shadow-nb overflow-hidden -rotate-2 transition-all duration-200 hover:rotate-0 hover:-translate-x-1 hover:-translate-y-1 hover:shadow-nb-lg hover:z-10">
            <img
              src={LOOK_PHOTOS.weekend}
              alt="Vintage cashmere crewneck with straight indigo jeans"
              className="w-full h-full object-cover object-top border-[2.5px] border-ink rounded"
            />
            <figcaption className="absolute left-3 bottom-3 px-2 py-0.5 bg-ink text-pop-yellow border-2 border-white font-display text-[10px] tracking-widest uppercase">
              VINTAGE
            </figcaption>
          </figure>
        </div>
      </div>

      {/* Scrolling Marquee */}
      <div className="bg-ink text-pop-yellow border-t-[4px] border-ink py-3 overflow-hidden whitespace-nowrap" aria-hidden="true">
        <div className="nb-marquee inline-flex gap-9 font-display text-sm sm:text-base tracking-widest">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={idx}>★ {item}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
