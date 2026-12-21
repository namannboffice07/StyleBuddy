import Link from "next/link";
import { Sparkles } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#0F0F0F] text-[#FFFDF5] border-t-[3px] border-[#0F0F0F] mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 bg-[#FFE600] border-2 border-[#FFFDF5] rounded-xl flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-[#0F0F0F]" />
              </div>
              <span className="font-black text-xl tracking-tight">
                STYLEMATE AI
              </span>
            </div>
            <p className="text-sm text-neutral-300 max-w-md leading-relaxed">
              Personal fashion-tech studio helping you discover outfits,
              hairstyles, and color combinations tailored to your preferences.
            </p>
          </div>

          <div>
            <h3 className="font-black text-sm uppercase tracking-wider text-[#FFE600] mb-3">
              Explore
            </h3>
            <ul className="space-y-2 text-sm text-neutral-300">
              <li>
                <Link href="/upload" className="hover:text-[#FFE600]">
                  Upload Photo
                </Link>
              </li>
              <li>
                <Link href="/explore" className="hover:text-[#FFE600]">
                  Explore Outfits
                </Link>
              </li>
              <li>
                <Link href="/hairstyles" className="hover:text-[#FFE600]">
                  Hairstyle Gallery
                </Link>
              </li>
              <li>
                <Link href="/results" className="hover:text-[#FFE600]">
                  Sample AI Results
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-black text-sm uppercase tracking-wider text-[#C8A2FF] mb-3">
              Account
            </h3>
            <ul className="space-y-2 text-sm text-neutral-300">
              <li>
                <Link href="/dashboard" className="hover:text-[#C8A2FF]">
                  Dashboard
                </Link>
              </li>
              <li>
                <Link href="/saved" className="hover:text-[#C8A2FF]">
                  Saved Styles
                </Link>
              </li>
              <li>
                <Link href="/profile" className="hover:text-[#C8A2FF]">
                  Profile Settings
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-[#C8A2FF]">
                  Login / Register
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-neutral-800 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-400">
          <p>© {new Date().getFullYear()} STYLEMATE AI. All rights reserved.</p>
          <p>Designed with Neo-Brutalism UI • Demo AI Service Layer</p>
        </div>
      </div>
    </footer>
  );
}
