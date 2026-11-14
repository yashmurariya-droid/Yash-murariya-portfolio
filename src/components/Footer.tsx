"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolioData";

export default function Footer() {
  const [time, setTime] = useState<string>("");
  const [year, setYear] = useState<number>(2026);

  useEffect(() => {
    const now = new Date();
    setYear(now.getFullYear());

    const updateTime = () => {
      const current = new Date();
      // Formatted in IST (India Standard Time)
      const options: Intl.DateTimeFormatOptions = {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      };
      setTime(new Intl.DateTimeFormat("en-US", options).format(current));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-white/10 bg-black/60 backdrop-blur-md py-12 px-6 sm:px-8">
      <div className="max-w-7xl mx-auto flex flex-col gap-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          {/* Identity & Status */}
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-white tracking-tight">{PERSONAL_INFO.name}</span>
              <span className="text-neutral-600 font-mono">/</span>
              <span className="text-xs font-mono uppercase text-neutral-400">{PERSONAL_INFO.title}</span>
            </div>
            <p className="text-xs text-neutral-400 font-light">
              {PERSONAL_INFO.tagline}
            </p>
          </div>

          {/* Location & Time */}
          <div className="flex items-center gap-6 font-ndot text-xs text-neutral-400">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-white/80" />
              <span>JAIPUR, INDIA · IST (UTC+05:30)</span>
            </div>

            <button
              onClick={scrollToTop}
              className="flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-xs text-neutral-300 hover:text-white hover:border-white/40 transition-colors"
            >
              <span>TOP</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Bottom Credits */}
        <div className="pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono text-neutral-400">
          <div>
            &copy; {year} {PERSONAL_INFO.name}. All rights reserved.
          </div>
          <div className="flex items-center gap-2">
            <span>BUILT WITH NEXT.JS & TAILWIND CSS</span>
            <span className="text-neutral-700">•</span>
            <span>JAIPUR, INDIA</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
