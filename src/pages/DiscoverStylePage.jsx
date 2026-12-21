import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Check, ArrowRight } from 'lucide-react';
import { useStyle } from '../context/StyleContext';

const VIBES = ['Streetwear Chic', 'Minimalist Editorial', 'Bold & Maximalist', 'Smart Casual'];
const OCCASIONS = ['Everyday Casual', 'Work & Office', 'Date Night', 'Parties & Events'];
const UNDERTONES = ['Warm', 'Cool', 'Neutral'];
const BODY_SHAPES = ['Hourglass', 'Pear', 'Apple', 'Rectangle', 'Inverted Triangle'];

export default function DiscoverStylePage() {
  const { profile, updateProfile } = useStyle();
  const navigate = useNavigate();

  const [vibe, setVibe] = useState(profile.styleVibe || VIBES[0]);
  const [occasion, setOccasion] = useState(OCCASIONS[0]);
  const [undertone, setUndertone] = useState(profile.undertone || 'Warm');
  const [bodyShape, setBodyShape] = useState(profile.bodyShape || 'Hourglass');
  const [savedBanner, setSavedBanner] = useState(false);

  const handleSave = () => {
    updateProfile({
      styleVibe: vibe,
      undertone,
      bodyShape,
    });
    setSavedBanner(true);
    setTimeout(() => {
      navigate('/outfits');
    }, 900);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-10">
      <div className="text-center space-y-3">
        <span className="brutal-badge bg-[#C4F53B]">Interactive Style Quiz</span>
        <h1 className="font-display font-black text-4xl sm:text-5xl">DISCOVER YOUR STYLE</h1>
        <p className="font-medium text-neutral-700 max-w-xl mx-auto">
          Tell Style Buddy what you love. We’ll update your personal profile and curate outfits
          just for you.
        </p>
      </div>

      <div className="brutal-card bg-white p-6 sm:p-10 space-y-8">
        {/* Step 1: Vibe */}
        <div>
          <h2 className="font-display font-bold text-xl mb-3">1. Pick Your Core Aesthetic</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {VIBES.map((item) => (
              <button
                key={item}
                onClick={() => setVibe(item)}
                className={`p-3.5 rounded-xl border-[3px] border-[#171717] font-display font-bold text-sm transition-all ${
                  vibe === item
                    ? 'bg-[#A78BFA] shadow-[4px_4px_0px_0px_#171717] -translate-y-0.5'
                    : 'bg-[#FFF9EF] hover:bg-white'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* Step 2: Occasion */}
        <div>
          <h2 className="font-display font-bold text-xl mb-3">2. Primary Occasion</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {OCCASIONS.map((item) => (
              <button
                key={item}
                onClick={() => setOccasion(item)}
                className={`p-3.5 rounded-xl border-[3px] border-[#171717] font-display font-bold text-sm transition-all ${
                  occasion === item
                    ? 'bg-[#C4F53B] shadow-[4px_4px_0px_0px_#171717] -translate-y-0.5'
                    : 'bg-[#FFF9EF] hover:bg-white'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* Step 3: Undertone */}
        <div>
          <h2 className="font-display font-bold text-xl mb-3">3. Skin Undertone</h2>
          <div className="grid grid-cols-3 gap-3">
            {UNDERTONES.map((item) => (
              <button
                key={item}
                onClick={() => setUndertone(item)}
                className={`p-3.5 rounded-xl border-[3px] border-[#171717] font-display font-bold text-sm transition-all ${
                  undertone === item
                    ? 'bg-[#FF789A] shadow-[4px_4px_0px_0px_#171717] -translate-y-0.5'
                    : 'bg-[#FFF9EF] hover:bg-white'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* Step 4: Body Shape */}
        <div>
          <h2 className="font-display font-bold text-xl mb-3">4. Body Shape</h2>
          <div className="flex flex-wrap gap-3">
            {BODY_SHAPES.map((item) => (
              <button
                key={item}
                onClick={() => setBodyShape(item)}
                className={`px-5 py-3 rounded-xl border-[3px] border-[#171717] font-display font-bold text-sm transition-all ${
                  bodyShape === item
                    ? 'bg-[#C4F53B] shadow-[4px_4px_0px_0px_#171717] -translate-y-0.5'
                    : 'bg-[#FFF9EF] hover:bg-white'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t-[3px] border-[#171717] flex flex-col sm:flex-row items-center justify-between gap-4">
          {savedBanner ? (
            <div className="inline-flex items-center gap-2 font-display font-bold text-emerald-700 bg-emerald-100 px-4 py-2 rounded-xl border-2 border-[#171717]">
              <Check className="w-5 h-5" /> Profile Updated! Redirecting to Outfits...
            </div>
          ) : (
            <p className="text-sm font-semibold text-neutral-600">
              Your selections will personalize your Style Buddy feed.
            </p>
          )}
          <button onClick={handleSave} className="brutal-btn bg-[#C4F53B] w-full sm:w-auto">
            <Sparkles className="w-5 h-5" /> Generate My Style <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
