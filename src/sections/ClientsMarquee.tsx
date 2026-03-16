// src/sections/ClientsMarquee.tsx
import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Marquee from "../components/magicui/Marquee";

gsap.registerPlugin(ScrollTrigger);

const tech = [
  "React", "TypeScript", "GSAP", "Three.js", "Node.js", "Python", "Docker", "Vite", "Tailwind", "Git", "Figma", "PostgreSQL", "Next.js", "GraphQL"
];

export default function ClientsMarquee() {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.from(".marquee-item", {
       scale: 0.8,
       opacity: 0,
       duration: 1,
       stagger: 0.05,
       ease: "elastic.out(1, 0.5)",
       scrollTrigger: {
         trigger: containerRef.current,
         start: "top 90%",
       }
    });
  }, []);

  return (
    <section ref={containerRef} id="stack" className="py-32 overflow-hidden bg-black relative">
       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-indigo-500/10 blur-[120px] pointer-events-none" />

       <div className="text-center mb-16 relative z-10">
         <p className="text-white/20 text-[10px] tracking-[0.8em] uppercase mb-4">05 — Ecosystem</p>
         <h2 className="section-title text-gradient">Tech Stack.</h2>
       </div>

       <div className="relative" style={{ 
         maskImage: "linear-gradient(to right, transparent, black 15%, black 85%, transparent)",
         WebkitMaskImage: "linear-gradient(to right, transparent, black 15%, black 85%, transparent)"
       }}>
          <Marquee speed="normal" pauseOnHover className="py-4">
             {tech.map((t) => (
                <div key={t} className="marquee-item mx-4 px-8 py-4 rounded-2xl glass border border-white/5 flex items-center gap-3 group hover:border-indigo-500/30 transition-all cursor-none">
                   <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 opacity-30 group-hover:opacity-100 transition-opacity" />
                   <span className="text-white/50 group-hover:text-white font-display font-medium tracking-widest text-xs uppercase">{t}</span>
                </div>
             ))}
          </Marquee>
          
          <Marquee speed="slow" reverse pauseOnHover className="py-4">
             {tech.slice().reverse().map((t) => (
                <div key={t} className="marquee-item mx-4 px-8 py-4 rounded-2xl glass border border-white/5 flex items-center gap-3 group hover:border-purple-500/30 transition-all cursor-none">
                   <div className="w-1.5 h-1.5 rounded-full bg-purple-500 opacity-30 group-hover:opacity-100 transition-opacity" />
                   <span className="text-white/50 group-hover:text-white font-display font-medium tracking-widest text-xs uppercase">{t}</span>
                </div>
             ))}
          </Marquee>
       </div>
    </section>
  );
}
