import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Instagram, Twitter, Youtube, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#171717] text-[#FFF9EF] border-t-[4px] border-[#171717] mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <div className="w-10 h-10 bg-[#C4F53B] border-2 border-[#FFF9EF] rounded-xl flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-[#171717]" strokeWidth={2.5} />
              </div>
              <span className="font-display font-black text-2xl tracking-tight text-white">
                STYLE BUDDY
              </span>
            </Link>
            <p className="text-neutral-300 text-sm leading-relaxed">
              Your AI-powered personal fashion stylist. Discover outfits, colour palettes, and
              hairstyles tailored to your unique vibe.
            </p>
            <div className="flex items-center gap-3 pt-2">
              {[
                { icon: Instagram, label: 'Instagram', bg: 'bg-[#FF789A]' },
                { icon: Twitter, label: 'Twitter', bg: 'bg-[#A78BFA]' },
                { icon: Youtube, label: 'YouTube', bg: 'bg-[#C4F53B]' },
                { icon: Mail, label: 'Email', bg: 'bg-white' },
              ].map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href="#social"
                    onClick={(e) => e.preventDefault()}
                    aria-label={social.label}
                    className={`w-10 h-10 ${social.bg} text-[#171717] border-2 border-[#171717] rounded-xl flex items-center justify-center hover:-translate-y-1 transition-transform`}
                  >
                    <Icon className="w-5 h-5" strokeWidth={2.2} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-bold text-lg text-[#C4F53B] mb-4">Quick Links</h4>
            <ul className="space-y-2.5 text-sm text-neutral-300">
              <li><Link to="/" className="hover:text-[#C4F53B]">Home</Link></li>
              <li><Link to="/discover" className="hover:text-[#C4F53B]">Discover Your Style</Link></li>
              <li><Link to="/about" className="hover:text-[#C4F53B]">About Style Buddy</Link></li>
              <li><Link to="/profile" className="hover:text-[#C4F53B]">My Dashboard</Link></li>
            </ul>
          </div>

          {/* Features */}
          <div>
            <h4 className="font-display font-bold text-lg text-[#FF789A] mb-4">Features</h4>
            <ul className="space-y-2.5 text-sm text-neutral-300">
              <li><Link to="/skin-tone" className="hover:text-[#FF789A]">Colour Analysis</Link></li>
              <li><Link to="/body-shape" className="hover:text-[#FF789A]">Body Shape Analysis</Link></li>
              <li><Link to="/outfits" className="hover:text-[#FF789A]">Outfit Recommendations</Link></li>
              <li><Link to="/hairstyles" className="hover:text-[#FF789A]">Hairstyle Studio</Link></li>
              <li><Link to="/camera" className="hover:text-[#FF789A]">Virtual Style Camera</Link></li>
            </ul>
          </div>

          {/* Contact & Legal */}
          <div className="space-y-3 text-sm text-neutral-300">
            <h4 className="font-display font-bold text-lg text-[#A78BFA] mb-4">Contact</h4>
            <p>hello@stylebuddy.ai</p>
            <p>Studio 42, Fashion Tech District</p>
            <div className="pt-3 flex flex-wrap gap-4 text-xs text-neutral-400">
              <a href="#privacy" onClick={(e) => e.preventDefault()} className="hover:text-white underline">
                Privacy Policy
              </a>
              <a href="#terms" onClick={(e) => e.preventDefault()} className="hover:text-white underline">
                Terms & Conditions
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-neutral-800 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-400">
          <p>© {new Date().getFullYear()} STYLE BUDDY. All rights reserved.</p>
          <p>Frontend Prototype — Simulated AI Styling Experience.</p>
        </div>
      </div>
    </footer>
  );
}
