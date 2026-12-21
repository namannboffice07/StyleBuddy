import React from "react";
import { ArrowRight, Bookmark, RefreshCw, Zap, Footprints, Shirt, Lightbulb } from "./Icons.jsx";
import { LoadingOutfitCard, NbButton, SectionHeader, Sticker } from "./UI.jsx";
import { LOOK_PHOTOS, OUTFIT_OPTIONS } from "../data/mockData.js";

export default function OutfitStudio({
  form,
  onFormChange,
  onGenerate,
  onTryAnother,
  onSaveLook,
  onJumpToColor,
  outfit,
  palette,
  isGenerating
}) {
  const selectClass =
    "w-full h-11 px-3 bg-cream border-[3px] border-ink rounded shadow-nb-xs font-semibold focus:outline-none focus:bg-white focus:shadow-nb-pink";

  return (
    <section id="outfit-studio" className="py-16 lg:py-20 bg-tint-yellow border-b-[4px] border-ink">
      <div className="max-w-[1280px] mx-auto px-5">
        <SectionHeader
          badge="STEP 01 · MAIN FEATURE"
          badgeColor="pink"
          title="OUTFIT STUDIO"
          lead="Pick your vibe, season, occasion, and color mood. Our smart styling engine mixes a head-to-toe outfit instantly—zero backend required."
        />

        <div className="grid lg:grid-cols-[0.94fr_1.06fr] gap-7 items-start">
          {/* Controls Card */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              onGenerate();
            }}
            className="border-[4px] border-ink rounded-lg bg-white shadow-nb-lg p-5 sm:p-6 space-y-5"
          >
            <div>
              <span id="genderGroupLabel" className="block text-xs font-extrabold uppercase tracking-wider mb-2">
                Gender Preference
              </span>
              <div role="group" aria-labelledby="genderGroupLabel" className="flex flex-wrap gap-2">
                {OUTFIT_OPTIONS.gender.map((opt) => {
                  const active = form.gender === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => onFormChange({ gender: opt })}
                      className={`px-3.5 py-2 border-[2.5px] border-ink rounded text-[13px] font-bold shadow-nb-xs transition-all ${
                        active ? "bg-ink text-pop-yellow shadow-nb-pink" : "bg-cream hover:bg-pop-sky hover:-translate-y-0.5"
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <label className="block">
                <span className="block text-xs font-extrabold uppercase tracking-wider mb-1.5">Occasion</span>
                <select
                  className={selectClass}
                  value={form.occasion}
                  onChange={(e) => onFormChange({ occasion: e.target.value })}
                >
                  {OUTFIT_OPTIONS.occasion.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="block text-xs font-extrabold uppercase tracking-wider mb-1.5">Season</span>
                <select
                  className={selectClass}
                  value={form.season}
                  onChange={(e) => onFormChange({ season: e.target.value })}
                >
                  {OUTFIT_OPTIONS.season.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </label>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <label className="block">
                <span className="block text-xs font-extrabold uppercase tracking-wider mb-1.5">Style Aesthetic</span>
                <select
                  className={selectClass}
                  value={form.aesthetic}
                  onChange={(e) => onFormChange({ aesthetic: e.target.value })}
                >
                  {OUTFIT_OPTIONS.aesthetic.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="block text-xs font-extrabold uppercase tracking-wider mb-1.5">Clothing Type</span>
                <select
                  className={selectClass}
                  value={form.clothingType}
                  onChange={(e) => onFormChange({ clothingType: e.target.value })}
                >
                  {OUTFIT_OPTIONS.clothingType.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </label>
            </div>

            <div>
              <span id="colorPrefGroupLabel" className="block text-xs font-extrabold uppercase tracking-wider mb-2">
                Color Preference
              </span>
              <div role="group" aria-labelledby="colorPrefGroupLabel" className="flex flex-wrap gap-2">
                {OUTFIT_OPTIONS.colorPref.map((opt) => {
                  const active = form.colorPref === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => onFormChange({ colorPref: opt })}
                      className={`px-3 py-1.5 border-[2.5px] border-ink rounded text-xs sm:text-[13px] font-bold shadow-nb-xs transition-all ${
                        active ? "bg-ink text-pop-yellow shadow-nb-pink" : "bg-cream hover:bg-pop-lime hover:-translate-y-0.5"
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>

            <NbButton type="submit" variant="pink" size="lg" full disabled={isGenerating}>
              <Zap className="w-5 h-5" />
              {isGenerating ? "Generating..." : "GENERATE MY OUTFIT"}
            </NbButton>
          </form>

          {/* Recommendation Card */}
          <div aria-live="polite">
            {isGenerating ? (
              <LoadingOutfitCard />
            ) : (
              <article className="border-[4px] border-ink rounded-lg bg-white shadow-nb-lg overflow-hidden">
                <div className="px-5 py-4 bg-pop-lime border-b-[4px] border-ink flex flex-wrap justify-between items-center gap-3">
                  <div>
                    <Sticker color="black">{outfit.aesthetic} · {outfit.type}</Sticker>
                    <h3 className="mt-2 font-display text-2xl leading-none uppercase">{outfit.title}</h3>
                  </div>
                  <Sticker color="white">{form.occasion}</Sticker>
                </div>

                <div className="grid sm:grid-cols-[220px_1fr] border-b-[3px] border-ink">
                  <div className="relative bg-pop-lavender sm:border-r-[3px] border-b-[3px] sm:border-b-0 border-ink min-h-[285px]">
                    <img
                      src={LOOK_PHOTOS[outfit.photo] || LOOK_PHOTOS.street}
                      alt={`${outfit.title} fashion inspiration`}
                      className="w-full h-full object-cover object-top"
                    />
                    <div
                      className="absolute left-2.5 right-2.5 bottom-2.5 h-7 flex border-[2.5px] border-ink shadow-nb-sm"
                      title={`${palette.primaryName} + ${palette.secondaryName} + ${palette.accentName}`}
                    >
                      <span className="flex-1" style={{ background: palette.primary }} />
                      <span className="flex-1" style={{ background: palette.secondary }} />
                      <span className="flex-1" style={{ background: palette.accent }} />
                    </div>
                  </div>

                  <div className="p-4 sm:p-5 flex flex-col gap-2.5">
                    <div className="p-3 bg-cream border-[2.5px] border-ink rounded shadow-nb-xs">
                      <span className="inline-flex items-center gap-1 px-1.5 py-0.5 bg-pop-yellow border-[1.5px] border-ink font-display text-[10px] uppercase mb-1">
                        <Shirt className="w-3 h-3" /> Topwear
                      </span>
                      <p className="text-[13.5px] font-semibold leading-snug">{outfit.topwear}</p>
                    </div>
                    <div className="p-3 bg-cream border-[2.5px] border-ink rounded shadow-nb-xs">
                      <span className="inline-flex items-center gap-1 px-1.5 py-0.5 bg-pop-sky border-[1.5px] border-ink font-display text-[10px] uppercase mb-1">
                        Bottomwear
                      </span>
                      <p className="text-[13.5px] font-semibold leading-snug">{outfit.bottomwear}</p>
                    </div>
                    <div className="p-3 bg-cream border-[2.5px] border-ink rounded shadow-nb-xs">
                      <span className="inline-flex items-center gap-1 px-1.5 py-0.5 bg-pop-pink border-[1.5px] border-ink font-display text-[10px] uppercase mb-1">
                        <Footprints className="w-3 h-3" /> Footwear
                      </span>
                      <p className="text-[13.5px] font-semibold leading-snug">{outfit.footwear}</p>
                    </div>
                  </div>
                </div>

                <div className="p-5 space-y-4">
                  <p className="text-[14.5px] font-medium leading-relaxed">{outfit.description}</p>

                  <div className="p-3.5 bg-tint-lavender border-[2.5px] border-ink rounded shadow-nb-sm text-[13.5px]">
                    <strong className="inline-flex items-center gap-1.5 mr-1 uppercase text-xs font-extrabold">
                      <Lightbulb className="w-4 h-4" /> Why this outfit works:
                    </strong>
                    {outfit.why}
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {[form.gender, form.season, palette.primaryName, palette.secondaryName].map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 bg-pop-yellow border-2 border-ink rounded text-[11px] font-extrabold uppercase"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2.5 pt-1">
                    <NbButton variant="yellow" size="sm" onClick={onTryAnother}>
                      <RefreshCw className="w-4 h-4" /> Try Another Look
                    </NbButton>
                    <NbButton variant="lavender" size="sm" onClick={onSaveLook}>
                      <Bookmark className="w-4 h-4" /> Save My Look
                    </NbButton>
                    <NbButton variant="white" size="sm" onClick={onJumpToColor}>
                      Match Colors <ArrowRight className="w-4 h-4" />
                    </NbButton>
                  </div>
                </div>
              </article>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
