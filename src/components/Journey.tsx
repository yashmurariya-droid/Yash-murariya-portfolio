"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { JOURNEY_MILESTONES } from "@/data/portfolioData";

export default function Journey() {
  const containerRef = useRef<HTMLElement | null>(null);
  const lineProgressRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Subtle section header reveal
      const heading = containerRef.current?.querySelector(".journey-heading");
      if (heading) {
        gsap.fromTo(
          heading,
          { opacity: 0, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: heading,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      // Progressive Timeline Rail Drawing scrubbed to scroll
      if (lineProgressRef.current && containerRef.current) {
        gsap.fromTo(
          lineProgressRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 65%",
              end: "bottom 80%",
              scrub: 0.5,
            },
          }
        );
      }

      // Sequential Milestone Cards Reveal
      const items = containerRef.current?.querySelectorAll(".milestone-node");
      if (items) {
        items.forEach((item) => {
          gsap.fromTo(
            item,
            { opacity: 0, y: 30 },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              ease: "power2.out",
              scrollTrigger: {
                trigger: item,
                start: "top 80%",
                toggleActions: "play none none reverse",
              },
            }
          );
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="journey"
      ref={containerRef}
      className="relative min-h-screen py-32 px-6 sm:px-8 max-w-7xl mx-auto border-t border-white/[0.08] z-10"
    >
      {/* Chapter 05 Header */}
      <div className="journey-heading flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-20">
        <div>
          <div className="flex items-center gap-2 text-xs font-ndot uppercase tracking-widest text-[#71717a] mb-3">
            <span className="text-white font-semibold">05 //</span>
            <span className="text-[#d4d4d8]">THE EVOLUTION</span>
            <span className="text-[#3f3f46]">·</span>
            <span>TIMELINE & MILESTONES</span>
          </div>
          <h2 className="editorial-display text-4xl sm:text-6xl font-black uppercase text-white tracking-tighter">
            DEVELOPER <span className="text-metallic-silver">JOURNEY</span>
          </h2>
        </div>
        <div className="font-mono text-xs uppercase tracking-widest text-[#71717a]">
          2022 – PRESENT
        </div>
      </div>

      {/* Vertical Dot-Matrix Timeline Architecture */}
      <div className="relative pl-6 sm:pl-10">
        {/* Static Background Rail */}
        <div className="absolute left-[11px] sm:left-[19px] top-4 bottom-4 w-[1px] bg-white/[0.08]" />

        {/* Dynamic Scrubbed Active Rail */}
        <div
          ref={lineProgressRef}
          className="absolute left-[11px] sm:left-[19px] top-4 bottom-4 w-[1px] bg-white origin-top"
          style={{ transform: "scaleY(0)" }}
        />

        {/* Milestone Nodes */}
        <div className="space-y-16">
          {JOURNEY_MILESTONES.map((milestone, idx) => (
            <div
              key={milestone.year}
              className="milestone-node relative flex items-start gap-6 sm:gap-8 group"
            >
              {/* Dot-Matrix LED Marker Node */}
              <div className="relative z-10 mt-1.5 -ml-[19px] sm:-ml-[27px] h-4 w-4 rounded-full border border-white/20 bg-[#050505] flex items-center justify-center shrink-0 group-hover:border-white transition-colors">
                <span className="h-1.5 w-1.5 rounded-full bg-white group-hover:shadow-[0_0_8px_white] transition-shadow" />
              </div>

              {/* Milestone Card Surface */}
              <div className="graphite-card rounded-sm p-6 sm:p-8 flex-1 border border-white/[0.08] hover:border-white/25 transition-all">
                {/* Meta Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.06] pb-3 mb-4 font-mono text-xs text-[#71717a]">
                  <div className="flex items-center gap-2">
                    <span className="text-white font-semibold">{milestone.year}</span>
                    <span className="text-[#3f3f46]">·</span>
                    <span className="text-[#a1a1aa]">{milestone.period}</span>
                  </div>
                  <span className="text-[10px] text-[#52525b]">
                    EPOCH 0{idx + 1}
                  </span>
                </div>

                {/* Milestone Title & Role */}
                <h3 className="editorial-display text-2xl sm:text-3xl font-black text-white uppercase tracking-tight mb-1">
                  {milestone.title}
                </h3>
                <p className="font-mono text-xs uppercase tracking-wider text-[#a1a1aa] mb-4">
                  {milestone.role}
                </p>

                {/* Description */}
                <p className="text-sm sm:text-base text-[#a1a1aa] font-light leading-relaxed mb-6">
                  {milestone.description}
                </p>

                {/* Verified Tags */}
                <div className="flex flex-wrap gap-2">
                  {milestone.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-sm text-xs font-mono text-[#d4d4d8] bg-[#121214] border border-white/[0.06]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
