"use client";

import Link from "next/link";
import { useApp } from "@/lib/app-context";
import OutfitCard from "./OutfitCard";
import HairstyleCard from "./HairstyleCard";
import ColorPalette from "./ColorPalette";
import {
  Bookmark,
  Check,
  Palette,
  Scissors,
  Shirt,
  Sparkles,
  Upload,
} from "lucide-react";

export default function StyleResults() {
  const { latestAnalysis, saveCompleteLook, savedLooks } = useApp();
  const { photoUrl, preferences, outfits, hairstyles, colorPalette, completeLook } =
    latestAnalysis;

  const isLookSaved = savedLooks.some((l) => l.id === completeLook.id);

  return (
    <div className="space-y-14">
      {/* Top Summary Banner */}
      <section className="neo-card bg-[#FFE600] p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl border-[2.5px] border-[#0F0F0F] shadow-[4px_4px_0px_#0F0F0F] overflow-hidden bg-white shrink-0">
            <img
              src={photoUrl}
              alt="Analyzed style photo"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <span className="neo-badge bg-white mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              AI Style Analysis Ready
            </span>
            <h1 className="text-2xl sm:text-3xl font-black">
              Your Personalized Style Report
            </h1>
            <p className="text-sm font-semibold text-neutral-800 mt-1">
              {preferences.category} • {preferences.occasion} •{" "}
              {preferences.fashionStyle}
            </p>
          </div>
        </div>

        <Link href="/upload" className="neo-btn bg-white px-5 py-3 text-sm shrink-0">
          <Upload className="w-4 h-4" />
          <span>Upload New Photo</span>
        </Link>
      </section>

      {/* A. Outfit Recommendations */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <span className="neo-badge bg-[#C8A2FF] mb-2">
              <Shirt className="w-3.5 h-3.5" />
              Section A
            </span>
            <h2 className="text-3xl font-black">Outfit Recommendations</h2>
            <p className="text-sm text-neutral-700 mt-1">
              Curated combinations tailored to your occasion and style vibe.
            </p>
          </div>
          <Link href="/explore" className="font-bold text-sm underline">
            View Full Outfit Catalog →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {outfits.map((outfit) => (
            <OutfitCard key={outfit.id} outfit={outfit} />
          ))}
        </div>
      </section>

      {/* B. Hairstyle Recommendations */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <span className="neo-badge bg-[#86EFAC] mb-2">
              <Scissors className="w-3.5 h-3.5" />
              Section B
            </span>
            <h2 className="text-3xl font-black">Hairstyle Recommendations</h2>
            <p className="text-sm text-neutral-700 mt-1">
              Versatile cuts and styling ideas with maintenance guides.
            </p>
          </div>
          <Link href="/hairstyles" className="font-bold text-sm underline">
            Explore Hairstyle Gallery →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {hairstyles.map((hair) => (
            <HairstyleCard key={hair.id} hairstyle={hair} />
          ))}
        </div>
      </section>

      {/* C. Color Recommendations */}
      <section className="space-y-6">
        <div>
          <span className="neo-badge bg-[#3B82F6] text-white mb-2">
            <Palette className="w-3.5 h-3.5" />
            Section C
          </span>
          <h2 className="text-3xl font-black">Color Recommendations</h2>
          <p className="text-sm text-neutral-700 mt-1">
            Click any swatch to inspect its role and pairing ideas.
          </p>
        </div>

        <ColorPalette palette={colorPalette} />
      </section>

      {/* D. Complete Style Look */}
      <section className="neo-card bg-[#C8A2FF] p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="neo-badge bg-[#FFE600] mb-2">
              Section D • Complete Look
            </span>
            <h2 className="text-3xl font-black">{completeLook.title}</h2>
          </div>
          <button
            onClick={() => saveCompleteLook(completeLook)}
            className={`neo-btn px-6 py-3 text-sm ${
              isLookSaved ? "bg-[#86EFAC]" : "bg-[#FFE600]"
            }`}
          >
            {isLookSaved ? (
              <>
                <Check className="w-4 h-4" />
                <span>Saved to My Looks</span>
              </>
            ) : (
              <>
                <Bookmark className="w-4 h-4" />
                <span>Save My Look</span>
              </>
            )}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { label: "Topwear", value: completeLook.topwear },
            { label: "Bottomwear", value: completeLook.bottomwear },
            { label: "Footwear", value: completeLook.footwear },
            { label: "Accessories", value: completeLook.accessories },
            { label: "Hairstyle", value: completeLook.hairstyle },
            {
              label: "Optional Outerwear",
              value: completeLook.outerwear || "Light Overshirt",
            },
          ].map((item) => (
            <div
              key={item.label}
              className="bg-white border-[2.5px] border-[#0F0F0F] rounded-xl p-4 shadow-[3px_3px_0px_#0F0F0F]"
            >
              <p className="text-xs font-black uppercase tracking-wider text-[#2563EB]">
                {item.label}
              </p>
              <p className="font-bold text-sm mt-1">{item.value}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
