import React, { useEffect, useState } from "react";
import { Copy, Palette } from "./Icons.jsx";
import { NbButton, SectionHeader, Sticker } from "./UI.jsx";
import { COLOR_PRESETS } from "../data/mockData.js";
import { buildTheoryPalettes, getClassicPairsForHex, normalizeHex } from "../utils/colorTheory.js";

export default function ColorMatcher({ primaryColor, onPrimaryColorChange, onCopyHex, onToast }) {
  const [hexDraft, setHexDraft] = useState(primaryColor);

  useEffect(() => {
    setHexDraft(primaryColor);
  }, [primaryColor]);

  const palettes = buildTheoryPalettes(primaryColor);
  const classicPairs = getClassicPairsForHex(primaryColor);

  const handleApplyHex = () => {
    const clean = normalizeHex(hexDraft);
    if (!clean) {
      onToast("Enter a valid 6-digit HEX code (e.g. #FF4FA3)");
      return;
    }
    onPrimaryColorChange(clean);
    onToast(`Palettes updated for ${clean}`);
  };

  return (
    <section id="color-matcher" className="py-16 lg:py-20 bg-tint-lavender border-b-[4px] border-ink">
      <div className="max-w-[1280px] mx-auto px-5">
        <SectionHeader
          badge="STEP 02 · PALETTE LAB"
          badgeColor="yellow"
          title="COLOR YOUR LOOK"
          lead="Pick your primary outfit color to unlock complementary, analogous, neutral, and bold contrast palettes. Click any swatch or pairing to copy its HEX code."
        />

        <div className="border-[4px] border-ink rounded-lg bg-white shadow-nb-lg p-5 sm:p-6 mb-7">
          <div className="flex flex-wrap items-end gap-3.5">
            <div>
              <label htmlFor="primaryColorPicker" className="block text-xs font-extrabold uppercase tracking-wider mb-2">
                Primary Outfit Color
              </label>
              <div className="flex flex-wrap items-center gap-3">
                <input
                  id="primaryColorPicker"
                  type="color"
                  value={primaryColor}
                  onChange={(e) => onPrimaryColorChange(e.target.value.toUpperCase())}
                  className="w-16 h-11 p-0.5 bg-white border-[3px] border-ink rounded shadow-nb-sm cursor-pointer"
                />
                <input
                  type="text"
                  aria-label="Primary color HEX code"
                  maxLength={7}
                  value={hexDraft}
                  onChange={(e) => setHexDraft(e.target.value.toUpperCase())}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleApplyHex();
                    }
                  }}
                  className="w-36 h-11 px-3 bg-cream border-[3px] border-ink rounded shadow-nb-xs font-mono font-bold uppercase focus:outline-none focus:bg-white focus:shadow-nb-pink"
                />
                <NbButton variant="lime" onClick={handleApplyHex}>
                  <Palette className="w-4 h-4" /> Find My Color Palette
                </NbButton>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5 mt-5 pt-5 border-t-[2.5px] border-ink">
            {COLOR_PRESETS.map((preset) => {
              const active = primaryColor.toUpperCase() === preset.hex.toUpperCase();
              return (
                <button
                  key={preset.hex}
                  type="button"
                  onClick={() => {
                    onPrimaryColorChange(preset.hex);
                    onToast(`Selected ${preset.name} (${preset.hex})`);
                  }}
                  className={`inline-flex items-center gap-2 px-2.5 py-1.5 border-[2.5px] border-ink rounded text-xs font-bold shadow-nb-xs transition-all hover:-translate-y-0.5 ${
                    active ? "bg-ink text-pop-yellow" : "bg-cream hover:bg-pop-yellow"
                  }`}
                >
                  <span
                    className="w-4 h-4 rounded-sm border-2 border-ink"
                    style={{ background: preset.hex }}
                  />
                  <span>{preset.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Classic Curated Pairs */}
        {classicPairs && (
          <div className="mb-7">
            <Sticker color="lime" className="mb-3">
              CLASSIC STYLING PAIRS FOR {primaryColor}
            </Sticker>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {classicPairs.map((pair) => {
                const copyValue = `${pair.label}: ${pair.colors.map((c) => c.hex).join(" + ")}`;
                return (
                  <button
                    key={pair.label}
                    type="button"
                    onClick={() => onCopyHex(copyValue, `Copied ${pair.label}`)}
                    className="text-left border-[3px] border-ink rounded-lg bg-white shadow-nb p-3.5 transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-nb-lg hover:bg-tint-yellow"
                  >
                    <div className="flex h-12 border-[2.5px] border-ink rounded-sm overflow-hidden mb-2.5">
                      {pair.colors.map((col) => (
                        <span
                          key={col.hex}
                          className="flex-1"
                          style={{ background: col.hex }}
                          title={`${col.name} ${col.hex}`}
                        />
                      ))}
                    </div>
                    <strong className="block text-sm font-extrabold">{pair.label}</strong>
                    <span className="block text-xs text-neutral-700 mt-0.5">{pair.note}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* 4 Color Theory Palette Cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {palettes.map((pal) => (
            <article
              key={pal.title}
              className="border-[4px] border-ink rounded-lg bg-white shadow-nb-lg overflow-hidden"
            >
              <div
                className="px-4 py-3.5 border-b-[3px] border-ink flex items-center justify-between gap-2"
                style={{ background: pal.bg }}
              >
                <h3 className="font-display text-lg uppercase">{pal.title}</h3>
                <Sticker color="white">{pal.tag}</Sticker>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 divide-y-[2.5px] sm:divide-y-0 sm:divide-x-[2.5px] divide-ink">
                {pal.swatches.map((sw, idx) => (
                  <div key={`${pal.title}-${idx}`} className="flex flex-col bg-white">
                    <div
                      className="h-20 sm:h-24 border-b-[2.5px] border-ink"
                      style={{ background: sw.hex }}
                    />
                    <div className="p-2.5 text-center">
                      <span className="block text-[11px] font-bold mb-1.5 truncate">{sw.name}</span>
                      <button
                        type="button"
                        onClick={() => onCopyHex(sw.hex, `Copied ${sw.hex}`)}
                        title={`Copy ${sw.hex}`}
                        className="inline-flex items-center gap-1 px-2 py-0.5 bg-cream border-2 border-ink rounded font-mono text-[10.5px] font-bold hover:bg-pop-yellow transition-colors"
                      >
                        {sw.hex}
                        <Copy className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
