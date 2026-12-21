import React, { useEffect, useMemo, useRef, useState } from "react";
import Navbar from "./components/Navbar.jsx";
import HeroSection from "./components/HeroSection.jsx";
import OutfitStudio from "./components/OutfitStudio.jsx";
import ColorMatcher from "./components/ColorMatcher.jsx";
import HairstyleGuide from "./components/HairstyleGuide.jsx";
import AccessoriesSection from "./components/AccessoriesSection.jsx";
import CompleteLookSection from "./components/CompleteLookSection.jsx";
import SavedLooksSection from "./components/SavedLooksSection.jsx";
import Footer from "./components/Footer.jsx";
import { Toast } from "./components/UI.jsx";
import {
  ACCESSORIES,
  HAIRSTYLES,
  LOOK_PHOTOS,
  OUTFITS,
  PALETTES_BY_PREF
} from "./data/mockData.js";

const STORAGE_KEY = "style_buddy_react_v3";

const DEFAULT_STATE = {
  form: {
    gender: "Unisex",
    occasion: "Casual",
    season: "Spring",
    aesthetic: "Streetwear",
    clothingType: "Western",
    colorPref: "Bright"
  },
  currentOutfitId: "out-sw-1",
  currentPalette: PALETTES_BY_PREF.Bright[0],
  primaryColor: "#111111",
  selectedHairId: "hair-textured-crop",
  selectedAccessoryIds: ["acc-watch-1", "acc-shades-1"],
  savedLooks: []
};

