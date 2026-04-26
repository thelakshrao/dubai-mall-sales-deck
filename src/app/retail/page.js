'use client'
import React from "react";
import Image from "next/image";
import HeroExterior from "@/img/event-hero.webp";
import Corridor from "@/img/hero_flagship_store.webp";
import Atrium from "@/img/brand_activation_atrium.webp";
import Flagship from "@/img/fashion_avenue_corridor.webp";
import EventHero from "@/img/event-hero.webp";
import InteriorThumb from "@/img/interior_thumbnail.webp";

const page = () => {
  const retailUnits = [
    {
      id: 1,
      title: "Fashion Avenue Flagship",
      category: "Luxury Retail",
      size: "18,400 SQFT",
      location: "Level 1",
      image: Flagship,
      status: "Available",
    },
    {
      id: 2,
      title: "Grand Atrium Concept",
      category: "Brand Activation",
      size: "4,200 SQFT",
      location: "Ground Floor",
      image: Atrium,
      status: "Limited",
    },
    {
      id: 3,
      title: "Premium Corridor Unit",
      category: "Lifestyle / Boutique",
      size: "2,150 SQFT",
      location: "Level 2",
      image: Corridor,
      status: "Available",
    },
  ];

  return (
    <div className="min-h-screen bg-white text-black font-sans selection:bg-[#C9A84C] selection:text-white">
      
      <section className="p-4 mt-10 md:p-8">
        <div className="relative h-[85vh] w-full rounded-[40px] overflow-hidden group">
          <Image
            src={HeroExterior}
            alt="Property Exterior"
            fill
            priority
            className="object-cover scale-105 group-hover:scale-100 transition-transform duration-1000"
          />
          <div className="absolute inset-0 bg-black/30" />

          <div className="absolute inset-0 flex flex-col justify-center px-10 md:px-24">
            <h1 className="text-white text-6xl md:text-8xl font-light tracking-tighter leading-none mb-6">
              Prime Retail <br />
              <span className="italic text-white/90">Destinations.</span>
            </h1>

            <div className="mt-12 bg-white/95 backdrop-blur-md rounded-3xl p-2 max-w-4xl shadow-2xl flex flex-col md:flex-row items-center gap-2">
              <div className="flex-1 px-8 py-4 border-r border-zinc-100">
                <span className="block text-[10px] uppercase tracking-widest text-zinc-400 mb-1 font-bold">
                  Category
                </span>
                <span className="text-sm font-medium">Luxury Retail</span>
              </div>
              <div className="flex-1 px-8 py-4 border-r border-zinc-100">
                <span className="block text-[10px] uppercase tracking-widest text-zinc-400 mb-1 font-bold">
                  Zone
                </span>
                <span className="text-sm font-medium">Fashion Avenue</span>
              </div>
              <div className="flex-1 px-8 py-4">
                <span className="block text-[10px] uppercase tracking-widest text-zinc-400 mb-1 font-bold">
                  Inquiry
                </span>
                <span className="text-sm font-medium">Immediate Occupancy</span>
              </div>
              <button className="bg-black text-white px-10 py-5 rounded-2xl hover:bg-[#C9A84C] transition-colors duration-300 text-xs uppercase tracking-widest font-bold">
                Check Status
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-8 py-32 grid grid-cols-1 md:grid-cols-12 gap-16 items-center">
        <div className="md:col-span-5 order-2 md:order-1">
          <div className="h-px w-16 bg-[#C9A84C] mb-10" />
          <h2 className="text-5xl font-light leading-tight mb-8 tracking-tight">
            Designed for <br />
            Global Impact.
          </h2>
          <div className="space-y-6 text-zinc-500 text-lg leading-relaxed font-light">
            <p>
              Dubai Mall represents the pinnacle of commercial real estate,
              offering unmatched visibility to 105 million annual visitors.
            </p>
            <p>
              Our spaces are meticulously planned to support both architectural
              grandeur and operational efficiency.
            </p>
          </div>
        </div>

        <div className="md:col-span-7 relative h-150 order-1 md:order-2">
          <div className="absolute right-0 top-0 w-[85%] h-[80%] rounded-3xl overflow-hidden shadow-2xl">
            <Image
              src={EventHero}
              alt="Event Space"
              fill
              className="object-cover"
            />
          </div>
          <div className="absolute left-0 bottom-0 w-[60%] h-[55%] rounded-3xl overflow-hidden border-15 border-white shadow-2xl z-10">
            <Image
              src={InteriorThumb}
              alt="Interior Detail"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>
      <section className="bg-zinc-50 py-32 border-t border-zinc-100">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex justify-between items-end mb-20">
            <div>
              <h2 className="text-sm uppercase tracking-[0.4em] text-[#C9A84C] font-bold mb-4">
                Leasing Opportunities
              </h2>
              <h3 className="text-4xl font-light italic">Available Units</h3>
            </div>
            <div className="hidden md:flex gap-8 text-[11px] uppercase tracking-widest font-bold border-b border-zinc-200 pb-3">
              <span className="text-black border-b border-black cursor-pointer">View All</span>
              <span className="text-zinc-400 hover:text-black transition-colors cursor-pointer">
                Fashion
              </span>
              <span className="text-zinc-400 hover:text-black transition-colors cursor-pointer">
                Lifestyle
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {retailUnits.map((unit) => (
              <div
                key={unit.id}
                className="group bg-white rounded-[40px] overflow-hidden border border-zinc-100 hover:shadow-2xl transition-all duration-700"
              >
                <div className="h-72 overflow-hidden relative">
                  <Image
                    src={unit.image}
                    alt={unit.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-1000"
                  />
                  <div className="absolute top-6 right-6 bg-white/90 backdrop-blur px-4 py-1 rounded-full shadow-sm z-10">
                    <span className="text-[10px] font-bold uppercase tracking-widest italic">
                      {unit.status}
                    </span>
                  </div>
                </div>
                <div className="p-10">
                  <span className="text-[10px] uppercase tracking-widest text-[#C9A84C] font-bold mb-3 block">
                    {unit.category}
                  </span>
                  <h4 className="text-2xl font-light mb-8 group-hover:text-[#C9A84C] transition-colors">
                    {unit.title}
                  </h4>
                  <div className="grid grid-cols-2 gap-6 pt-8 border-t border-zinc-50">
                    <div>
                      <p className="text-[10px] uppercase text-zinc-400 font-bold mb-1">
                        Area
                      </p>
                      <p className="text-sm font-medium">{unit.size}</p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase text-zinc-400 font-bold mb-1">
                        Level
                      </p>
                      <p className="text-sm font-medium">{unit.location}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default page;