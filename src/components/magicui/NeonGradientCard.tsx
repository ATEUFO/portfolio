// src/components/magicui/NeonGradientCard.tsx
import { useRef, type ReactNode } from "react";
import { cn } from "../../lib/utils";

interface NeonGradientCardProps {
  children: ReactNode;
  className?: string;
  borderSize?: number;
  borderRadius?: number;
  neonColors?: {
    firstColor: string;
    secondColor: string;
  };
}

export default function NeonGradientCard({
  children,
  className,
  borderSize = 2,
  borderRadius = 20,
  neonColors = {
    firstColor: "#6366f1",
    secondColor: "#a855f7",
  },
}: NeonGradientCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={cardRef}
      style={
        {
          "--border-size": `${borderSize}px`,
          "--border-radius": `${borderRadius}px`,
          "--neon-first-color": neonColors.firstColor,
          "--neon-second-color": neonColors.secondColor,
          "--card-content-radius": `${borderRadius - borderSize}px`,
          "--pseudo-element-background-image": `linear-gradient(0deg, ${neonColors.firstColor}, ${neonColors.secondColor})`,
          "--pseudo-element-width": `calc(100% + ${borderSize * 2}px)`,
          "--pseudo-element-height": `calc(100% + ${borderSize * 2}px)`,
          "--after-blur": `${borderRadius + borderSize}px`,
        } as React.CSSProperties
      }
      className={cn(
        "relative z-10 h-full w-full rounded-[var(--border-radius)]",
        "cursor-none",
        className
      )}
    >
      {/* Animated border */}
      <div
        className={cn(
          "absolute -left-[var(--border-size)] -top-[var(--border-size)]",
          "z-0 h-[var(--pseudo-element-height)] w-[var(--pseudo-element-width)]",
          "rounded-[var(--border-radius)]",
          "bg-[linear-gradient(0deg,var(--neon-first-color),var(--neon-second-color))]",
          "animate-neon-flicker"
        )}
        style={{
          animation:
            "spin 5s linear infinite, neon-flicker 3s ease-in-out infinite",
        }}
      />
      {/* Glow blur */}
      <div
        className="absolute -left-[var(--border-size)] -top-[var(--border-size)] z-0 h-[var(--pseudo-element-height)] w-[var(--pseudo-element-width)] rounded-[var(--border-radius)] animate-neon-flicker"
        style={{
          background: `linear-gradient(0deg, ${neonColors.firstColor}, ${neonColors.secondColor})`,
          filter: `blur(var(--after-blur))`,
          opacity: 0.4,
        }}
      />
      {/* Inner content */}
      <div
        className={cn(
          "relative z-10 h-full w-full rounded-[var(--card-content-radius)]",
          "bg-[#050505]",
          "p-8"
        )}
      >
        {children}
      </div>
    </div>
  );
}
