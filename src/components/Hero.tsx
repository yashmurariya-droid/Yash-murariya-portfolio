"use client";

import { useEffect, useState, useMemo } from "react";
import { ArrowUpRight } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolioData";
import PortraitDisintegration from "@/components/PortraitDisintegration";

interface LetterConfig {
  char: string;
  dx: number;
  dy: number;
  rot: number;
  scale: number;
}

export default function Hero() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (typeof window !== "undefined") {
      setPrefersReducedMotion(
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      );
    }

    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollY = window.scrollY;
          // Finish well before Chapter 02 enters viewport
          const heroDisperseDist = window.innerHeight * 0.72;
          const p = Math.min(1, Math.max(0, scrollY / heroDisperseDist));
          setScrollProgress(p);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Directional dispersion trajectories for oversized letters behind portrait
  const firstWordLetters: LetterConfig[] = useMemo(
    () => [
      { char: "Y", dx: -180, dy: -45, rot: -10, scale: 1.35 },
      { char: "A", dx: -130, dy: -35, rot: -7, scale: 1.3 },
      { char: "S", dx: -85, dy: -25, rot: -4, scale: 1.25 },
      { char: "H", dx: -45, dy: -15, rot: -2, scale: 1.2 },
    ],
    []
  );

  const secondWordLetters: LetterConfig[] = useMemo(
    () => [
      { char: "M", dx: -20, dy: -15, rot: -2, scale: 1.2 },
      { char: "U", dx: -5, dy: -28, rot: 0, scale: 1.22 },
      { char: "R", dx: 20, dy: -35, rot: 1, scale: 1.25 },
      { char: "A", dx: 45, dy: -32, rot: 3, scale: 1.28 },
      { char: "R", dx: 75, dy: -25, rot: 5, scale: 1.25 },
      { char: "I", dx: 110, dy: -20, rot: 6, scale: 1.2 },
      { char: "Y", dx: 145, dy: -28, rot: 8, scale: 1.28 },
      { char: "A", dx: 185, dy: -42, rot: 11, scale: 1.35 },
    ],
    []
  );

  const pExp = Math.pow(scrollProgress, 1.25);
  const letterOpacity = Math.max(0, 1 - Math.pow(scrollProgress, 1.15));
  const letterBlur = scrollProgress * 10;

  const renderLetter = (item: LetterConfig, idx: number) => {
    if (prefersReducedMotion) {
      return (
        <span key={idx} style={{ opacity: mounted ? letterOpacity : 0 }}>
          {item.char}
        </span>
      );
    }

    const tx = item.dx * pExp;
    const ty = item.dy * pExp;
    const trot = item.rot * scrollProgress;
    const tscale = 1 + (item.scale - 1) * scrollProgress;

    return (
      <span
        key={idx}
        className="inline-block will-change-transform"
        style={{
          transform: `translate3d(${tx}px, ${ty}px, 0) rotate(${trot}deg) scale(${tscale})`,
          opacity: mounted ? letterOpacity : 0,
          filter: letterBlur > 0.5 ? `blur(${letterBlur}px)` : "none",
          transition: scrollProgress === 0 ? "opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1)" : "none",
        }}
      >
        {item.char}
      </span>
    );
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-between text-center pt-12 sm:pt-16 pb-6 sm:pb-8 px-4 sm:px-8 max-w-6xl mx-auto z-10 overflow-hidden select-none"
    >
      {/* Subtle top spacer for compact navigation clearance */}
      <div className="h-1 sm:h-2" />

      {/* Main Composition Container: Oversized Name Behind Large Portrait */}
      <div className="relative w-full flex flex-col items-center justify-center my-auto -mt-2 sm:-mt-4">
        {/* Layer 0: Oversized Name BEHIND Portrait (Letters visible on left and right sides) */}
        <div
          className="absolute inset-x-0 top-1/2 -translate-y-1/2 z-0 pointer-events-none flex items-center justify-center"
          aria-hidden="true"
        >
          <div className="editorial-display text-5xl sm:text-7xl md:text-8xl lg:text-[104px] font-black uppercase tracking-tight text-white/90 leading-none whitespace-nowrap flex items-center justify-center gap-3 sm:gap-6">
            <span className="flex items-center">
              {firstWordLetters.map(renderLetter)}
            </span>
            <span className="flex items-center">
              {secondWordLetters.map(renderLetter)}
            </span>
          </div>
        </div>

        {/* Layer 1: Prominent Large Transparent Portrait (Layered in front of name) */}
        <div className="relative z-10 flex items-center justify-center">
          <PortraitDisintegration imageSrc="/images/yash-cutout.png" />
        </div>
      </div>

      {/* Description & Links Directly Below the Portrait: PERMANENTLY VISIBLE & STABLE */}
      {/* Completely separated from scroll particle & dispersion animations */}
      <div
        className="relative z-20 w-full flex flex-col items-center mt-2 sm:mt-3"
        style={{
          opacity: mounted ? 1 : 0,
          transform: mounted || prefersReducedMotion ? "none" : "translate3d(0, 8px, 0)",
          transition: "opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.15s, transform 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.15s",
        }}
      >
        {/* DEVELOPER & AI BUILDER */}
        <div className="font-ndot text-xs sm:text-sm uppercase tracking-[0.28em] text-[#e4e4e7] font-semibold mb-2">
          DEVELOPER &amp; AI BUILDER
        </div>

        {/* Small two-line introduction (Never faded or transformed on scroll) */}
        <p className="font-sans text-xs sm:text-sm text-[#a1a1aa] font-light max-w-md mx-auto leading-relaxed mb-4 sm:mb-5 px-4">
          I&apos;m a first-year B.Tech AI student building practical web applications and AI-powered tools.
        </p>

        {/* Clean horizontal row of links: GITHUB / LINKEDIN / EMAIL */}
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 font-ndot text-[11px] sm:text-xs tracking-[0.2em] uppercase text-[#e4e4e7] mb-5 sm:mb-6">
          <a
            href={PERSONAL_INFO.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center gap-1.5 py-0.5 text-[#d4d4d8] hover:text-white transition-colors duration-200"
          >
            <span>GITHUB</span>
            <ArrowUpRight className="h-3 w-3 text-[#71717a] group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200" />
            <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-white/70 transition-all duration-200 group-hover:w-full" />
          </a>
          <span className="text-white/20 select-none">/</span>
          <a
            href={PERSONAL_INFO.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center gap-1.5 py-0.5 text-[#d4d4d8] hover:text-white transition-colors duration-200"
          >
            <span>LINKEDIN</span>
            <ArrowUpRight className="h-3 w-3 text-[#71717a] group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200" />
            <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-white/70 transition-all duration-200 group-hover:w-full" />
          </a>
          <span className="text-white/20 select-none">/</span>
          <a
            href={PERSONAL_INFO.socials.email}
            className="group relative inline-flex items-center gap-1.5 py-0.5 text-[#d4d4d8] hover:text-white transition-colors duration-200"
          >
            <span>EMAIL</span>
            <ArrowUpRight className="h-3 w-3 text-[#71717a] group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200" />
            <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-white/70 transition-all duration-200 group-hover:w-full" />
          </a>
        </div>

        {/* Subtle scroll indicator */}
        <div className="flex flex-col items-center gap-1.5 font-ndot text-[10px] tracking-[0.26em] text-[#71717a] uppercase select-none pb-1">
          <span>SCROLL TO EXPLORE</span>
          <div className="w-px h-4 bg-gradient-to-b from-white/40 via-white/20 to-transparent animate-pulse" />
        </div>
      </div>
    </section>
  );
}
