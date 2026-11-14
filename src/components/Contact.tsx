"use client";

import { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Mail, Copy, Check, ArrowUpRight } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/Icons";
import { PERSONAL_INFO } from "@/data/portfolioData";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const containerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".contact-headline",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section
      id="contact"
      ref={containerRef}
      className="relative min-h-screen py-32 px-6 sm:px-8 max-w-7xl mx-auto border-t border-white/[0.08] z-10 flex flex-col justify-between"
    >
      {/* Chapter 06 Header */}
      <div>
        <div className="flex items-center justify-between mb-16 text-xs font-ndot uppercase tracking-widest text-[#71717a]">
          <div className="flex items-center gap-2">
            <span className="text-white font-semibold">06 //</span>
            <span className="text-[#d4d4d8]">THE CONNECTION</span>
            <span className="text-[#3f3f46]">·</span>
            <span>GET IN TOUCH</span>
          </div>
          <div className="badge-dot-matrix">
            STATUS: OPEN FOR NEW OPPORTUNITIES
          </div>
        </div>

        {/* Monumental Headline Climax */}
        <div className="contact-headline mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-[#71717a] block mb-3">
            [ INITIATE COLLABORATION ]
          </span>
          <h2 className="editorial-display text-4xl sm:text-7xl lg:text-8xl font-black uppercase text-white tracking-tighter leading-[0.92] max-w-5xl">
            LET&apos;S BUILD <span className="text-metallic-silver">SOMETHING</span> USEFUL.
          </h2>
          <p className="mt-6 text-base sm:text-xl font-light text-[#a1a1aa] max-w-3xl leading-relaxed">
            I am particularly interested in practical AI applications, intelligent software, and clean web engineering. Whether you&apos;re working on an interesting project, looking for a collaborator, or just want to discuss software and ideas—my inbox is always open.
          </p>
        </div>

        {/* Transmission Action Console */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 my-10">
          {/* Primary Email Action Card */}
          <div className="md:col-span-7 graphite-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between border border-white/[0.12] hover:border-white/30 transition-all">
            <div>
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-3 mb-6 font-mono text-xs text-[#71717a]">
                <div className="flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5 text-white" />
                  <span className="text-white">DIRECT EMAIL</span>
                </div>
                <span>INBOX</span>
              </div>

              <span className="font-mono text-xs uppercase tracking-wider text-[#71717a] block mb-2">
                Primary Contact Address
              </span>
              <div className="font-mono text-lg sm:text-2xl text-white font-semibold break-all mb-6">
                {PERSONAL_INFO.email}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/[0.06]">
              <a
                href={PERSONAL_INFO.socials.email}
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-xs font-mono uppercase tracking-wider font-semibold text-black hover:bg-[#e4e4e7] transition-all"
              >
                <span>Compose Mail</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>

              <button
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-full border border-white/[0.15] bg-[#121214] px-5 py-2.5 text-xs font-mono uppercase tracking-wider text-[#d4d4d8] hover:border-white/40 hover:text-white transition-all cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-white" />
                    <span>Copied To Clipboard</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-[#71717a]" />
                    <span>Copy Address</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Secondary Networks Column */}
          <div className="md:col-span-5 flex flex-col gap-4">
            {/* GitHub Card */}
            <a
              href={PERSONAL_INFO.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="graphite-card rounded-2xl p-6 flex items-center justify-between border border-white/[0.08] hover:border-white/30 transition-all group"
            >
              <div className="flex items-center gap-4">
                <div className="h-10 w-10 rounded-xl bg-[#121214] border border-white/10 flex items-center justify-center text-white group-hover:scale-105 transition-transform">
                  <GithubIcon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-mono text-sm font-semibold uppercase text-white">
                    GitHub Profile
                  </h3>
                  <span className="font-mono text-xs text-[#71717a]">
                    @yashmurariya-droid
                  </span>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-[#71717a] group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </a>

            {/* LinkedIn Card */}
            <a
              href={PERSONAL_INFO.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="graphite-card rounded-2xl p-6 flex items-center justify-between border border-white/[0.08] hover:border-white/30 transition-all group"
            >
              <div className="flex items-center gap-4">
                <div className="h-10 w-10 rounded-xl bg-[#121214] border border-white/10 flex items-center justify-center text-white group-hover:scale-105 transition-transform">
                  <LinkedinIcon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-mono text-sm font-semibold uppercase text-white">
                    LinkedIn Network
                  </h3>
                  <span className="font-mono text-xs text-[#71717a]">
                    /in/yash-murariya
                  </span>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-[#71717a] group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </a>

            {/* Location & Timezone Indicator */}
            <div className="rounded-2xl bg-[#09090b] border border-white/[0.05] p-5 flex items-center justify-between font-mono text-xs text-[#71717a]">
              <span>LOCATION: JAIPUR, INDIA</span>
              <span className="text-white">IST (UTC +05:30)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bar */}
      <div className="border-t border-white/[0.08] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-ndot text-xs text-[#71717a]">
        <div>
          © 2026 {PERSONAL_INFO.name}. Built with Next.js & Tailwind CSS.
        </div>
        <div className="flex items-center gap-4 text-[11px]">
          <span>JAIPUR, INDIA</span>
          <span className="text-[#3f3f46]">·</span>
          <span className="text-[#d4d4d8]">OPEN FOR COLLABORATION</span>
        </div>
      </div>
    </section>
  );
}
