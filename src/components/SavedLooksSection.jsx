import React from "react";
import { Bookmark, Copy, ExternalLink, Trash2 } from "./Icons.jsx";
import { NbButton, SectionHeader, Sticker } from "./UI.jsx";

export default function SavedLooksSection({
  savedLooks,
  onLoadLook,
  onDeleteLook,
  onClearAll,
  onCopyAll
}) {
  return (
    <section id="saved-looks" className="py-16 lg:py-20 bg-cream border-b-[4px] border-ink">
      <div className="max-w-[1280px] mx-auto px-5">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <SectionHeader
            badge="WARDROBE VAULT"
            badgeColor="lavender"
            title="SAVED LOOKS"
            lead="Revisit your bookmarked outfits stored safely in your browser's localStorage. Load any look straight back into the studio."
          />
          {savedLooks.length > 0 && (
            <div className="flex flex-wrap gap-2.5 shrink-0 mb-9">
              <NbButton variant="sky" size="sm" onClick={onCopyAll}>
                <Copy className="w-4 h-4" /> Copy All
              </NbButton>
              <NbButton variant="white" size="sm" onClick={onClearAll}>
                <Trash2 className="w-4 h-4" /> Clear All
              </NbButton>
            </div>
          )}
        </div>

        {savedLooks.length === 0 ? (
          <div className="border-[4px] border-ink rounded-lg bg-tint-yellow shadow-nb-lg p-10 text-center space-y-3">
            <Bookmark className="w-10 h-10 mx-auto" />
            <h3 className="font-display text-2xl uppercase">Your Closet Is Empty!</h3>
            <p className="max-w-md mx-auto text-sm font-medium">
              Click <strong>Save My Look</strong> inside the Outfit Studio or My Complete Look section to pin favorite outfits right here.
            </p>
            <div className="pt-2">
              <a
                href="#outfit-studio"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-pop-pink text-ink border-[3px] border-ink rounded shadow-nb font-bold text-sm uppercase hover:-translate-y-0.5 hover:shadow-nb-lg transition-all"
              >
                Create Your First Look
              </a>
            </div>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {savedLooks.map((look) => (
              <article
                key={look.id}
                className="border-[4px] border-ink rounded-lg bg-white shadow-nb overflow-hidden flex flex-col transition-all hover:-translate-y-0.5 hover:shadow-nb-lg"
              >
                <div className="flex gap-3.5 p-4 border-b-[3px] border-ink bg-tint-lavender">
                  <img
                    src={look.photo}
                    alt={look.title}
                    className="w-20 h-24 object-cover object-top border-[2.5px] border-ink rounded shrink-0"
                  />
                  <div className="min-w-0 flex-1 space-y-1">
                    <Sticker color="black" className="text-[9.5px] px-2 py-0.5">
                      {look.aesthetic || "SAVED"}
                    </Sticker>
                    <h3 className="font-display text-base uppercase leading-tight truncate">{look.title}</h3>
                    <p className="text-xs font-semibold text-neutral-700">{look.meta}</p>
                    <div className="flex items-center gap-1 pt-0.5">
                      <span
                        className="w-4 h-4 border-2 border-ink rounded-sm"
                        style={{ background: look.primaryColor || "#111111" }}
                        title={look.primaryColor}
                      />
                      <span className="font-mono text-[11px] font-bold">{look.primaryColor}</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 flex-1 space-y-1.5 text-xs font-medium">
                  <p><strong>Hairstyle:</strong> {look.hair || "—"}</p>
                  <p><strong>Accessories:</strong> {look.accessories || "None selected"}</p>
                </div>

                <div className="p-3 pt-0 flex gap-2">
                  <NbButton variant="lime" size="sm" full onClick={() => onLoadLook(look)}>
                    <ExternalLink className="w-3.5 h-3.5" /> Load Look
                  </NbButton>
                  <NbButton
                    variant="pink"
                    size="sm"
                    aria-label={`Delete ${look.title}`}
                    onClick={() => onDeleteLook(look.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </NbButton>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
