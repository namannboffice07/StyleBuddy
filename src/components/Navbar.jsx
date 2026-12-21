import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles, Search, Menu, X, User, ArrowRight } from 'lucide-react';
import Modal from './Modal';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/discover', label: 'Discover' },
  { to: '/outfits', label: 'Outfits' },
  { to: '/hairstyles', label: 'Hairstyles' },
  { to: '/skin-tone', label: 'Colour Analysis' },
  { to: '/camera', label: 'Style Camera' },
];

const QUICK_SEARCH_ROUTES = [
  { label: 'Outfit Recommendations', to: '/outfits' },
  { label: 'Skin Tone & Colour Analysis', to: '/skin-tone' },
  { label: 'Body Shape Analysis', to: '/body-shape' },
  { label: 'Hairstyle Discovery', to: '/hairstyles' },
  { label: 'Virtual Style Camera', to: '/camera' },
  { label: 'Saved Outfits / Wishlist', to: '/wishlist' },
  { label: 'About Style Buddy', to: '/about' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const filteredSearch = QUICK_SEARCH_ROUTES.filter((r) =>
    r.label.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <>
      <header className="sticky top-0 z-50 bg-[#FFF9EF]/95 backdrop-blur-sm border-b-[3px] border-[#171717]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link
              to="/"
              className="flex items-center gap-2.5 group"
              onClick={() => setMobileOpen(false)}
            >
              <div className="w-11 h-11 bg-[#C4F53B] border-[3px] border-[#171717] rounded-xl shadow-[3px_3px_0px_0px_#171717] flex items-center justify-center group-hover:rotate-6 transition-transform">
                <Sparkles className="w-6 h-6 text-[#171717]" strokeWidth={2.5} />
              </div>
              <span className="font-display font-black text-xl sm:text-2xl tracking-tight text-[#171717]">
                STYLE BUDDY
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `px-3.5 py-2 rounded-xl font-display font-bold text-sm border-2 transition-all ${
                      isActive
                        ? 'bg-[#C4F53B] border-[#171717] shadow-[3px_3px_0px_0px_#171717] -translate-y-0.5'
                        : 'border-transparent hover:border-[#171717] hover:bg-white'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>

            {/* Right Actions */}
            <div className="hidden lg:flex items-center gap-3">
              <button
                onClick={() => setSearchOpen(true)}
                aria-label="Search"
                className="p-2.5 bg-white border-[3px] border-[#171717] rounded-xl shadow-[3px_3px_0px_0px_#171717] hover:bg-[#A78BFA] transition-colors"
              >
                <Search className="w-5 h-5" strokeWidth={2.5} />
              </button>
              <Link
                to="/profile"
                aria-label="Profile"
                className="p-2.5 bg-white border-[3px] border-[#171717] rounded-xl shadow-[3px_3px_0px_0px_#171717] hover:bg-[#FF789A] transition-colors"
              >
                <User className="w-5 h-5" strokeWidth={2.5} />
              </Link>
              <Link
                to="/discover"
                className="brutal-btn bg-[#C4F53B] text-[#171717] px-4 py-2.5 text-sm"
              >
                Get Started <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Mobile Hamburger */}
            <div className="flex lg:hidden items-center gap-2">
              <button
                onClick={() => setSearchOpen(true)}
                aria-label="Search"
                className="p-2 bg-white border-2 border-[#171717] rounded-xl shadow-[2px_2px_0px_0px_#171717]"
              >
                <Search className="w-5 h-5" />
              </button>
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="p-2 bg-[#C4F53B] border-2 border-[#171717] rounded-xl shadow-[2px_2px_0px_0px_#171717]"
                aria-label="Toggle Menu"
              >
                {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Animated Mobile Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="lg:hidden overflow-hidden bg-white border-t-[3px] border-[#171717]"
            >
              <div className="p-4 space-y-2">
                {[...NAV_LINKS, { to: '/body-shape', label: 'Body Shape' }, { to: '/profile', label: 'My Profile' }, { to: '/wishlist', label: 'Saved Outfits' }].map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `block px-4 py-3 rounded-xl font-display font-bold border-2 transition-all ${
                        isActive
                          ? 'bg-[#C4F53B] border-[#171717] shadow-[3px_3px_0px_0px_#171717]'
                          : 'border-transparent hover:bg-[#FFF9EF]'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Quick Search Modal */}
      <Modal isOpen={searchOpen} onClose={() => setSearchOpen(false)} title="Quick Style Search">
        <div className="space-y-4">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search outfits, colour analysis, body shape..."
            className="brutal-input"
            autoFocus
          />
          <div className="space-y-2">
            {filteredSearch.map((item) => (
              <button
                key={item.to}
                onClick={() => {
                  navigate(item.to);
                  setSearchOpen(false);
                }}
                className="w-full text-left px-4 py-3 bg-white border-2 border-[#171717] rounded-xl font-display font-bold text-sm hover:bg-[#C4F53B] transition-colors flex items-center justify-between"
              >
                {item.label}
                <ArrowRight className="w-4 h-4" />
              </button>
            ))}
          </div>
        </div>
      </Modal>
    </>
  );
}
