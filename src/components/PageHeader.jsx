import React from 'react';
import { motion } from 'framer-motion';

export default function PageHeader({ badge, badgeBg = 'bg-[#C4F53B]', title, subtitle, right }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="flex flex-col md:flex-row md:items-end justify-between gap-6"
    >
      <div className="space-y-3">
        {badge && <span className={`brutal-badge ${badgeBg}`}>{badge}</span>}
        <h1 className="font-display font-black text-4xl sm:text-5xl leading-tight">{title}</h1>
        {subtitle && <p className="font-medium text-neutral-700 max-w-2xl">{subtitle}</p>}
      </div>
      {right && <div className="shrink-0">{right}</div>}
    </motion.div>
  );
}
