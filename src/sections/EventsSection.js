"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

import eventHero from "@/img/event-hero.webp";
import eventTech from "@/img/event-tech.webp";
import eventAction from "@/img/event-action.webp";
import eventIconic from "@/img/event-iconic.webp";
import eventBoutique from "@/img/event-boutique.webp";

const EventsSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const events = [
    {
      tag: "Global Stage",
      title: "The Grand Atrium",
      description: "Where the world's most ambitious brands launch. High-visibility activations in the heart of the mall.",
      stats: "1M+ Daily Impressions",
      img: eventHero,
    },
    {
      tag: "Innovation",
      title: "PlayDXB & Tech Hubs",
      description: "A digital-first playground for tech launches, VR experiences, and futuristic brand storytelling.",
      stats: "Next-Gen Audience",
      img: eventTech,
    },
    {
      tag: "High Energy",
      title: "Dubai Ice Rink",
      description: "From Hockey Academies to public skating spectacles. Dynamic energy for active lifestyle brands.",
      stats: "Youth & Family Focus",
      img: eventAction,
    },
    {
      tag: "Iconic Moments",
      title: "The Fountain Stage",
      description: "An emotional backdrop like no other. Synchronized branding with the world's largest fountain show.",
      stats: "Global Landmark Status",
      img: eventIconic,
    },
    {
      tag: "Curated Luxury",
      title: "The District: Spring Edit",
      description: "A refined boutique environment for high-end pop-ups and exclusive retail experiences.",
      stats: "VVIP Engagement",
      img: eventBoutique,
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % events.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [events.length]);

  return (
    <section id="events" className="py-8 bg-black text-white overflow-hidden scroll-mt-20">
      <div className="max-w-350 mx-auto px-6 md:px-10">
        
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-px bg-[#C9A84C]" />
            <span className="text-[#C9A84C] text-xs tracking-[0.3em] uppercase font-bold">
              Events & Platform
            </span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter">
            More than a building. <br />
            <span className="text-zinc-500 font-light italic">A global stage.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* LEFT: Text Content */}
          <div className="lg:col-span-5 z-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 30 }}
                transition={{ duration: 0.6, ease: "circOut" }}
                className="space-y-8"
              >
                <div className="space-y-4">
                  <span className="inline-block px-4 py-1 border border-[#C9A84C] text-[#C9A84C] text-[10px] uppercase tracking-widest rounded-full">
                    {events[activeIndex].tag}
                  </span>
                  <h3 className="text-4xl md:text-5xl font-bold leading-none">
                    {events[activeIndex].title}
                  </h3>
                  <p className="text-zinc-400 text-lg leading-relaxed max-w-md">
                    {events[activeIndex].description}
                  </p>
                </div>

                <div className="pt-6 border-t border-zinc-800">
                  <p className="text-[#C9A84C] text-2xl font-black italic tracking-tighter">
                    {events[activeIndex].stats}
                  </p>
                  <p className="text-zinc-500 text-[10px] uppercase tracking-widest mt-1">
                    Market Reach Capability
                  </p>
                </div>

                <button className="bg-[#C9A84C] text-black font-bold px-10 py-4 rounded-full text-sm hover:scale-105 transition-transform">
                  Book Venue Space →
                </button>
              </motion.div>
            </AnimatePresence>

            <div className="flex gap-2 mt-12">
              {events.map((_, idx) => (
                <div 
                  key={idx}
                  className={`h-1 transition-all duration-500 rounded-full ${
                    activeIndex === idx ? "w-12 bg-[#C9A84C]" : "w-4 bg-zinc-800"
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 relative group">
            <div className="absolute -inset-4 bg-[#C9A84C]/20 rounded-[2.5rem] blur-3xl opacity-50 group-hover:opacity-80 transition-opacity duration-1000" />
            
            <div className="relative aspect-video lg:aspect-4/3 rounded-[2.5rem] overflow-hidden border border-zinc-800 shadow-2xl">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, scale: 1.1 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.8, ease: "easeInOut" }}
                  className="w-full h-full"
                >
                  <Image
                    src={events[activeIndex].img}
                    alt={events[activeIndex].title}
                    fill
                    className="object-cover"
                    priority
                  />
                  <div className="absolute inset-0 bg-linear-to-r from-black/60 via-transparent to-transparent lg:hidden" />
                </motion.div>
              </AnimatePresence>
              
              <div className="absolute top-8 right-8 bg-black/40 backdrop-blur-md p-4 rounded-2xl border border-white/10 hidden md:block">
                 <p className="text-[10px] uppercase tracking-widest text-zinc-300">Phase 1 Live</p>
                 <p className="text-white font-bold">Event Module</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default EventsSection;