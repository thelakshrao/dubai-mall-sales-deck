"use client";
import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleHomeClick = (e) => {
    setMenuOpen(false);
    if (pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleLinkClick = (e, id) => {
    setMenuOpen(false);

    if (pathname !== "/") {
      router.push(`/#${id}`);
    } else {
      e.preventDefault();
      const element = document.getElementById(id);
      if (element) {
        const offset = 80; 
        const bodyRect = document.body.getBoundingClientRect().top;
        const elementRect = element.getBoundingClientRect().top;
        const elementPosition = elementRect - bodyRect;
        const offsetPosition = elementPosition - offset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      }
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-100 transition-all duration-500 ${
        scrolled ? "bg-white/90 backdrop-blur-md shadow-sm" : "bg-white"
      }`}
    >
      <div className="max-w-350 mx-auto px-6 md:px-10 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          onClick={handleHomeClick}
          className="flex items-center gap-2 cursor-pointer"
        >
          <span className="text-black font-semibold text-sm tracking-tight">
            Dubai Mall
          </span>
          <span className="bg-[#C9A84C] text-white text-[9px] tracking-widest uppercase px-2 py-0.5 rounded-full font-medium">
            Sales Deck
          </span>
        </Link>

        <ul className="hidden md:flex items-center gap-1 list-none">
          <li>
            <Link
              href="/"
              onClick={handleHomeClick}
              className="text-zinc-500 hover:text-black text-sm px-4 py-2 rounded-full hover:bg-zinc-100 transition-all duration-200"
            >
              Home
            </Link>
          </li>
          <li>
            <a
              href="#overview"
              onClick={(e) => handleLinkClick(e, "overview")}
              className="text-zinc-500 hover:text-black text-sm px-4 py-2 rounded-full hover:bg-zinc-100 transition-all duration-200 cursor-pointer"
            >
              Overview
            </a>
          </li>
          <li>
            <Link
              href="/retail"
              className={`text-sm px-4 py-2 rounded-full transition-all duration-200 ${
                pathname === "/retail"
                  ? "text-black bg-zinc-100 font-medium"
                  : "text-zinc-500 hover:text-black hover:bg-zinc-100"
              }`}
            >
              Retail
            </Link>
          </li>
          <li>
            <Link
              href="/luxury"
              className={`text-sm px-4 py-2 rounded-full transition-all duration-200 ${
                pathname === "/luxury"
                  ? "text-black bg-zinc-100 font-medium"
                  : "text-zinc-500 hover:text-black hover:bg-zinc-100"
              }`}
            >
              Luxury
            </Link>
          </li>
          <li>
            <a
              href="#dining"
              onClick={(e) => handleLinkClick(e, "dining")}
              className="text-zinc-500 hover:text-black text-sm px-4 py-2 rounded-full hover:bg-zinc-100 transition-all duration-200 cursor-pointer"
            >
              Dining
            </a>
          </li>
          <li>
            <a
              href="#events"
              onClick={(e) => handleLinkClick(e, "events")}
              className="text-zinc-500 hover:text-black text-sm px-4 py-2 rounded-full hover:bg-zinc-100 transition-all duration-200 cursor-pointer"
            >
              Events
            </a>
          </li>
        </ul>

        <a
          href="#contact"
          onClick={(e) => handleLinkClick(e, "contact")}
          className="hidden md:flex items-center gap-2 bg-black text-white text-sm px-6 py-2.5 rounded-full hover:bg-[#C9A84C] transition-all duration-300 cursor-pointer active:scale-95"
        >
          Enquire Now <span className="text-xs">↗</span>
        </a>

        <button
          className="md:hidden text-black p-2"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <div
            className={`w-5 h-px bg-black transition-all ${menuOpen ? "rotate-45 translate-y-1" : "mb-1"}`}
          />
          <div
            className={`w-5 h-px bg-black mb-1 ${menuOpen ? "hidden" : ""}`}
          />
          <div
            className={`w-5 h-px bg-black transition-all ${menuOpen ? "-rotate-45" : ""}`}
          />
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-white border-t border-zinc-100 px-6 py-6 flex flex-col gap-4 animate-in fade-in slide-in-from-top-4">
          <Link
            href="/"
            onClick={handleHomeClick}
            className="text-zinc-600 text-sm font-medium"
          >
            Home
          </Link>
          <a
            href="#overview"
            onClick={(e) => handleLinkClick(e, "overview")}
            className="text-zinc-600 text-sm"
          >
            Overview
          </a>
          <Link
            href="/retail"
            onClick={() => setMenuOpen(false)}
            className="text-zinc-600 text-sm"
          >
            Retail
          </Link>
          <a
            href="#luxury"
            onClick={(e) => handleLinkClick(e, "luxury")}
            className="text-zinc-600 text-sm"
          >
            Luxury
          </a>
          <a
            href="#dining"
            onClick={(e) => handleLinkClick(e, "dining")}
            className="text-zinc-600 text-sm"
          >
            Dining
          </a>
          <a
            href="#events"
            onClick={(e) => handleLinkClick(e, "events")}
            className="text-zinc-600 text-sm"
          >
            Events
          </a>
          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, "contact")}
            className="bg-black text-white text-sm text-center py-3 rounded-full mt-2"
          >
            Enquire Now ↗
          </a>
        </div>
      )}
    </nav>
  );
}
