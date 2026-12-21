"use client";

import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import { useApp } from "@/lib/app-context";
import { ClothingCategory, Occasion } from "@/lib/types";
import { Save } from "lucide-react";

const CATEGORIES: ClothingCategory[] = [
  "Unisex / Gender-Neutral",
  "Womenswear",
  "Menswear",
  "All",
];

const OCCASIONS: Occasion[] = [
  "Casual",
  "College",
  "Office",
  "Party",
  "Wedding",
];

export default function ProfilePage() {
  const { userProfile, updateProfile } = useApp();
  const [form, setForm] = useState(userProfile);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile(form);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="flex flex-col lg:flex-row gap-8">
        <Sidebar />

        <div className="flex-1">
          <form
            onSubmit={handleSubmit}
            className="neo-card bg-white p-6 sm:p-8 space-y-6"
          >
            <div>
              <span className="neo-badge bg-[#C8A2FF] mb-2">Account</span>
              <h1 className="text-3xl font-black">Edit Style Profile</h1>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label className="text-xs font-black uppercase">Full Name</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="neo-input"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-black uppercase">Handle</label>
                <input
                  type="text"
                  value={form.handle}
                  onChange={(e) => setForm({ ...form, handle: e.target.value })}
                  className="neo-input"
                  required
                />
              </div>

              <div className="space-y-1.5 sm:col-span-2">
                <label className="text-xs font-black uppercase">Email</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="neo-input"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-black uppercase">
                  Preferred Clothing Category
                </label>
                <select
                  value={form.preferredCategory}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      preferredCategory: e.target.value as ClothingCategory,
                    })
                  }
                  className="neo-input"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-black uppercase">
                  Favorite Occasion
                </label>
                <select
                  value={form.favoriteOccasion}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      favoriteOccasion: e.target.value as Occasion,
                    })
                  }
                  className="neo-input"
                >
                  {OCCASIONS.map((occ) => (
                    <option key={occ} value={occ}>
                      {occ}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5 sm:col-span-2">
                <label className="text-xs font-black uppercase">Style Bio</label>
                <textarea
                  rows={3}
                  value={form.bio}
                  onChange={(e) => setForm({ ...form, bio: e.target.value })}
                  className="neo-input"
                />
              </div>
            </div>

            <button
              type="submit"
              className="neo-btn bg-[#FFE600] px-6 py-3 text-sm"
            >
              <Save className="w-4 h-4" />
              <span>Save Changes</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
