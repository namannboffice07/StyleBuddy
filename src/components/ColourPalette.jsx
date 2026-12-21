import React from 'react';
import { motion } from 'framer-motion';

export default function ColourPalette({ colors }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
      {colors.map((color, idx) => (
        <motion.div
          key={color.hex + idx}
          whileHover={{ y: -4, rotate: idx % 2 === 0 ? -1 : 1 }}
          className="bg-white border-[3px] border-[#171717] rounded-2xl p-2.5 shadow-[4px_4px_0px_0px_#171717]"
        >
          <div
            className="w-full h-20 rounded-xl border-2 border-[#171717] mb-2"
            style={{ backgroundColor: color.hex }}
          />
          <p className="font-display font-bold text-xs">{color.name}</p>
          <p className="text-[10px] font-mono text-neutral-500">{color.hex}</p>
        </motion.div>
      ))}
    </div>
  );
}
