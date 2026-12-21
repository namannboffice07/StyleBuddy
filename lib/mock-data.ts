import {
  ColorPaletteResult,
  CompleteStyleLook,
  HairstyleRecommendation,
  OutfitRecommendation,
  UserProfile,
} from "./types";

export const MOCK_OUTFITS: OutfitRecommendation[] = [
  {
    id: "outfit-1",
    name: "Casual College Look",
    category: "Unisex / Gender-Neutral",
    occasion: "College",
    fashionStyle: "Casual",
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80",
    colors: ["#FFE600", "#1E293B", "#F8FAFC"],
    colorNames: ["Sunburst Yellow", "Slate Navy", "Crisp White"],
    explanation:
      "Relaxed boxy overshirt layered over a heavyweight cotton tee paired with straight-leg denim creates an effortless campus-ready silhouette.",
    accessories: ["Canvas Tote Bag", "Retro Chunky Sneakers", "Minimalist Watch"],
  },
  {
    id: "outfit-2",
    name: "Smart Formal Look",
    category: "Menswear",
    occasion: "Office",
    fashionStyle: "Formal",
    image:
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=900&q=80",
    colors: ["#1E3A8A", "#E2E8F0", "#0F172A"],
    colorNames: ["Electric Navy", "Ice Grey", "Obsidian"],
    explanation:
      "A tailored unstructured blazer with tapered trousers balances sharp office polish with all-day comfort.",
    accessories: ["Leather Loafers", "Slim Chronograph", "Structured Briefcase"],
  },
  {
    id: "outfit-3",
    name: "Streetwear Look",
    category: "Unisex / Gender-Neutral",
    occasion: "Casual",
    fashionStyle: "Streetwear",
    image:
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80",
    colors: ["#0F0F0F", "#C8A2FF", "#F4F4F5"],
    colorNames: ["Jet Black", "Soft Lavender", "Off-White"],
    explanation:
      "Cropped utility jacket over wide-leg cargo pants with lavender accents delivers a bold, modern street-ready statement.",
    accessories: ["Crossbody Sling", "High-Top Sneakers", "Chunky Silver Chain"],
  },
  {
    id: "outfit-4",
    name: "Traditional Look",
    category: "Womenswear",
    occasion: "Wedding",
    fashionStyle: "Traditional",
    image:
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=80",
    colors: ["#D97706", "#FEF3C7", "#7C2D12"],
    colorNames: ["Marigold Gold", "Warm Cream", "Terracotta"],
    explanation:
      "Rich textured festive attire in warm marigold and cream tones brings timeless elegance to celebrations and family gatherings.",
    accessories: ["Statement Earrings", "Embroidered Clutch", "Block Heels"],
  },
  {
    id: "outfit-5",
    name: "Party Look",
    category: "Womenswear",
    occasion: "Party",
    fashionStyle: "Minimalist",
    image:
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=80",
    colors: ["#3B82F6", "#0F0F0F", "#E0F2FE"],
    colorNames: ["Electric Blue", "Midnight Black", "Sky Tint"],
    explanation:
      "Sleek monochrome tailoring elevated with an electric blue statement layer catches evening light without overcomplicating the look.",
    accessories: ["Metallic Mini Bag", "Strappy Heels", "Sculptural Rings"],
  },
  {
    id: "outfit-6",
    name: "Minimalist Studio Look",
    category: "Unisex / Gender-Neutral",
    occasion: "Office",
    fashionStyle: "Minimalist",
    image:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=900&q=80",
    colors: ["#D6D3D1", "#292524", "#FFFDF5"],
    colorNames: ["Warm Stone", "Espresso", "Cream"],
    explanation:
      "Clean-lined knitwear with pleated relaxed trousers creates a calm, architectural aesthetic ideal for creative studios.",
    accessories: ["Leather Belt", "Minimalist Sneakers", "Tortoiseshell Glasses"],
  },
];

