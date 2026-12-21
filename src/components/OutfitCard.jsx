import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import { useStyle } from '../context/StyleContext';

export default function OutfitCard({ item, onExploreSimilar }) {
  const { toggleWishlist, isSaved } = useStyle();
  const saved = isSaved(item.id);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25 }}
      className="brutal-card overflow-hidden flex flex-col bg-white"
    >
      <div className="relative">
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-64 object-cover border-b-[3px] border-[#171717]"
        />
        <span className="absolute top-3 left-3 brutal-badge bg-[#C4F53B]">{item.tag}</span>
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => toggleWishlist(item)}
          aria-label="Save outfit"
          className={`absolute top-3 right-3 w-10 h-10 rounded-xl border-2 border-[#171717] shadow-[2px_2px_0px_0px_#171717] flex items-center justify-center transition-colors ${
            saved ? 'bg-[#FF789A]' : 'bg-white hover:bg-[#FF789A]'
          }`}
        >
          <Heart className={`w-5 h-5 ${saved ? 'fill-[#171717]' : ''}`} />
        </motion.button>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-neutral-500">
            {item.category} • {item.occasion}
          </p>
          <h3 className="font-display font-bold text-xl mt-1">{item.title}</h3>

          <div className="mt-3 space-y-1 text-xs font-medium text-neutral-700 bg-[#FFF9EF] p-3 rounded-xl border-2 border-[#171717]">
            <p><strong>Top:</strong> {item.topwear}</p>
            <p><strong>Bottom:</strong> {item.bottomwear}</p>
            <p><strong>Footwear:</strong> {item.footwear}</p>
            <p><strong>Accessories:</strong> {item.accessories}</p>
          </div>
          <p className="text-xs font-semibold text-neutral-600 mt-2.5 italic">💡 {item.tip}</p>
        </div>

        <div className="pt-3 border-t-2 border-dashed border-neutral-300 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            {item.colors.map((c) => (
              <span
                key={c}
                title={c}
                className="w-5 h-5 rounded-full border-2 border-[#171717]"
                style={{ backgroundColor: c }}
              />
            ))}
          </div>
          <div className="flex items-center gap-2">
            {onExploreSimilar && (
              <button
                onClick={() => onExploreSimilar(item)}
                className="px-3 py-1.5 rounded-lg border-2 border-[#171717] bg-[#A78BFA] font-display font-bold text-xs hover:bg-[#C4F53B] transition-colors flex items-center gap-1"
              >
                <Sparkles className="w-3.5 h-3.5" /> Similar
              </button>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
