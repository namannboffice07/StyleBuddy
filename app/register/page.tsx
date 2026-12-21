"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useApp } from "@/lib/app-context";
import { ArrowRight, Sparkles } from "lucide-react";

export default function RegisterPage() {
  const router = useRouter();
  const { addToast } = useApp();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addToast({
      title: "Account Created!",
      description: `Welcome to STYLEMATE AI, ${name || "Stylist"}!`,
      type: "success",
    });
    router.push("/upload");
  };

  return (
    <div className="max-w-md mx-auto px-4 py-14 sm:py-20">
      <div className="neo-card bg-white p-7 sm:p-8 space-y-6">
        <div className="space-y-2">
          <span className="neo-badge bg-[#C8A2FF]">
            <Sparkles className="w-3.5 h-3.5" />
            Join STYLEMATE AI
          </span>
          <h1 className="text-3xl font-black">Create Account</h1>
          <p className="text-sm text-neutral-700">
            Start building your personalized AI lookbook today.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-black uppercase">Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Alex Rivera"
              className="neo-input"
              required
            />
          </div>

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
              placeholder="Create a strong password"
              className="neo-input"
              required
            />
          </div>

          <button
            type="submit"
            className="neo-btn bg-[#C8A2FF] w-full py-3 text-base"
          >
            <span>Get Started</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <p className="text-sm text-center font-medium">
          Already have an account?{" "}
          <Link href="/login" className="font-black underline">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}
