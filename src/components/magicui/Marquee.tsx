// src/components/magicui/Marquee.tsx
import { type ReactNode } from "react";
import { cn } from "../../lib/utils";

interface MarqueeProps {
  children: ReactNode;
  className?: string;
  reverse?: boolean;
  pauseOnHover?: boolean;
  speed?: "slow" | "normal" | "fast";
  vertical?: boolean;
}

export default function Marquee({
  children,
  className,
  reverse = false,
  pauseOnHover = false,
  speed = "normal",
}: MarqueeProps) {
  const speedClass = {
    slow: "animate-[marquee_40s_linear_infinite]",
    normal: "animate-marquee",
    fast: "animate-[marquee_12s_linear_infinite]",
  };

  const reverseClass = {
    slow: "animate-[marquee-reverse_40s_linear_infinite]",
    normal: "animate-marquee-reverse",
    fast: "animate-[marquee-reverse_12s_linear_infinite]",
  };

  const animClass = reverse ? reverseClass[speed] : speedClass[speed];

  return (
    <div
      className={cn(
        "group flex overflow-hidden [--duration:25s]",
        pauseOnHover && "[&:hover_div]:pause",
        className
      )}
    >
      <div
        className={cn(
          "flex shrink-0 justify-around gap-4",
          animClass,
          pauseOnHover && "group-hover:[animation-play-state:paused]"
        )}
      >
        {children}
        {children}
      </div>
    </div>
  );
}
