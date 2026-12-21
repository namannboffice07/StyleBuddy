import React, { useState, useRef } from 'react';
import { Upload, Camera, Palette, Sparkles, Check, RefreshCw, Info } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useStyle } from '../context/StyleContext';
import PageHeader from '../components/PageHeader';
import ColourPalette from '../components/ColourPalette';

const SKIN_TONES = [
  { id: 'Fair', label: 'Fair', hex: '#FDE7D6' },
  { id: 'Light', label: 'Light', hex: '#F3CFAF' },
  { id: 'Medium', label: 'Medium', hex: '#D9A077' },
  { id: 'Tan', label: 'Tan', hex: '#B87B52' },
  { id: 'Deep', label: 'Deep', hex: '#6F4228' },
];

const UNDERTONE_DATA = {
  Warm: {
    badge: 'bg-[#F59E0B]',
    desc: 'Golden, peachy, or yellow hints under the skin. You shine in earthy, rich, and sunlit tones.',
    palette: [
      { name: 'Terracotta', hex: '#E07A5F' },
      { name: 'Mustard Gold', hex: '#F2CC8F' },
      { name: 'Olive Green', hex: '#81B29A' },
      { name: 'Coral Pink', hex: '#FF789A' },
      { name: 'Warm Cream', hex: '#FFF9EF' },
    ],
    experiment: [
      { name: 'Burnt Orange', hex: '#EA580C' },
      { name: 'Turquoise', hex: '#14B8A6' },
      { name: 'Marigold', hex: '#FBBF24' },
    ],
    lessComplementary: [
      { name: 'Icy Pastel Blue', hex: '#BAE6FD' },
      { name: 'Stark Neon Pink', hex: '#F472B6' },
    ],
    outfits: [
      'Terracotta Linen Blazer + Warm Cream Trousers',
      'Olive Utility Jacket + Gold-Accented Tee',
    ],
  },
  Cool: {
    badge: 'bg-[#A78BFA]',
    desc: 'Rosy, pink, or bluish hints under the skin. Crisp, jewel-toned, and icy shades make you pop.',
    palette: [
      { name: 'Electric Purple', hex: '#A78BFA' },
      { name: 'Cobalt Blue', hex: '#3B82F6' },
      { name: 'Emerald', hex: '#10B981' },
      { name: 'Berry Pink', hex: '#EC4899' },
      { name: 'Crisp White', hex: '#FFFFFF' },
    ],
    experiment: [
      { name: 'Silver Grey', hex: '#94A3B8' },
      { name: 'Icy Lavender', hex: '#DDD6FE' },
      { name: 'Ruby Red', hex: '#E11D48' },
    ],
    lessComplementary: [
      { name: 'Mustard Yellow', hex: '#D97706' },
      { name: 'Warm Rust', hex: '#B45309' },
    ],
    outfits: [
      'Cobalt Tailored Coat + Crisp White Shirt',
      'Electric Lilac Hoodie + Charcoal Wide-Leg Jeans',
    ],
  },
  Neutral: {
    badge: 'bg-[#C4F53B]',
    desc: 'A balanced mix of warm and cool. You can effortlessly pull off both muted pastels and bold brights.',
    palette: [
      { name: 'Lime Pop', hex: '#C4F53B' },
      { name: 'Jade', hex: '#34D399' },
      { name: 'Soft Blush', hex: '#F9A8D4' },
      { name: 'Charcoal', hex: '#374151' },
      { name: 'Ivory', hex: '#FFF9EF' },
    ],
    experiment: [
      { name: 'Teal', hex: '#0D9488' },
      { name: 'Periwinkle', hex: '#818CF8' },
      { name: 'Peach', hex: '#FDBA74' },
    ],
    lessComplementary: [
      { name: 'Overly Neon Yellow', hex: '#FEF08A' },
      { name: 'Muddy Olive', hex: '#4D7C0F' },
    ],
    outfits: [
      'Ivory Monochrome Set + Lime Crossbody Bag',
      'Jade Midi Skirt + Charcoal Knit Top',
    ],
  },
};

