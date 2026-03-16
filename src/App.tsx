// src/App.tsx
import { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Flip } from "gsap/Flip";

// Sections
import Preloader from "./sections/Preloader";
import Hero from "./sections/Hero";
import Projects from "./sections/Projects";
import About from "./sections/About";
import ClientsMarquee from "./sections/ClientsMarquee";
import Footer from "./sections/Footer";

// Register Plugins
gsap.registerPlugin(ScrollTrigger, Flip);

export default function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const cursorRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Custom Cursor Logic V2
    const moveCursor = (e: MouseEvent) => {
      gsap.to(cursorRef.current, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.1,
      });
      gsap.to(followerRef.current, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.3,
      });
    };

    window.addEventListener("mousemove", moveCursor);

    // Hover effect on interactables
    const handleHover = () => {
      gsap.to(followerRef.current, { scale: 1.5, opacity: 0.1, duration: 0.3 });
    };
    const handleUnhover = () => {
      gsap.to(followerRef.current, { scale: 1, opacity: 1, duration: 0.3 });
    };

    const interactables = document.querySelectorAll("a, button, .cursor-hover");
    interactables.forEach((el) => {
      el.addEventListener("mouseenter", handleHover);
      el.addEventListener("mouseleave", handleUnhover);
    });

    return () => {
      window.removeEventListener("mousemove", moveCursor);
    };
  }, [preloaderDone]);

  // Refresh ScrollTrigger after preloader
  useEffect(() => {
    if (preloaderDone) {
      ScrollTrigger.refresh();
      window.scrollTo(0, 0);
    }
  }, [preloaderDone]);

  return (
    <main className="relative bg-black cursor-none">
      {/* Custom Cursor V2 */}
      <div ref={cursorRef} className="cursor" />
      <div ref={followerRef} className="cursor-follower" />

      {!preloaderDone && (
        <Preloader onComplete={() => setPreloaderDone(true)} />
      )}

      <div className={`transition-opacity duration-1000 ${preloaderDone ? "opacity-100" : "opacity-0"}`}>
        {/* Navigation V2 (Simplified Sticky) */}
        <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-12 py-10 pointer-events-none">
          <div className="text-white font-display font-bold tracking-[0.3em] text-[10px] pointer-events-auto cursor-none uppercase">
             ARTHUR / 24
          </div>
          <div className="flex gap-8 pointer-events-auto">
             {["Works", "Identity", "Contact"].map(item => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase()}`} 
                  className="text-white/30 hover:text-white transition-colors text-[10px] tracking-[0.2em] font-medium uppercase cursor-none"
                >
                  {item}
                </a>
             ))}
          </div>
        </nav>

        <Hero />
        <Projects />
        <About />
        <ClientsMarquee />
        <Footer />
      </div>
    </main>
  );
}