import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Trash2, ArrowRight, Scissors } from 'lucide-react';
import { useStyle } from '../context/StyleContext';
import PageHeader from '../components/PageHeader';

export default function WishlistPage() {
  const { wishlist, toggleWishlist, savedHairstyles, toggleHairstyle } = useStyle();
  const [tab, setTab] = useState('outfits');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-10">
      <PageHeader
        badge="Your Collection"
        badgeBg="bg-[#FF789A]"
        title="SAVED OUTFITS & HAIRSTYLES"
        right={
          <Link to="/outfits" className="brutal-btn bg-[#C4F53B] text-sm">
            Explore More Looks <ArrowRight className="w-4 h-4" />
          </Link>
        }
      />

      {/* Tabs */}
      <div className="flex gap-3">
        <button
          onClick={() => setTab('outfits')}
          className={`px-5 py-2.5 rounded-xl border-[3px] border-[#171717] font-display font-bold text-sm flex items-center gap-2 ${
            tab === 'outfits' ? 'bg-[#C4F53B] shadow-[3px_3px_0px_0px_#171717]' : 'bg-white'
          }`}
        >
          <Heart className="w-4 h-4" /> Outfits ({wishlist.length})
        </button>
        <button
          onClick={() => setTab('hairstyles')}
          className={`px-5 py-2.5 rounded-xl border-[3px] border-[#171717] font-display font-bold text-sm flex items-center gap-2 ${
            tab === 'hairstyles' ? 'bg-[#A78BFA] shadow-[3px_3px_0px_0px_#171717]' : 'bg-white'
          }`}
        >
          <Scissors className="w-4 h-4" /> Hairstyles ({savedHairstyles.length})
        </button>
      </div>

      {tab === 'outfits' ? (
        wishlist.length === 0 ? (
          <div className="brutal-card bg-white p-12 text-center space-y-4">
            <p className="font-display font-bold text-2xl">No saved outfits yet!</p>
            <Link to="/outfits" className="brutal-btn bg-[#A78BFA]">
              Browse Outfits
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {wishlist.map((item) => (
              <div key={item.id} className="brutal-card overflow-hidden flex flex-col bg-white">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-64 object-cover border-b-[3px] border-[#171717]"
                />
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-bold uppercase text-neutral-500">
                      {item.category} • {item.occasion}
                    </p>
                    <h2 className="font-display font-bold text-xl mt-1">{item.title}</h2>
                  </div>
                  <button
                    onClick={() => toggleWishlist(item)}
                    className="mt-4 brutal-btn bg-[#FFF9EF] text-sm w-full"
                  >
                    <Trash2 className="w-4 h-4" /> Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )
      ) : savedHairstyles.length === 0 ? (
        <div className="brutal-card bg-white p-12 text-center space-y-4">
          <p className="font-display font-bold text-2xl">No saved hairstyles yet!</p>
          <Link to="/hairstyles" className="brutal-btn bg-[#FF789A]">
            Browse Hairstyles
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {savedHairstyles.map((hair) => (
            <div key={hair.id} className="brutal-card overflow-hidden flex flex-col bg-white">
              <img
                src={hair.image}
                alt={hair.name}
                className="w-full h-64 object-cover border-b-[3px] border-[#171717]"
              />
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-bold uppercase text-neutral-500">
                    {hair.face} Face • {hair.length}
                  </p>
                  <h2 className="font-display font-bold text-xl mt-1">{hair.name}</h2>
                </div>
                <button
                  onClick={() => toggleHairstyle(hair)}
                  className="mt-4 brutal-btn bg-[#FFF9EF] text-sm w-full"
                >
                  <Trash2 className="w-4 h-4" /> Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
