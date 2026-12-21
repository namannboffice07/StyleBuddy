import React, { useState, useRef } from 'react';
import { UserCheck, Check, Sparkles, Upload } from 'lucide-react';
import { useStyle } from '../context/StyleContext';
import PageHeader from '../components/PageHeader';

const SHAPES = [
  {
    name: 'Rectangle',
    bg: 'bg-white',
    summary: 'Balanced shoulders, waist, and hips with a clean vertical line.',
    best: ['Peplum tops', 'Cinched-waist blazers', 'Ruffled blouses', 'Pleated midi skirts'],
    combos: ['Belted Trench + Straight-Leg Denim', 'Cropped Jacket + High-Waist Trousers'],
    experiment: ['Asymmetric hems', 'Bold statement belts'],
    tip: 'Play with layering and waist-cinching belts whenever you want extra curve definition.',
  },
  {
    name: 'Triangle / Pear',
    bg: 'bg-[#C4F53B]',
    summary: 'Naturally fuller hips with narrower shoulders and a defined waist.',
    best: ['A-line skirts', 'Structured shoulder blazers', 'Boat-neck tops', 'Wide-leg trousers'],
    combos: ['Boat-Neck Knit + A-Line Midi Skirt', 'Structured Blazer + Dark Straight Jeans'],
    experiment: ['Statement collars', 'Puff-sleeve blouses'],
    tip: 'Draw focus upward with bright tops or structured shoulders for effortless balance.',
  },
  {
    name: 'Inverted Triangle',
    bg: 'bg-[#A78BFA]',
    summary: 'Broad, athletic shoulders paired with narrower hips.',
    best: ['Wide-leg cargo pants', 'A-line & pleated skirts', 'V-necklines', 'Soft draped tops'],
    combos: ['V-Neck Tee + Wide-Leg Cargo Pants', 'Soft Cardigan + Pleated Skirt'],
    experiment: ['Patterned bottoms', 'Flared trousers'],
    tip: 'Add volume below the waist with wide-leg silhouettes or pleated skirts.',
  },
  {
    name: 'Hourglass',
    bg: 'bg-[#FF789A]',
    summary: 'Balanced shoulders and hips with a naturally defined waist.',
    best: ['Wrap dresses', 'High-waisted tailored trousers', 'Fitted crop tops', 'Belted coats'],
    combos: ['Wrap Top + High-Waist Tailored Pants', 'Fitted Knit + Midi Pencil Skirt'],
    experiment: ['Monochrome jumpsuits', 'Corset-style layering'],
    tip: 'Follow your natural waistline with tailored or wrap silhouettes.',
  },
  {
    name: 'Oval / Apple',
    bg: 'bg-[#C4F53B]',
    summary: 'Fuller midsection with sleek arms and legs.',
    best: ['Empire-waist tops', 'V-neck tunics', 'Straight-leg jeans', 'Open-front dusters'],
    combos: ['V-Neck Tunic + Straight-Leg Jeans', 'Open Duster + Monochrome Base'],
    experiment: ['Flowy A-line dresses', 'Statement footwear'],
    tip: 'Open necklines and vertical layering create a long, effortless frame.',
  },
];

export default function BodyShapePage() {
  const { profile, updateProfile } = useStyle();
  const [selected, setSelected] = useState(profile.bodyShape || 'Hourglass');
  const [previewImg, setPreviewImg] = useState(null);
  const [saved, setSaved] = useState(false);
  const fileRef = useRef(null);

  const current = SHAPES.find((s) => s.name === selected) || SHAPES[0];

  const handleSave = () => {
    updateProfile({ bodyShape: selected });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-10">
      <PageHeader
        badge="Optional Styling Ideas"
        badgeBg="bg-[#C4F53B]"
        title="BODY SHAPE ANALYSIS"
        subtitle="Select your body shape manually or upload a reference photo. Every recommendation is an optional styling idea designed to celebrate your proportions."
      />

      {/* Manual Selector + Photo Upload */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-3">
          {SHAPES.map((shape) => (
            <button
              key={shape.name}
              onClick={() => setSelected(shape.name)}
              className={`px-5 py-3 rounded-xl border-[3px] border-[#171717] font-display font-bold text-sm transition-all ${
                selected === shape.name
                  ? 'bg-[#A78BFA] shadow-[4px_4px_0px_0px_#171717] -translate-y-0.5'
                  : 'bg-white hover:bg-[#FFF9EF]'
              }`}
            >
              {shape.name}
            </button>
          ))}
        </div>

        <div>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) setPreviewImg(URL.createObjectURL(f));
            }}
            className="hidden"
          />
          <button onClick={() => fileRef.current?.click()} className="brutal-btn bg-white text-sm">
            <Upload className="w-4 h-4" /> {previewImg ? 'Change Reference Photo' : 'Upload Photo'}
          </button>
        </div>
      </div>

      {previewImg && (
        <div className="brutal-card bg-white p-4 inline-flex items-center gap-4">
          <img
            src={previewImg}
            alt="Reference"
            className="w-20 h-20 object-cover rounded-xl border-2 border-[#171717]"
          />
          <div>
            <p className="font-display font-bold text-sm">Reference Photo Loaded</p>
            <p className="text-xs text-neutral-500">Compare silhouettes below with your photo.</p>
          </div>
        </div>
      )}

      {/* Detail Card */}
      <div className={`brutal-card ${current.bg} p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8`}>
        <div className="lg:col-span-5 space-y-4">
          <div className="w-14 h-14 bg-white border-[3px] border-[#171717] rounded-2xl flex items-center justify-center shadow-[4px_4px_0px_0px_#171717]">
            <UserCheck className="w-7 h-7" />
          </div>
          <h2 className="font-display font-black text-3xl sm:text-4xl">{current.name}</h2>
          <p className="font-medium text-base leading-relaxed">{current.summary}</p>
          <button onClick={handleSave} className="brutal-btn bg-white text-sm">
            {saved ? (
              <>
                <Check className="w-4 h-4" /> Saved to Profile!
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" /> Set as My Body Shape
              </>
            )}
          </button>
        </div>

        <div className="lg:col-span-7 bg-white border-[3px] border-[#171717] rounded-2xl p-6 space-y-5 shadow-[5px_5px_0px_0px_#171717]">
          <div>
            <h3 className="font-display font-bold text-xl mb-3">Recommended Fits & Silhouettes</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {current.best.map((item) => (
                <div
                  key={item}
                  className="p-3 bg-[#FFF9EF] border-2 border-[#171717] rounded-xl font-display font-bold text-sm"
                >
                  ✓ {item}
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display font-bold text-base mb-2">Best Outfit Combinations</h4>
            <div className="flex flex-wrap gap-2">
              {current.combos.map((c) => (
                <span key={c} className="brutal-badge bg-[#C4F53B]">
                  {c}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display font-bold text-base mb-2">Styles to Experiment With</h4>
            <div className="flex flex-wrap gap-2">
              {current.experiment.map((e) => (
                <span key={e} className="brutal-badge bg-[#A78BFA]">
                  {e}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t-2 border-dashed border-neutral-300">
            <p className="text-sm font-medium">💡 <strong>Styling Tip:</strong> {current.tip}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
