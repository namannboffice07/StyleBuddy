import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Heart, Palette, Cpu, ArrowRight } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-16">
      {/* Header */}
      <div className="brutal-card bg-[#A78BFA] p-8 sm:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-5">
          <span className="brutal-badge bg-[#C4F53B]">About Style Buddy</span>
          <h1 className="font-display font-black text-4xl sm:text-6xl leading-tight">
            FASHION SHOULD FEEL LIKE YOU.
          </h1>
          <p className="text-lg font-medium leading-relaxed">
            Style Buddy was created to take the stress out of getting dressed. We combine colour
            theory, body-proportion science, and modern AI to help you build a wardrobe you
            genuinely love.
          </p>
          <Link to="/discover" className="brutal-btn bg-[#C4F53B]">
            Take the Style Quiz <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
        <div className="lg:col-span-5">
          <img
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=700&q=80"
            alt="Fashion studio"
            className="w-full h-80 object-cover rounded-2xl border-[3px] border-[#171717] shadow-[6px_6px_0px_0px_#171717]"
          />
        </div>
      </div>

      {/* Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          {
            icon: Palette,
            title: 'Colour Science',
            desc: 'We map your undertone—warm, cool, or neutral—to shades that make your skin glow.',
            bg: 'bg-[#FF789A]',
          },
          {
            icon: Cpu,
            title: 'Smart Styling AI',
            desc: 'Instant outfit & hairstyle pairings tailored to your proportions and daily occasions.',
            bg: 'bg-[#C4F53B]',
          },
          {
            icon: Heart,
            title: 'Zero Gatekeeping',
            desc: 'Fashion is for every body shape, budget, and vibe. Your style, your rules.',
            bg: 'bg-white',
          },
        ].map((p) => {
          const Icon = p.icon;
          return (
            <div key={p.title} className={`brutal-card ${p.bg} p-7`}>
              <div className="w-12 h-12 bg-white border-[3px] border-[#171717] rounded-xl flex items-center justify-center mb-5 shadow-[3px_3px_0px_0px_#171717]">
                <Icon className="w-6 h-6" />
              </div>
              <h2 className="font-display font-bold text-2xl mb-2">{p.title}</h2>
              <p className="text-sm font-medium leading-relaxed">{p.desc}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
