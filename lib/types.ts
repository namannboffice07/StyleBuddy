export type ClothingCategory =
  | "All"
  | "Menswear"
  | "Womenswear"
  | "Unisex / Gender-Neutral";

export type Occasion = "Casual" | "College" | "Office" | "Party" | "Wedding";

export type FashionPreference =
  | "Casual"
  | "Formal"
  | "Streetwear"
  | "Traditional"
  | "Minimalist";

export interface StylePreferences {
  category: ClothingCategory;
  occasion: Occasion;
  fashionStyle: FashionPreference;
  preferredColors: string[];
}

export interface OutfitRecommendation {
  id: string;
  name: string;
  category: Exclude<ClothingCategory, "All">;
  occasion: Occasion;
  fashionStyle: FashionPreference;
  image: string;
  colors: string[];
  colorNames: string[];
  explanation: string;
  accessories: string[];
}

export interface HairstyleRecommendation {
  id: string;
  name: string;
  image: string;
  description: string;
  maintenanceLevel: "Low" | "Medium" | "High";
  hairLength: "Short" | "Medium" | "Long" | "Any";
  stylingTips: string[];
}

export interface ColorSwatch {
  name: string;
  hex: string;
  role: "Primary" | "Secondary" | "Accent" | "Experiment";
  note: string;
}

export interface ColorPaletteResult {
  recommendedColors: ColorSwatch[];
  combinations: {
    title: string;
    colors: string[];
    description: string;
  }[];
  experimentColors: ColorSwatch[];
}

export interface CompleteStyleLook {
  id: string;
  title: string;
  topwear: string;
  bottomwear: string;
  footwear: string;
  accessories: string;
  hairstyle: string;
  outerwear?: string;
  palette: string[];
}

export interface StyleAnalysisResult {
  id: string;
  createdAt: string;
  photoUrl: string;
  preferences: StylePreferences;
  outfits: OutfitRecommendation[];
  hairstyles: HairstyleRecommendation[];
  colorPalette: ColorPaletteResult;
  completeLook: CompleteStyleLook;
}

export interface UploadedPhotoHistory {
  id: string;
  url: string;
  fileName: string;
  uploadedAt: string;
  occasion: Occasion;
  fashionStyle: FashionPreference;
}

export interface UserProfile {
  name: string;
  email: string;
  handle: string;
  bio: string;
  preferredCategory: ClothingCategory;
  favoriteOccasion: Occasion;
  avatarUrl: string;
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  type: "success" | "info" | "error";
}
