"use client";

import { useEffect, useRef, useState } from "react";

interface PortraitProps {
  imageSrc: string;
}

export default function PortraitDisintegration({ imageSrc }: PortraitProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = imageSrc;

    let particles: {
      origX: number;
      origY: number;
      gray: number;
      alpha: number;
      vx: number;
      vy: number;
      speed: number;
      r: number;
    }[] = [];

    let portraitWidth = 0;
    let portraitHeight = 0;
    let canvasW = 0;
    let canvasH = 0;
    let offsetX = 0;
    let offsetY = 0;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    img.onload = () => {
      initParticles();
      setIsLoaded(true);
      render(0);
    };

    function initParticles() {
      if (!container || !canvas || !ctx) return;

      const isMobile = window.innerWidth < 640;
      // Prominent, large cinematic portrait: 320px desktop, 240px mobile
      portraitWidth = isMobile
        ? Math.min(240, window.innerWidth - 64)
        : 320;

      const aspectRatio =
        img.naturalHeight && img.naturalWidth
          ? img.naturalHeight / img.naturalWidth
          : 1.1843;
      portraitHeight = Math.round(portraitWidth * aspectRatio);

      // Expansion padding so particles can drift outward without edge clipping
      const padX = isMobile ? 40 : 65;
      const padY = isMobile ? 35 : 55;

      canvasW = portraitWidth + padX * 2;
      canvasH = portraitHeight + padY * 2;
      offsetX = padX;
      offsetY = padY;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = canvasW * dpr;
      canvas.height = canvasH * dpr;
      canvas.style.width = `${canvasW}px`;
      canvas.style.height = `${canvasH}px`;

      ctx.scale(dpr, dpr);

      // Sample image for particle grid
      const sampleCanvas = document.createElement("canvas");
      const sampleCtx = sampleCanvas.getContext("2d");
      if (!sampleCtx) return;

      sampleCanvas.width = portraitWidth;
      sampleCanvas.height = portraitHeight;
      sampleCtx.drawImage(img, 0, 0, portraitWidth, portraitHeight);

      const imgData = sampleCtx.getImageData(0, 0, portraitWidth, portraitHeight);
      const data = imgData.data;

      const step = isMobile ? 5 : 4;
      particles = [];

      for (let y = 0; y < portraitHeight; y += step) {
        for (let x = 0; x < portraitWidth; x += step) {
          const idx = (y * portraitWidth + x) * 4;
          const a = data[idx + 3];
          if (a > 30) {
            const r = data[idx];
            const g = data[idx + 1];
            const b = data[idx + 2];
            const gray = Math.round(0.299 * r + 0.587 * g + 0.114 * b);

            const angle =
              Math.atan2(
                y - portraitHeight * 0.45,
                x - portraitWidth * 0.5
              ) + (Math.random() - 0.5) * 0.75;
            const distFactor = Math.random() * 190 + 75;

            particles.push({
              origX: offsetX + x,
              origY: offsetY + y,
              gray,
              alpha: a / 255,
              vx: Math.cos(angle) * distFactor,
              vy: Math.sin(angle) * distFactor,
              speed: 0.85 + Math.random() * 0.8,
              r: step * 0.46,
            });
          }
        }
      }
    }

    function render(scrollProgress: number) {
      if (!ctx || !canvas) return;

      ctx.clearRect(0, 0, canvasW, canvasH);
      const p = Math.min(1, Math.max(0, scrollProgress));

      // Initial clean state (at scroll 0)
      if (p <= 0.015) {
        ctx.globalAlpha = 1;
        ctx.drawImage(img, offsetX, offsetY, portraitWidth, portraitHeight);
        return;
      }

      // Reduced motion fallback: gentle fade
      if (prefersReducedMotion) {
        ctx.globalAlpha = Math.max(0, 1 - p * 1.5);
        ctx.drawImage(img, offsetX, offsetY, portraitWidth, portraitHeight);
        return;
      }

      // Solid photo dissolves quickly as particles take over
      const fadeSolid = Math.max(0, 1 - p * 3.0);
      if (fadeSolid > 0) {
        ctx.globalAlpha = fadeSolid;
        ctx.drawImage(img, offsetX, offsetY, portraitWidth, portraitHeight);
      }

      // Particle dispersion
      const particleAlpha = Math.max(0, 1 - Math.pow(p, 1.2));
      ctx.globalAlpha = particleAlpha;

      const pExp = Math.pow(p, 1.25);

      for (let i = 0; i < particles.length; i++) {
        const pt = particles[i];
        const curX = pt.origX + pt.vx * pExp * pt.speed;
        const curY = pt.origY + pt.vy * pExp * pt.speed;
        const curR = Math.max(0.5, pt.r * (1 - p * 0.5));

        ctx.fillStyle = `rgb(${pt.gray}, ${pt.gray}, ${pt.gray})`;
        ctx.beginPath();
        ctx.arc(curX, curY, curR, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
    }

    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollY = window.scrollY;
          const heroDisperseDist = window.innerHeight * 0.72;
          const progress = Math.min(1, Math.max(0, scrollY / heroDisperseDist));
          render(progress);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", () => {
      initParticles();
      handleScroll();
    });

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [imageSrc]);

  return (
    <div
      ref={containerRef}
      className="relative flex items-center justify-center select-none pointer-events-none mx-auto"
      style={{ overflow: "visible" }}
    >
      <canvas
        ref={canvasRef}
        className={`block transition-opacity duration-300 ${
          isLoaded ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
}
