import React from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  ArrowRight,
  Palette,
  Scissors,
  Shirt,
  Camera,
  UserCheck,
  Heart,
  Zap,
  ShieldCheck,
  Star,
} from 'lucide-react';
import { useStyle } from '../context/StyleContext';

const TRENDING_LOOKS = [
  {
    id: 'trend-1',
    title: 'Neon Lime & Lilac Layer',
    category: 'Streetwear',
    occasion: 'Weekend',
    colors: ['#C4F53B', '#A78BFA', '#171717'],
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80',
    tag: 'Hot Right Now',
  },
  {
    id: 'trend-2',
    title: 'Coral Tailored Monochrome',
    category: 'Smart Casual',
    occasion: 'Brunch',
    colors: ['#FF789A', '#FFF9EF', '#171717'],
    image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=600&q=80',
    tag: 'Editor Pick',
  },
  {
    id: 'trend-3',
    title: 'Minimalist Cream & Ink',
    category: 'Editorial',
    occasion: 'Work',
    colors: ['#FFF9EF', '#171717', '#A78BFA'],
    image: 'https://images.unsplash.com/photo-1483985988635-76728e1935b8?auto=format&fit=crop&w=600&q=80',
    tag: 'Classic',
  },
];

const HAIRSTYLE_PREVIEWS = [
  {
    name: 'Textured Wolf Cut',
    face: 'Oval & Heart',
    vibe: 'Edgy',
    bg: 'bg-[#A78BFA]',
    image: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=500&q=80',
  },
  {
    name: 'Sleek Blunt Bob',
    face: 'Round & Square',
    vibe: 'Chic',
    bg: 'bg-[#C4F53B]',
    image: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=500&q=80',
  },
  {
    name: 'Soft Curtain Layers',
    face: 'All Face Shapes',
    vibe: 'Effortless',
    bg: 'bg-[#FF789A]',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=500&q=80',
  },
];

