// src/sections/About.tsx
import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import IconCloud from "../components/magicui/IconCloud";
import profileImg from "../assets/Profile_font_white.png";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const cellsRef = useRef<Array<HTMLDivElement | null>>([]);
  const photoRef = useRef<HTMLImageElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Reveal Title
      gsap.from(titleRef.current, {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        }
      });

      // Stagger reveal for bento grid cells
      gsap.from(cellsRef.current, {
        y: 60,
        scale: 0.95,
        opacity: 0,
        duration: 1.2,
        ease: "expo.out",
        stagger: 0.1,
        scrollTrigger: {
          trigger: ".bento-grid",
          start: "top 85%",
        },
      });

      // Mask reveal for photo V2
      if (photoRef.current) {
        gsap.to(photoRef.current, {
          clipPath: "inset(0% 0% 0% 0%)",
          filter: "grayscale(0%) contrast(1)",
          duration: 1.5,
          ease: "expo.inOut",
          scrollTrigger: {
            trigger: photoRef.current,
            start: "top 80%",
            end: "bottom 20%",
            scrub: 1,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const addToCells = (el: HTMLDivElement | null) => {
    if (el && !cellsRef.current.includes(el)) cellsRef.current.push(el);
  };

  return (
    <section ref={sectionRef} id="about" className="py-32 px-6 md:px-16 max-w-7xl mx-auto">
      <div ref={titleRef} className="mb-20">
        <p className="text-white/30 text-[10px] tracking-[0.5em] uppercase mb-4">03 — Identity</p>
        <h2 className="section-title text-gradient">The Man Behind <br/> The Lines.</h2>
      </div>

      <div className="bento-grid">
        {/* Bio Card */}
        <div ref={addToCells} className="glass rounded-3xl p-8 md:p-12 flex flex-col md:flex-row gap-10 overflow-hidden" style={{ gridArea: "bio" }}>
          {/* Profile Photo V2 */}
          <div className="relative w-48 h-64 md:w-56 md:h-72 flex-shrink-0 bg-neutral-900 rounded-2xl overflow-hidden group">
            <img
              ref={photoRef}
              src={profileImg}
              alt="Arthur Ateufo"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              style={{ 
                clipPath: "inset(0% 100% 0% 0%)",
                filter: "grayscale(100%) contrast(1.2)"
              }}
            />
            <div className="absolute inset-0 bg-indigo-500/10 mix-blend-overlay pointer-events-none" />
          </div>

          <div className="flex flex-col justify-between">
            <div className="space-y-6">
              <h3 className="text-2xl font-bold font-display text-white">Hello, I'm Arthur 👋</h3>
              <p className="text-white/50 font-body leading-relaxed max-w-md">
                Un développeur méticuleux au carrefour de la logique et de l'imaginaire. 
                Basé au <strong className="text-white">Cameroun</strong>, je suis étudiant en <strong className="text-white">Génie Logiciel à l'IAI-Cameroun</strong>.
              </p>
              <p className="text-white/40 text-sm italic border-l border-white/10 pl-6">
                Spécialisé dans les architectures cloud et les interfaces créatives haute performance.
              </p>
            </div>
            
            <div className="grid grid-cols-3 gap-8 mt-12">
               {[
                 { n: "3+", l: "Years" },
                 { n: "25+", l: "Projects" },
                 { n: "∞", l: "Energy" }
               ].map(s => (
                 <div key={s.l}>
                   <div className="text-2xl font-black font-display text-white">{s.n}</div>
                   <div className="text-[10px] uppercase tracking-widest text-white/30 mt-1">{s.l}</div>
                 </div>
               ))}
            </div>
          </div>
        </div>

        {/* Icon Cloud V2 */}
        <div ref={addToCells} className="glass rounded-3xl p-6 flex flex-col items-center justify-center overflow-hidden" style={{ gridArea: "icon" }}>
          <p className="text-white/20 text-[10px] uppercase tracking-widest mb-4">Technical Galaxy</p>
          <div className="w-full h-full min-h-[250px]">
            <IconCloud />
          </div>
        </div>

        {/* Location Card */}
        <div ref={addToCells} className="glass rounded-3xl p-8 relative overflow-hidden group" style={{ gridArea: "loc" }}>
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-full blur-3xl -mr-10 -mt-10" />
          <div className="relative z-10 flex flex-col justify-between h-full">
            <p className="text-white/30 text-[10px] uppercase tracking-widest">Base</p>
            <div>
              <h3 className="text-3xl font-black font-display text-white mb-1">Paris 🇫🇷</h3>
              <p className="text-white/40 text-xs font-body">48.8566° N, 2.3522° E</p>
            </div>
            <div className="flex items-center gap-2 mt-4">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-white/40 text-xs uppercase tracking-widest">Open to Remote</span>
            </div>
          </div>
        </div>

        {/* Services Card */}
        <div ref={addToCells} className="glass rounded-3xl p-8 overflow-hidden" style={{ gridArea: "serv" }}>
           <p className="text-white/30 text-[10px] uppercase tracking-widest mb-6">Expertise</p>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
             {[
               { t: "Creative Dev", d: "GSAP, WebGL, Interactive spaces", i: "⚡" },
               { t: "UI Engineering", d: "React, TS, Design Systems", i: "📐" },
               { t: "Immersive Web", d: "Three.js, Spatial UI, Motion", i: "🎭" }
             ].map(s => (
               <div key={s.t} className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] transition-colors group">
                 <div className="text-2xl mb-3 group-hover:scale-110 transition-transform inline-block">{s.i}</div>
                 <h4 className="text-white font-display font-bold text-sm mb-1">{s.t}</h4>
                 <p className="text-white/30 text-xs leading-relaxed">{s.d}</p>
               </div>
             ))}
           </div>
        </div>
      </div>
    </section>
  );
}
