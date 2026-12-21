import React, { useState } from "react";
import { ArrowRight, Check, Plus, Star } from "./Icons.jsx";
import { NbButton, SectionHeader, Sticker } from "./UI.jsx";
import { ACCESSORIES, ACCESSORY_CATEGORIES, getAccessorySVG } from "../data/mockData.js";

export default function AccessoriesSection({
  selectedAccessoryIds,
  onToggleAccessory,
  outfitTitle,
  hairName,
  onCompleteLook
}) {
  const [activeCat, setActiveCat] = useState("All");

  const items =
    activeCat === "All"
      ? ACCESSORIES
      : ACCESSORIES.filter((item) => item.category === activeCat);

  return (
    <section id="accessories" className="py-16 lg:py-20 bg-tint-pink border-b-[4px] border-ink">
      <div className="max-w-[1280px] mx-auto px-5">
        <SectionHeader
          badge="STEP 04 · FINISH STRONG"
          badgeColor="sky"
          title="THE FINAL TOUCH"
          lead="Layer watches, jewelry, shades, bags, belts, caps, and statement shoes to lock in your look—then view your full styled breakdown below."
        />

        <div className="flex flex-wrap gap-2 mb-6" role="tablist" aria-label="Accessory categories">
          {ACCESSORY_CATEGORIES.map((cat) => {
            const active = activeCat === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCat(cat)}
                className={`px-3.5 py-2 border-[3px] border-ink rounded text-xs sm:text-[13px] font-bold uppercase shadow-nb-sm transition-all ${
                  active
                    ? "bg-ink text-pop-lime shadow-nb-sky"
                    : "bg-white hover:bg-pop-yellow hover:-translate-y-0.5"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
          {items.map((item) => {
            const picked = selectedAccessoryIds.includes(item.id);
            return (
              <article
                key={item.id}
                className={`flex flex-col border-[4px] border-ink rounded-lg bg-white shadow-nb overflow-hidden transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-nb-lg ${
                  picked ? "ring-4 ring-ink ring-offset-2" : ""
                }`}
              >
                <div
                  className="relative h-40 border-b-[3px] border-ink flex items-center justify-center p-3"
                  style={{ background: item.bg }}
                >
                  <span className="absolute top-2.5 left-2.5 px-2 py-0.5 bg-white border-2 border-ink text-[10px] font-extrabold uppercase">
                    {item.category}
                  </span>
                  <div
                    className="h-full flex items-center justify-center"
                    dangerouslySetInnerHTML={{ __html: getAccessorySVG(item.icon) }}
                  />
                </div>

                <div className="p-4 flex flex-col flex-1 gap-2.5">
                  <h3 className="font-display text-lg uppercase leading-tight">{item.name}</h3>
                  <p className="text-[13px] font-medium leading-snug">{item.description}</p>
                  <p className="text-xs px-3 py-2 bg-cream border-l-[4px] border-ink flex-1">
                    <strong>Why it works:</strong> {item.why}
                  </p>
                  <NbButton
                    variant={picked ? "black" : "lime"}
                    size="sm"
                    full
                    onClick={() => onToggleAccessory(item)}
                  >
                    {picked ? (
                      <>
                        <Check className="w-4 h-4" /> Added to Look
                      </>
                    ) : (
                      <>
                        <Plus className="w-4 h-4" /> Add to Look
                      </>
                    )}
                  </NbButton>
                </div>
              </article>
            );
          })}
        </div>

        {/* Complete Look CTA Strip */}
        <div className="border-[4px] border-ink rounded-lg bg-pop-yellow shadow-nb-lg p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <Sticker color="black">YOUR BUILD</Sticker>
            <p className="mt-2 font-bold text-base sm:text-lg">
              {outfitTitle} · Hair: {hairName} · {selectedAccessoryIds.length}{" "}
              {selectedAccessoryIds.length === 1 ? "Accessory" : "Accessories"} Added
            </p>
          </div>
          <NbButton variant="black" size="lg" onClick={onCompleteLook}>
            <Star className="w-4 h-4" /> Complete My Look <ArrowRight className="w-4 h-4" />
          </NbButton>
        </div>
      </div>
    </section>
  );
}
