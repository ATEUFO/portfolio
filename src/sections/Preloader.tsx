// src/sections/Preloader.tsx
import { useEffect, useRef } from "react";
import gsap from "gsap";
import Particles from "../components/magicui/Particles";

interface PreloaderProps {
  onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const counterRef = useRef<HTMLSpanElement>(null);
  const curtainTopRef = useRef<HTMLDivElement>(null);
  const curtainBottomRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const counterContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const counter = { value: 0 };
    const ctx = gsap.context(() => {
      // Counter animation V2: Fast start, slow end
      gsap.to(counter, {
        value: 100,
        duration: 2.5,
        ease: "power2.inOut",
        onUpdate: () => {
          if (counterRef.current) {
            counterRef.current.textContent = Math.round(counter.value).toString().padStart(3, '0');
          }
        },
        onComplete: () => {
          // Transition Out V2: Scale and Blur
          const tl = gsap.timeline({
            onComplete: () => onComplete(),
          });

          tl.to(counterContainerRef.current, {
            y: -20,
            opacity: 0,
            filter: "blur(10px)",
            duration: 0.6,
            ease: "power2.inOut"
          })
          .to([curtainTopRef.current, curtainBottomRef.current], {
            scaleY: 0,
            scaleX: 1.1, // Slight horizontal stretch
            duration: 1.1,
            ease: "expo.inOut",
            stagger: 0.05,
            transformOrigin: (i) => i === 0 ? "top center" : "bottom center",
          }, "-=0.2")
          .to(containerRef.current, {
             autoAlpha: 0,
             duration: 0.4
          }, "-=0.5");
        }
      });
    });
    return () => ctx.revert();
  }, [onComplete]);

  return (
    <div ref={containerRef} className="fixed inset-0 z-[100] bg-black flex items-center justify-center overflow-hidden">
      <Particles count={100} speed={0.2} color="255, 255, 255" />
      
      {/* Curtain V2 */}
      <div ref={curtainTopRef} className="absolute inset-x-0 top-0 h-1/2 bg-black z-10 origin-top" />
      <div ref={curtainBottomRef} className="absolute inset-x-0 bottom-0 h-1/2 bg-black z-10 origin-bottom" />

      {/* Center Content */}
      <div ref={counterContainerRef} className="relative z-20 text-center">
        <div className="flex items-baseline justify-center gap-3">
          <span ref={counterRef} className="text-[clamp(6rem,22vw,22rem)] font-black text-white font-display tracking-tightest leading-none">000</span>
          <span className="text-white/20 text-3xl font-display uppercase tracking-widest font-light">%</span>
        </div>
        <div className="mt-4 flex flex-col items-center gap-2">
           <div className="w-12 h-px bg-indigo-500 animate-[scale-x_1.5s_infinite_ease-in-out]" />
           <p className="text-[10px] tracking-[0.8em] text-white/30 uppercase font-body">Synchronizing</p>
        </div>
      </div>
    </div>
  );
}
