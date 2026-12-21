"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bookmark,
  LayoutDashboard,
  Sparkles,
  Upload,
  User,
} from "lucide-react";

const SIDEBAR_ITEMS = [
  { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { label: "Saved Styles", href: "/saved", icon: Bookmark },
  { label: "Upload Photo", href: "/upload", icon: Upload },
  { label: "Latest Results", href: "/results", icon: Sparkles },
  { label: "Edit Profile", href: "/profile", icon: User },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-full lg:w-64 shrink-0">
      <div className="neo-card p-3 sm:p-4 bg-white flex lg:flex-col gap-2 overflow-x-auto">
        {SIDEBAR_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border-2 font-bold text-sm whitespace-nowrap transition-all ${
                active
                  ? "bg-[#FFE600] border-[#0F0F0F] shadow-[3px_3px_0px_#0F0F0F]"
                  : "border-transparent hover:border-[#0F0F0F] hover:bg-[#FFFDF5]"
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </aside>
  );
}
