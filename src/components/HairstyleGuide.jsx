import React, { useState } from "react";
import { Check, RotateCcw, Scissors } from "./Icons.jsx";
import { NbButton, SectionHeader } from "./UI.jsx";
import { getHairSVG, HAIRSTYLES } from "../data/mockData.js";

const FILTERS = {
  length: ["All", "Short", "Medium", "Long"],
  texture: ["All", "Straight", "Wavy", "Curly", "Coily"],
  occasion: ["All", "Casual", "Formal", "Party", "Wedding"],
  style: ["All", "Classic", "Trendy", "Elegant", "Edgy"]
};

export default function HairstyleGuide({ currentAesthetic, selectedHairId, onSelectHair }) {
  const [filters, setFilters] = useState({
    length: "All",
    texture: "All",
    occasion: "All",
    style: "All"
  });

  const filtered = HAIRSTYLES.filter((h) => {
    if (filters.length !== "All" && !h.lengths.includes(filters.length)) return false;
    if (filters.texture !== "All" && !h.textures.includes(filters.texture)) return false;
    if (filters.occasion !== "All" && !h.occasions.includes(filters.occasion)) return false;
    if (filters.style !== "All" && h.style !== filters.style) return false;
    return true;
  });

  const selectClass =
    "w-full h-11 px-3 bg-cream border-[3px] border-ink rounded shadow-nb-xs font-semibold focus:outline-none focus:bg-white focus:shadow-nb-pink";

  return (
    <section id="hairstyle-guide" className="py-16 lg:py-20 bg-tint-sky border-b-[4px] border-ink">
      <div className="max-w-[1280px] mx-auto px-5">
        <SectionHeader
          badge="STEP 03 · BEAUTY MATCH"
          badgeColor="lime"
          title="HAIR THAT MATCHES"
          lead="Filter by length, texture, occasion, and vibe to pick a hairstyle that sharpens your selected outfit silhouette."
        />

        <div className="border-[4px] border-ink rounded-lg bg-white shadow-nb-lg p-5 mb-7 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { key: "length", label: "Hair Length", allLabel: "All Lengths" },
            { key: "texture", label: "Hair Texture", allLabel: "All Textures" },
            { key: "occasion", label: "Occasion", allLabel: "All Occasions" },
            { key: "style", label: "Style Preference", allLabel: "All Styles" }
          ].map(({ key, label, allLabel }) => (
            <label key={key} className="block">
              <span className="block text-xs font-extrabold uppercase tracking-wider mb-1.5">{label}</span>
              <select
                className={selectClass}
                value={filters[key]}
                onChange={(e) => setFilters((prev) => ({ ...prev, [key]: e.target.value }))}
              >
                {FILTERS[key].map((opt) => (
                  <option key={opt} value={opt}>
                    {opt === "All" ? allLabel : opt}
                  </option>
                ))}
              </select>
            </label>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="border-[4px] border-ink rounded-lg bg-white shadow-nb p-10 text-center space-y-4">
            <Scissors className="w-10 h-10 mx-auto" />
            <p className="font-bold text-lg">No hairstyles match those exact filters.</p>
            <p className="text-sm text-neutral-700">Try loosening one dropdown to uncover more looks.</p>
            <NbButton
              variant="yellow"
              onClick={() => setFilters({ length: "All", texture: "All", occasion: "All", style: "All" })}
            >
              <RotateCcw className="w-4 h-4" /> Reset Hair Filters
            </NbButton>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filtered.map((h) => {
              const picked = selectedHairId === h.id;
              return (
                <article
                  key={h.id}
                  className={`flex flex-col border-[4px] border-ink rounded-lg bg-white shadow-nb overflow-hidden transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-nb-lg ${
                    picked ? "ring-4 ring-pop-pink ring-offset-2" : ""
                  }`}
                >
                  <div
                    className="relative h-48 border-b-[3px] border-ink flex items-end justify-center pt-3 px-3"
                    style={{ background: h.bg }}
                  >
                    <span className="absolute top-2.5 left-2.5 px-2 py-0.5 bg-ink text-white text-[10px] font-extrabold uppercase tracking-wider">
                      {h.style}
                    </span>
                    <div
                      className="h-full flex items-end justify-center"
                      dangerouslySetInnerHTML={{ __html: getHairSVG(h.shape) }}
                    />
                  </div>

                  <div className="p-4 flex flex-col flex-1 gap-2.5">
                    <h3 className="font-display text-lg uppercase leading-tight">{h.name}</h3>
                    <p className="text-[13px] font-medium leading-snug">{h.description}</p>
                    <div className="p-2.5 bg-cream border-2 border-ink rounded text-xs flex-1">
                      <strong>Matches {currentAesthetic}:</strong> {h.why}
                    </div>
                    <p className="text-[11px] font-extrabold uppercase text-neutral-700">
                      Best for: {h.bestOccasion}
                    </p>
                    <NbButton
                      variant={picked ? "pink" : "yellow"}
                      size="sm"
                      full
                      onClick={() => onSelectHair(h)}
                    >
                      {picked ? (
                        <>
                          <Check className="w-4 h-4" /> Selected
                        </>
                      ) : (
                        "Select Hairstyle"
                      )}
                    </NbButton>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
