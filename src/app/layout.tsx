import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  themeColor: "#030303",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://yash-murariya-portfolio.vercel.app"),
  alternates: { canonical: "/" },
  title: {
    default: "Yash Murariya — AI Engineer & Full-Stack Developer",
    template: "%s | Yash Murariya",
  },
  description:
    "B.Tech AI student & full-stack developer building practical AI-powered software, RAG workflows, autonomous agents, and modern web applications.",
  keywords: [
    "Yash Murariya",
    "AI Engineer",
    "Full-Stack Developer",
    "Next.js",
    "TypeScript",
    "Python",
    "RAG",
    "RosyBud",
    "Nivaran",
    "BrandBoost",
    "Jaipur",
    "Portfolio",
  ],
  authors: [{ name: "Yash Murariya" }],
  creator: "Yash Murariya",
  openGraph: {
    title: "Yash Murariya — AI Engineer & Full-Stack Developer",
    description:
      "B.Tech AI student & full-stack developer building practical AI-powered software, RAG workflows, autonomous agents, and modern web applications.",
    url: "https://yash-murariya-portfolio.vercel.app",
    siteName: "Yash Murariya Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Yash Murariya — AI Engineer & Full-Stack Developer",
    description:
      "B.Tech AI student & full-stack developer building practical AI-powered software, RAG workflows, autonomous agents, and modern web applications.",
    creator: "@yashmurariya",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "name": "Yash Murariya",
      "jobTitle": "AI Engineer & Full-Stack Developer",
      "url": "https://yash-murariya-portfolio.vercel.app",
      "sameAs": ["https://github.com/yashmurariya-droid"],
      "knowsAbout": [
        "Artificial Intelligence",
        "Next.js",
        "TypeScript",
        "Python",
        "RAG",
        "Cloudflare Workers",
      ],
    },
    {
      "@type": "WebSite",
      "name": "Yash Murariya Portfolio",
      "url": "https://yash-murariya-portfolio.vercel.app",
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What are Yash Murariya's primary technical skills?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yash Murariya specializes in Artificial Intelligence engineering, full-stack web development using Next.js, TypeScript, Python, RAG workflows, autonomous agents, and Cloudflare Workers.",
          },
        },
        {
          "@type": "Question",
          "name": "What are some of Yash Murariya's featured projects?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Key projects built by Yash include RosyBud, Nivaran, and BrandBoost, showcasing practical AI-powered software and modern web applications.",
          },
        },
        {
          "@type": "Question",
          "name": "How can I contact or collaborate with Yash Murariya?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "You can reach out to Yash for collaborations or professional opportunities via his portfolio website or GitHub profile at https://github.com/yashmurariya-droid.",
          },
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${spaceGrotesk.variable} dark scroll-smooth`}
    >
      <body className="min-h-screen bg-[#030303] text-[#f4f4f5] antialiased selection:bg-white selection:text-black">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
      </body>
    </html>
  );
}