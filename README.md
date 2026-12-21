# STYLE BUDDY — Neubrutalist Personal Fashion Assistant

Frontend-only interactive fashion styling app built with **React 18**, **Tailwind CSS**, **JavaScript**, and **Lucide React** icons.

## Quick Start (Zero Install)
Open `index.html` directly in any modern browser — it runs React 18, Tailwind CSS, and Lucide icons with **no Node.js, backend, or API keys required**.

## Modular React Development (with Node.js)
```bash
npm install
npm run dev
```
Source components live under `src/`:
- `src/data/mockData.js` — 23 outfits across 8 aesthetics (`Streetwear`, `Minimalist`, `Old Money`, `Y2K`, `Formal`, `Vintage`, `Bohemian`, `Sporty`), 8 hairstyles, and 18 accessories across 9 categories.
- `src/utils/colorTheory.js` — Pure JS HEX/HSL palette math (Complementary, Analogous, Neutral Combos, Bold Contrast, and classic pairings).
- `src/components/` — Reusable Neubrutalist UI components (`Navbar`, `HeroSection`, `OutfitStudio`, `ColorMatcher`, `HairstyleGuide`, `AccessoriesSection`, `CompleteLookSection`, `SavedLooksSection`, `Footer`, `UI`, `Icons`).

After editing files in `src/`, regenerate the zero-install `index.html` bundle with:
```bash
python build_standalone.py
```

All saved looks and preferences persist locally via `localStorage`.
