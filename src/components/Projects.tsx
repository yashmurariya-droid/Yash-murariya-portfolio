"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, X, Terminal, Cpu, Code2, CheckCircle2 } from "lucide-react";
import { GithubIcon } from "@/components/Icons";
import { CASE_STUDIES, CaseStudy } from "@/data/portfolioData";

export default function Projects() {
  const [activeCaseStudy, setActiveCaseStudy] = useState<CaseStudy | null>(null);
  const containerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Subtle section header entrance
      const heading = containerRef.current?.querySelector(".builds-heading");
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

      // Restrained case study cards entrance
      const rows = containerRef.current?.querySelectorAll(".case-study-card");
      if (rows) {
        rows.forEach((row) => {
          gsap.fromTo(
            row,
            { opacity: 0, y: 24 },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              ease: "power2.out",
              scrollTrigger: {
                trigger: row,
                start: "top 82%",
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
      id="projects"
      ref={containerRef}
      className="relative min-h-screen py-32 px-6 sm:px-8 max-w-7xl mx-auto border-t border-white/[0.08] z-10"
    >
      {/* Chapter Header: Editorial without arbitrary numbered process labels */}
      <div className="builds-heading flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-20">
        <div>
          <div className="flex items-center gap-2 text-xs font-ndot uppercase tracking-widest text-[#71717a] mb-3">
            <span className="text-white font-semibold">THE BUILDS</span>
            <span className="text-[#3f3f46]">·</span>
            <span>PROJECT CASE STUDIES</span>
          </div>
          <h2 className="editorial-display text-4xl sm:text-6xl font-black uppercase text-white tracking-tighter">
            SELECTED <span className="text-metallic-silver">WORK</span>
          </h2>
        </div>
        <div className="badge-dot-matrix">
          FEATURED WORK
        </div>
      </div>

      {/* Case Studies Deep Architecture Cards */}
      <div className="space-y-24">
        {CASE_STUDIES.map((project) => (
          <div
            key={project.id}
            className="case-study-card graphite-card rounded-sm p-8 sm:p-12 border border-white/[0.1] hover:border-white/25 transition-all duration-300 group"
          >
            {/* Top Spec Header: Editorial, zero numbered labels */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-6 mb-8 font-mono text-xs text-[#71717a]">
              <div className="flex items-center gap-3">
                <span className="text-white font-semibold tracking-wider">PROJECT</span>
                <span className="text-[#3f3f46]">·</span>
                <span className="text-[#a1a1aa] uppercase">{project.category}</span>
              </div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-sm bg-white/[0.04] border border-white/[0.12] text-[10px] uppercase text-[#e4e4e7]">
                <span className="w-1.5 h-1.5 rounded-full bg-white" />
                {project.status}
              </span>
            </div>

            {/* Case Study Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
              {/* Left Column: Title & Problem/Solution Breakdown */}
              <div className="lg:col-span-7 flex flex-col justify-between">
                <div>
                  <h3 className="editorial-display text-3xl sm:text-5xl font-black text-white uppercase tracking-tight mb-2 transition-colors duration-300 group-hover:text-metallic-silver">
                    {project.title}
                  </h3>
                  <p className="font-mono text-xs text-[#a1a1aa] uppercase tracking-wide mb-6">
                    {project.tagline}
                  </p>

                  {/* Real Project Preview Screenshot */}
                  {project.image && (
                    <div className="mb-8 rounded-sm overflow-hidden border border-white/[0.1] bg-[#050505] shadow-lg">
                      <img
                        src={project.image}
                        alt={`${project.title} Preview`}
                        className="w-full h-44 sm:h-56 object-cover object-top opacity-85 hover:opacity-100 transition-opacity duration-300"
                        loading="lazy"
                      />
                    </div>
                  )}

                  <p className="text-sm sm:text-base text-[#d4d4d8] font-light leading-relaxed mb-8">
                    {project.overview}
                  </p>

                  {/* Problem & Solution Accordion Cards */}
                  <div className="space-y-4 mb-8">
                    <div className="p-4 rounded-sm bg-[#121214] border border-white/[0.06]">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#71717a] block mb-1">
                        [ THE BOTTLENECK // PROBLEM ]
                      </span>
                      <p className="text-xs text-[#a1a1aa] leading-relaxed">
                        {project.problem}
                      </p>
                    </div>

                    <div className="p-4 rounded-sm bg-[#121214] border border-white/[0.06]">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#71717a] block mb-1">
                        [ THE ENGINEERING // SOLUTION ]
                      </span>
                      <p className="text-xs text-[#a1a1aa] leading-relaxed">
                        {project.solution}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Primary Case Study Actions */}
                <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-white/[0.06]">
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-white text-black font-mono text-[11px] font-semibold tracking-wider uppercase px-5 py-2.5 rounded-xs hover:bg-[#e4e4e7] transition-all duration-200"
                    >
                      <GithubIcon className="h-3.5 w-3.5" />
                      <span>View Codebase</span>
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 border border-white/10 bg-[#121214] px-4 py-2 text-[11px] font-mono text-[#71717a] rounded-xs">
                      [ Active Internal Repository ]
                    </span>
                  )}

                  <button
                    onClick={() => setActiveCaseStudy(project)}
                    className="group/btn inline-flex items-center gap-2 border border-white/[0.14] bg-[#121214]/60 px-5 py-2.5 text-[11px] font-mono uppercase tracking-wider text-[#d4d4d8] hover:border-white/30 hover:text-white transition-all duration-200 rounded-xs cursor-pointer"
                  >
                    <span>Inspect Full Architecture</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#71717a] group-hover/btn:text-white group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-all duration-200" />
                  </button>
                </div>
              </div>

              {/* Right Column: Key Contributions & Technical Matrix */}
              <div className="lg:col-span-5 flex flex-col justify-between gap-6 p-6 sm:p-8 rounded-sm bg-[#09090b] border border-white/[0.06]">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#71717a] block mb-4">
                    [ KEY TECHNICAL CONTRIBUTIONS ]
                  </span>
                  <div className="space-y-3">
                    {project.keyContributions.map((item, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs text-[#d4d4d8]">
                        <CheckCircle2 className="h-3.5 w-3.5 text-white shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t border-white/[0.06] space-y-4">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#71717a] block mb-2">
                      TECH STACK
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.core.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 rounded-sm bg-[#121214] border border-white/[0.08] font-mono text-[10px] text-[#e4e4e7]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#71717a] block mb-1">
                      ARCHITECTURE PATTERN
                    </span>
                    <p className="font-mono text-xs text-[#a1a1aa] leading-relaxed">
                      {project.techStack.architecture}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Case Study Deep Dive Modal */}
      <AnimatePresence>
        {activeCaseStudy && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="relative w-full max-w-3xl bg-[#09090b] border border-white/20 p-6 sm:p-10 rounded-sm shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => setActiveCaseStudy(null)}
                className="absolute top-6 right-6 h-8 w-8 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-[#71717a] hover:text-white transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-2 font-mono text-xs text-[#71717a] mb-2">
                <span>PROJECT DETAILS //</span>
                <span className="text-white uppercase">{activeCaseStudy.title}</span>
              </div>

              <h3 className="editorial-display text-2xl sm:text-3xl font-black text-white uppercase mb-1">
                {activeCaseStudy.title}
              </h3>
              <p className="font-mono text-xs text-[#a1a1aa] mb-6">
                {activeCaseStudy.tagline}
              </p>

              <div className="space-y-4 text-xs sm:text-sm text-[#d4d4d8] leading-relaxed mb-6 font-mono">
                <div className="p-3 bg-[#121214] border border-white/[0.08] space-y-1.5">
                  <span className="text-[#71717a] block">[ PROBLEM DEFINITION ]</span>
                  <p className="text-white font-sans text-xs">{activeCaseStudy.problem}</p>
                </div>
                <div className="p-3 bg-[#121214] border border-white/[0.08] space-y-1.5">
                  <span className="text-[#71717a] block">[ ENGINEERING IMPLEMENTATION ]</span>
                  <p className="text-white font-sans text-xs">{activeCaseStudy.solution}</p>
                </div>
                <div className="p-3 bg-[#121214] border border-white/[0.08] space-y-1.5">
                  <span className="text-[#71717a] block">[ ARCHITECTURE PATTERN ]</span>
                  <p className="text-white font-sans text-xs">{activeCaseStudy.techStack.architecture}</p>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-white/10 pt-4 font-mono text-xs text-[#71717a]">
                <span>CATEGORY: {activeCaseStudy.category}</span>
                <button
                  onClick={() => setActiveCaseStudy(null)}
                  className="px-4 py-2 border border-white/20 text-white rounded-xs hover:bg-white/10 transition-colors cursor-pointer"
                >
                  Close Specification
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
