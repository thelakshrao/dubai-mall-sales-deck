"use client";
import Image from "next/image";
import Overview from "@/sections/OverviewSection";
import Event from "@/sections/EventsSection";
import hero1 from "@/img/hero1.webp";
import hero2 from "@/img/hero2.webp";
import hero3 from "@/img/hero3.webp";

export default function Home() {
  return (
    <>
      <div className="min-h-screen bg-white text-black font-sans overflow-x-hidden">

        {/* ── HERO ── */}
        <section className="pt-24 pb-16 px-5 md:px-10 max-w-350 mx-auto">
          {/* Top label */}
          <div className="flex items-center justify-center gap-2 mb-6">
            <span className="w-6 h-px bg-[#C9A84C]" />
            <span className="text-[#C9A84C] text-xs tracking-[0.2em] uppercase font-medium">
              World's #1 Shopping Destination
            </span>
            <span className="w-6 h-px bg-[#C9A84C]" />
          </div>

          {/* Main headline */}
          <h1 className="text-center text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-black leading-tight mb-4">
            Where the World
            <br />
            <span className="text-[#C9A84C]">Comes to Be.</span>
          </h1>

          <p className="text-center text-zinc-500 text-base md:text-lg max-w-2xl mx-auto mb-12 leading-relaxed">
            Dubai Mall is the world's largest shopping and leisure destination —
            attracting over 105 million visitors annually, adjacent to the Burj
            Khalifa.
          </p>

          {/* ── CENTRAL IMAGE CARD with floating badges ── */}
          <div className="relative mx-auto max-w-275">
            {/* Main image */}
            <div className="relative rounded-2xl overflow-hidden w-full aspect-video shadow-2xl">
              <Image
                src={hero1}
                alt="Dubai Mall"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-transparent" />

              {/* CTA inside image */}
              <div className="absolute bottom-6 right-35">
                <a
                  href="#overview"
                  className="flex items-center gap-3 bg-white text-black text-sm font-medium px-6 py-3.5 rounded-full shadow-lg hover:bg-[#C9A84C] hover:text-white transition-all duration-300"
                >
                  Explore the Deck
                  <span className="bg-black text-white w-6 h-6 rounded-full flex items-center justify-center text-xs">
                    +
                  </span>
                </a>
              </div>
            </div>

            {/* FLOATING CARD — top left */}
            <div className="absolute -top-5 -left-4 md:-left-10 bg-white rounded-2xl shadow-xl px-5 py-4 w-44 border border-zinc-100">
              <p className="text-zinc-400 text-[10px] tracking-widest uppercase mb-1">
                Annual Visitors
              </p>
              <p className="text-black text-2xl font-bold">105M</p>
              <p className="text-[#C9A84C] text-[10px] tracking-wide mt-1">
                ↑ 19% from last year
              </p>
            </div>

            {/* FLOATING CARD — top right */}
            <div className="absolute -top-5 -right-4 md:-right-10 bg-white rounded-2xl shadow-xl px-5 py-4 w-48 border border-zinc-100">
              <p className="text-zinc-400 text-[10px] tracking-widest uppercase mb-1">
                Retail Stores
              </p>
              <p className="text-black text-2xl font-bold">1,200+</p>
              <p className="text-zinc-400 text-[10px] tracking-wide mt-1">
                Luxury · Fashion · Lifestyle
              </p>
            </div>

            {/* FLOATING CARD — bottom left with mini bar chart */}
            <div className="absolute -bottom-5 -left-4 md:-left-10 bg-white rounded-2xl shadow-xl px-5 py-4 w-52 border border-zinc-100">
              <p className="text-zinc-400 text-[10px] tracking-widest uppercase mb-2">
                Growth Trajectory
              </p>
              <div className="flex items-end gap-1 mb-2">
                {[4, 6, 5, 8, 7, 9, 8, 10, 9, 11, 10, 12].map((h, i) => (
                  <div
                    key={i}
                    className="bg-[#C9A84C] rounded-sm w-2"
                    style={{ height: `${h * 3}px`, opacity: 0.4 + i * 0.05 }}
                  />
                ))}
              </div>
              <p className="text-black text-lg font-bold">13M sq ft</p>
              <p className="text-zinc-400 text-[10px]">Total property area</p>
            </div>

            {/* FLOATING IMAGE — bottom right */}
            <div className="absolute -bottom-5 -right-4 md:-right-10 rounded-2xl overflow-hidden shadow-xl w-32 h-28 md:w-44 md:h-36 border-4 border-white">
              <Image
                src={hero2}
                alt="Dubai Mall interior"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* ── BOTTOM STATS ROW ── */}
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-275 mx-auto">
            {[
              {
                val: "120+",
                label: "Restaurants & Cafés",
                sub: "Global cuisines",
              },
              { val: "22", label: "Cinema Screens", sub: "Reel Cinemas" },
              {
                val: "14,000+",
                label: "Parking Spaces",
                sub: "Valet available",
              },
              {
                val: "#1",
                label: "Most Visited Mall",
                sub: "Globally since 2011",
              },
            ].map((s) => (
              <div
                key={s.label}
                className="bg-zinc-50 rounded-2xl px-6 py-5 border border-zinc-100 hover:border-[#C9A84C]/40 transition-colors duration-300"
              >
                <p className="text-black text-2xl font-bold mb-1">{s.val}</p>
                <p className="text-zinc-700 text-sm font-medium">{s.label}</p>
                <p className="text-zinc-400 text-xs mt-0.5">{s.sub}</p>
              </div>
            ))}
          </div>

          {/* ── THIRD IMAGE — editorial strip ── */}
          <div className="mt-8 relative rounded-2xl overflow-hidden w-full max-w-275 mx-auto h-48 md:h-64">
            <Image
              src={hero3}
              alt="Dubai Fountain"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-r from-black/60 to-transparent flex items-center pl-8 md:pl-12">
              <div>
                <p className="text-white/60 text-xs tracking-widest uppercase mb-2">
                  Iconic Landmark
                </p>
                <p className="text-white text-2xl md:text-3xl font-bold leading-tight">
                  Dubai Fountain —{" "}
                  <span className="text-[#C9A84C]">the world's largest.</span>
                </p>
              </div>
            </div>
          </div>

          {/* ── SCROLLING MARQUEE ── */}
          <div className="mt-10 overflow-hidden border-t border-zinc-100 pt-6">
            <div className="flex gap-8 animate-marquee whitespace-nowrap">
              {[
                "Dubai Aquarium",
                "Fashion Avenue",
                "Dubai Fountain",
                "Olympic Ice Rink",
                "22 Cinema Screens",
                "KidZania",
                "Play DXB",
                "Gold Souk",
                "Reel Cinemas",
                "Dubai Dino",
                "Dubai Aquarium",
                "Fashion Avenue",
                "Dubai Fountain",
                "Olympic Ice Rink",
                "22 Cinema Screens",
                "KidZania",
                "Play DXB",
                "Gold Souk",
              ].map((item, i) => (
                <span
                  key={i}
                  className="text-zinc-300 text-[11px] tracking-[0.2em] uppercase shrink-0 flex items-center gap-8"
                >
                  {item}
                  <span className="text-[#C9A84C]">·</span>
                </span>
              ))}
            </div>
          </div>
        </section>

        <style>{`
        @keyframes marquee {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
          display: flex;
          width: max-content;
        }
      `}</style>
      </div>
      <Overview />
      <Event />
    </>
  );
}
