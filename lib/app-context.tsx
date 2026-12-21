"use client";

import React, { createContext, useCallback, useContext, useState } from "react";
import {
  DEFAULT_COLOR_PALETTE,
  DEFAULT_COMPLETE_LOOK,
  DEFAULT_USER_PROFILE,
  MOCK_HAIRSTYLES,
  MOCK_OUTFITS,
} from "./mock-data";
import {
  CompleteStyleLook,
  HairstyleRecommendation,
  OutfitRecommendation,
  StyleAnalysisResult,
  ToastMessage,
  UploadedPhotoHistory,
  UserProfile,
} from "./types";
import { generateId } from "./utils";

interface AppContextValue {
  savedOutfits: OutfitRecommendation[];
  savedHairstyles: HairstyleRecommendation[];
  savedLooks: CompleteStyleLook[];
  photoHistory: UploadedPhotoHistory[];
  latestAnalysis: StyleAnalysisResult;
  userProfile: UserProfile;
  toasts: ToastMessage[];
  toggleSaveOutfit: (outfit: OutfitRecommendation) => void;
  toggleSaveHairstyle: (hairstyle: HairstyleRecommendation) => void;
  saveCompleteLook: (look: CompleteStyleLook) => void;
  isOutfitSaved: (id: string) => boolean;
  isHairstyleSaved: (id: string) => boolean;
  setAnalysisResult: (result: StyleAnalysisResult, fileName?: string) => void;
  updateProfile: (profile: UserProfile) => void;
  addToast: (toast: Omit<ToastMessage, "id">) => void;
  dismissToast: (id: string) => void;
}

const DEFAULT_ANALYSIS: StyleAnalysisResult = {
  id: "demo-analysis",
  createdAt: new Date().toISOString(),
  photoUrl:
    "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80",
  preferences: {
    category: "Unisex / Gender-Neutral",
    occasion: "Casual",
    fashionStyle: "Streetwear",
    preferredColors: ["Yellow", "Electric Blue"],
  },
  outfits: MOCK_OUTFITS,
  hairstyles: MOCK_HAIRSTYLES,
  colorPalette: DEFAULT_COLOR_PALETTE,
  completeLook: DEFAULT_COMPLETE_LOOK,
};

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [savedOutfits, setSavedOutfits] = useState<OutfitRecommendation[]>([
    MOCK_OUTFITS[0],
    MOCK_OUTFITS[2],
  ]);
  const [savedHairstyles, setSavedHairstyles] = useState<HairstyleRecommendation[]>([
    MOCK_HAIRSTYLES[0],
  ]);
  const [savedLooks, setSavedLooks] = useState<CompleteStyleLook[]>([
    DEFAULT_COMPLETE_LOOK,
  ]);
  const [photoHistory, setPhotoHistory] = useState<UploadedPhotoHistory[]>([
    {
      id: "hist-1",
      url: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80",
      fileName: "studio-portrait.jpg",
      uploadedAt: "2 days ago",
      occasion: "Casual",
      fashionStyle: "Streetwear",
    },
    {
      id: "hist-2",
      url: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=600&q=80",
      fileName: "office-look-test.png",
      uploadedAt: "5 days ago",
      occasion: "Office",
      fashionStyle: "Formal",
    },
  ]);
  const [latestAnalysis, setLatestAnalysis] =
    useState<StyleAnalysisResult>(DEFAULT_ANALYSIS);
  const [userProfile, setUserProfile] =
    useState<UserProfile>(DEFAULT_USER_PROFILE);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback(
    (toast: Omit<ToastMessage, "id">) => {
      const id = generateId("toast");
      setToasts((prev) => [...prev, { ...toast, id }]);
      setTimeout(() => {
        dismissToast(id);
      }, 3500);
    },
    [dismissToast]
  );

  const toggleSaveOutfit = useCallback(
    (outfit: OutfitRecommendation) => {
      setSavedOutfits((prev) => {
        const exists = prev.some((item) => item.id === outfit.id);
        if (exists) {
          addToast({
            title: "Removed from Saved Outfits",
            description: outfit.name,
            type: "info",
          });
          return prev.filter((item) => item.id !== outfit.id);
        }
        addToast({
          title: "Outfit Saved!",
          description: `${outfit.name} added to your wardrobe.`,
          type: "success",
        });
        return [outfit, ...prev];
      });
    },
    [addToast]
  );

  const toggleSaveHairstyle = useCallback(
    (hairstyle: HairstyleRecommendation) => {
      setSavedHairstyles((prev) => {
        const exists = prev.some((item) => item.id === hairstyle.id);
        if (exists) {
          addToast({
            title: "Removed from Saved Hairstyles",
            description: hairstyle.name,
            type: "info",
          });
          return prev.filter((item) => item.id !== hairstyle.id);
        }
        addToast({
          title: "Hairstyle Saved!",
          description: `${hairstyle.name} added to your lookbook.`,
          type: "success",
        });
        return [hairstyle, ...prev];
      });
    },
    [addToast]
  );

  const saveCompleteLook = useCallback(
    (look: CompleteStyleLook) => {
      setSavedLooks((prev) => {
        if (prev.some((l) => l.id === look.id)) {
          addToast({
            title: "Look Already Saved",
            description: look.title,
            type: "info",
          });
          return prev;
        }
        addToast({
          title: "Complete Look Saved!",
          description: `${look.title} is now in your Saved Styles.`,
          type: "success",
        });
        return [look, ...prev];
      });
    },
    [addToast]
  );

  const isOutfitSaved = useCallback(
    (id: string) => savedOutfits.some((o) => o.id === id),
    [savedOutfits]
  );

  const isHairstyleSaved = useCallback(
    (id: string) => savedHairstyles.some((h) => h.id === id),
    [savedHairstyles]
  );

  const setAnalysisResult = useCallback(
    (result: StyleAnalysisResult, fileName = "uploaded-photo.jpg") => {
      setLatestAnalysis(result);
      setPhotoHistory((prev) => [
        {
          id: result.id,
          url: result.photoUrl,
          fileName,
          uploadedAt: "Just now",
          occasion: result.preferences.occasion,
          fashionStyle: result.preferences.fashionStyle,
        },
        ...prev,
      ]);
    },
    []
  );

  const updateProfile = useCallback(
    (profile: UserProfile) => {
      setUserProfile(profile);
      addToast({
        title: "Profile Updated",
        description: "Your style preferences have been saved.",
        type: "success",
      });
    },
    [addToast]
  );

  return (
    <AppContext.Provider
      value={{
        savedOutfits,
        savedHairstyles,
        savedLooks,
        photoHistory,
        latestAnalysis,
        userProfile,
        toasts,
        toggleSaveOutfit,
        toggleSaveHairstyle,
        saveCompleteLook,
        isOutfitSaved,
        isHairstyleSaved,
        setAnalysisResult,
        updateProfile,
        addToast,
        dismissToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return ctx;
}
