"use client";

import { useEffect, useState } from "react";

interface SectionMarker {
  id: string;
  number: string;
  label: string;
}

const SECTIONS: SectionMarker[] = [
  { id: "hero", number: "01", label: "ARRIVAL" },
  { id: "about", number: "02", label: "THE MIND" },
  { id: "skills", number: "03", label: "THE TOOLKIT" },
  { id: "projects", number: "04", label: "THE BUILDS" },
  { id: "journey", number: "05", label: "THE EVOLUTION" },
  { id: "contact", number: "06", label: "THE CONNECTION" },
];

export default function DotMatrixRail() {
  const [activeSection, setActiveSection] = useState<string>("hero");
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = Math.min(100, Math.max(0, (window.scrollY / totalHeight) * 100));
        setScrollProgress(Math.round(progress));
      }

      // Check current section
      const sectionElements = SECTIONS.map((sec) => ({
        id: sec.id,
        el: document.getElementById(sec.id),
      }));

      const scrollMid = window.scrollY + window.innerHeight * 0.4;
      for (let i = sectionElements.length - 1; i >= 0; i--) {
        const item = sectionElements[i];
        if (item.el && item.el.offsetTop <= scrollMid) {
          setActiveSection(item.id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <aside
      aria-label="Navigation telemetry rail"
      className="fixed right-4 md:right-8 top-1/2 -translate-y-1/2 z-40 hidden sm:flex flex-col items-center gap-6 select-none pointer-events-auto"
    >
      {/* Top telemetry percentage */}
      <div className="font-mono text-[9px] tracking-widest text-[#71717a] rotate-90 mb-2">
        {scrollProgress.toString().padStart(2, "0")}%
      </div>

      {/* Vertical dotted track */}
      <div className="flex flex-col items-center gap-3">
        {SECTIONS.map((sec) => {
          const isActive = activeSection === sec.id;
          return (
            <button
              key={sec.id}
              onClick={() => scrollToSection(sec.id)}
              className="group relative flex items-center justify-center p-1 cursor-pointer focus:outline-none"
              aria-label={`Jump to ${sec.label}`}
            >
              {/* Tooltip on hover */}
              <span className="absolute right-7 px-2 py-0.5 rounded text-[10px] font-mono tracking-wider uppercase bg-[#18181b] border border-[#27272a] text-[#e4e4e7] opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap shadow-lg">
                {sec.number} // {sec.label}
              </span>

              {/* Dotted indicator */}
              <span
                className={`transition-all duration-300 rounded-full ${
                  isActive
                    ? "w-2.5 h-2.5 bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)]"
                    : "w-1.5 h-1.5 bg-[#3f3f46] group-hover:bg-[#a1a1aa]"
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* Bottom label */}
      <div className="font-ndot text-[9px] tracking-widest text-[#52525b] rotate-90 mt-2">
        YASH
      </div>
    </aside>
  );
}
