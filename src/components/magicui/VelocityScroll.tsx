// src/components/magicui/VelocityScroll.tsx
import { useEffect, useRef } from "react";
import { cn } from "../../lib/utils";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface VelocityScrollProps {
  text: string;
  className?: string;
  numRows?: number;
}

export default function VelocityScroll({
  text,
  className,
  numRows = 2,
}: VelocityScrollProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const rowsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const rows = rowsRef.current;
    if (!rows.length) return;

    let lastScroll = window.scrollY;
    let velocity = 0;
    let targetVelocity = 0;
    let rafId: number;

    const baseSpeed = 0.5; // base pixels per frame

    rows.forEach((row, i) => {
      const dir = i % 2 === 0 ? 1 : -1;
      let x = i % 2 === 0 ? 0 : -80; // stagger start positions

      const animate = () => {
        const currentScroll = window.scrollY;
        const delta = currentScroll - lastScroll;
        lastScroll = currentScroll;

        targetVelocity = delta * 0.8;
        velocity += (targetVelocity - velocity) * 0.1;

        x += (baseSpeed + Math.abs(velocity) * 0.5) * dir;

        // Reset when past half the content to loop seamlessly
        const contentWidth = row.scrollWidth / 2;
        if (dir > 0 && x > contentWidth) x -= contentWidth;
        if (dir < 0 && x < -contentWidth) x += contentWidth;

        row.style.transform = `translateX(${-x}px)`;
        rafId = requestAnimationFrame(animate);
      };

      rafId = requestAnimationFrame(animate);
    });

    return () => {
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={cn("overflow-hidden select-none", className)}
    >
      {Array.from({ length: numRows }).map((_, rowIndex) => {
        const isReverse = rowIndex % 2 !== 0;
        return (
          <div
            key={rowIndex}
            ref={(el) => {
              if (el) rowsRef.current[rowIndex] = el;
            }}
            className="flex whitespace-nowrap"
            style={{
              transform: isReverse ? "translateX(-80px)" : "translateX(0)",
            }}
          >
            {Array.from({ length: 8 }).map((_, i) => (
              <span
                key={i}
                className="text-[clamp(4rem,10vw,10rem)] font-black tracking-tighter opacity-[0.04] uppercase font-display"
                style={{ marginRight: "clamp(2rem, 4vw, 4rem)" }}
              >
                {text}
              </span>
            ))}
          </div>
        );
      })}
    </div>
  );
}