export const MOCK_HAIRSTYLES: HairstyleRecommendation[] = [
  {
    id: "hair-1",
    name: "Textured Curtain Layers",
    image:
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=80",
    description:
      "Soft face-framing layers with natural volume that work effortlessly with both casual and smart-casual outfits.",
    maintenanceLevel: "Low",
    hairLength: "Medium",
    stylingTips: [
      "Apply a dime-sized amount of sea-salt spray on damp hair.",
      "Blow-dry away from the face with a round brush for soft movement.",
      "Finish with light matte cream to tame flyaways.",
    ],
  },
  {
    id: "hair-2",
    name: "Modern Tapered Crop",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=80",
    description:
      "Clean tapered sides with textured length on top for a sharp, contemporary silhouette.",
    maintenanceLevel: "Medium",
    hairLength: "Short",
    stylingTips: [
      "Work a pea-sized matte clay through dry hair.",
      "Use fingers to lift the front for natural texture.",
      "Trim sides every 3–4 weeks to keep the taper crisp.",
    ],
  },
  {
    id: "hair-3",
    name: "Sleek Low Bun with Face Tendrils",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=80",
    description:
      "Polished low bun paired with loose front strands—ideal for formal events, office days, and evening parties.",
    maintenanceLevel: "Low",
    hairLength: "Long",
    stylingTips: [
      "Part hair cleanly down the middle or slightly off-center.",
      "Smooth crown with a boar-bristle brush and light serum.",
      "Leave two thin front strands loose to soften the frame.",
    ],
  },
  {
    id: "hair-4",
    name: "Voluminous Natural Curls",
    image:
      "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=900&q=80",
    description:
      "Defined, bouncy curls with rounded shape that bring energy and personality to streetwear and minimalist looks.",
    maintenanceLevel: "Medium",
    hairLength: "Any",
    stylingTips: [
      "Scrunch leave-in conditioner into soaking-wet hair.",
      "Diffuse on low heat to lock in volume without frizz.",
      "Refresh day-two curls with a light water-and-oil mist.",
    ],
  },
];

export const DEFAULT_COLOR_PALETTE: ColorPaletteResult = {
  recommendedColors: [
    {
      name: "Electric Cobalt",
      hex: "#3B82F6",
      role: "Primary",
      note: "Crisp statement tone that pairs effortlessly with neutrals.",
    },
    {
      name: "Warm Cream",
      hex: "#FFFDF5",
      role: "Secondary",
      note: "Softens high-contrast outfits and brightens layered looks.",
    },
    {
      name: "Obsidian Black",
      hex: "#0F0F0F",
      role: "Secondary",
      note: "Anchors footwear, outerwear, and tailored silhouettes.",
    },
    {
      name: "Sunburst Yellow",
      hex: "#FFE600",
      role: "Accent",
      note: "Playful pop for accessories, knitwear, or graphic tees.",
    },
  ],
  combinations: [
    {
      title: "High-Contrast Studio",
      colors: ["#0F0F0F", "#FFFDF5", "#FFE600"],
      description: "Black trousers + cream shirt + yellow sneaker or tote accent.",
    },
    {
      title: "Cool Urban Layering",
      colors: ["#3B82F6", "#E2E8F0", "#1E293B"],
      description: "Cobalt overshirt + ice-grey tee + dark slate denim.",
    },
    {
      title: "Soft Neo-Street",
      colors: ["#C8A2FF", "#0F0F0F", "#F8FAFC"],
      description: "Lavender hoodie + black cargo pants + white trainers.",
    },
  ],
  experimentColors: [
    {
      name: "Soft Lavender",
      hex: "#C8A2FF",
      role: "Experiment",
      note: "Fresh pastel accent for streetwear and casual layering.",
    },
    {
      name: "Mint Sage",
      hex: "#86EFAC",
      role: "Experiment",
      note: "Unexpected spring-ready pop for shirts or caps.",
    },
    {
      name: "Coral Punch",
      hex: "#FF6B6B",
      role: "Experiment",
      note: "Energetic warm accent for evening or weekend looks.",
    },
  ],
};

export const DEFAULT_COMPLETE_LOOK: CompleteStyleLook = {
  id: "look-1",
  title: "Signature Neo-Casual Edit",
  topwear: "Boxy Cream Heavyweight Overshirt over Crisp White Tee",
  bottomwear: "Relaxed Straight-Leg Dark Indigo Denim",
  footwear: "Retro Low-Top Leather Sneakers in White & Cobalt",
  accessories: "Minimalist Silver Watch + Structured Canvas Tote",
  hairstyle: "Textured Curtain Layers with Natural Volume",
  outerwear: "Optional Cropped Electric-Blue Utility Jacket",
  palette: ["#FFFDF5", "#1E3A8A", "#3B82F6", "#0F0F0F"],
};

export const DEFAULT_USER_PROFILE: UserProfile = {
  name: "Alex Rivera",
  email: "alex.rivera@stylemate.ai",
  handle: "@alexstyles",
  bio: "Exploring Neo-Brutalist streetwear, clean minimalist tailoring, and bold color blocking.",
  preferredCategory: "Unisex / Gender-Neutral",
  favoriteOccasion: "Casual",
  avatarUrl:
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
};

export const COLOR_OPTIONS = [
  { name: "Yellow", hex: "#FFE600" },
  { name: "Lavender", hex: "#C8A2FF" },
  { name: "Electric Blue", hex: "#3B82F6" },
  { name: "Black", hex: "#0F0F0F" },
  { name: "Cream", hex: "#FFFDF5" },
  { name: "Mint", hex: "#86EFAC" },
  { name: "Coral", hex: "#FF6B6B" },
];
