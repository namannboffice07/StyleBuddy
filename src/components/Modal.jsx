import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';

export default function Modal({ isOpen, onClose, title, children }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-[#171717]/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl bg-[#FFF9EF] border-[3px] border-[#171717] rounded-2xl shadow-[8px_8px_0px_0px_#171717] p-6 max-h-[85vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between pb-4 mb-4 border-b-[3px] border-[#171717]">
              <h3 className="font-display font-black text-xl">{title}</h3>
              <button
                onClick={onClose}
                className="w-9 h-9 bg-white border-2 border-[#171717] rounded-xl flex items-center justify-center hover:bg-[#FF789A] transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
