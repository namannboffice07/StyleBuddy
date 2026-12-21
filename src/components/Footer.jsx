import React from "react";
import { Bookmark } from "./Icons.jsx";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-ink text-white py-14">
      <div className="max-w-[1280px] mx-auto px-5">
        <div className="grid md:grid-cols-[1.4fr_0.8fr_1.1fr] gap-9 pb-9 border-b-2 border-white/20">
          <div>
            <div className="inline-flex items-center gap-2.5">
              <span className="inline-flex items-center justify-center w-10 h-10 bg-pop-yellow text-ink border-[3px] border-white rounded font-display text-base">
                SB
              </span>
              <span className="font-display text-xl tracking-tight">STYLE BUDDY</span>
            </div>
            <p className="mt-3.5 max-w-sm text-sm text-neutral-300 leading-relaxed">
              Your loud, playful personal fashion assistant. Outfits, colors, hairstyles, and accessories built entirely around your rules.
            </p>
          </div>

          <div>
            <h4 className="font-display text-sm text-pop-yellow uppercase mb-3">Sections</h4>
            <ul className="space-y-2 text-sm font-semibold">
              <li><a href="#home" className="hover:text-pop-lime transition-colors">Home</a></li>
              <li><a href="#outfit-studio" className="hover:text-pop-lime transition-colors">Outfit Studio</a></li>
              <li><a href="#color-matcher" className="hover:text-pop-lime transition-colors">Color Matcher</a></li>
              <li><a href="#hairstyle-guide" className="hover:text-pop-lime transition-colors">Hairstyle Guide</a></li>
              <li><a href="#accessories" className="hover:text-pop-lime transition-colors">Accessories</a></li>
              <li><a href="#complete-look" className="hover:text-pop-lime transition-colors">My Complete Look</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm text-pop-yellow uppercase mb-3">Frontend-Only Build</h4>
            <p className="text-sm text-neutral-300 mb-4 leading-relaxed">
              Zero APIs, zero accounts, zero tracking. Every recommendation runs locally and saves to your browser via localStorage.
            </p>
            <a
              href="#saved-looks"
              className="inline-flex items-center gap-2 px-4 py-2 bg-pop-lime text-ink border-[2.5px] border-white rounded font-bold text-xs uppercase tracking-wider hover:-translate-y-0.5 transition-transform"
            >
              <Bookmark className="w-3.5 h-3.5" /> View Saved Looks
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-wrap justify-between gap-2 text-xs text-neutral-400">
          <span>© {year} STYLE BUDDY — Be Bold. Dress Loud.</span>
          <span className="font-mono">V3.0 · REACT + TAILWIND + NEUBRUTALISM</span>
        </div>
      </div>
    </footer>
  );
}
