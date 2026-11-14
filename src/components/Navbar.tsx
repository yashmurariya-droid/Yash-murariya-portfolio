"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolioData";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { number: "(02)", name: "THE MIND", href: "#about" },
    { number: "(03)", name: "THE TOOLKIT", href: "#skills" },
    { number: "(04)", name: "THE BUILDS", href: "#projects" },
    { number: "(05)", name: "THE EVOLUTION", href: "#journey" },
    { number: "(06)", name: "THE CONNECTION", href: "#contact" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled
            ? "py-3 bg-[#050505]/95 backdrop-blur-xl border-b border-white/[0.08]"
            : "py-5 sm:py-6 bg-[#050505]/60 sm:bg-transparent backdrop-blur-md sm:backdrop-blur-none"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 flex items-center justify-between">
          {/* Approved Typographic Wordmark with Nothing-inspired Dot Prefix */}
          <a
            href="#"
            className="group flex flex-col gap-0.5 transition-opacity hover:opacity-90"
          >
            <div className="flex items-center gap-2">
              <span className="inline-flex gap-1 items-center">
                <span className="w-1.5 h-1.5 rounded-full bg-white" />
                <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
              </span>
              <span className="font-ndot text-sm font-bold tracking-[0.24em] text-white uppercase">
                {PERSONAL_INFO.name}
              </span>
            </div>
            <span className="font-ndot text-[10px] tracking-[0.2em] uppercase text-[#a1a1aa] pl-4">
              {PERSONAL_INFO.title}
            </span>
          </a>

          {/* Desktop Navigation Links: Technical Dot-Matrix Styled */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="font-ndot text-[11px] tracking-[0.16em] uppercase text-[#a1a1aa] transition-colors hover:text-white flex items-center gap-1.5"
              >
                <span className="text-[10px] text-[#71717a]">{link.number}</span>
                <span>{link.name}</span>
              </a>
            ))}
          </nav>

          {/* Desktop Status */}
          <div className="hidden sm:flex items-center gap-6 font-ndot text-[11px] tracking-[0.18em] text-[#a1a1aa] uppercase">
            <div className="flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-[#121214]/60">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-40"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
              </span>
              <span>JAIPUR // AVAILABLE</span>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden flex h-10 w-10 items-center justify-center rounded border border-white/15 bg-[#121214] text-white transition-colors hover:bg-white/10"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex flex-col justify-center bg-[#050505]/98 px-8 backdrop-blur-2xl lg:hidden"
          >
            <div className="flex flex-col gap-6 text-left max-w-sm mx-auto w-full">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex flex-col">
                  <span className="font-ndot text-sm font-bold tracking-[0.24em] text-white uppercase">
                    {PERSONAL_INFO.name}
                  </span>
                  <span className="font-ndot text-[10px] tracking-[0.18em] uppercase text-[#a1a1aa]">
                    {PERSONAL_INFO.title}
                  </span>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="h-9 w-9 rounded border border-white/20 flex items-center justify-center text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <p className="text-[11px] font-ndot uppercase tracking-[0.2em] text-[#71717a]">
                Directory // Navigation
              </p>

              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-lg font-light tracking-tight text-[#d4d4d8] transition-colors hover:text-white flex items-center gap-3 font-ndot"
                >
                  <span className="text-xs text-[#71717a]">{link.number}</span>
                  <span>{link.name}</span>
                </a>
              ))}

              <div className="pt-6 border-t border-white/10 flex flex-col gap-4">
                <a
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex items-center justify-center gap-2 bg-white py-3 text-xs font-ndot uppercase tracking-wider font-bold text-black rounded-sm"
                >
                  Initiate Connection
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <div className="flex items-center gap-2 text-[10px] font-ndot text-[#a1a1aa]">
                  <span className="h-1.5 w-1.5 rounded-full bg-white" />
                  STATUS: AVAILABLE FOR COLLABORATION
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
