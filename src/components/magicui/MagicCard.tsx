// src/components/magicui/MagicCard.tsx
import { useRef, useState, type ReactNode } from "react";
import { cn } from "../../lib/utils";
import gsap from "gsap";

interface MagicCardProps {
  children: ReactNode;
  className?: string;
  gradientColor?: string;
  gradientOpacity?: number;
  gradientSize?: number;
}

export default function MagicCard({
  children,
  className,
  gradientColor = "rgba(99, 102, 241, 0.8)",
  gradientOpacity = 0.15,
  gradientSize = 400,
}: MagicCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [gradientPos, setGradientPos] = useState({ x: -9999, y: -9999 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    setGradientPos({ x, y });

    // V2: Add 3D Tilt
    const rotateX = (y - rect.height / 2) / 20; // max 5-10 deg
    const rotateY = -(x - rect.width / 2) / 20;

    gsap.to(innerRef.current, {
      rotateX,
      rotateY,
      duration: 0.5,
      ease: "power2.out"
    });
  };

  const handleMouseLeave = () => {
    setGradientPos({ x: -9999, y: -9999 });
    gsap.to(innerRef.current, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.8,
      ease: "elastic.out(1, 0.4)"
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn(
        "relative rounded-3xl overflow-hidden [perspective:1000px]",
        className
      )}
    >
      <div
        ref={innerRef}
        className="w-full h-full glass transition-colors duration-500 overflow-hidden relative"
      >
        {/* Gradient spotlight */}
        <div
          style={{
            position: "absolute",
            left: gradientPos.x - gradientSize / 2,
            top: gradientPos.y - gradientSize / 2,
            width: gradientSize,
            height: gradientSize,
            background: `radial-gradient(circle, ${gradientColor} 0%, transparent 70%)`,
            opacity: gradientOpacity,
            pointerEvents: "none",
            borderRadius: "50%",
            zIndex: 1,
          }}
        />
        {/* Content */}
        <div className="relative z-10 w-full h-full">{children}</div>
      </div>
    </div>
  );
}
