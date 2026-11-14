"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, Code2, Sparkles, Target } from "lucide-react";
import { PERSONAL_INFO, PHILOSOPHY_STEPS } from "@/data/portfolioData";

export default function About() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Subtle section header reveal
      const heading = sectionRef.current?.querySelector(".about-heading");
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

      // Staggered reveal for philosophy steps
      const stepCards = sectionRef.current?.querySelectorAll(".philosophy-step-card");
      if (stepCards && stepCards.length > 0) {
        gsap.fromTo(
          stepCards,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            stagger: 0.12,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: ".philosophy-grid",
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const { narrativeStory } = PERSONAL_INFO;

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative min-h-screen py-32 px-6 sm:px-8 max-w-7xl mx-auto border-t border-white/[0.08] z-10"
    >
      {/* Chapter 02 Header */}
      <div className="about-heading flex items-center justify-between mb-16 text-xs font-ndot uppercase tracking-widest text-[#71717a]">
        <div className="flex items-center gap-2">
          <span className="text-white font-semibold">02 //</span>
          <span className="text-[#d4d4d8]">THE MIND & WORK</span>
          <span className="text-[#3f3f46]">·</span>
          <span>STORY & PHILOSOPHY</span>
        </div>
        <span className="badge-dot-matrix">
          HOW I THINK & WORK
        </span>
      </div>

      {/* Part A: Personal Narrative & Stature */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mb-28">
        <div className="lg:col-span-8 flex flex-col gap-8">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#a1a1aa] block mb-3">
              [ THE CORE PERSPECTIVE ]
            </span>
            <h2 className="editorial-display text-4xl sm:text-6xl lg:text-7xl text-white uppercase leading-[0.92] mb-6">
              {narrativeStory.hook}
            </h2>
            <p className="text-xl sm:text-2xl font-light text-[#e4e4e7] leading-relaxed">
              {narrativeStory.statement}
            </p>
          </div>

          <div className="space-y-6 text-sm sm:text-base text-[#a1a1aa] font-light leading-relaxed">
            {narrativeStory.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <div className="p-5 rounded-sm bg-[#121214]/80 border border-white/[0.08] font-mono text-xs text-[#d4d4d8] flex items-start gap-3">
            <span className="text-white mt-0.5">↳</span>
            <span className="leading-relaxed">{narrativeStory.ambition}</span>
          </div>
        </div>

        {/* Narrative Highlights Right Column */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          <div className="p-6 rounded-sm bg-[#121214] border border-white/[0.08] space-y-4">
            <div className="flex items-center justify-between border-b border-white/[0.06] pb-3 font-ndot text-[10px] text-[#71717a] uppercase">
              <span>ENGINEERING PRINCIPLES</span>
              <span className="text-white">YASH MURARIYA</span>
            </div>
            
            <div className="space-y-3 font-mono text-xs">
              <div className="flex items-start gap-2">
                <span className="text-white">01</span>
                <span className="text-[#d4d4d8]">Understand Before Coding</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-white">02</span>
                <span className="text-[#d4d4d8]">Readable, Maintainable Code</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-white">03</span>
                <span className="text-[#d4d4d8]">Practical User Utility</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-white">04</span>
                <span className="text-[#d4d4d8]">Continuous Iteration</span>
              </div>
            </div>
          </div>

          <div className="p-5 rounded-sm bg-[#09090b] border border-white/[0.05] font-mono text-[11px] text-[#71717a] space-y-2">
            <div className="text-white uppercase font-semibold">CURRENT FOCUS</div>
            <p className="text-[10px] leading-relaxed">
              Strengthening full-stack fundamentals with Next.js and building grounded AI tools with Python and vector search.
            </p>
          </div>
        </div>
      </div>

      {/* Part B: How I Think & Work (5-Step Engineering Sequence) */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#71717a] block mb-2">
              [ DEVELOPMENT PHILOSOPHY ]
            </span>
            <h3 className="editorial-display text-3xl sm:text-5xl font-black uppercase text-white tracking-tight">
              FROM PROBLEM <span className="text-metallic-silver">TO SOLUTION</span>
            </h3>
          </div>
          <div className="text-xs font-mono uppercase tracking-widest text-[#71717a]">
            A 5-STAGE DEVELOPMENT WORKFLOW
          </div>
        </div>

        {/* 5-Step Sequential Workflow Grid */}
        <div className="philosophy-grid grid grid-cols-1 md:grid-cols-5 gap-4">
          {PHILOSOPHY_STEPS.map((item) => (
            <div
              key={item.step}
              className="philosophy-step-card graphite-card rounded-sm p-6 flex flex-col justify-between border border-white/[0.08] hover:border-white/25 transition-all group"
            >
              <div>
                <div className="flex items-center justify-between border-b border-white/[0.06] pb-3 mb-4 font-mono text-[10px] text-[#71717a]">
                  <span className="text-white font-semibold">STAGE {item.step}</span>
                  <span className="group-hover:text-white transition-colors">↳</span>
                </div>

                <h4 className="editorial-display text-xl font-bold uppercase text-white tracking-tight mb-1">
                  {item.title}
                </h4>
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#a1a1aa] mb-4">
                  {item.sub}
                </p>

                <p className="text-xs text-[#a1a1aa] font-light leading-relaxed mb-6">
                  {item.description}
                </p>
              </div>

              <div className="pt-3 border-t border-white/[0.06] font-mono text-[9px] uppercase tracking-wider text-[#71717a]">
                <span className="block text-[#52525b] mb-0.5">OUTPUT:</span>
                <span className="text-[#d4d4d8]">{item.deliverable}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
