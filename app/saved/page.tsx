"use client";

import Link from "next/link";
import { useApp } from "@/lib/app-context";
import OutfitCard from "@/components/OutfitCard";
import HairstyleCard from "@/components/HairstyleCard";
import { Bookmark, Sparkles } from "lucide-react";

export default function SavedPage() {
  const { savedOutfits, savedHairstyles, savedLooks } = useApp();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-12">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-2">
          <span className="neo-badge bg-[#FFE600]">
            <Bookmark className="w-3.5 h-3.5" />
            Your Lookbook
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
            Saved Styles
          </h1>
          <p className="text-neutral-700 font-medium">
            All your bookmarked outfits, hairstyles, and complete combinations.
          </p>
        </div>
        <Link href="/explore" className="neo-btn bg-[#C8A2FF] px-5 py-2.5 text-sm">
          <Sparkles className="w-4 h-4" />
          <span>Discover More</span>
        </Link>
      </div>

      {/* Saved Complete Looks */}
      <section className="space-y-4">
        <h2 className="text-2xl font-black">
          Saved Complete Looks ({savedLooks.length})
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {savedLooks.map((look) => (
            <div key={look.id} className="neo-card p-6 bg-[#C8A2FF]/35 space-y-3">
              <h3 className="text-xl font-black">{look.title}</h3>
              <ul className="text-sm space-y-1.5 font-medium">
                <li>
                  <strong>Topwear:</strong> {look.topwear}
                </li>
                <li>
                  <strong>Bottomwear:</strong> {look.bottomwear}
                </li>
                <li>
                  <strong>Footwear:</strong> {look.footwear}
                </li>
                <li>
                  <strong>Hairstyle:</strong> {look.hairstyle}
                </li>
                <li>
                  <strong>Accessories:</strong> {look.accessories}
                </li>
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Saved Outfits */}
      <section className="space-y-4">
        <h2 className="text-2xl font-black">
          Saved Outfits ({savedOutfits.length})
        </h2>
        {savedOutfits.length === 0 ? (
          <div className="neo-card p-8 bg-white text-center">
            <p className="font-bold">No outfits saved yet.</p>
            <Link href="/explore" className="neo-btn bg-[#FFE600] px-4 py-2 text-sm mt-3">
              Browse Outfits
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedOutfits.map((outfit) => (
              <OutfitCard key={outfit.id} outfit={outfit} />
            ))}
          </div>
        )}
      </section>

      {/* Saved Hairstyles */}
      <section className="space-y-4">
        <h2 className="text-2xl font-black">
          Saved Hairstyles ({savedHairstyles.length})
        </h2>
        {savedHairstyles.length === 0 ? (
          <div className="neo-card p-8 bg-white text-center">
            <p className="font-bold">No hairstyles saved yet.</p>
            <Link href="/hairstyles" className="neo-btn bg-[#C8A2FF] px-4 py-2 text-sm mt-3">
              Browse Hairstyles
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {savedHairstyles.map((hair) => (
              <HairstyleCard key={hair.id} hairstyle={hair} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
