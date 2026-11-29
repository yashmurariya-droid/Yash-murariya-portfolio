import React from 'react';
import Link from 'next/link';

export default function CreateANewPage() {
  return (
    <div className="min-h-screen bg-black text-neutral-100 selection:bg-neutral-800 selection:text-white font-sans antialiased">
      {/* Background Grid Pattern */}
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#171717_1px,transparent_1px),linear-gradient(to_bottom,#171717_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20 pointer-events-none" />

      {/* Main Container */}
      <div className="relative max-w-4xl mx-auto px-6 py-12 md:py-20 flex flex-col min-h-screen justify-between">
        
        {/* Header */}
        <header className="flex items-center justify-between pb-8 border-b border-neutral-800/80">
          <Link 
            href="/" 
            className="text-sm text-neutral-400 hover:text-white transition flex items-center gap-2 group"
          >
            <span className="group-hover:-translate-x-0.5 transition-transform">←</span> Back to Home
          </Link>
          <div className="text-xs font-mono uppercase tracking-widest text-neutral-500 border border-neutral-800 px-3 py-1 rounded-full">
            Yash Murariya / Sandbox
          </div>
        </header>

        {/* Content Section */}
        <main className="my-auto py-16 space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-900 border border-neutral-800 text-xs text-neutral-400 font-mono">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            System Status: Operational
          </div>

          <div className="space-y-4">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white font-mono">
              Create a New Page
            </h1>
            <p className="text-neutral-400 text-base md:text-lg max-w-2xl leading-relaxed">
              You&apos;ve successfully generated a new route for Yash Murariya&apos;s portfolio. As an AI Engineer and Full-Stack Developer, this space is engineered for dynamic layouts, experimental components, and scalable architecture.
            </p>
          </div>

          {/* Feature Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
            <div className="p-6 rounded-2xl bg-neutral-900/40 border border-neutral-800/80 backdrop-blur-sm space-y-3">
              <div className="w-8 h-8 rounded-lg bg-neutral-800 flex items-center justify-center text-neutral-200 font-mono text-sm">
                01
              </div>
              <h2 className="text-lg font-medium text-white">Next.js App Router</h2>
              <p className="text-sm text-neutral-400">
                Built with modern React server components, optimized performance, and seamless file-system routing.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-neutral-900/40 border border-neutral-800/80 backdrop-blur-sm space-y-3">
              <div className="w-8 h-8 rounded-lg bg-neutral-800 flex items-center justify-center text-neutral-200 font-mono text-sm">
                02
              </div>
              <h2 className="text-lg font-medium text-white">Minimalist Aesthetic</h2>
              <p className="text-sm text-neutral-400">
                Styled with Tailwind CSS using a precise dark-mode palette, subtle borders, and refined typography.
              </p>
            </div>
          </div>

          {/* Action CTA */}
          <div className="pt-6 flex flex-wrap gap-4">
            <Link
              href="/"
              className="px-5 py-2.5 rounded-xl bg-neutral-100 text-neutral-950 text-sm font-medium hover:bg-white transition-colors"
            >
              Return Home
            </Link>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-300 text-sm font-medium hover:bg-neutral-800 hover:text-white transition-colors"
            >
              View Source
            </a>
          </div>
        </main>

        {/* Footer */}
        <footer className="pt-8 border-t border-neutral-800/80 flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-500 gap-4">
          <p>© {new Date().getFullYear()} Yash Murariya. All rights reserved.</p>
          <div className="flex items-center space-x-6">
            <span className="font-mono">B.Tech AI Engineer</span>
            <span>•</span>
            <span className="font-mono">Full-Stack Dev</span>
          </div>
        </footer>

      </div>
    </div>
  );
}