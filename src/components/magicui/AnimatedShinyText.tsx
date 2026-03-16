// src/components/magicui/AnimatedShinyText.tsx
import { cn } from "../../lib/utils";
import { type ReactNode } from "react";

interface AnimatedShinyTextProps {
  children: ReactNode;
  className?: string;
  shimmerWidth?: number;
}

export default function AnimatedShinyText({
  children,
  className,
  shimmerWidth = 100,
}: AnimatedShinyTextProps) {
  return (
    <span
      style={{ "--shiny-width": `${shimmerWidth}px` } as React.CSSProperties}
      className={cn(
        "animate-shiny-text",
        "inline-block bg-clip-text text-transparent",
        "bg-[length:var(--shiny-width)_100%] bg-no-repeat",
        "[background-image:linear-gradient(120deg,transparent_0%,transparent_calc(50%-var(--shiny-width)/2),rgba(255,255,255,0.9)_50%,transparent_calc(50%+var(--shiny-width)/2),transparent_100%)]",
        // Base text colour via CSS variable so it sits "behind" the shiny overlay
        "text-[rgba(255,255,255,0.7)]",
        "[--shiny-text-bg:linear-gradient(120deg,transparent_0%,transparent_calc(50%-var(--shiny-width)/2),rgba(255,255,255,0.9)_50%,transparent_calc(50%+var(--shiny-width)/2),transparent_100%)]",
        className
      )}
    >
      {children}
    </span>
  );
}
