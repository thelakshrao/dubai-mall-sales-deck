"use client"; // Required for useState, useEffect, and Framer Motion

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

// Import images from your src/img/ directory
import overview1 from "@/img/overview1.webp";
import overview2 from "@/img/overview2.webp";
import overview3 from "@/img/overview3.webp";

const OverviewSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const phoneContent = [
    {
      label: "Scale & Location",
      title: "The heart of Downtown Dubai",
      desc: "Connected to Burj Khalifa via Metro Link. 750,000 visitors every week.",
      stats: [
        { label: "Yearly", val: "105M" },
        { label: "Weekly", val: "750K" },
      ],
      img: overview1,
    },
    {
      label: "The Experience",
      title: "More than just shopping",
      desc: "Aquarium, ice rink, KidZania, and the Dubai Fountain drive repeat visits.",
      tags: ["Aquarium", "Ice Rink", "Fountain", "KidZania"],
      img: overview2,
    },
    {
      label: "The Opportunity",
      title: "Partner with the world's #1",
      desc: "From luxury flagship leases to brand activations. The choice for global brands.",
      cta: "Get in touch",
      img: overview3,
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % phoneContent.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="overview"
      className="py-6 px-5 md:px-10 bg-zinc-50 overflow-hidden scroll-mt-20"
    >
      <div className="max-w-350 mx-auto">
        <div className="flex items-center gap-2 mb-6">
          <span className="w-6 h-px bg-[#C9A84C]" />
          <span className="text-[#C9A84C] text-xs tracking-[0.2em] uppercase font-medium">
            Property Overview
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="bg-white rounded-[2.5rem] border border-zinc-100 shadow-sm p-8 md:p-12 flex flex-col gap-10">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-black leading-[1.1]">
                An iconic destination
                <br />
                <span className="text-[#C9A84C]">
                  where scale meets experience.
                </span>
              </h2>
              <p className="text-zinc-500 text-base leading-relaxed mt-6 max-w-md">
                Dubai Mall isn't just a shopping center — it's a city within a
                city, combining world-class retail and landmark attractions.
              </p>
            </div>

            <div className="flex flex-col gap-5">
              {[
                {
                  label: "Location",
                  val: "Downtown Dubai, adjacent to Burj Khalifa",
                },
                { label: "Opened", val: "4 November 2008 by Emaar Properties" },
                {
                  label: "Total Area",
                  val: "13 million sq ft across 4 floors",
                },
                {
                  label: "Retail Stores",
                  val: "1,200+ stores including luxury flagships",
                },
              ].map((fact) => (
                <div
                  key={fact.label}
                  className="flex flex-col pb-4 border-b border-zinc-100 last:border-0 last:pb-0"
                >
                  <p className="text-zinc-400 text-[10px] tracking-widest uppercase mb-1 font-bold">
                    {fact.label}
                  </p>
                  <p className="text-black text-sm font-semibold">{fact.val}</p>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-6">
              <a
                href="#retail"
                className="bg-black text-white text-sm px-8 py-4 rounded-full hover:bg-[#C9A84C] transition-all duration-300"
              >
                Explore Retail
              </a>
              <a
                href="#contact"
                className="text-zinc-900 font-bold text-sm flex items-center gap-2 group"
              >
                Book a call{" "}
                <span className="group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </a>
            </div>
          </div>

          <div className="relative flex justify-center items-center py-10 perspective-1000">
            <div className="absolute w-125 h-125 bg-[#C9A84C]/10 rounded-full blur-[100px]" />

            <motion.div
              style={{ rotateY: -12, rotateX: 8 }}
              className="relative w-[320px] h-160 bg-zinc-900 rounded-[3.5rem] p-3 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3)] border-10 border-zinc-800"
            >
              <div className="absolute top-4 left-1/2 -translate-x-1/2 w-24 h-6 bg-black rounded-full z-20" />

              <div className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden relative">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeIndex}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6 }}
                    className="flex flex-col h-full"
                  >
                    <div className="h-[45%] relative w-full">
                      <Image
                        src={phoneContent[activeIndex].img}
                        alt={phoneContent[activeIndex].label}
                        fill
                        className="object-cover"
                        priority
                      />
                      <div className="absolute inset-0 bg-linear-to-t from-white/20 to-transparent" />
                    </div>

                    <div className="p-7 flex flex-col flex-1 justify-center gap-4">
                      <span className="text-[#C9A84C] text-[10px] tracking-[0.25em] uppercase font-black">
                        {phoneContent[activeIndex].label}
                      </span>
                      <h3 className="text-black text-2xl font-bold leading-tight">
                        {phoneContent[activeIndex].title}
                      </h3>
                      <p className="text-zinc-500 text-sm leading-relaxed">
                        {phoneContent[activeIndex].desc}
                      </p>

                      {phoneContent[activeIndex].stats && (
                        <div className="flex gap-8 mt-2">
                          {phoneContent[activeIndex].stats.map((s) => (
                            <div key={s.label}>
                              <p className="text-2xl font-black text-black leading-none">
                                {s.val}
                              </p>
                              <p className="text-[10px] uppercase text-zinc-400 tracking-tighter mt-1">
                                {s.label}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}

                      {phoneContent[activeIndex].tags && (
                        <div className="flex flex-wrap gap-2 mt-2">
                          {phoneContent[activeIndex].tags.map((t) => (
                            <span
                              key={t}
                              className="bg-zinc-100 text-zinc-800 text-[10px] px-3 py-1.5 rounded-full font-bold"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      )}

                      {phoneContent[activeIndex].cta && (
                        <button className="mt-4 bg-black text-white py-3.5 rounded-2xl text-xs font-bold active:scale-95 transition-transform">
                          {phoneContent[activeIndex].cta} ↗
                        </button>
                      )}
                    </div>

                    <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1.5 bg-zinc-100 rounded-full" />
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OverviewSection;
