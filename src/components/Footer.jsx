'use client'
import React from "react";
import Image from "next/image";

// Image Import
import HeroPropertyExterior from "@/img/hero_property_exterior.webp";

const Footer = () => {
  return (
    <footer className="bg-white pt-32 pb-16 px-6 md:px-12 lg:px-24 border-t border-zinc-100 overflow-hidden relative">
      <div className="absolute top-1/2 -right-24 -translate-y-1/2 hidden xl:block">
        <div className="relative w-100 h-150 rounded-l-full overflow-hidden border-12 border-zinc-50 shadow-2xl">
          <Image 
            src={HeroPropertyExterior} 
            alt="Dubai Mall Exterior" 
            fill 
            className="object-cover transition-transform duration-1000"
          />
        </div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-32">
          
          {/* Brand/Logo Section (STAYING ON WHITE BG) */}
          <div className="lg:col-span-5 bg-white p-6 rounded-3xl"> 
            <h2 className="text-4xl font-bold tracking-tighter mb-8 uppercase text-zinc-900">
              The Dubai Mall <br /> 
              <span className="italic font-light text-[#C9A84C]">Leasing Excellence.</span>
            </h2>
            <p className="text-zinc-800 font-medium leading-relaxed max-w-sm">
              Partner with the world's most visited retail and lifestyle destination. 
              Join a global stage of 1,200+ stores and 105M+ annual visitors.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-12 bg-white p-6 rounded-3xl">
            <div>
              <h4 className="text-[11px] uppercase tracking-[0.3em] font-black mb-8 text-zinc-900 underline underline-offset-8 decoration-[#C9A84C]">
                Opportunities
              </h4>
              <ul className="space-y-4 text-sm font-bold text-zinc-800">
                <li className="hover:text-[#C9A84C] transition-colors cursor-pointer">Retail Spaces</li>
                <li className="hover:text-[#C9A84C] transition-colors cursor-pointer">Pop-up Activations</li>
                <li className="hover:text-[#C9A84C] transition-colors cursor-pointer">Brand Partnerships</li>
                <li className="hover:text-[#C9A84C] transition-colors cursor-pointer">Digital Media</li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-[11px] uppercase tracking-[0.3em] font-black mb-8 text-zinc-900 underline underline-offset-8 decoration-[#C9A84C]">
                Resources
              </h4>
              <ul className="space-y-4 text-sm font-bold text-zinc-800">
                <li className="hover:text-[#C9A84C] transition-colors cursor-pointer">Floor Plans</li>
                <li className="hover:text-[#C9A84C] transition-colors cursor-pointer">Visitor Analytics</li>
                <li className="hover:text-[#C9A84C] transition-colors cursor-pointer">Marketing Toolkit</li>
                <li className="hover:text-[#C9A84C] transition-colors cursor-pointer">Technical Guides</li>
              </ul>
            </div>

            <div className="col-span-2 md:col-span-1">
              <h4 className="text-[11px] uppercase tracking-[0.3em] font-black mb-8 text-zinc-900 underline underline-offset-8 decoration-[#C9A84C]">
                Connect
              </h4>
              <a 
                href="mailto:leasing@dubaimall.com" 
                className="text-lg font-bold text-zinc-900 border-b-2 border-zinc-900 pb-1 hover:text-[#C9A84C] hover:border-[#C9A84C] transition-all block w-fit"
              >
                leasing@dubaimall.com
              </a>
              <p className="mt-6 text-xs text-zinc-900 font-bold leading-loose uppercase tracking-tighter">
                Emaar Square, Building 3 <br />
                Downtown Dubai, UAE
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t-2 border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-[10px] uppercase tracking-widest text-zinc-900 font-black">
            © 2026 Emaar Properties PJSC. All Rights Reserved.
          </div>
          
          <div className="flex gap-8">
            <span className="text-[10px] uppercase tracking-widest text-zinc-900 font-black hover:text-[#C9A84C] cursor-pointer transition-colors">Privacy Policy</span>
            <span className="text-[10px] uppercase tracking-widest text-zinc-900 font-black hover:text-[#C9A84C] cursor-pointer transition-colors">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;