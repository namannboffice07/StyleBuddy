/* Pure JS Color Theory Math Helpers — Zero API */

export function normalizeHex(val) {
  const clean = String(val || "").trim().toUpperCase();
  if (/^#[0-9A-F]{6}$/.test(clean)) return clean;
  if (/^[0-9A-F]{6}$/.test(clean)) return `#${clean}`;
  if (/^#[0-9A-F]{3}$/.test(clean)) {
    return `#${clean[1]}${clean[1]}${clean[2]}${clean[2]}${clean[3]}${clean[3]}`;
  }
  return null;
}

export function hexToHsl(hex) {
  const full = (normalizeHex(hex) || "#111111").replace("#", "");
  const num = parseInt(full, 16);
  const r = ((num >> 16) & 255) / 255;
  const g = ((num >> 8) & 255) / 255;
  const b = (num & 255) / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r:
        h = (g - b) / d + (g < b ? 6 : 0);
        break;
      case g:
        h = (b - r) / d + 2;
        break;
      default:
        h = (r - g) / d + 4;
        break;
    }
    h /= 6;
  }
  return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
}

export function hslToHex(h, s, l) {
  const hn = ((h % 360) + 360) % 360;
  const sn = Math.max(0, Math.min(100, s)) / 100;
  const ln = Math.max(0, Math.min(100, l)) / 100;
  const c = (1 - Math.abs(2 * ln - 1)) * sn;
  const x = c * (1 - Math.abs(((hn / 60) % 2) - 1));
  const m = ln - c / 2;
  let r = 0, g = 0, b = 0;
  if (hn < 60) { r = c; g = x; }
  else if (hn < 120) { r = x; g = c; }
  else if (hn < 180) { g = c; b = x; }
  else if (hn < 240) { g = x; b = c; }
  else if (hn < 300) { r = x; b = c; }
  else { r = c; b = x; }
  const toHex = (v) => Math.round((v + m) * 255).toString(16).padStart(2, "0").toUpperCase();
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

export function nameForHue(h, s, l) {
  const hn = ((h % 360) + 360) % 360;
  if (l < 14) return "Obsidian";
  if (l > 92) return "Ivory";
  if (s < 12) return l < 45 ? "Charcoal" : l < 75 ? "Stone Grey" : "Soft Fog";
  if (hn < 18 || hn >= 345) return l < 40 ? "Burgundy" : "Coral Pop";
  if (hn < 42) return l < 50 ? "Terracotta" : "Warm Sand";
  if (hn < 68) return "Electric Gold";
  if (hn < 155) return l < 42 ? "Emerald" : "Lime Mint";
  if (hn < 210) return "Sky Blue";
  if (hn < 258) return "Cobalt";
  if (hn < 305) return "Lavender";
  return "Hot Pink";
}

export function getClassicPairsForHex(hex) {
  const key = (normalizeHex(hex) || "#111111").toUpperCase();
  const curated = {
    "#111111": [
      { label: "Black + White", colors: [{ name: "Black", hex: "#111111" }, { name: "White", hex: "#FFFFFF" }], note: "Timeless razor-sharp contrast." },
      { label: "Black + Beige", colors: [{ name: "Black", hex: "#111111" }, { name: "Beige", hex: "#D9C3A3" }], note: "Effortless quiet-luxury balance." },
      { label: "Black + Burgundy", colors: [{ name: "Black", hex: "#111111" }, { name: "Burgundy", hex: "#6D1B30" }], note: "Rich, moody evening depth." },
      { label: "Black + Emerald Green", colors: [{ name: "Black", hex: "#111111" }, { name: "Emerald Green", hex: "#127A54" }], note: "Regal high-fashion statement pop." }
    ],
    "#F7F3EA": [
      { label: "Ivory + Camel", colors: [{ name: "Ivory", hex: "#F7F3EA" }, { name: "Camel", hex: "#C19A6B" }], note: "Sunlit Old Money warmth." },
      { label: "Ivory + Navy", colors: [{ name: "Ivory", hex: "#F7F3EA" }, { name: "Navy", hex: "#1D3557" }], note: "Crisp editorial polish." },
      { label: "Ivory + Terracotta", colors: [{ name: "Ivory", hex: "#F7F3EA" }, { name: "Terracotta", hex: "#C8553D" }], note: "Warm Mediterranean glow." },
      { label: "Ivory + Hot Pink", colors: [{ name: "Ivory", hex: "#F7F3EA" }, { name: "Hot Pink", hex: "#FF4FA3" }], note: "Playful youthful spark." }
    ],
    "#FF4FA3": [
      { label: "Hot Pink + Black", colors: [{ name: "Hot Pink", hex: "#FF4FA3" }, { name: "Black", hex: "#111111" }], note: "Iconic Y2K power contrast." },
      { label: "Hot Pink + Electric Yellow", colors: [{ name: "Hot Pink", hex: "#FF4FA3" }, { name: "Electric Yellow", hex: "#FFE600" }], note: "Loud pop-art street energy." },
      { label: "Hot Pink + Denim Blue", colors: [{ name: "Hot Pink", hex: "#FF4FA3" }, { name: "Denim", hex: "#57C7FF" }], note: "Fresh weekend colorblock." },
      { label: "Hot Pink + Warm Cream", colors: [{ name: "Hot Pink", hex: "#FF4FA3" }, { name: "Cream", hex: "#FFFDF5" }], note: "Softens bold pink instantly." }
    ],
    "#1D3557": [
      { label: "Navy + Crisp White", colors: [{ name: "Navy", hex: "#1D3557" }, { name: "White", hex: "#FFFFFF" }], note: "Clean Riviera classic." },
      { label: "Navy + Warm Beige", colors: [{ name: "Navy", hex: "#1D3557" }, { name: "Beige", hex: "#D9C3A3" }], note: "Boardroom to brunch staple." },
      { label: "Navy + Terracotta", colors: [{ name: "Navy", hex: "#1D3557" }, { name: "Terracotta", hex: "#C8553D" }], note: "Unexpected warm-cool balance." },
      { label: "Navy + Lime Pop", colors: [{ name: "Navy", hex: "#1D3557" }, { name: "Lime", hex: "#B8FF4A" }], note: "Modern sporty accent." }
    ]
  };
  return curated[key] || null;
}

export function buildTheoryPalettes(hex) {
  const clean = normalizeHex(hex) || "#111111";
  const { h, s, l } = hexToHsl(clean);
  const isNeutral = s < 14 || l < 12 || l > 90;

  return [
    {
      title: "Complementary",
      tag: "HIGH HARMONY",
      bg: "#FFE600",
      swatches: isNeutral
        ? [
            { name: "Primary", hex: clean },
            { name: "Burgundy", hex: "#6D1B30" },
            { name: "Emerald", hex: "#127A54" },
            { name: "Warm Cream", hex: "#FFF5E1" }
          ]
        : [
            { name: "Primary", hex: clean },
            { name: nameForHue(h + 180, s, l), hex: hslToHex(h + 180, Math.max(55, s), Math.max(36, Math.min(68, l))) },
            { name: "Soft Tint", hex: hslToHex(h + 180, Math.max(35, s - 18), 82) },
            { name: "Deep Anchor", hex: hslToHex(h, Math.min(75, s + 8), 22) }
          ]
    },
    {
      title: "Analogous",
      tag: "SMOOTH FLOW",
      bg: "#C9A7FF",
      swatches: isNeutral
        ? [
            { name: "Primary", hex: clean },
            { name: "Warm Stone", hex: "#B9AEA2" },
            { name: "Espresso", hex: "#3D2E27" },
            { name: "Sandstone", hex: "#E6DCCB" }
          ]
        : [
            { name: "Primary", hex: clean },
            { name: nameForHue(h + 30, s, l), hex: hslToHex(h + 30, Math.max(48, s), Math.max(34, Math.min(72, l))) },
            { name: nameForHue(h - 30, s, l), hex: hslToHex(h - 30, Math.max(48, s), Math.max(34, Math.min(72, l))) },
            { name: "Light Wash", hex: hslToHex(h + 15, 42, 86) }
          ]
    },
    {
      title: "Neutral Combos",
      tag: "EFFORTLESS",
      bg: "#B8FF4A",
      swatches: [
        { name: "Primary", hex: clean },
        { name: "Crisp White", hex: "#FFFFFF" },
        { name: "Warm Beige", hex: "#D9C3A3" },
        { name: "Jet Black", hex: "#111111" }
      ]
    },
    {
      title: "Bold Contrast",
      tag: "STATEMENT",
      bg: "#FF4FA3",
      swatches: isNeutral
        ? [
            { name: "Primary", hex: clean },
            { name: "Hot Pink", hex: "#FF4FA3" },
            { name: "Electric Gold", hex: "#FFE600" },
            { name: "Sky Blue", hex: "#57C7FF" }
          ]
        : [
            { name: "Primary", hex: clean },
            { name: nameForHue(h + 120, 88, 56), hex: hslToHex(h + 120, 88, 56) },
            { name: nameForHue(h + 240, 82, 54), hex: hslToHex(h + 240, 82, 54) },
            { name: "Ink Anchor", hex: "#111111" }
          ]
    }
  ];
}
