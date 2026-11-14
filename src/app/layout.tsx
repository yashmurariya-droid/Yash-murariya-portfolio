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
  title: "Yash Murariya — Developer & AI Builder",
  description:
    "Portfolio of Yash Murariya. Developer & AI Builder crafting digital experiences, intelligent systems, and scalable software.",
  keywords: [
    "Yash Murariya",
    "Developer",
    "AI Builder",
    "Portfolio",
    "Full-Stack",
    "Next.js",
    "TypeScript",
    "RAG",
    "Intelligent Systems",
  ],
  authors: [{ name: "Yash Murariya" }],
  creator: "Yash Murariya",
  openGraph: {
    title: "Yash Murariya — Developer & AI Builder",
    description: "Building digital experiences and intelligent systems.",
    type: "website",
    locale: "en_US",
  },
  robots: {
    index: true,
    follow: true,
  },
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
        {children}
      </body>
    </html>
  );
}
