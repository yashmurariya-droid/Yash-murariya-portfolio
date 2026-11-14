import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";
import DotMatrixRail from "@/components/DotMatrixRail";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Journey from "@/components/Journey";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import GsapEffects from "@/components/GsapEffects";

export default function Home() {
  return (
    <SmoothScroll>
      <CustomCursor />
      
      {/* Global GSAP scroll triggers */}
      <GsapEffects />
      
      {/* Dynamic Digital Dot-Matrix Coordinate Rail */}
      <DotMatrixRail />

      <div className="relative min-h-screen text-[#f4f4f5] bg-dot-matrix-fine">
        <Navbar />
        <main>
          {/* Chapter 01 */}
          <Hero />
          {/* Chapter 02 */}
          <About />
          {/* Chapter 03 */}
          <Skills />
          {/* Chapter 04 */}
          <Projects />
          {/* Chapter 05 */}
          <Journey />
          {/* Chapter 06 */}
          <Contact />
        </main>
        <Footer />
      </div>
    </SmoothScroll>
  );
}
