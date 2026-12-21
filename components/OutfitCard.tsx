"use client";

import { Bookmark, Check } from "lucide-react";
import { OutfitRecommendation } from "@/lib/types";
import { useApp } from "@/lib/app-context";

interface OutfitCardProps {
  outfit: OutfitRecommendation;
}

export default function OutfitCard({ outfit }: OutfitCardProps) {
  const { isOutfitSaved, toggleSaveOutfit } = useApp();
  const saved = isOutfitSaved(outfit.id);

  return (
    <article className="neo-card neo-card-hover flex flex-col overflow-hidden">
      <div className="relative h-60 border-b-[2.5px] border-[#0F0F0F] overflow-hidden bg-neutral-100">
        <img
          src={outfit.image}
          alt={outfit.name}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
        />
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          <span className="neo-badge bg-[#FFE600]">{outfit.occasion}</span>
          <span className="neo-badge bg-white">{outfit.fashionStyle}</span>
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
            {outfit.category}
          </p>
          <h3 className="text-xl font-black mt-0.5">{outfit.name}</h3>
        </div>

        <p className="text-sm text-neutral-700 leading-relaxed">
          {outfit.explanation}
        </p>

        {/* Color Swatches */}
        <div>
          <p className="text-xs font-black uppercase tracking-wider mb-1.5">
            Color Combination
          </p>
          <div className="flex flex-wrap items-center gap-2">
            {outfit.colors.map((hex, idx) => (
              <div
                key={hex + idx}
                className="flex items-center gap-1.5 bg-[#FFFDF5] border-2 border-[#0F0F0F] rounded-full px-2.5 py-1"
              >
                <span
                  className="w-3.5 h-3.5 rounded-full border border-[#0F0F0F]"
                  style={{ backgroundColor: hex }}
                />
                <span className="text-xs font-bold">
                  {outfit.colorNames[idx] ?? hex}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Accessories */}
        <div>
          <p className="text-xs font-black uppercase tracking-wider mb-1.5">
            Accessories
          </p>
          <div className="flex flex-wrap gap-1.5">
            {outfit.accessories.map((acc) => (
              <span
                key={acc}
                className="text-xs font-semibold bg-[#C8A2FF]/35 border border-[#0F0F0F] rounded-lg px-2 py-0.5"
              >
                {acc}
              </span>
            ))}
          </div>
        </div>

        <div className="pt-2 mt-auto">
          <button
            onClick={() => toggleSaveOutfit(outfit)}
            className={`neo-btn w-full py-2.5 text-sm ${
              saved ? "bg-[#86EFAC]" : "bg-[#FFE600]"
            }`}
          >
            {saved ? (
              <>
                <Check className="w-4 h-4" />
                <span>Saved Outfit</span>
              </>
            ) : (
              <>
                <Bookmark className="w-4 h-4" />
                <span>Save Outfit</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
