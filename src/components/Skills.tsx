"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Cpu, Terminal, Layout } from "lucide-react";
import { SKILL_CATEGORIES } from "@/data/portfolioData";

export default function Skills() {
  const containerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Subtle section header reveal
      const heading = containerRef.current?.querySelector(".skills-heading");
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

      const cards = containerRef.current?.querySelectorAll(".skill-blueprint-card");
      if (cards) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            stagger: 0.15,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 75%",
              end: "top 45%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const getCategoryIcon = (index: number) => {
    switch (index) {
      case 0:
        return <Cpu className="h-4 w-4 text-white" />;
      case 1:
        return <Layout className="h-4 w-4 text-white" />;
      case 2:
        return <Terminal className="h-4 w-4 text-white" />;
      default:
        return <Cpu className="h-4 w-4 text-white" />;
    }
  };

  return (
    <section
      id="skills"
      ref={containerRef}
      className="relative min-h-screen py-32 px-6 sm:px-8 max-w-7xl mx-auto border-t border-white/[0.08] z-10"
    >
      {/* Chapter 03 Header */}
      <div className="skills-heading flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-16">
        <div>
          <div className="flex items-center gap-2 text-xs font-ndot uppercase tracking-widest text-[#71717a] mb-3">
            <span className="text-white font-semibold">03 //</span>
            <span className="text-[#d4d4d8]">THE TOOLKIT</span>
            <span className="text-[#3f3f46]">·</span>
            <span>TECHNOLOGIES & AREAS I'M EXPLORING</span>
          </div>
          <h2 className="editorial-display text-4xl sm:text-6xl font-black uppercase text-white tracking-tighter">
            SYSTEMS & <span className="text-metallic-silver">FRAMEWORKS</span>
          </h2>
        </div>
        <div className="badge-dot-matrix">
          TOOLKIT // OVERVIEW
        </div>
      </div>

      {/* 3-Column Technical Blueprint Matrix */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {SKILL_CATEGORIES.map((category, index) => (
          <div
            key={category.title}
            className="skill-blueprint-card graphite-card rounded-lg p-6 sm:p-8 flex flex-col justify-between group hover:border-white/30"
          >
            <div>
              {/* Card Meta Bar */}
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-4 mb-6">
                <div className="flex items-center gap-2">
                  <div className="h-7 w-7 rounded bg-[#18181b] border border-white/10 flex items-center justify-center">
                    {getCategoryIcon(index)}
                  </div>
                  <span className="text-xs font-mono uppercase tracking-widest text-[#71717a]">
                    MODULE 0{index + 1}
                  </span>
                </div>
              </div>

              {/* Category Title & Scope */}
              <h3 className="text-xl font-bold uppercase text-white tracking-tight mb-2">
                {category.title}
              </h3>
              <p className="text-xs font-light text-[#a1a1aa] mb-6 leading-relaxed">
                {category.description}
              </p>

              {/* Verified Skills Item List */}
              <div className="space-y-3">
                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="flex items-center justify-between p-2.5 rounded bg-[#121214]/60 border border-white/[0.05] group-hover:border-white/[0.1] transition-colors"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-white/70" />
                      <span className="text-xs font-medium text-[#f4f4f5]">
                        {skill.name}
                      </span>
                    </div>
                    <span className="text-[10px] font-mono text-[#71717a]">
                      {skill.focus}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Status Ticker */}
            <div className="mt-8 pt-4 border-t border-white/[0.06] flex items-center justify-between text-[10px] font-mono text-[#71717a]">
              <span>LEARNING & APPLICATION</span>
              <span className="text-[#d4d4d8]">PRACTICAL PROJECTS</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
