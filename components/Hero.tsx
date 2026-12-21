"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Palette, Scissors, Shirt } from "lucide-react";

export default function Hero() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16 lg:pt-16 lg:pb-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left Copy */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-7 space-y-6"
        >
          <div className="inline-flex items-center gap-2 bg-[#FFE600] border-[2.5px] border-[#0F0F0F] rounded-full px-4 py-1.5 shadow-[3px_3px_0px_#0F0F0F]">
            <Sparkles className="w-4 h-4" />
            <span className="text-xs sm:text-sm font-black uppercase tracking-wide">
              AI Personal Styling Studio
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.06]">
            Your Style. Your Identity.{" "}
            <span className="inline-block bg-[#C8A2FF] px-3 py-1 border-[2.5px] border-[#0F0F0F] rounded-2xl shadow-[4px_4px_0px_#0F0F0F] mt-1">
              Powered by AI.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-neutral-700 font-medium max-w-xl leading-relaxed">
            Upload your photo and discover outfits, hairstyles, and fashion
            combinations that match your personal style.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href="/upload"
              className="neo-btn bg-[#FFE600] px-6 py-3.5 text-base"
            >
              <span>Discover My Style</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/explore"
              className="neo-btn bg-white px-6 py-3.5 text-base"
            >
              <span>Explore Trends</span>
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-6 pt-4 text-sm font-bold">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#3B82F6] border border-[#0F0F0F]" />
              <span>No identity assumptions</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#86EFAC] border border-[#0F0F0F]" />
              <span>Instant lookbook</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#C8A2FF] border border-[#0F0F0F]" />
              <span>Save &amp; customize</span>
            </div>
          </div>
        </motion.div>

        {/* Right Fashion Collage Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="lg:col-span-5"
        >
          <div className="relative">
            <div className="neo-card bg-[#C8A2FF] p-4 sm:p-5">
              <div className="relative rounded-xl overflow-hidden border-[2.5px] border-[#0F0F0F] bg-white aspect-[4/5]">
                <img
                  src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80"
                  alt="Fashion-forward editorial look"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3 bg-[#FFE600] border-2 border-[#0F0F0F] rounded-full px-3 py-1 text-xs font-black shadow-[2px_2px_0px_#0F0F0F]">
                  98% Style Match
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2.5 mt-4">
                <div className="bg-white border-2 border-[#0F0F0F] rounded-xl p-2.5 shadow-[2px_2px_0px_#0F0F0F] text-center">
                  <Shirt className="w-4 h-4 mx-auto mb-1 text-[#2563EB]" />
                  <p className="text-[11px] font-black">Outfits</p>
                </div>
                <div className="bg-white border-2 border-[#0F0F0F] rounded-xl p-2.5 shadow-[2px_2px_0px_#0F0F0F] text-center">
                  <Scissors className="w-4 h-4 mx-auto mb-1 text-[#0F0F0F]" />
                  <p className="text-[11px] font-black">Hairstyles</p>
                </div>
                <div className="bg-white border-2 border-[#0F0F0F] rounded-xl p-2.5 shadow-[2px_2px_0px_#0F0F0F] text-center">
                  <Palette className="w-4 h-4 mx-auto mb-1 text-[#FF6B6B]" />
                  <p className="text-[11px] font-black">Colors</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