function loadInitialState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_STATE,
      ...parsed,
      form: { ...DEFAULT_STATE.form, ...(parsed.form || {}) },
      selectedAccessoryIds: Array.isArray(parsed.selectedAccessoryIds)
        ? parsed.selectedAccessoryIds
        : DEFAULT_STATE.selectedAccessoryIds,
      savedLooks: Array.isArray(parsed.savedLooks) ? parsed.savedLooks : []
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export default function App() {
  const [state, setState] = useState(loadInitialState);
  const [isGenerating, setIsGenerating] = useState(false);
  const [toastMsg, setToastMsg] = useState("");
  const toastTimer = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota limits
    }
  }, [state]);

  const showToast = (msg) => {
    setToastMsg(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastMsg(""), 2600);
  };

  const copyText = async (text, label) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast(label || `Copied ${text}`);
    } catch {
      showToast(label || `Ready: ${text}`);
    }
  };

  const currentOutfit = useMemo(
    () => OUTFITS.find((o) => o.id === state.currentOutfitId) || OUTFITS[0],
    [state.currentOutfitId]
  );

  const selectedHair = useMemo(
    () => HAIRSTYLES.find((h) => h.id === state.selectedHairId) || null,
    [state.selectedHairId]
  );

  const selectedAccessories = useMemo(
    () =>
      state.selectedAccessoryIds
        .map((id) => ACCESSORIES.find((a) => a.id === id))
        .filter(Boolean),
    [state.selectedAccessoryIds]
  );

  const pickBestOutfit = (excludeId) => {
    const { gender, occasion, season, aesthetic, clothingType, colorPref } = state.form;
    const scored = OUTFITS.map((o) => {
      let score = 0;
      if (o.genders.includes(gender)) score += 3;
      if (o.occasions.includes(occasion)) score += 5;
      if (o.seasons.includes(season)) score += 2;
      if (o.aesthetic === aesthetic) score += 7;
      if (clothingType === "No Preference" || o.type === clothingType) score += 5;
      if (colorPref === "No Preference" || o.bestColorMood === colorPref) score += 3;
      if (excludeId && o.id === excludeId) score -= 25;
      return { outfit: o, score };
    }).sort((a, b) => b.score - a.score);

    const pool = scored.slice(0, Math.min(4, scored.length));
    const chosen = pool[Math.floor(Math.random() * pool.length)].outfit;

    const moodKey = colorPref === "No Preference" ? chosen.bestColorMood : colorPref;
    const palPool = PALETTES_BY_PREF[moodKey] || PALETTES_BY_PREF.Neutral;
    const palette = palPool[Math.floor(Math.random() * palPool.length)];

    return { chosen, palette };
  };

  const triggerGenerate = (excludeId = null, toast = "Fresh outfit generated!") => {
    setIsGenerating(true);
    setTimeout(() => {
      const { chosen, palette } = pickBestOutfit(excludeId);
      setState((prev) => ({
        ...prev,
        currentOutfitId: chosen.id,
        currentPalette: palette,
        primaryColor: palette.primary
      }));
      setIsGenerating(false);
      showToast(toast);
    }, 520);
  };

  const handleSaveLook = () => {
    const entry = {
      id: `save-${Date.now()}`,
      outfitId: currentOutfit.id,
      title: currentOutfit.title,
      aesthetic: currentOutfit.aesthetic,
      photo: LOOK_PHOTOS[currentOutfit.photo] || LOOK_PHOTOS.street,
      occasion: state.form.occasion,
      primaryColor: state.primaryColor,
      palette: state.currentPalette,
      hairId: state.selectedHairId,
      hair: selectedHair ? selectedHair.name : "—",
      accessoryIds: [...state.selectedAccessoryIds],
      accessories: selectedAccessories.slice(0, 4).map((a) => a.name).join(", "),
      meta: `${currentOutfit.aesthetic} · ${state.form.occasion}`
    };

    setState((prev) => {
      const filtered = prev.savedLooks.filter(
        (l) =>
          !(
            l.outfitId === entry.outfitId &&
            l.primaryColor === entry.primaryColor &&
            l.hairId === entry.hairId
          )
      );
      return { ...prev, savedLooks: [entry, ...filtered] };
    });
    showToast(`Saved "${currentOutfit.title}" to your closet!`);
  };

  const handleLoadLook = (look) => {
    setState((prev) => ({
      ...prev,
      currentOutfitId: look.outfitId || prev.currentOutfitId,
      primaryColor: look.primaryColor || prev.primaryColor,
      currentPalette: look.palette || prev.currentPalette,
      selectedHairId: look.hairId || prev.selectedHairId,
      selectedAccessoryIds: Array.isArray(look.accessoryIds)
        ? look.accessoryIds
        : prev.selectedAccessoryIds,
      form: look.occasion ? { ...prev.form, occasion: look.occasion } : prev.form
    }));
    document.getElementById("complete-look")?.scrollIntoView({ behavior: "smooth" });
    showToast(`Loaded "${look.title}"!`);
  };

  const handleDeleteLook = (id) => {
    setState((prev) => ({ ...prev, savedLooks: prev.savedLooks.filter((l) => l.id !== id) }));
    showToast("Removed saved look");
  };

  const handleClearSaved = () => {
    setState((prev) => ({ ...prev, savedLooks: [] }));
    showToast("Cleared all saved looks");
  };

  const handleCopyAllSaved = () => {
    const txt = state.savedLooks
      .map((l) => `• ${l.title} (${l.meta}, ${l.primaryColor}) | Hair: ${l.hair} | Acc: ${l.accessories || "None"}`)
      .join("\n");
    copyText(`STYLE BUDDY — SAVED LOOKS\n${txt}`, "Copied all saved looks!");
  };

  return (
    <div className="min-h-screen bg-cream text-ink font-sans">
      <a
        href="#outfit-studio"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-pop-yellow focus:border-[3px] focus:border-ink focus:font-bold"
      >
        Skip to main content
      </a>

      <Navbar savedCount={state.savedLooks.length} />

      <main>
        <HeroSection />

        <OutfitStudio
          form={state.form}
          onFormChange={(patch) =>
            setState((prev) => ({ ...prev, form: { ...prev.form, ...patch } }))
          }
          onGenerate={() => triggerGenerate(null, "Fresh outfit generated!")}
          onTryAnother={() => triggerGenerate(currentOutfit.id, "Swapped to a new combo!")}
          onSaveLook={handleSaveLook}
          onJumpToColor={() =>
            document.getElementById("color-matcher")?.scrollIntoView({ behavior: "smooth" })
          }
          outfit={currentOutfit}
          palette={state.currentPalette || PALETTES_BY_PREF.Bright[0]}
          isGenerating={isGenerating}
        />

        <ColorMatcher
          primaryColor={state.primaryColor}
          onPrimaryColorChange={(hex) =>
            setState((prev) => ({ ...prev, primaryColor: hex }))
          }
          onCopyHex={copyText}
          onToast={showToast}
        />

        <HairstyleGuide
          currentAesthetic={currentOutfit.aesthetic}
          selectedHairId={state.selectedHairId}
          onSelectHair={(h) => {
            setState((prev) => ({ ...prev, selectedHairId: h.id }));
            showToast(`Selected hairstyle: ${h.name}`);
          }}
        />

        <AccessoriesSection
          selectedAccessoryIds={state.selectedAccessoryIds}
          onToggleAccessory={(item) => {
            setState((prev) => {
              const exists = prev.selectedAccessoryIds.includes(item.id);
              const next = exists
                ? prev.selectedAccessoryIds.filter((id) => id !== item.id)
                : [...prev.selectedAccessoryIds, item.id];
              return { ...prev, selectedAccessoryIds: next };
            });
            showToast(
              state.selectedAccessoryIds.includes(item.id)
                ? `Removed ${item.name}`
                : `Added ${item.name}!`
            );
          }}
          outfitTitle={currentOutfit.title}
          hairName={selectedHair ? selectedHair.name : "None"}
          onCompleteLook={() =>
            document.getElementById("complete-look")?.scrollIntoView({ behavior: "smooth" })
          }
        />

        <CompleteLookSection
          outfit={currentOutfit}
          form={state.form}
          palette={state.currentPalette || PALETTES_BY_PREF.Bright[0]}
          primaryColor={state.primaryColor}
          hair={selectedHair}
          accessories={selectedAccessories}
          onCopyHex={copyText}
          onSaveLook={handleSaveLook}
          onGenerateNew={() => {
            triggerGenerate(currentOutfit.id, "Generated a brand-new complete look!");
          }}
          isGenerating={isGenerating}
        />

        <SavedLooksSection
          savedLooks={state.savedLooks}
          onLoadLook={handleLoadLook}
          onDeleteLook={handleDeleteLook}
          onClearAll={handleClearSaved}
          onCopyAll={handleCopyAllSaved}
        />
      </main>

      <Footer />
      <Toast message={toastMsg} />
    </div>
  );
}