export default function HomePage() {
  const { toggleWishlist, isSaved } = useStyle();

  return (
    <div className="overflow-x-hidden">
      {/* HERO SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Content */}
          <div className="lg:col-span-6 space-y-6">
            <div className="brutal-badge bg-[#C4F53B]">
              <Sparkles className="w-3.5 h-3.5" /> AI-Powered Personal Stylist
            </div>

            <h1 className="font-display font-black text-5xl sm:text-6xl xl:text-7xl leading-[0.95] tracking-tight text-[#171717]">
              YOUR STYLE.{' '}
              <span className="inline-block bg-[#A78BFA] px-3 py-1 border-[3px] border-[#171717] rounded-2xl shadow-[5px_5px_0px_0px_#171717] -rotate-1 mt-2">
                YOUR RULES.
              </span>
            </h1>

            <p className="text-lg sm:text-xl font-medium text-neutral-800 max-w-xl leading-relaxed">
              Discover the colours, outfits and hairstyles that make you look your best. Tailored
              to your skin tone, body shape, and personal vibe.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link to="/discover" className="brutal-btn bg-[#C4F53B] text-[#171717] text-base">
                Find My Style <ArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/outfits" className="brutal-btn bg-white text-[#171717] text-base">
                Explore Looks
              </Link>
            </div>

            {/* Mini Stats */}
            <div className="grid grid-cols-3 gap-3 pt-4 max-w-md">
              {[
                { val: '50K+', label: 'Outfits Curated', bg: 'bg-white' },
                { val: '12+', label: 'Colour Palettes', bg: 'bg-[#FF789A]' },
                { val: '100%', label: 'Personalized', bg: 'bg-[#A78BFA]' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className={`${stat.bg} border-[3px] border-[#171717] rounded-xl p-3 shadow-[3px_3px_0px_0px_#171717]`}
                >
                  <p className="font-display font-black text-xl sm:text-2xl">{stat.val}</p>
                  <p className="text-xs font-bold leading-tight">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Visual + Floating Stickers */}
          <div className="lg:col-span-6 relative">
            {/* Geometric Background Shapes */}
            <div className="absolute -top-6 -left-4 w-24 h-24 bg-[#C4F53B] border-[3px] border-[#171717] rounded-full -z-10" />
            <div className="absolute -bottom-6 -right-4 w-32 h-32 bg-[#FF789A] border-[3px] border-[#171717] rounded-3xl rotate-12 -z-10" />

            <div className="brutal-card p-3 bg-[#A78BFA] relative">
              <img
                src="https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=900&q=80"
                alt="Fashion editorial model"
                className="w-full h-[440px] sm:h-[520px] object-cover rounded-xl border-[3px] border-[#171717]"
              />

              {/* Floating Sticker 1 */}
              <div className="animate-float-slow absolute -top-5 -right-3 sm:right-6 bg-[#C4F53B] border-[3px] border-[#171717] rounded-2xl px-4 py-2.5 shadow-[4px_4px_0px_0px_#171717] rotate-3">
                <p className="font-display font-black text-sm flex items-center gap-1.5">
                  <Palette className="w-4 h-4" /> Warm Undertone Match!
                </p>
              </div>

              {/* Floating Sticker 2 */}
              <div className="animate-float-reverse absolute bottom-8 -left-4 sm:-left-8 bg-white border-[3px] border-[#171717] rounded-2xl px-4 py-3 shadow-[4px_4px_0px_0px_#171717] -rotate-3">
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-1">
                    <span className="w-5 h-5 rounded-full bg-[#A78BFA] border-2 border-[#171717]" />
                    <span className="w-5 h-5 rounded-full bg-[#C4F53B] border-2 border-[#171717]" />
                    <span className="w-5 h-5 rounded-full bg-[#FF789A] border-2 border-[#171717]" />
                  </div>
                  <span className="font-display font-bold text-xs">98% Style Match</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW STYLE BUDDY WORKS */}
      <section className="bg-[#C4F53B] border-y-[3px] border-[#171717] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <span className="brutal-badge bg-white mb-3">3 Simple Steps</span>
              <h2 className="font-display font-black text-3xl sm:text-5xl">
                HOW STYLE BUDDY WORKS
              </h2>
            </div>
            <Link to="/discover" className="brutal-btn bg-white text-sm">
              Start Your Analysis <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                step: '01',
                title: 'Analyze Your Features',
                desc: 'Share your skin tone, body shape, or snap a quick photo with our Style Camera.',
                icon: Camera,
                bg: 'bg-white',
              },
              {
                step: '02',
                title: 'Get AI Recommendations',
                desc: 'Our engine curates your personal colour palette, silhouettes, and hairstyles.',
                icon: Sparkles,
                bg: 'bg-[#A78BFA]',
              },
              {
                step: '03',
                title: 'Save & Rock Your Look',
                desc: 'Build your wishlist, mix & match outfits, and step out with total confidence.',
                icon: Heart,
                bg: 'bg-[#FF789A]',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.step} className={`brutal-card-hover ${item.bg} p-6`}>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-display font-black text-4xl">{item.step}</span>
                    <div className="w-12 h-12 bg-white border-[3px] border-[#171717] rounded-xl flex items-center justify-center shadow-[3px_3px_0px_0px_#171717]">
                      <Icon className="w-6 h-6" />
                    </div>
                  </div>
                  <h3 className="font-display font-bold text-2xl mb-2">{item.title}</h3>
                  <p className="font-medium text-sm leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* EXPLORE OUR FEATURES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="brutal-badge bg-[#A78BFA] mb-3">All-In-One Toolkit</span>
          <h2 className="font-display font-black text-3xl sm:text-5xl">EXPLORE OUR FEATURES</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              title: 'Skin Tone & Colour',
              desc: 'Find your undertone and unlock your best clothing shades.',
              to: '/skin-tone',
              icon: Palette,
              bg: 'bg-[#FF789A]',
            },
            {
              title: 'Body Shape Guide',
              desc: 'Discover cuts and silhouettes that flatter your proportions.',
              to: '/body-shape',
              icon: UserCheck,
              bg: 'bg-[#C4F53B]',
            },
            {
              title: 'Outfit Curations',
              desc: 'Filter looks by occasion, vibe, and your personal palette.',
              to: '/outfits',
              icon: Shirt,
              bg: 'bg-[#A78BFA]',
            },
            {
              title: 'Hairstyle Studio',
              desc: 'Match haircuts and styling ideas to your face shape.',
              to: '/hairstyles',
              icon: Scissors,
              bg: 'bg-white',
            },
          ].map((feat) => {
            const Icon = feat.icon;
            return (
              <Link
                key={feat.title}
                to={feat.to}
                className={`brutal-card-hover ${feat.bg} p-6 flex flex-col justify-between group`}
              >
                <div>
                  <div className="w-12 h-12 bg-white border-[3px] border-[#171717] rounded-xl flex items-center justify-center mb-5 shadow-[3px_3px_0px_0px_#171717] group-hover:rotate-6 transition-transform">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-display font-bold text-xl mb-2">{feat.title}</h3>
                  <p className="text-sm font-medium leading-relaxed">{feat.desc}</p>
                </div>
                <div className="mt-6 inline-flex items-center gap-1.5 font-display font-bold text-sm">
                  Try Now <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* TRENDING OUTFIT INSPIRATIONS */}
      <section className="bg-white border-y-[3px] border-[#171717] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
            <div>
              <span className="brutal-badge bg-[#FF789A] mb-3">Curated Daily</span>
              <h2 className="font-display font-black text-3xl sm:text-5xl">
                TRENDING OUTFIT INSPIRATIONS
              </h2>
            </div>
            <Link to="/outfits" className="brutal-btn bg-[#C4F53B] text-sm">
              View All Outfits <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {TRENDING_LOOKS.map((look) => {
              const saved = isSaved(look.id);
              return (
                <div key={look.id} className="brutal-card-hover overflow-hidden flex flex-col">
                  <div className="relative">
                    <img
                      src={look.image}
                      alt={look.title}
                      className="w-full h-72 object-cover border-b-[3px] border-[#171717]"
                    />
                    <span className="absolute top-3 left-3 brutal-badge bg-[#C4F53B]">
                      {look.tag}
                    </span>
                    <button
                      onClick={() => toggleWishlist(look)}
                      aria-label="Save outfit"
                      className={`absolute top-3 right-3 w-10 h-10 rounded-xl border-2 border-[#171717] shadow-[2px_2px_0px_0px_#171717] flex items-center justify-center transition-colors ${
                        saved ? 'bg-[#FF789A]' : 'bg-white hover:bg-[#FF789A]'
                      }`}
                    >
                      <Heart className={`w-5 h-5 ${saved ? 'fill-[#171717]' : ''}`} />
                    </button>
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                        {look.category} • {look.occasion}
                      </p>
                      <h3 className="font-display font-bold text-xl mt-1">{look.title}</h3>
                    </div>
                    <div className="flex items-center justify-between mt-4 pt-4 border-t-2 border-dashed border-neutral-300">
                      <div className="flex items-center gap-1.5">
                        {look.colors.map((c) => (
                          <span
                            key={c}
                            className="w-5 h-5 rounded-full border-2 border-[#171717]"
                            style={{ backgroundColor: c }}
                          />
                        ))}
                      </div>
                      <Link
                        to="/outfits"
                        className="font-display font-bold text-sm underline decoration-2 underline-offset-4"
                      >
                        See Details
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FIND YOUR PERFECT COLOUR */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="brutal-card bg-[#A78BFA] p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="brutal-badge bg-white">Colour Intelligence</span>
            <h2 className="font-display font-black text-3xl sm:text-5xl leading-tight">
              FIND YOUR PERFECT COLOUR PALETTE
            </h2>
            <p className="font-medium text-base sm:text-lg max-w-xl">
              Not every shade hits the same. Discover whether you glow in warm earth tones, cool
              jewel shades, or balanced neutrals.
            </p>
            <Link to="/skin-tone" className="brutal-btn bg-[#C4F53B] text-[#171717]">
              Analyze My Skin Tone <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
          <div className="lg:col-span-5 grid grid-cols-3 gap-3">
            {[
              { name: 'Warm', hex: '#F59E0B', sub: 'Golden' },
              { name: 'Cool', hex: '#3B82F6', sub: 'Rosy' },
              { name: 'Neutral', hex: '#10B981', sub: 'Balanced' },
              { name: 'Coral', hex: '#FF789A', sub: 'Vibrant' },
              { name: 'Lime', hex: '#C4F53B', sub: 'Electric' },
              { name: 'Lilac', hex: '#DDD6FE', sub: 'Soft' },
            ].map((swatch) => (
              <div
                key={swatch.name}
                className="bg-white border-[3px] border-[#171717] rounded-2xl p-2.5 shadow-[4px_4px_0px_0px_#171717]"
              >
                <div
                  className="w-full h-14 rounded-xl border-2 border-[#171717] mb-2"
                  style={{ backgroundColor: swatch.hex }}
                />
                <p className="font-display font-bold text-xs">{swatch.name}</p>
                <p className="text-[10px] font-semibold text-neutral-500">{swatch.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HAIRSTYLE INSPIRATION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <span className="brutal-badge bg-[#C4F53B] mb-3">Crown & Cut</span>
            <h2 className="font-display font-black text-3xl sm:text-5xl">
              HAIRSTYLE INSPIRATION
            </h2>
          </div>
          <Link to="/hairstyles" className="brutal-btn bg-[#FF789A] text-sm">
            Explore Hairstyles <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {HAIRSTYLE_PREVIEWS.map((hair) => (
            <div key={hair.name} className={`brutal-card-hover ${hair.bg} p-4`}>
              <img
                src={hair.image}
                alt={hair.name}
                className="w-full h-64 object-cover rounded-xl border-[3px] border-[#171717] mb-4"
              />
              <div className="bg-white border-2 border-[#171717] rounded-xl p-3.5">
                <div className="flex items-center justify-between">
                  <h3 className="font-display font-bold text-lg">{hair.name}</h3>
                  <span className="text-xs font-bold bg-[#FFF9EF] px-2 py-0.5 border border-[#171717] rounded-full">
                    {hair.vibe}
                  </span>
                </div>
                <p className="text-xs font-semibold text-neutral-600 mt-1">
                  Best for: {hair.face}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* WHY CHOOSE STYLE BUDDY */}
      <section className="bg-[#FF789A] border-y-[3px] border-[#171717] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-display font-black text-3xl sm:text-5xl">
              WHY CHOOSE STYLE BUDDY?
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              {
                icon: Zap,
                title: 'Instant AI Clarity',
                desc: 'No more guessing in front of the mirror. Get instant, actionable style direction.',
              },
              {
                icon: ShieldCheck,
                title: 'Built Around You',
                desc: 'Every recommendation adapts to your skin tone, body proportions, and comfort.',
              },
              {
                icon: Star,
                title: 'Bold & Trend-Forward',
                desc: 'Fresh, editorial-grade outfit & hairstyle ideas updated for modern wardrobes.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="brutal-card p-6 bg-white">
                  <div className="w-12 h-12 bg-[#C4F53B] border-[3px] border-[#171717] rounded-xl flex items-center justify-center mb-4 shadow-[3px_3px_0px_0px_#171717]">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-display font-bold text-xl mb-2">{item.title}</h3>
                  <p className="text-sm font-medium text-neutral-700 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
