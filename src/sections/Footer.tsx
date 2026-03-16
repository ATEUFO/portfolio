// src/sections/Footer.tsx
import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import NeonGradientCard from "../components/magicui/NeonGradientCard";
import { Meteors } from "../components/magicui/Meteors";
import Clock from "../components/common/Clock";

gsap.registerPlugin(ScrollTrigger);

const EMAIL = "arthur.ateufo@gmail.com";
const SOCIALS = [
  { label: "GITHUB", url: "https://github.com", icon: "⌥", emoji: "💻" },
  { label: "LINKEDIN", url: "https://linkedin.com", icon: "in", emoji: "👔" },
  { label: "FACEBOOK", url: "https://facebook.com", icon: "f", emoji: "👥" },
  { label: "YOUTUBE", url: "https://youtube.com", icon: "▶", emoji: "🎬" },
  { label: "REDDIT", url: "https://reddit.com", icon: "r/", emoji: "🤖" },
];

const CERTS = [
  { name: "Google Cloud Certified", detail: "Associate Cloud Engineer", date: "2024", emoji: "☁️" },
  { name: "Meta Front-End Dev", detail: "Professional Certificate", date: "2023", emoji: "⚛️" },
  { name: "IAI Excellence", detail: "Software Engineering Core", date: "2023", emoji: "🏆" },
];

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const watermarkRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: footerRef.current,
        start: "top bottom",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => {
          if (watermarkRef.current) {
            gsap.set(watermarkRef.current, { y: 50 * (1 - self.progress) });
          }
        }
      });

      gsap.from(".footer-reveal-item", {
        y: 20,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: "power2.out",
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 85%",
        }
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer ref={footerRef} id="contact" className="relative min-h-screen bg-black flex flex-col justify-between overflow-hidden">
      {/* Moving Shapes: Meteors */}
      <div className="absolute inset-0 pointer-events-none opacity-30">
        <Meteors number={25} />
      </div>

      {/* Background Mesh Gradient */}
      <div className="absolute inset-0 opacity-15 pointer-events-none" style={{
        background: "radial-gradient(circle at 50% 100%, hsl(231, 89%, 64%, 0.2) 0%, transparent 70%)"
      }} />

      {/* Header Footer V2.2: Simplified */}
      <div className="px-8 md:px-16 pt-16 flex justify-between items-center relative z-10 w-full max-w-7xl mx-auto">
        <div className="footer-reveal-item">
           <p className="text-white/30 text-[9px] tracking-[0.5em] uppercase font-bold flex items-center gap-2">
             <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
             System Status // Operational 🟢
           </p>
        </div>
        <div className="footer-reveal-item">
          <Clock />
        </div>
      </div>

      <div className="px-8 md:px-16 py-12 relative z-10 w-full max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16 items-start">
          
          {/* Column 1: Identity V2.2 */}
          <div className="space-y-10 footer-reveal-item">
            <div>
              <p className="text-white/20 text-[10px] tracking-[0.4em] uppercase mb-4">06 — About Me 🧑‍💻</p>
              <h2 className="text-4xl md:text-5xl font-black font-display text-white leading-tight mb-6">
                De l'IAI-Cameroun <br/> au monde. 🌍
              </h2>
              <p className="text-white/50 text-sm md:text-base font-body leading-relaxed">
                Étudiant passionné en <strong className="text-white">Génie Logiciel</strong> à l'IAI-Cameroun 🇨🇲. 
                Je conçois des solutions numériques robustes et innovantes, porté par une ambition sans limites. 🚀
              </p>
            </div>
            
            <div className="pt-2">
               <p className="text-white/20 text-[10px] tracking-[0.3em] uppercase mb-4">Let's Connect 🤙</p>
               <div className="flex flex-wrap gap-2">
                  {SOCIALS.map(s => (
                    <a key={s.label} href={s.url} target="_blank" className="group flex items-center gap-2 px-4 py-2 rounded-xl glass border border-white/5 hover:border-indigo-500/40 hover:bg-indigo-500/5 transition-all cursor-none">
                       <span className="text-lg group-hover:scale-110 transition-transform">{s.emoji}</span>
                       <span className="text-[9px] font-bold tracking-widest text-white/40 group-hover:text-white transition-colors uppercase">{s.label}</span>
                    </a>
                  ))}
               </div>
            </div>
          </div>

          {/* Column 2: Certifications V2.2 */}
          <div className="space-y-8 footer-reveal-item">
            <div>
              <p className="text-white/20 text-[10px] tracking-[0.4em] uppercase mb-6">Verified Skills 📜</p>
              <div className="space-y-2">
                  {CERTS.map(c => (
                    <div key={c.name} className="p-5 rounded-2xl glass border border-white/5 group hover:border-white/10 transition-all flex items-center gap-4">
                       <div className="text-2xl bg-white/5 w-12 h-12 flex items-center justify-center rounded-xl group-hover:bg-white/10 transition-colors">
                         {c.emoji}
                       </div>
                       <div className="flex-1">
                         <h4 className="text-white/90 text-[13px] font-display font-bold">{c.name}</h4>
                         <div className="flex justify-between items-center mt-1">
                           <p className="text-white/30 text-[9px] uppercase tracking-widest leading-none">{c.detail}</p>
                           <span className="text-white/15 text-[9px] font-display tabular-nums">{c.date}</span>
                         </div>
                       </div>
                    </div>
                  ))}
              </div>
            </div>
            <div className="p-6 rounded-2xl border border-dashed border-white/10 flex items-center gap-4">
               <span className="text-2xl">⚡</span>
               <p className="text-[11px] text-white/40 leading-relaxed italic">
                 "Réaliser de nombreux projets pour forger une expertise réelle."
               </p>
            </div>
          </div>

          {/* Column 3: Contact Card V2.2 */}
          <div className="footer-reveal-item h-full flex flex-col justify-center">
            <NeonGradientCard borderRadius={28} borderSize={1}>
               <div className="space-y-6 text-center">
                  <div className="text-3xl mb-2">📫</div>
                  <h3 className="text-white/20 text-[9px] uppercase tracking-[0.3em]">Direct Communication</h3>
                  <a href={`mailto:${EMAIL}`} className="block text-xl md:text-2xl font-display font-black text-white hover:text-indigo-400 transition-colors cursor-none break-all">
                    {EMAIL}
                  </a>
                  <button className="w-full py-4 rounded-xl bg-indigo-600 text-white font-body font-bold text-[11px] tracking-[0.2em] hover:bg-indigo-500 transition-all shadow-[0_0_25px_hsl(231,89%,64%,0.3)] animate-pulse-glow cursor-none">
                    SEND A MESSAGE 📩
                  </button>
                  <div className="pt-2">
                    <p className="text-white/20 text-[9px] tracking-widest uppercase flex items-center justify-center gap-2">
                       <span>📍 Yaoundé</span>
                       <span className="text-[12px]">🇨🇲</span>
                       <span>IAI Campus</span>
                    </p>
                  </div>
               </div>
            </NeonGradientCard>
          </div>

        </div>
      </div>

      {/* Watermark Section V2.2: Reduced size and opacity */}
      <div className="relative pointer-events-none select-none overflow-hidden pb-4 opacity-70">
        <h3 ref={watermarkRef} className="text-[12vw] font-black font-display tracking-tightest leading-none text-white/[0.02] text-center whitespace-nowrap">
           ARTHUR ATEUFO
        </h3>
      </div>

      {/* Copyright Bar V2.2 */}
      <div className="px-8 md:px-12 py-6 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[9px] tracking-[0.2em] text-white/10 uppercase font-medium">
         <p>© 2024 ARTHUR ATEUFO // SOFTWARE ENGINEER STUDENT 🎓</p>
         <div className="flex gap-4 items-center">
            <span>MADE IN CAMEROON 🇨🇲</span>
            <span className="w-px h-2 bg-white/10" />
            <span>PRIVACY 🔒</span>
         </div>
      </div>
    </footer>
  );
}
