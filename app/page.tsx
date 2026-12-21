import Link from "next/link";
import Hero from "@/components/Hero";
import {
  Palette,
  Scissors,
  Shirt,
  Sparkles,
  Upload,
  SlidersHorizontal,
  Wand2,
  ArrowRight,
} from "lucide-react";

const FEATURES = [
  {
    title: "AI Outfit Recommendations",
    description:
      "Get curated outfit combinations tailored to your occasion, preferred clothing category, and personal vibe.",
    icon: Shirt,
    bg: "bg-[#FFE600]",
  },
  {
    title: "Hairstyle Suggestions",
    description:
      "Explore versatile haircut and styling ideas complete with maintenance levels and practical daily tips.",
    icon: Scissors,
    bg: "bg-[#C8A2FF]",
  },
  {
    title: "Color Combination Guide",
    description:
      "Discover interactive color palettes, high-contrast pairings, and fresh accent shades to experiment with.",
    icon: Palette,
    bg: "bg-[#86EFAC]",
  },
  {
    title: "Personalized Style Inspiration",
    description:
      "Save your favorite looks, build your digital wardrobe, and revisit your style history anytime.",
    icon: Sparkles,
    bg: "bg-[#3B82F6] text-white",
  },
];

const STEPS = [
  {
    step: "01",
    title: "Upload Your Photo",
    description:
      "Drag and drop a clear, well-lit photograph in JPG, PNG, or WEBP format.",
    icon: Upload,
  },
  {
    step: "02",
    title: "Choose Your Preferences",
    description:
      "Optionally select your preferred clothing category, occasion, style vibe, and favorite colors.",
    icon: SlidersHorizontal,
  },
  {
    step: "03",
    title: "Get Your Style Report",
    description:
      "Receive outfit ideas, hairstyle references, color palettes, and a complete look you can save.",
    icon: Wand2,
  },
];

export default function HomePage() {
  return (
    <div>
      <Hero />

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="mb-10 max-w-2xl">
          <span className="neo-badge bg-[#FFE600] mb-3">Core Features</span>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
            Everything you need to elevate your everyday look.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURES.map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.title}
                className="neo-card neo-card-hover p-6 flex flex-col gap-4 bg-white"
              >
                <div
                  className={`w-12 h-12 ${feat.bg} border-[2.5px] border-[#0F0F0F] rounded-xl shadow-[3px_3px_0px_#0F0F0F] flex items-center justify-center`}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-black">{feat.title}</h3>
                <p className="text-sm text-neutral-700 leading-relaxed">
                  {feat.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* How It Works */}
      <section
        id="how-it-works"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14"
      >
        <div className="neo-card bg-[#C8A2FF] p-8 sm:p-10">
          <div className="mb-8">
            <span className="neo-badge bg-white mb-3">How It Works</span>
            <h2 className="text-3xl sm:text-4xl font-black">
              From photo to full look in 3 simple steps.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="bg-white border-[2.5px] border-[#0F0F0F] rounded-2xl p-6 shadow-[4px_4px_0px_#0F0F0F] space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-black text-2xl text-[#2563EB]">
                      {item.step}
                    </span>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-black">{item.title}</h3>
                  <p className="text-sm text-neutral-700 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* About / Inclusive Styling */}
      <section
        id="about"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14"
      >
        <div className="neo-card bg-[#FFE600] p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <span className="neo-badge bg-white">Our Philosophy</span>
            <h2 className="text-3xl sm:text-4xl font-black">
              Style without assumptions.
            </h2>
            <p className="text-base font-medium text-neutral-800 leading-relaxed">
              STYLEMATE AI never guesses your gender, body shape, or identity
              from a photograph. You choose your preferred clothing category,
              occasion, and color direction—we bring the creative fashion
              inspiration.
            </p>
          </div>
          <Link
            href="/upload"
            className="neo-btn bg-[#0F0F0F] text-[#FFFDF5] px-7 py-4 text-base shrink-0"
          >
            <span>Try StyleMate Free</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
