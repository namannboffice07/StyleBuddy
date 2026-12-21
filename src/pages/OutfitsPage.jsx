import React, { useState } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import { useStyle } from '../context/StyleContext';
import { OUTFITS_DATA } from '../data/mockData';
import PageHeader from '../components/PageHeader';
import OutfitCard from '../components/OutfitCard';
import Modal from '../components/Modal';

const OCCASIONS = ['All', 'Casual', 'College', 'Office', 'Party', 'Wedding', 'Date Night', 'Traditional', 'Sports'];
const STYLES = ['All', 'Streetwear', 'Minimalist', 'Old Money', 'Korean Fashion', 'Formal', 'Casual', 'Traditional', 'Aesthetic'];
const BUDGETS = ['All', 'Budget', 'Mid-Range', 'Premium'];
const WEATHERS = ['All', 'Warm', 'Mild', 'Cool'];
const GENDERS = ['All', 'Unisex', 'Women', 'Men'];

export default function OutfitsPage() {
  const { profile } = useStyle();
  const [occasion, setOccasion] = useState('All');
  const [styleFilter, setStyleFilter] = useState('All');
  const [budget, setBudget] = useState('All');
  const [weather, setWeather] = useState('All');
  const [gender, setGender] = useState('All');
  const [sortBy, setSortBy] = useState('featured');
  const [similarItem, setSimilarItem] = useState(null);

  const filtered = OUTFITS_DATA.filter((item) => {
    if (occasion !== 'All' && item.occasion !== occasion) return false;
    if (styleFilter !== 'All' && item.category !== styleFilter) return false;
    if (budget !== 'All' && item.budget !== budget) return false;
    if (weather !== 'All' && item.weather !== weather) return false;
    if (gender !== 'All' && item.gender !== gender && item.gender !== 'Unisex') return false;
    return true;
  }).sort((a, b) => {
    if (sortBy === 'title') return a.title.localeCompare(b.title);
    return 0;
  });

  const similarLooks = similarItem
    ? OUTFITS_DATA.filter((o) => o.id !== similarItem.id).slice(0, 2)
    : [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-10">
      <PageHeader
        badge={`Curated for ${profile.styleVibe} • ${profile.bodyShape}`}
        badgeBg="bg-[#A78BFA]"
        title="OUTFIT RECOMMENDATIONS"
        subtitle="Filter by occasion, fashion style, weather, budget, and preference to find your next signature look."
      />

      {/* Preference & Filter Bar */}
      <div className="brutal-card bg-white p-6 space-y-5">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <h2 className="font-display font-bold text-lg flex items-center gap-2">
            <SlidersHorizontal className="w-5 h-5" /> Style & Occasion Filters
          </h2>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3 py-2 bg-[#FFF9EF] border-2 border-[#171717] rounded-xl font-display font-bold text-xs"
          >
            <option value="featured">Sort: Featured</option>
            <option value="title">Sort: A – Z</option>
          </select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <div>
            <label className="block text-xs font-bold mb-1">Occasion</label>
            <select
              value={occasion}
              onChange={(e) => setOccasion(e.target.value)}
              className="brutal-input py-2 text-xs font-bold"
            >
              {OCCASIONS.map((o) => (
                <option key={o} value={o}>{o}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold mb-1">Fashion Style</label>
            <select
              value={styleFilter}
              onChange={(e) => setStyleFilter(e.target.value)}
              className="brutal-input py-2 text-xs font-bold"
            >
              {STYLES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold mb-1">Weather</label>
            <select
              value={weather}
              onChange={(e) => setWeather(e.target.value)}
              className="brutal-input py-2 text-xs font-bold"
            >
              {WEATHERS.map((w) => (
                <option key={w} value={w}>{w}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold mb-1">Budget</label>
            <select
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              className="brutal-input py-2 text-xs font-bold"
            >
              {BUDGETS.map((b) => (
                <option key={b} value={b}>{b}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold mb-1">Preference</label>
            <select
              value={gender}
              onChange={(e) => setGender(e.target.value)}
              className="brutal-input py-2 text-xs font-bold"
            >
              {GENDERS.map((g) => (
                <option key={g} value={g}>{g}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="brutal-card bg-white p-10 text-center space-y-3">
          <p className="font-display font-bold text-xl">No exact matches for that filter combo.</p>
          <button
            onClick={() => {
              setOccasion('All');
              setStyleFilter('All');
              setBudget('All');
              setWeather('All');
              setGender('All');
            }}
            className="brutal-btn bg-[#C4F53B] text-sm"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((item) => (
            <OutfitCard
              key={item.id}
              item={item}
              onExploreSimilar={(it) => setSimilarItem(it)}
            />
          ))}
        </div>
      )}

      {/* Explore Similar Looks Modal */}
      <Modal
        isOpen={!!similarItem}
        onClose={() => setSimilarItem(null)}
        title={similarItem ? `Similar to ${similarItem.title}` : ''}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {similarLooks.map((look) => (
            <div key={look.id} className="brutal-card bg-white p-3 space-y-2">
              <img
                src={look.image}
                alt={look.title}
                className="w-full h-40 object-cover rounded-xl border-2 border-[#171717]"
              />
              <p className="font-display font-bold text-sm">{look.title}</p>
              <p className="text-xs text-neutral-600">{look.category} • {look.occasion}</p>
            </div>
          ))}
        </div>
      </Modal>
    </div>
  );
}
