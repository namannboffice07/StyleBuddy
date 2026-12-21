import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { useStyle } from '../context/StyleContext';

export default function HairstyleCard({ hair, bg = 'bg-white' }) {
  const { toggleHairstyle, isHairstyleSaved } = useStyle();
  const saved = isHairstyleSaved(hair.id);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      whileHover={{ y: -4 }}
      className={`brutal-card ${bg} p-4 flex flex-col justify-between`}
    >
      <div className="relative">
        <img
          src={hair.image}
          alt={hair.name}
          className="w-full h-60 object-cover rounded-xl border-[3px] border-[#171717] mb-4"
        />
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => toggleHairstyle(hair)}
          aria-label="Save hairstyle"
          className={`absolute top-3 right-3 w-9 h-9 rounded-xl border-2 border-[#171717] shadow-[2px_2px_0px_0px_#171717] flex items-center justify-center ${
            saved ? 'bg-[#FF789A]' : 'bg-white hover:bg-[#FF789A]'
          }`}
        >
          <Heart className={`w-4 h-4 ${saved ? 'fill-[#171717]' : ''}`} />
        </motion.button>
      </div>

      <div className="bg-white border-2 border-[#171717] rounded-xl p-3.5 space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[10px] font-bold uppercase tracking-wider bg-[#FFF9EF] px-2 py-0.5 border border-[#171717] rounded-full">
            {hair.face} Face
          </span>
          <span className="text-[10px] font-bold uppercase tracking-wider bg-[#C4F53B] px-2 py-0.5 border border-[#171717] rounded-full">
            {hair.length} • {hair.texture}
          </span>
        </div>
        <h3 className="font-display font-bold text-lg">{hair.name}</h3>
        <p className="text-xs font-medium text-neutral-600">💡 {hair.tip}</p>
      </div>
    </motion.div>
  );
}
