import React from "react";
import { Bookmark, Copy, Footprints, Lightbulb, RefreshCw, Scissors, ShoppingBag, Sparkles } from "./Icons.jsx";
import { NbButton, SectionHeader, Sticker } from "./UI.jsx";
import { getAccessorySVG, getHairSVG, LOOK_PHOTOS } from "../data/mockData.js";

export default function CompleteLookSection({
  outfit,
  form,
  palette,
  primaryColor,
  hair,
  accessories,
  onCopyHex,
  onSaveLook,
  onGenerateNew,
  isGenerating
}) {
  const swatches = [
    { label: "Primary", hex: primaryColor },
    { label: palette.primaryName, hex: palette.primary },
    { label: palette.secondaryName, hex: palette.secondary },
    { label: palette.accentName, hex: palette.accent }
  ];

  const handleCopySummary = () => {
    const lines = [
      `STYLE BUDDY — ${outfit.title}`,
      `Vibe: ${outfit.aesthetic} | ${outfit.type} | ${form.occasion} | ${form.season}`,
      `Topwear: ${outfit.topwear}`,
      `Bottomwear: ${outfit.bottomwear}`,
      `Footwear: ${outfit.footwear}`,
      `Palette: ${swatches.map((s) => `${s.label} (${s.hex})`).join(", ")}`,
      `Hairstyle: ${hair ? hair.name : "None"}`,
      `Accessories: ${accessories.length ? accessories.map((a) => a.name).join(", ") : "None"}`
    ].join("\n");
    onCopyHex(lines, "Copied complete look summary!");
  };

  return (
    <section id="complete-look" className="py-16 lg:py-20 bg-tint-lime border-b-[4px] border-ink">
      <div className="max-w-[1280px] mx-auto px-5">
        <SectionHeader
          badge="STEP 05 · FINAL RESULT"
          badgeColor="pink"
          title="MY COMPLETE LOOK"
          lead="Your outfit, matching color palette, hairstyle, accessories, footwear, and styling tips assembled into one bold Neubrutalist lookbook board."
        />

        <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-6 mb-6">
          {/* Outfit Preview Card */}
          <article className="border-[4px] border-ink rounded-lg bg-white shadow-nb-lg overflow-hidden flex flex-col">
            <div className="px-5 py-3.5 bg-pop-yellow border-b-[3px] border-ink flex flex-wrap justify-between items-center gap-2">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5" />
                <h3 className="font-display text-xl uppercase">{outfit.title}</h3>
              </div>
              <Sticker color="black">{outfit.aesthetic} · {form.occasion}</Sticker>
            </div>
            <div className="grid sm:grid-cols-[240px_1fr] flex-1">
              <div className="bg-pop-lavender sm:border-r-[3px] border-b-[3px] sm:border-b-0 border-ink min-h-[290px]">
                <img
                  src={LOOK_PHOTOS[outfit.photo] || LOOK_PHOTOS.street}
                  alt={outfit.title}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="p-5 flex flex-col justify-between gap-3">
                <div className="space-y-3">
                  <div>
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-neutral-600">Topwear</span>
                    <p className="font-bold text-sm">{outfit.topwear}</p>
                  </div>
                  <div>
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-neutral-600">Bottomwear</span>
                    <p className="font-bold text-sm">{outfit.bottomwear}</p>
                  </div>
                  <div className="p-3 bg-tint-pink border-[2.5px] border-ink rounded">
                    <span className="inline-flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-wider mb-0.5">
                      <Footprints className="w-3.5 h-3.5" /> Footwear Suggestion
                    </span>
                    <p className="font-bold text-sm">{outfit.footwear}</p>
                  </div>
                </div>
                <p className="text-xs font-medium text-neutral-700">{outfit.description}</p>
              </div>
            </div>
          </article>

          {/* Right Stack: Color Palette + Hairstyle */}
          <div className="flex flex-col gap-6">
            {/* Matching Color Palette */}
            <article className="border-[4px] border-ink rounded-lg bg-white shadow-nb-lg overflow-hidden">
              <div className="px-5 py-3 bg-pop-lavender border-b-[3px] border-ink flex items-center justify-between">
                <h3 className="font-display text-lg uppercase">Matching Color Palette</h3>
                <Sticker color="white">CLICK TO COPY</Sticker>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 divide-y-[2.5px] sm:divide-y-0 sm:divide-x-[2.5px] divide-ink">
                {swatches.map((sw, idx) => (
                  <button
                    key={`${sw.label}-${idx}`}
                    type="button"
                    onClick={() => onCopyHex(sw.hex, `Copied ${sw.hex}`)}
                    className="text-center hover:bg-tint-yellow transition-colors"
                  >
                    <div className="h-16 border-b-[2.5px] border-ink" style={{ background: sw.hex }} />
                    <div className="p-2">
                      <span className="block text-[10.5px] font-bold truncate">{sw.label}</span>
                      <span className="inline-flex items-center gap-1 font-mono text-[10.5px] font-bold">
                        {sw.hex}
                        <Copy className="w-2.5 h-2.5" />
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </article>

            {/* Recommended Hairstyle */}
            <article className="border-[4px] border-ink rounded-lg bg-white shadow-nb-lg overflow-hidden flex-1 flex flex-col">
              <div className="px-5 py-3 bg-pop-sky border-b-[3px] border-ink flex items-center justify-between">
                <h3 className="font-display text-lg uppercase inline-flex items-center gap-2">
                  <Scissors className="w-4 h-4" /> Recommended Hairstyle
                </h3>
                {hair && <Sticker color="black">{hair.style}</Sticker>}
              </div>
              {hair ? (
                <div className="p-4 flex items-center gap-4 flex-1">
                  <div
                    className="w-24 h-24 shrink-0 border-[3px] border-ink rounded flex items-end justify-center pt-1.5 px-1.5"
                    style={{ background: hair.bg }}
                    dangerouslySetInnerHTML={{ __html: getHairSVG(hair.shape) }}
                  />
                  <div className="min-w-0">
                    <h4 className="font-display text-lg uppercase">{hair.name}</h4>
                    <p className="text-[13px] font-medium mt-0.5">{hair.description}</p>
                    <p className="text-xs font-bold mt-1.5 text-neutral-700">Best for: {hair.bestOccasion}</p>
                  </div>
                </div>
              ) : (
                <div className="p-6 text-sm font-semibold">Pick a hairstyle in Step 03 to feature it here!</div>
              )}
            </article>
          </div>
        </div>

        {/* Bottom Row: Accessories + Styling Tips */}
        <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-6 mb-7">
          <article className="border-[4px] border-ink rounded-lg bg-white shadow-nb-lg overflow-hidden">
            <div className="px-5 py-3 bg-pop-pink border-b-[3px] border-ink flex items-center justify-between">
              <h3 className="font-display text-lg uppercase inline-flex items-center gap-2">
                <ShoppingBag className="w-4 h-4" /> Recommended Accessories ({accessories.length})
              </h3>
              <a href="#accessories" className="text-xs font-extrabold uppercase underline">Edit Picks</a>
            </div>
            {accessories.length > 0 ? (
              <div className="p-4 grid sm:grid-cols-2 gap-3.5">
                {accessories.map((acc) => (
                  <div
                    key={acc.id}
                    className="flex items-center gap-3 p-3 bg-cream border-[2.5px] border-ink rounded shadow-nb-xs"
                  >
                    <div
                      className="w-12 h-12 shrink-0 border-2 border-ink rounded flex items-center justify-center p-1"
                      style={{ background: acc.bg }}
                      dangerouslySetInnerHTML={{ __html: getAccessorySVG(acc.icon) }}
                    />
                    <div className="min-w-0">
                      <span className="block text-[10px] font-extrabold uppercase text-neutral-600">{acc.category}</span>
                      <strong className="block text-xs sm:text-[13px] font-extrabold leading-snug">{acc.name}</strong>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-6 text-sm font-semibold">
                No accessories added yet—head up to <a href="#accessories" className="underline">The Final Touch</a> to layer watches, bags, or shades!
              </div>
            )}
          </article>

          <article className="border-[4px] border-ink rounded-lg bg-white shadow-nb-lg overflow-hidden">
            <div className="px-5 py-3 bg-ink text-pop-yellow border-b-[3px] border-ink flex items-center gap-2">
              <Lightbulb className="w-4 h-4" />
              <h3 className="font-display text-lg uppercase">Styling Tips</h3>
            </div>
            <ul className="p-5 space-y-2.5 text-[13.5px] font-semibold">
              <li className="flex gap-2">
                <span className="text-pop-pink font-black">01</span>
                <span>{outfit.why}</span>
              </li>
              {(outfit.tips || []).map((tip, idx) => (
                <li key={idx} className="flex gap-2">
                  <span className="text-pop-pink font-black">0{idx + 2}</span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>

        {/* Final Action Bar */}
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3.5">
          <NbButton variant="pink" size="lg" onClick={onSaveLook}>
            <Bookmark className="w-5 h-5" /> Save My Look
          </NbButton>
          <NbButton variant="yellow" size="lg" onClick={onGenerateNew} disabled={isGenerating}>
            <RefreshCw className={`w-5 h-5 ${isGenerating ? "animate-spin" : ""}`} /> Generate New Look
          </NbButton>
          <NbButton variant="white" size="lg" onClick={handleCopySummary}>
            <Copy className="w-4 h-4" /> Copy Look Summary
          </NbButton>
        </div>
      </div>
    </section>
  );
}
