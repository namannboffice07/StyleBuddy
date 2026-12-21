"use client";

import { useMemo, useState } from "react";
import { MOCK_HAIRSTYLES } from "@/lib/mock-data";
import HairstyleCard from "@/components/HairstyleCard";
import { Search } from "lucide-react";

const MAINTENANCE_FILTERS = ["All", "Low", "Medium", "High"] as const;
const LENGTH_FILTERS = ["All", "Short", "Medium", "Long", "Any"] as const;

export default function HairstylesPage() {
  const [search, setSearch] = useState("");
  const [maintenance, setMaintenance] =
    useState<(typeof MAINTENANCE_FILTERS)[number]>("All");
  const [length, setLength] = useState<(typeof LENGTH_FILTERS)[number]>("All");

  const filtered = useMemo(() => {
    return MOCK_HAIRSTYLES.filter((hair) => {
      const matchesSearch =
        hair.name.toLowerCase().includes(search.toLowerCase()) ||
        hair.description.toLowerCase().includes(search.toLowerCase());
      const matchesMaint =
        maintenance === "All" || hair.maintenanceLevel === maintenance;
      const matchesLength = length === "All" || hair.hairLength === length;
      return matchesSearch && matchesMaint && matchesLength;
    });
  }, [search, maintenance, length]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
      <div className="space-y-2">
        <span className="neo-badge bg-[#C8A2FF]">Hairstyle Gallery</span>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
          Hairstyle Inspiration
        </h1>
        <p className="text-neutral-700 font-medium max-w-2xl">
          Browse curated cuts, textures, and styling tips filtered by
          maintenance level and length.
        </p>
      </div>

      {/* Filters */}
      <div className="neo-card p-5 bg-white space-y-4">
        <div className="relative">
          <Search className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search hairstyles..."
            className="neo-input pl-11"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-black uppercase mr-1">
              Maintenance:
            </span>
            {MAINTENANCE_FILTERS.map((m) => (
              <button
                key={m}
                onClick={() => setMaintenance(m)}
                className={`px-3 py-1.5 rounded-xl border-2 border-[#0F0F0F] text-xs font-bold cursor-pointer ${
                  maintenance === m
                    ? "bg-[#86EFAC] shadow-[2px_2px_0px_#0F0F0F]"
                    : "bg-[#FFFDF5]"
                }`}
              >
                {m}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-black uppercase mr-1">Length:</span>
            {LENGTH_FILTERS.map((l) => (
              <button
                key={l}
                onClick={() => setLength(l)}
                className={`px-3 py-1.5 rounded-xl border-2 border-[#0F0F0F] text-xs font-bold cursor-pointer ${
                  length === l
                    ? "bg-[#FFE600] shadow-[2px_2px_0px_#0F0F0F]"
                    : "bg-[#FFFDF5]"
                }`}
              >
                {l}
              </button>
            ))}
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="neo-card p-10 text-center bg-white">
          <p className="font-black text-xl">No hairstyles match your filters.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((hair) => (
            <HairstyleCard key={hair.id} hairstyle={hair} />
          ))}
        </div>
      )}
    </div>
  );
}
