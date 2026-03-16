// src/sections/Projects.tsx
import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import MagicCard from "../components/magicui/MagicCard";
import VelocityScroll from "../components/magicui/VelocityScroll";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    id: 1,
    title: "Aura Intelligence",
    category: "Full-Stack Space",
    year: "2024",
    description: "Spatial analytics platform with real-time neural networking and 3D data visualization.",
    tags: ["React", "PyTorch", "WebGL"],
    color: "hsl(231, 89%, 64%)",
    image: "01",
  },
  {
    id: 2,
    title: "Nova Interface",
    category: "Immersive UI",
    year: "2024",
    description: "A generative design system focused on motion-first interactions and fluid typography.",
    tags: ["GSAP", "Three.js", "Type"],
    color: "hsl(281, 89%, 64%)",
    image: "02",
  },
  {
    id: 3,
    title: "Nexus Core",
    category: "Infrastructure",
    year: "2023",
    description: "High-performance distributed system architecture for decentralized creative computing.",
    tags: ["Node.js", "Rust", "Docker"],
    color: "hsl(161, 89%, 40%)",
    image: "03",
  },
  {
    id: 4,
    title: "Flux Soundscape",
    category: "Creative Tech",
    year: "2023",
    description: "Audio-reactive visual environment exploring the boundaries of sound and light.",
    tags: ["AudioContext", "Canvas", "MIDI"],
    color: "hsl(41, 89%, 64%)",
    image: "04",
  },
];

export default function Projects() {
  const scrollRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const ctx = gsap.context(() => {
      const totalWidth = track.scrollWidth - window.innerWidth;
      
      gsap.to(track, {
        x: -totalWidth,
        ease: "none",
        scrollTrigger: {
          trigger: scrollRef.current,
          pin: true,
          scrub: 1.5,
          start: "top top",
          end: () => `+=${totalWidth + 1000}`,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        }
      });
    }, scrollRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={scrollRef} id="projects" className="relative min-h-screen overflow-hidden bg-black">
      <div className="absolute inset-0 flex flex-col justify-center pointer-events-none opacity-[0.05] velocity-bg">
        <VelocityScroll text="SELECTED SPACE PROJECTS" numRows={2} />
      </div>

      <div className="absolute top-12 left-12 md:left-24 z-20">
        <p className="text-white/30 text-[10px] tracking-[0.5em] uppercase font-medium">02 — Works</p>
      </div>

      <div ref={trackRef} className="flex items-center h-full min-h-screen relative z-10" style={{ paddingLeft: "15vw", gap: "8vw", paddingRight: "15vw" }}>
        {projects.map((p) => (
          <div key={p.id} className="relative group flex-shrink-0 w-[80vw] md:w-[35vw] h-[65vh] max-h-[700px]">
            <MagicCard gradientColor={p.color} gradientSize={500} className="w-full h-full border-white/5">
               <div className="w-full h-full p-10 md:p-14 flex flex-col justify-between">
                  <div className="flex justify-between items-baseline">
                    <span className="text-[10px] uppercase tracking-[0.3em] font-bold" style={{ color: p.color }}>{p.category}</span>
                    <span className="text-white/20 text-xs font-medium">{p.year}</span>
                  </div>

                  <div className="flex-1 my-12 relative rounded-2xl overflow-hidden bg-neutral-900 group-hover:scale-[1.02] transition-transform duration-700">
                    <div className="absolute inset-0 flex items-center justify-center">
                       <span className="text-8xl font-black text-white/5 font-display select-none">{p.image}</span>
                    </div>
                    <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 to-transparent" />
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-3xl md:text-4xl font-black text-white font-display tracking-tight">{p.title}</h3>
                    <p className="text-white/40 text-sm md:text-base leading-relaxed line-clamp-2">{p.description}</p>
                    
                    <div className="flex flex-wrap gap-2 pt-4">
                      {p.tags.map(t => (
                        <span key={t} className="px-3 py-1 rounded-full border border-white/5 glass text-[9px] uppercase tracking-widest text-white/60">
                           {t}
                        </span>
                      ))}
                    </div>
                  </div>
               </div>
            </MagicCard>
          </div>
        ))}
        <div className="w-[10vw] flex-shrink-0" />
      </div>
    </section>
  );
}
