"use client";

import { useMemo, useState } from "react";
import { MOCK_OUTFITS } from "@/lib/mock-data";
import { ClothingCategory, Occasion } from "@/lib/types";
import OutfitCard from "@/components/OutfitCard";
import { Search } from "lucide-react";

const CATEGORIES: ClothingCategory[] = [
  "All",
  "Unisex / Gender-Neutral",
  "Womenswear",
  "Menswear",
];

const OCCASIONS: ("All" | Occasion)[] = [
  "All",
  "Casual",
  "College",
  "Office",
  "Party",
  "Wedding",
];

export default function ExplorePage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<ClothingCategory>("All");
  const [occasion, setOccasion] = useState<"All" | Occasion>("All");

  const filtered = useMemo(() => {
    return MOCK_OUTFITS.filter((outfit) => {
      const matchesSearch =
        outfit.name.toLowerCase().includes(search.toLowerCase()) ||
        outfit.explanation.toLowerCase().includes(search.toLowerCase()) ||
        outfit.fashionStyle.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        category === "All" || outfit.category === category;
      const matchesOccasion =
        occasion === "All" || outfit.occasion === occasion;

      return matchesSearch && matchesCategory && matchesOccasion;
    });
  }, [search, category, occasion]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
      <div className="space-y-2">
        <span className="neo-badge bg-[#FFE600]">Outfit Catalog</span>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
          Explore Outfits &amp; Trends
        </h1>
        <p className="text-neutral-700 font-medium max-w-2xl">
          Filter by category, occasion, or keyword to discover your next
          signature look.
        </p>
      </div>

      {/* Search & Filters */}
      <div className="neo-card p-5 bg-white space-y-4">
        <div className="relative">
          <Search className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search outfits, styles, or keywords..."
            className="neo-input pl-11"
          />
        </div>

        <div className="flex flex-col md:flex-row gap-4 justify-between">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-3 py-1.5 rounded-xl border-2 border-[#0F0F0F] text-xs font-bold cursor-pointer ${
                  category === cat
                    ? "bg-[#FFE600] shadow-[2px_2px_0px_#0F0F0F]"
                    : "bg-[#FFFDF5]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            {OCCASIONS.map((occ) => (
              <button
                key={occ}
                onClick={() => setOccasion(occ)}
                className={`px-3 py-1.5 rounded-xl border-2 border-[#0F0F0F] text-xs font-bold cursor-pointer ${
                  occasion === occ
                    ? "bg-[#C8A2FF] shadow-[2px_2px_0px_#0F0F0F]"
                    : "bg-[#FFFDF5]"
                }`}
              >
                {occ}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="neo-card p-10 text-center bg-white">
          <p className="font-black text-xl">No outfits match your filters.</p>
          <p className="text-sm text-neutral-600 mt-1">
            Try clearing your search or selecting &ldquo;All&rdquo;.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((outfit) => (
            <OutfitCard key={outfit.id} outfit={outfit} />
          ))}
        </div>
      )}
    </div>
  );
}
