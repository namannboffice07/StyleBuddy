"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, Sparkles, X, Bookmark, User } from "lucide-react";
import { useApp } from "@/lib/app-context";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Discover Styles", href: "/explore" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "About", href: "/#about" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { savedOutfits, savedHairstyles } = useApp();
  const savedCount = savedOutfits.length + savedHairstyles.length;

  return (
    <header className="sticky top-0 z-40 bg-[#FFFDF5] border-b-[2.5px] border-[#0F0F0F]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group shrink-0">
          <div className="w-10 h-10 bg-[#FFE600] border-[2.5px] border-[#0F0F0F] rounded-xl shadow-[3px_3px_0px_#0F0F0F] flex items-center justify-center group-hover:-translate-y-0.5 transition-transform">
            <Sparkles className="w-5 h-5 text-[#0F0F0F]" />
          </div>
          <span className="font-black text-xl tracking-tight">
            STYLEMATE <span className="bg-[#C8A2FF] px-1.5 py-0.5 border-2 border-[#0F0F0F] rounded-md text-sm">AI</span>
          </span>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-6">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`font-bold text-sm transition-colors hover:text-[#2563EB] ${
                  active ? "underline decoration-[3px] underline-offset-4" : ""
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/hairstyles"
            className={`font-bold text-sm transition-colors hover:text-[#2563EB] ${
              pathname === "/hairstyles"
                ? "underline decoration-[3px] underline-offset-4"
                : ""
            }`}
          >
            Hairstyles
          </Link>
        </nav>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-3">
          <Link
            href="/saved"
            className="neo-btn bg-white px-3 py-2 text-sm"
            title="Saved Styles"
          >
            <Bookmark className="w-4 h-4" />
            <span>Saved ({savedCount})</span>
          </Link>
          <Link
            href="/dashboard"
            className="neo-btn bg-[#C8A2FF] px-3 py-2 text-sm"
            title="Dashboard"
          >
            <User className="w-4 h-4" />
            <span>Dashboard</span>
          </Link>
          <Link href="/login" className="font-bold text-sm px-2 hover:underline">
            Login / Sign Up
          </Link>
          <Link
            href="/upload"
            className="neo-btn bg-[#FFE600] px-4 py-2 text-sm"
          >
            Get Started
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden neo-btn bg-[#FFE600] p-2"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t-[2.5px] border-[#0F0F0F] bg-[#FFFDF5] px-4 py-5 space-y-3">
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="font-bold text-base py-2 px-3 rounded-xl hover:bg-[#FFE600] border-2 border-transparent hover:border-[#0F0F0F]"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/hairstyles"
              onClick={() => setMobileOpen(false)}
              className="font-bold text-base py-2 px-3 rounded-xl hover:bg-[#FFE600]"
            >
              Hairstyles
            </Link>
            <Link
              href="/saved"
              onClick={() => setMobileOpen(false)}
              className="font-bold text-base py-2 px-3 rounded-xl hover:bg-[#C8A2FF]"
            >
              Saved Styles ({savedCount})
            </Link>
            <Link
              href="/dashboard"
              onClick={() => setMobileOpen(false)}
              className="font-bold text-base py-2 px-3 rounded-xl hover:bg-[#C8A2FF]"
            >
              Dashboard
            </Link>
          </div>
          <div className="pt-3 border-t-2 border-[#0F0F0F] flex flex-col sm:flex-row gap-3">
            <Link
              href="/login"
              onClick={() => setMobileOpen(false)}
              className="neo-btn bg-white px-4 py-2.5 text-sm flex-1"
            >
              Login / Sign Up
            </Link>
            <Link
              href="/upload"
              onClick={() => setMobileOpen(false)}
              className="neo-btn bg-[#FFE600] px-4 py-2.5 text-sm flex-1"
            >
              Get Started
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
