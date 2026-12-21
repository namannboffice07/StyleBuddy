import {
  DEFAULT_COLOR_PALETTE,
  DEFAULT_COMPLETE_LOOK,
  MOCK_HAIRSTYLES,
  MOCK_OUTFITS,
} from "./mock-data";
import { StyleAnalysisResult, StylePreferences } from "./types";
import { generateId } from "./utils";

/**
 * Frontend AI Style Analysis Service
 * -----------------------------------
 * Clearly separated from UI components so a real vision/styling AI API
 * (e.g., POST /api/analyze-style) can replace this mock implementation
 * without modifying any page or component code.
 */
export async function analyzeStyleFromPhoto(
  photoUrl: string,
  preferences: StylePreferences
): Promise<StyleAnalysisResult> {
  // Simulate realistic network + model inference latency
  await new Promise((resolve) => setTimeout(resolve, 1600));

  // Prioritize outfits matching user's selected preferences, then fill up to 5-6 cards
  const scoredOutfits = [...MOCK_OUTFITS].sort((a, b) => {
    let scoreA = 0;
    let scoreB = 0;

    if (preferences.category === "All" || a.category === preferences.category) scoreA += 3;
    if (preferences.category === "All" || b.category === preferences.category) scoreB += 3;

    if (a.occasion === preferences.occasion) scoreA += 2;
    if (b.occasion === preferences.occasion) scoreB += 2;

    if (a.fashionStyle === preferences.fashionStyle) scoreA += 2;
    if (b.fashionStyle === preferences.fashionStyle) scoreB += 2;

    return scoreB - scoreA;
  });

  const topOutfit = scoredOutfits[0] ?? MOCK_OUTFITS[0];

  return {
    id: generateId("analysis"),
    createdAt: new Date().toISOString(),
    photoUrl,
    preferences,
    outfits: scoredOutfits.slice(0, 6),
    hairstyles: MOCK_HAIRSTYLES,
    colorPalette: DEFAULT_COLOR_PALETTE,
    completeLook: {
      ...DEFAULT_COMPLETE_LOOK,
      id: generateId("look"),
      title: `${preferences.fashionStyle} ${preferences.occasion} Edit`,
      topwear: topOutfit.explanation.split(" paired ")[0] || DEFAULT_COMPLETE_LOOK.topwear,
      accessories: topOutfit.accessories.join(" + "),
      palette: topOutfit.colors,
    },
  };
}
