"use client";
import React from "react";
import Image from "next/image";

import HeroExterior from "@/img/hero2.webp";
import Hero1 from "@/img/hero1.webp";
import Hero3 from "@/img/hero3.webp";
import Overview1 from "@/img/overview1.webp";
import Overview2 from "@/img/overview2.webp";
import Overview3 from "@/img/overview3.webp";
import EventTech from "@/img/event-tech.webp";
import EventIconic from "@/img/event-iconic.webp";
import EventAction from "@/img/event-action.webp";

const Page = () => {
  const cards = [
    {
      title: "Fashion Avenue",
      desc: "Step into the epicenter of luxury with over 80 high-end brands and global flagships.",
      img: Overview1,
      tag: "Premium",
    },
    {
      title: "Grand Atrium",
      desc: "Experience the architectural heart of the mall, hosting world-class events and activations.",
      img: Overview2,
      tag: "Iconic",
      highlight: true,
    },
    {
      title: "The Aquarium",
      desc: "Discover one of the largest suspended aquariums in the world with thousands of aquatic animals.",
      img: Overview3,
      tag: "Nature",
    },
    {
      title: "Chinatown",
      desc: "Explore a vibrant cultural district offering authentic flavors and immersive shopping.",
      img: Hero1,
      tag: "Culture",
    },
    {
      title: "Zabeel Extension",
      desc: "A seamless connection to expanded retail therapy and unique dining concepts.",
      img: Hero3,
      tag: "Modern",
    },
  ];

  return (
    <div className="min-h-screen bg-white text-black font-sans selection:bg-[#C9A84C] selection:text-white antialiased">
      <section className="relative h-screen w-full overflow-hidden bg-white">
        <Image
          src={HeroExterior}
          alt="Luxury Property Exterior"
          fill
          priority
          className="object-cover scale-105 animate-[zoom_20s_infinite_alternate]"
        />
        <div className="absolute inset-0 bg-black/20" />

        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <span className="text-[10px] md:text-[12px] uppercase tracking-[0.5em] text-white/90 mb-6 font-medium">
            The Pinnacle of Retail
          </span>
          <h1 className="text-white text-6xl md:text-9xl font-light tracking-tighter leading-[0.9] mb-8">
            Global <br />{" "}
            <span className="italic font-extralight">Excellence.</span>
          </h1>
          <button className="group relative bg-white text-black px-12 py-5 rounded-full text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-[#C9A84C] hover:text-white transition-all duration-500 overflow-hidden">
            <span className="relative z-10">Discover Opportunities</span>
          </button>
        </div>
      </section>

      <section className="py-24 bg-white overflow-hidden">
        <div className="px-6 md:px-12 lg:px-24 max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-5xl font-light leading-tight mb-6 tracking-tight">
                A World of <span className="italic">Infinite</span>{" "}
                Possibilities.
                <span className="block text-zinc-400 text-2xl md:text-3xl mt-4 font-extralight">
                  Explore the diverse districts that define the world's most
                  visited retail destination.
                </span>
              </h2>
            </div>

            <div className="flex gap-4">
              <button className="w-14 h-14 rounded-full border border-zinc-100 flex items-center justify-center hover:bg-zinc-50 transition-all">
                <span className="font-light text-2xl">←</span>
              </button>
              <button className="w-14 h-14 rounded-full bg-zinc-900 text-white flex items-center justify-center hover:bg-black transition-all">
                <span className="font-light text-2xl">→</span>
              </button>
            </div>
          </div>
        </div>

        <div className="flex gap-6 overflow-x-auto pb-12 px-6 md:px-12 lg:px-24 no-scrollbar cursor-grab active:cursor-grabbing">
          {cards.map((card, index) => (
            <div
              key={index}
              className={`relative flex-none w-[320px] md:w-105 group aspect-3/4 rounded-[40px] overflow-hidden ${card.highlight ? "p-1 bg-zinc-900" : ""}`}
            >
              <div
                className={`relative h-full w-full rounded-[38px] overflow-hidden ${card.highlight ? "border-2 border-[#C9A84C]/40" : ""}`}
              >
                <Image
                  src={card.img}
                  alt={card.title}
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/20 to-transparent" />

                <div className="absolute bottom-10 left-10 right-10 text-white">
                  <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-[#C9A84C] mb-4 block">
                    {card.tag}
                  </span>
                  <h3 className="text-3xl font-light mb-4 uppercase tracking-tighter">
                    {card.title}
                  </h3>
                  <p className="text-sm text-zinc-300 font-light mb-8 line-clamp-2 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                    {card.desc}
                  </p>
                  <div className="flex items-center gap-4">
                    <button
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-500 ${card.highlight ? "bg-[#C9A84C]" : "bg-white text-black"}`}
                    >
                      <span className="rotate-45 text-xl font-bold">
                        →
                      </span>
                    </button>
                    <span className="text-[10px] uppercase tracking-widest font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                      Explore District
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-2 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto text-center mb-24">
          <span className="text-[11px] uppercase tracking-[0.4em] text-[#C9A84C] font-bold mb-6 block">
            Seamless Connectivity
          </span>
          <h2 className="text-5xl md:text-7xl font-light tracking-tighter text-zinc-900">
            The Mall in Your{" "}
            <span className="italic font-extralight text-zinc-400">
              Pocket.
            </span>
          </h2>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 items-center">
          <div className="relative group">
            <div className="bg-zinc-50 rounded-[60px] p-4 shadow-xl border-10 border-zinc-100 aspect-9/18 overflow-hidden relative">
              <Image
                src={EventTech}
                alt="Digital Concierge"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-10 left-8 right-8 text-white">
                <p className="text-[10px] uppercase tracking-widest font-bold mb-2">
                  Smart Wayfinding
                </p>
                <h4 className="text-xl font-light">Indoor GPS</h4>
              </div>
            </div>
          </div>

          <div className="relative group md:-translate-y-12">
            <div className="bg-zinc-900 rounded-[60px] p-4 shadow-2xl border-10 border-zinc-900 aspect-9/18 overflow-hidden relative">
              <Image
                src={EventIconic}
                alt="VIP Rewards"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-1000 opacity-80"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-12 left-8 right-8 text-white">
                <span className="bg-[#C9A84C] text-white text-[8px] px-3 py-1 rounded-full uppercase tracking-widest mb-4 inline-block">
                  Exclusive
                </span>
                <h4 className="text-2xl font-light mb-2 uppercase tracking-tighter">
                  The Emar Rewards
                </h4>
                <p className="text-zinc-400 text-xs font-light leading-relaxed">
                  Earn Skywards Miles with every luxury purchase.
                </p>
              </div>
            </div>
            <div className="absolute -inset-4 border border-[#C9A84C]/20 rounded-[70px] -z-10 animate-pulse" />
          </div>

          <div className="relative group">
            <div className="bg-zinc-50 rounded-[60px] p-4 shadow-xl border-10 border-zinc-100 aspect-9/18 overflow-hidden relative">
              <Image
                src={EventAction}
                alt="Dining Reservations"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-10 left-8 right-8 text-white">
                <p className="text-[10px] uppercase tracking-widest font-bold mb-2">
                  Gourmet Guide
                </p>
                <h4 className="text-xl font-light">Table Booking</h4>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-32 text-center">
          <button className="px-10 py-4 rounded-full border border-zinc-200 text-[10px] uppercase tracking-[0.4em] font-bold hover:bg-zinc-900 hover:text-white transition-all duration-500">
            Download the Official App
          </button>
        </div>
      </section>

      <style jsx global>{`
        @keyframes zoom {
          from {
            transform: scale(1.05);
          }
          to {
            transform: scale(1.15);
          }
        }
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
};

export default Page;
