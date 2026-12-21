import React from 'react';
import { Link } from 'react-router-dom';
import { User, Palette, UserCheck, Heart, Sparkles, Scissors } from 'lucide-react';
import { useStyle } from '../context/StyleContext';
import { OUTFITS_DATA } from '../data/mockData';

export default function ProfilePage() {
  const { profile, wishlist, savedHairstyles } = useStyle();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-10">
      <div className="brutal-card bg-[#C4F53B] p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-white border-[3px] border-[#171717] rounded-2xl flex items-center justify-center shadow-[4px_4px_0px_0px_#171717]">
            <User className="w-8 h-8" />
          </div>
          <div>
            <span className="brutal-badge bg-white mb-1">My Style Dashboard</span>
            <h1 className="font-display font-black text-3xl">{profile.name}</h1>
            <p className="text-sm font-bold">
              Preferred Style: {profile.styleVibe} • Face Shape: {profile.faceShape}
            </p>
          </div>
        </div>
        <Link to="/discover" className="brutal-btn bg-white text-sm">
          <Sparkles className="w-4 h-4" /> Update Style Quiz
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="brutal-card bg-white p-6 space-y-2">
          <Palette className="w-6 h-6 text-[#A78BFA]" />
          <p className="text-xs font-bold uppercase text-neutral-500">Skin & Undertone</p>
          <p className="font-display font-black text-xl">
            {profile.skinTone} • {profile.undertone}
          </p>
          <Link to="/skin-tone" className="text-xs font-bold underline inline-block pt-1">
            Edit Colours →
          </Link>
        </div>

        <div className="brutal-card bg-white p-6 space-y-2">
          <UserCheck className="w-6 h-6 text-[#FF789A]" />
          <p className="text-xs font-bold uppercase text-neutral-500">Body Shape</p>
          <p className="font-display font-black text-xl">{profile.bodyShape}</p>
          <Link to="/body-shape" className="text-xs font-bold underline inline-block pt-1">
            View Guide →
          </Link>
        </div>

        <div className="brutal-card bg-white p-6 space-y-2">
          <Heart className="w-6 h-6 text-[#FF789A]" />
          <p className="text-xs font-bold uppercase text-neutral-500">Saved Outfits</p>
          <p className="font-display font-black text-xl">{wishlist.length} Looks</p>
          <Link to="/wishlist" className="text-xs font-bold underline inline-block pt-1">
            Open Wishlist →
          </Link>
        </div>

        <div className="brutal-card bg-white p-6 space-y-2">
          <Scissors className="w-6 h-6 text-[#171717]" />
          <p className="text-xs font-bold uppercase text-neutral-500">Saved Hairstyles</p>
          <p className="font-display font-black text-xl">{savedHairstyles.length} Cuts</p>
          <Link to="/hairstyles" className="text-xs font-bold underline inline-block pt-1">
            Explore Cuts →
          </Link>
        </div>
      </div>

      {/* Recent Recommendations */}
      <div className="space-y-4">
        <h2 className="font-display font-black text-2xl">RECENT RECOMMENDATIONS</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {OUTFITS_DATA.slice(0, 3).map((item) => (
            <div key={item.id} className="brutal-card bg-white p-4 space-y-3">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-44 object-cover rounded-xl border-2 border-[#171717]"
              />
              <div>
                <p className="text-xs font-bold text-neutral-500">{item.category} • {item.occasion}</p>
                <h3 className="font-display font-bold text-lg">{item.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
