"use client";

import Link from "next/link";
import Sidebar from "@/components/Sidebar";
import { useApp } from "@/lib/app-context";
import { Bookmark, Camera, Sparkles, User } from "lucide-react";

export default function DashboardPage() {
  const {
    userProfile,
    photoHistory,
    savedOutfits,
    savedHairstyles,
    savedLooks,
  } = useApp();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="flex flex-col lg:flex-row gap-8">
        <Sidebar />

        <div className="flex-1 space-y-8">
          {/* Profile Header */}
          <div className="neo-card bg-[#FFE600] p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <img
                src={userProfile.avatarUrl}
                alt={userProfile.name}
                className="w-16 h-16 rounded-2xl border-[2.5px] border-[#0F0F0F] object-cover shadow-[3px_3px_0px_#0F0F0F]"
              />
              <div>
                <h1 className="text-2xl font-black">{userProfile.name}</h1>
                <p className="text-sm font-bold text-neutral-800">
                  {userProfile.handle} • {userProfile.preferredCategory}
                </p>
              </div>
            </div>
            <Link href="/profile" className="neo-btn bg-white px-4 py-2 text-sm">
              <User className="w-4 h-4" />
              <span>Edit Profile</span>
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="neo-card p-5 bg-white">
              <p className="text-xs font-black uppercase text-neutral-500">
                Saved Outfits
              </p>
              <p className="text-3xl font-black mt-1">{savedOutfits.length}</p>
            </div>
            <div className="neo-card p-5 bg-white">
              <p className="text-xs font-black uppercase text-neutral-500">
                Saved Hairstyles
              </p>
              <p className="text-3xl font-black mt-1">{savedHairstyles.length}</p>
            </div>
            <div className="neo-card p-5 bg-white">
              <p className="text-xs font-black uppercase text-neutral-500">
                Complete Looks
              </p>
              <p className="text-3xl font-black mt-1">{savedLooks.length}</p>
            </div>
          </div>

          {/* Previously Uploaded Photos / Style History */}
          <div className="neo-card p-6 bg-white space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-black flex items-center gap-2">
                <Camera className="w-5 h-5 text-[#2563EB]" />
                Uploaded Photos &amp; Style History
              </h2>
              <Link href="/upload" className="neo-btn bg-[#FFE600] px-3.5 py-1.5 text-xs">
                + New Upload
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {photoHistory.map((item) => (
                <div
                  key={item.id}
                  className="border-2 border-[#0F0F0F] rounded-xl overflow-hidden bg-[#FFFDF5]"
                >
                  <img
                    src={item.url}
                    alt={item.fileName}
                    className="w-full h-40 object-cover border-b-2 border-[#0F0F0F]"
                  />
                  <div className="p-3 space-y-1">
                    <p className="font-bold text-xs truncate">{item.fileName}</p>
                    <p className="text-[11px] text-neutral-600">
                      {item.occasion} • {item.fashionStyle} • {item.uploadedAt}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Link
              href="/saved"
              className="neo-card neo-card-hover p-5 bg-[#C8A2FF] flex items-center justify-between"
            >
              <div>
                <h3 className="font-black text-lg">View Saved Styles</h3>
                <p className="text-xs font-semibold">
                  Manage your outfits &amp; hairstyles
                </p>
              </div>
              <Bookmark className="w-6 h-6" />
            </Link>
            <Link
              href="/results"
              className="neo-card neo-card-hover p-5 bg-[#86EFAC] flex items-center justify-between"
            >
              <div>
                <h3 className="font-black text-lg">Latest AI Results</h3>
                <p className="text-xs font-semibold">
                  Revisit your full style breakdown
                </p>
              </div>
              <Sparkles className="w-6 h-6" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