const GENERATOR_POOL = [
  { name: 'Electric Lilac', hex: '#A78BFA' },
  { name: 'Acid Lime', hex: '#C4F53B' },
  { name: 'Coral Punch', hex: '#FF789A' },
  { name: 'Cobalt', hex: '#3B82F6' },
  { name: 'Emerald', hex: '#10B981' },
  { name: 'Terracotta', hex: '#E07A5F' },
  { name: 'Warm Cream', hex: '#FFF9EF' },
  { name: 'Ink Black', hex: '#171717' },
  { name: 'Marigold', hex: '#FBBF24' },
];

export default function SkinTonePage() {
  const { profile, updateProfile } = useStyle();
  const [selectedTone, setSelectedTone] = useState(profile.skinTone || 'Medium');
  const [undertone, setUndertone] = useState(profile.undertone || 'Warm');
  const [previewImg, setPreviewImg] = useState(null);
  const [savedMsg, setSavedMsg] = useState(false);
  const [generatedPalette, setGeneratedPalette] = useState(GENERATOR_POOL.slice(0, 5));
  const fileInputRef = useRef(null);

  const currentData = UNDERTONE_DATA[undertone];

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPreviewImg(URL.createObjectURL(file));
  };

  const handleGeneratePalette = () => {
    const shuffled = [...GENERATOR_POOL].sort(() => 0.5 - Math.random());
    setGeneratedPalette(shuffled.slice(0, 5));
  };

  const handleSavePalette = () => {
    updateProfile({
      skinTone: selectedTone,
      undertone,
      preferredColors: currentData.palette.map((p) => p.hex),
    });
    setSavedMsg(true);
    setTimeout(() => setSavedMsg(false), 2500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-12">
      <PageHeader
        badge="Simulated Colour Analysis (Frontend Prototype)"
        badgeBg="bg-[#FF789A]"
        title="SKIN TONE & COLOUR ANALYSIS"
        subtitle="Upload a selfie, use our Style Camera, or pick your skin tone & undertone below to explore your personalised colour palette."
        right={
          <Link to="/camera" className="brutal-btn bg-[#A78BFA]">
            <Camera className="w-5 h-5" /> Open Style Camera
          </Link>
        }
      />

      {/* Prototype Notice */}
      <div className="bg-[#C4F53B] border-[3px] border-[#171717] rounded-2xl p-4 flex items-center gap-3 shadow-[4px_4px_0px_0px_#171717]">
        <Info className="w-5 h-5 shrink-0" />
        <p className="text-xs sm:text-sm font-bold">
          Note: This is a frontend prototype using sample colour-theory data and simulated
          analysis rather than live AI skin scanning.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Upload + Selection */}
        <div className="lg:col-span-5 space-y-6">
          <div className="brutal-card bg-white p-6 space-y-4">
            <h2 className="font-display font-bold text-xl flex items-center gap-2">
              <Upload className="w-5 h-5" /> Upload Photo for Reference
            </h2>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            />
            {previewImg ? (
              <div>
                <img
                  src={previewImg}
                  alt="Uploaded preview"
                  className="w-full h-56 object-cover rounded-xl border-[3px] border-[#171717]"
                />
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="mt-3 brutal-btn bg-[#FFF9EF] text-sm w-full"
                >
                  Change Photo
                </button>
              </div>
            ) : (
              <button
                onClick={() => fileInputRef.current?.click()}
                className="w-full h-44 border-[3px] border-dashed border-[#171717] rounded-2xl bg-[#FFF9EF] hover:bg-[#C4F53B]/30 transition-colors flex flex-col items-center justify-center gap-2 cursor-pointer"
              >
                <Upload className="w-8 h-8" />
                <span className="font-display font-bold text-sm">Click to Upload Selfie</span>
                <span className="text-xs text-neutral-500">JPG, PNG supported</span>
              </button>
            )}
          </div>

          <div className="brutal-card bg-white p-6 space-y-5">
            <div>
              <h2 className="font-display font-bold text-xl mb-3">1. Select Skin Tone</h2>
              <div className="grid grid-cols-5 gap-2.5">
                {SKIN_TONES.map((tone) => (
                  <button
                    key={tone.id}
                    onClick={() => setSelectedTone(tone.id)}
                    className={`p-2 rounded-xl border-[3px] border-[#171717] transition-all flex flex-col items-center gap-1.5 ${
                      selectedTone === tone.id
                        ? 'bg-[#C4F53B] shadow-[3px_3px_0px_0px_#171717] -translate-y-0.5'
                        : 'bg-white hover:bg-[#FFF9EF]'
                    }`}
                  >
                    <span
                      className="w-8 h-8 rounded-full border-2 border-[#171717]"
                      style={{ backgroundColor: tone.hex }}
                    />
                    <span className="font-display font-bold text-[11px]">{tone.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h2 className="font-display font-bold text-xl mb-3">2. Choose Undertone</h2>
              <div className="grid grid-cols-3 gap-3">
                {['Warm', 'Cool', 'Neutral'].map((u) => (
                  <button
                    key={u}
                    onClick={() => setUndertone(u)}
                    className={`py-3 rounded-xl border-[3px] border-[#171717] font-display font-bold text-sm transition-all ${
                      undertone === u
                        ? 'bg-[#A78BFA] shadow-[4px_4px_0px_0px_#171717] -translate-y-0.5'
                        : 'bg-[#FFF9EF] hover:bg-white'
                    }`}
                  >
                    {u}
                  </button>
                ))}
              </div>
            </div>

            <button onClick={handleSavePalette} className="brutal-btn bg-[#C4F53B] w-full">
              {savedMsg ? (
                <>
                  <Check className="w-5 h-5" /> Saved to Your Profile!
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" /> Save My Colour Profile
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right: Palette, Experiment, Less Complementary, Outfits */}
        <div className="lg:col-span-7 space-y-6">
          <div className="brutal-card bg-[#FFF9EF] p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className={`brutal-badge ${currentData.badge} mb-2`}>
                  {selectedTone} • {undertone} Undertone
                </span>
                <h2 className="font-display font-black text-3xl">YOUR PERSONALISED PALETTE</h2>
              </div>
              <Palette className="w-9 h-9" />
            </div>
            <p className="font-medium text-neutral-800 leading-relaxed">{currentData.desc}</p>
            <ColourPalette colors={currentData.palette} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="brutal-card bg-white p-6 space-y-4">
              <h3 className="font-display font-bold text-lg">Colours to Experiment With</h3>
              <div className="space-y-2.5">
                {currentData.experiment.map((c) => (
                  <div
                    key={c.hex}
                    className="flex items-center justify-between p-2.5 bg-[#FFF9EF] border-2 border-[#171717] rounded-xl"
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className="w-6 h-6 rounded-full border-2 border-[#171717]"
                        style={{ backgroundColor: c.hex }}
                      />
                      <span className="font-display font-bold text-sm">{c.name}</span>
                    </div>
                    <span className="font-mono text-xs text-neutral-500">{c.hex}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="brutal-card bg-white p-6 space-y-4">
              <h3 className="font-display font-bold text-lg">Less Complementary Shades</h3>
              <div className="space-y-2.5">
                {currentData.lessComplementary.map((c) => (
                  <div
                    key={c.hex}
                    className="flex items-center justify-between p-2.5 bg-neutral-100 border-2 border-[#171717] rounded-xl"
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className="w-6 h-6 rounded-full border-2 border-[#171717]"
                        style={{ backgroundColor: c.hex }}
                      />
                      <span className="font-display font-bold text-sm">{c.name}</span>
                    </div>
                    <span className="font-mono text-xs text-neutral-500">{c.hex}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Outfit Examples */}
          <div className="brutal-card bg-white p-6 space-y-3">
            <h3 className="font-display font-bold text-xl">Outfit Examples Using Your Colours</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {currentData.outfits.map((o) => (
                <div
                  key={o}
                  className="p-3.5 bg-[#FFF9EF] border-2 border-[#171717] rounded-xl font-display font-bold text-sm"
                >
                  ✨ {o}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Colour Palette Generator */}
      <div className="brutal-card bg-[#A78BFA] p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="brutal-badge bg-white mb-2">Interactive Tool</span>
            <h2 className="font-display font-black text-2xl sm:text-3xl">
              COLOUR PALETTE GENERATOR
            </h2>
          </div>
          <button onClick={handleGeneratePalette} className="brutal-btn bg-[#C4F53B] text-sm">
            <RefreshCw className="w-4 h-4" /> Shuffle New Palette
          </button>
        </div>
        <ColourPalette colors={generatedPalette} />
      </div>
    </div>
  );
}
