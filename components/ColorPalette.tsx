"use client";

import { useState } from "react";
import { ColorPaletteResult, ColorSwatch } from "@/lib/types";
import { Palette, Sparkles } from "lucide-react";

interface ColorPaletteProps {
  palette: ColorPaletteResult;
}

export default function ColorPalette({ palette }: ColorPaletteProps) {
  const [selectedSwatch, setSelectedSwatch] = useState<ColorSwatch>(
    palette.recommendedColors[0]
  );

  return (
    <div className="space-y-6">
      {/* Disclaimer */}
      <div className="bg-[#C8A2FF]/30 border-2 border-[#0F0F0F] rounded-xl p-4 flex items-start gap-3">
        <Sparkles className="w-5 h-5 shrink-0 mt-0.5 text-[#0F0F0F]" />
        <p className="text-sm font-medium text-neutral-800">
          <strong>Style Note:</strong> These palettes are creative style
          suggestions based on your preferences—never definitive rules or
          judgments about your appearance. Wear whatever makes you feel
          confident!
        </p>
      </div>

      {/* Interactive Selected Swatch Preview */}
      <div className="neo-card p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white">
        <div className="flex items-center gap-4">
          <div
            className="w-16 h-16 rounded-2xl border-[2.5px] border-[#0F0F0F] shadow-[3px_3px_0px_#0F0F0F] shrink-0"
            style={{ backgroundColor: selectedSwatch.hex }}
          />
          <div>
            <span className="neo-badge bg-[#FFE600] mb-1">
              {selectedSwatch.role}
            </span>
            <h4 className="text-lg font-black">
              {selectedSwatch.name}{" "}
              <span className="text-xs font-mono text-neutral-500">
                ({selectedSwatch.hex})
              </span>
            </h4>
            <p className="text-sm text-neutral-700">{selectedSwatch.note}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recommended Clothing Colors */}
        <div className="neo-card p-5 space-y-4">
          <h4 className="text-lg font-black flex items-center gap-2">
            <Palette className="w-5 h-5 text-[#2563EB]" />
            Recommended Clothing Colors
          </h4>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {palette.recommendedColors.map((swatch) => {
              const active = selectedSwatch.name === swatch.name;
              return (
                <button
                  key={swatch.name}
                  onClick={() => setSelectedSwatch(swatch)}
                  className={`p-3 rounded-xl border-2 border-[#0F0F0F] text-left transition-all cursor-pointer ${
                    active
                      ? "bg-[#FFE600] shadow-[3px_3px_0px_#0F0F0F] -translate-y-0.5"
                      : "bg-[#FFFDF5] hover:bg-white"
                  }`}
                >
                  <div
                    className="w-full h-10 rounded-lg border-2 border-[#0F0F0F] mb-2"
                    style={{ backgroundColor: swatch.hex }}
                  />
                  <p className="text-xs font-black truncate">{swatch.name}</p>
                  <p className="text-[11px] text-neutral-600">{swatch.role}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Colors to Experiment With */}
        <div className="neo-card p-5 space-y-4">
          <h4 className="text-lg font-black flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#FF6B6B]" />
            Colors to Experiment With
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {palette.experimentColors.map((swatch) => {
              const active = selectedSwatch.name === swatch.name;
              return (
                <button
                  key={swatch.name}
                  onClick={() => setSelectedSwatch(swatch)}
                  className={`p-3 rounded-xl border-2 border-[#0F0F0F] text-left transition-all cursor-pointer ${
                    active
                      ? "bg-[#C8A2FF] shadow-[3px_3px_0px_#0F0F0F] -translate-y-0.5"
                      : "bg-[#FFFDF5] hover:bg-white"
                  }`}
                >
                  <div
                    className="w-full h-10 rounded-lg border-2 border-[#0F0F0F] mb-2"
                    style={{ backgroundColor: swatch.hex }}
                  />
                  <p className="text-xs font-black truncate">{swatch.name}</p>
                  <p className="text-[11px] text-neutral-600">Try as accent</p>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Suggested Color Combinations */}
      <div className="neo-card p-5 space-y-4">
        <h4 className="text-lg font-black">Suggested Color Combinations</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {palette.combinations.map((combo) => (
            <div
              key={combo.title}
              className="bg-[#FFFDF5] border-2 border-[#0F0F0F] rounded-xl p-4 space-y-2.5"
            >
              <div className="flex items-center gap-2">
                {combo.colors.map((hex) => (
                  <span
                    key={hex}
                    className="w-7 h-7 rounded-full border-2 border-[#0F0F0F]"
                    style={{ backgroundColor: hex }}
                  />
                ))}
              </div>
              <h5 className="font-black text-sm">{combo.title}</h5>
              <p className="text-xs text-neutral-700">{combo.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
