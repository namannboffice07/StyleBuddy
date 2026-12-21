import React, { useState } from "react";
import { Bookmark, Menu, X } from "./Icons.jsx";

const NAV_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#outfit-studio", label: "Outfit Studio" },
  { href: "#color-matcher", label: "Color Matcher" },
  { href: "#hairstyle-guide", label: "Hairstyle Guide" },
  { href: "#accessories", label: "Accessories" }
];

export default function Navbar({ savedCount }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-cream border-b-[4px] border-ink">
      <div className="max-w-[1280px] mx-auto px-5 h-[76px] flex items-center justify-between gap-4">
        <a href="#home" className="inline-flex items-center gap-2.5 shrink-0">
          <span className="inline-flex items-center justify-center w-10 h-10 bg-pop-yellow border-[3px] border-ink rounded shadow-nb-sm font-display text-base">
            SB
          </span>
          <span className="font-display text-lg sm:text-xl tracking-tight whitespace-nowrap">
            STYLE BUDDY
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-1.5" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-3 py-1.5 font-bold text-[13px] uppercase border-2 border-transparent rounded transition-all duration-150 hover:bg-pop-yellow hover:border-ink hover:shadow-nb-sm hover:-translate-x-0.5 hover:-translate-y-0.5 whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href="#saved-looks"
            aria-label={`View ${savedCount} saved looks`}
            className="inline-flex items-center gap-2 px-3.5 py-2 bg-pop-pink text-ink border-[3px] border-ink rounded-full shadow-nb-sm font-extrabold text-xs sm:text-[13px] uppercase transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-nb"
          >
            <Bookmark className="w-4 h-4" />
            <span className="hidden sm:inline">Saved</span>
            <span className="inline-flex items-center justify-center min-w-[22px] h-[22px] px-1.5 bg-pop-yellow text-ink border-2 border-ink rounded-full text-xs font-black">
              {savedCount}
            </span>
          </a>

          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 bg-pop-lime border-[3px] border-ink rounded shadow-nb-sm"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden bg-pop-yellow border-t-[3px] border-ink px-5 py-3 flex flex-col gap-2"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="px-3.5 py-2.5 bg-white border-[2.5px] border-ink rounded shadow-nb-xs font-bold text-sm uppercase"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#complete-look"
            onClick={() => setMenuOpen(false)}
            className="px-3.5 py-2.5 bg-ink text-pop-yellow border-[2.5px] border-ink rounded shadow-nb-xs font-bold text-sm uppercase"
          >
            My Complete Look
          </a>
        </nav>
      )}
    </header>
  );
}
