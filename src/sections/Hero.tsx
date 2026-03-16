// src/sections/Hero.tsx
import { useRef, useEffect } from "react";
import gsap from "gsap";
import RetroGrid from "../components/magicui/RetroGrid";
import AnimatedShinyText from "../components/magicui/AnimatedShinyText";
import Magnetic from "../components/common/Magnetic";

const NAME = "ARTHUR ATEUFO";

export default function Hero() {
  const lettersRef = useRef<Array<HTMLSpanElement | null>>([]);
  const subtitleRef = useRef<HTMLDivElement>(null);
  const scrollBtnRef = useRef<HTMLButtonElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance
      gsap.from(lettersRef.current, {
        y: 100,
        opacity: 0,
        duration: 1.2,
        ease: "power4.out",
        stagger: 0.05,
        delay: 0.2,
      });

      gsap.from(subtitleRef.current, {
        y: 20,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        delay: 1,
      });

      // V2: Float animation for badge
      gsap.to(badgeRef.current, {
        y: -5,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  const letters = NAME.split("");

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
    >
      <RetroGrid className="opacity-[0.15]" />

      {/* Mesh Gradient Background */}
      <div 
        className="absolute inset-x-0 top-0 h-screen opacity-30 pointer-events-none"
        style={{
          background: "radial-gradient(circle at 50% 50%, hsl(231, 89%, 64%, 0.15) 0%, transparent 50%)",
          filter: "blur(80px)",
        }}
      />

      <div className="relative z-10 flex flex-col items-center text-center px-6">
        {/* Availability Badge */}
        <div ref={badgeRef} className="mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 glass text-[10px] tracking-[0.2em] font-medium uppercase text-white/50">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_hsl(141,76%,48%)]" />
            Available for freelance
          </div>
        </div>

        {/* Name with Magnetic letters V2 */}
        <div className="flex flex-wrap justify-center font-display font-black tracking-[-0.06em] leading-[0.85] select-none text-white overflow-hidden">
          <h1 className="flex flex-wrap justify-center overflow-visible" style={{ fontSize: "clamp(3.5rem, 14vw, 14rem)" }}>
            {letters.map((char, i) =>
              char === " " ? (
                <span key={i} className="w-[0.3em]" />
              ) : (
                <Magnetic key={i} strength={0.3}>
                  <span
                    ref={(el) => { lettersRef.current[i] = el; }}
                    className="inline-block hover:text-indigo-400 transition-colors duration-300 cursor-default"
                    style={{ perspective: "1000px" }}
                  >
                    {char}
                  </span>
                </Magnetic>
              )
            )}
          </h1>
        </div>

        {/* Subtitle V2 */}
        <div ref={subtitleRef} className="mt-8 space-y-4 max-w-lg">
          <AnimatedShinyText className="text-xl md:text-2xl font-light tracking-wide text-white/80">
            Creative Tech Developer
          </AnimatedShinyText>
          <p className="text-white/40 text-sm md:text-base leading-relaxed font-body">
            I build digital architectures that merge code logic with art-driven design to create memorable spatial experiences.
          </p>
        </div>

        {/* Scroll CTA */}
        <button
          ref={scrollBtnRef}
          onClick={scrollToProjects}
          className="mt-16 group flex flex-col items-center gap-4 cursor-none"
        >
          <div className="relative w-7 h-11 border-2 border-white/20 rounded-full flex justify-center p-1.5">
             <div className="w-1 h-3 bg-white/40 rounded-full animate-[bounce_1.5s_infinite]" />
          </div>
          <span className="text-[10px] tracking-[0.4em] uppercase text-white/30 group-hover:text-white/60 transition-colors">
            Scroll to explore
          </span>
        </button>
      </div>
    </section>
  );
}
