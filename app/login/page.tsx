"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useApp } from "@/lib/app-context";
import { ArrowRight, Sparkles } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const { addToast } = useApp();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addToast({
      title: "Welcome back!",
      description: `Signed in as ${email || "alex.rivera@stylemate.ai"}`,
      type: "success",
    });
    router.push("/dashboard");
  };

  return (
    <div className="max-w-md mx-auto px-4 py-14 sm:py-20">
      <div className="neo-card bg-white p-7 sm:p-8 space-y-6">
        <div className="space-y-2">
          <span className="neo-badge bg-[#FFE600]">
            <Sparkles className="w-3.5 h-3.5" />
            STYLEMATE AI
          </span>
          <h1 className="text-3xl font-black">Welcome Back</h1>
          <p className="text-sm text-neutral-700">
            Log in to access your saved outfits, hairstyles, and style history.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-black uppercase">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="neo-input"
              required
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-black uppercase">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="neo-input"
              required
            />
          </div>

          <button
            type="submit"
            className="neo-btn bg-[#FFE600] w-full py-3 text-base"
          >
            <span>Log In</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <p className="text-sm text-center font-medium">
          New to STYLEMATE AI?{" "}
          <Link href="/register" className="font-black underline">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}
