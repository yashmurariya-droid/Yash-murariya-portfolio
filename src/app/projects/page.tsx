import React from 'react'
import Link from 'next/link'

export const metadata = {
  title: 'Projects | Yash Murariya',
  description: 'Explore the portfolio of projects by Yash Murariya, focusing on AI engineering, Full-Stack development, and modern web applications.',
}

interface Project {
  title: string
  description: string
  tags: string[]
  githubUrl?: string
  liveUrl?: string
  featured?: boolean
  date: string
}

const PROJECTS_DATA: Project[] = [
  {
    title: 'NexusAI - Autonomous Agentic Workflow Engine',
    description: 'An enterprise-grade orchestration framework for multi-agent LLM systems, featuring real-time state visualization, automated tool calling, and vector memory integration.',
    tags: ['AI/ML', 'Next.js', 'Python', 'LangChain', 'TailwindCSS'],
    githubUrl: 'https://github.com/yashmurariya/nexus-ai',
    liveUrl: 'https://nexus-ai-demo.vercel.app',
    featured: true,
    date: '2024'
  },
  {
    title: 'DevPulse - Real-time Engineering Metrics & CI/CD Analytics',
    description: 'A high-performance dashboard tracking deployment frequency, lead time, and mean time to recovery (MTTR) by integrating directly with GitHub Webhooks and Vercel APIs.',
    tags: ['Full-Stack', 'Next.js', 'TypeScript', 'PostgreSQL', 'TailwindCSS'],
    githubUrl: 'https://github.com/yashmurariya/devpulse',
    liveUrl: 'https://devpulse.dev',
    featured: true,
    date: '2024'
  },
  {
    title: 'NeuralVision - Edge Computer Vision Object Detection',
    description: 'A lightweight web-based interface for running YOLOv8 models locally in the browser via WebAssembly and ONNX Runtime for real-time video stream analysis.',
    tags: ['AI/ML', 'TypeScript', 'WASM', 'Computer Vision'],
    githubUrl: 'https://github.com/yashmurariya/neural-vision',
    featured: false,
    date: '2023'
  },
  {
    title: 'CodeScribe - AI Documentation Generator',
    description: 'A CLI tool and web application that parses ASTs of TypeScript and Python codebases to automatically generate comprehensive markdown documentation and API specs.',
    tags: ['Full-Stack', 'Node.js', 'OpenAI API', 'React'],
    githubUrl: 'https://github.com/yashmurariya/codescribe',
    liveUrl: 'https://codescribe-ai.vercel.app',
    featured: false,
    date: '2023'
  },
  {
    title: 'Resonance - Spatial Audio Web Synthesizer',
    description: 'An interactive browser-based synthesizer leveraging the Web Audio API and Three.js to render 3D sound nodes in an immersive spatial environment.',
    tags: ['Frontend', 'Three.js', 'Web Audio API', 'React'],
    githubUrl: 'https://github.com/yashmurariya/resonance',
    liveUrl: 'https://resonance-synth.vercel.app',
    featured: false,
    date: '2023'
  }
]

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 selection:bg-neutral-800 selection:text-white">
      {/* Background Grid Accent */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#171717_1px,transparent_1px),linear-gradient(to_bottom,#171717_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20 pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-6 py-16 md:py-24">
        {/* Navigation / Header */}
        <header className="mb-16">
          <Link 
            href="/" 
            className="inline-flex items-center text-sm text-neutral-400 hover:text-white transition mb-8 group"
          >
            <span className="inline-block transition-transform group-hover:-translate-x-1 mr-1.5">←</span> Back to Home
          </Link>
          
          <div className="space-y-3">
            <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-white">
              Projects
            </h1>
            <p className="text-neutral-400 text-base md:text-lg max-w-2xl leading-relaxed">
              A curated selection of engineering works by Yash Murariya, spanning autonomous AI workflows, full-stack systems, and experimental interfaces.
            </p>
          </div>
        </header>

        {/* Filter Tags Bar (Static UI representation matching modern aesthetic) */}
        <div className="flex flex-wrap items-center gap-2 mb-12 pb-6 border-b border-neutral-900">
          <span className="text-xs uppercase tracking-wider text-neutral-500 font-medium mr-2">Filter by:</span>
          {['All', 'AI/ML', 'Full-Stack', 'Frontend', 'TypeScript'].map((tag, idx) => (
            <button
              key={tag}
              className={`px-3 py-1.5 text-xs rounded-md transition border ${
                idx === 0 
                  ? 'bg-neutral-100 text-neutral-950 border-neutral-100 font-medium' 
                  : 'bg-neutral-900/50 text-neutral-400 border-neutral-800 hover:border-neutral-700 hover:text-neutral-200'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PROJECTS_DATA.map((project, index) => (
            <article 
              key={index}
              className={`group relative flex flex-col justify-between p-6 rounded-xl bg-neutral-900/40 border border-neutral-800/80 hover:border-neutral-700 transition-all duration-300 hover:bg-neutral-900/70 ${
                project.featured ? 'md:col-span-2 bg-gradient-to-br from-neutral-900/60 to-neutral-900/20' : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-4">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono text-neutral-500">{project.date}</span>
                    {project.featured && (
                      <span className="px-2 py-0.5 text-[10px] uppercase font-mono tracking-wider bg-white/10 text-white rounded">
                        Featured
                      </span>
                    )}
                  </div>
                  
                  <div className="flex items-center gap-3">
                    {project.githubUrl && (
                      <a 
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-neutral-400 hover:text-white transition text-xs font-mono inline-flex items-center gap-1"
                        aria-label="GitHub Repository"
                      >
                        GitHub ↗
                      </a>
                    )}
                    {project.liveUrl && (
                      <a 
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-neutral-400 hover:text-white transition text-xs font-mono inline-flex items-center gap-1"
                        aria-label="Live Demo"
                      >
                        Live ↗
                      </a>
                    )}
                  </div>
                </div>

                <h2 className="text-xl font-semibold text-white tracking-tight mb-2 group-hover:text-neutral-200 transition">
                  {project.title}
                </h2>

                <p className="text-neutral-400 text-sm leading-relaxed mb-6">
                  {project.description}
                </p>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 pt-4 border-t border-neutral-800/50">
                {project.tags.map((tag, tagIdx) => (
                  <span 
                    key={tagIdx}
                    className="px-2.5 py-1 text-xs font-mono rounded bg-neutral-950/60 text-neutral-300 border border-neutral-800"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        {/* Footer */}
        <footer className="mt-24 pt-8 border-t border-neutral-900 text-center text-xs text-neutral-500 font-mono">
          © {new Date().getFullYear()} Yash Murariya. Built with Next.js & Tailwind CSS.
        </footer>
      </div>
    </div>
  )
}