"use client";

import { Bookmark, Check, Sparkles } from "lucide-react";
import { HairstyleRecommendation } from "@/lib/types";
import { useApp } from "@/lib/app-context";

interface HairstyleCardProps {
  hairstyle: HairstyleRecommendation;
}

export default function HairstyleCard({ hairstyle }: HairstyleCardProps) {
  const { isHairstyleSaved, toggleSaveHairstyle } = useApp();
  const saved = isHairstyleSaved(hairstyle.id);

  const maintenanceColor =
    hairstyle.maintenanceLevel === "Low"
      ? "bg-[#86EFAC]"
      : hairstyle.maintenanceLevel === "Medium"
      ? "bg-[#FFE600]"
      : "bg-[#FF6B6B] text-white";

  return (
    <article className="neo-card neo-card-hover flex flex-col overflow-hidden">
      <div className="relative h-56 border-b-[2.5px] border-[#0F0F0F] overflow-hidden bg-neutral-100">
        <img
          src={hairstyle.image}
          alt={hairstyle.name}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
        />
        <div className="absolute top-3 left-3 flex gap-2">
          <span className={`neo-badge ${maintenanceColor}`}>
            {hairstyle.maintenanceLevel} Maintenance
          </span>
          <span className="neo-badge bg-white">{hairstyle.hairLength}</span>
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col gap-3">
        <h3 className="text-xl font-black">{hairstyle.name}</h3>
        <p className="text-sm text-neutral-700 leading-relaxed">
          {hairstyle.description}
        </p>

        <div className="bg-[#FFFDF5] border-2 border-[#0F0F0F] rounded-xl p-3 space-y-1.5">
          <p className="text-xs font-black uppercase tracking-wider flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#2563EB]" />
            Styling Tips
          </p>
          <ul className="space-y-1 text-xs text-neutral-700 list-disc list-inside">
            {hairstyle.stylingTips.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
        </div>

        <div className="pt-2 mt-auto">
          <button
            onClick={() => toggleSaveHairstyle(hairstyle)}
            className={`neo-btn w-full py-2.5 text-sm ${
              saved ? "bg-[#86EFAC]" : "bg-[#C8A2FF]"
            }`}
          >
            {saved ? (
              <>
                <Check className="w-4 h-4" />
                <span>Saved Hairstyle</span>
              </>
            ) : (
              <>
                <Bookmark className="w-4 h-4" />
                <span>Save Hairstyle</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
