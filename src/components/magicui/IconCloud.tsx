// src/components/magicui/IconCloud.tsx
import { useEffect, useRef } from "react";
import { cn } from "../../lib/utils";

interface IconCloudProps {
  iconSlugs?: string[];
  className?: string;
}

// Simple 3D tag cloud implementation (no external dependency needed)
const TECH_ICONS = [
  { label: "React", color: "#61DAFB" },
  { label: "TypeScript", color: "#3178C6" },
  { label: "Node.js", color: "#339933" },
  { label: "Python", color: "#3776AB" },
  { label: "Vite", color: "#646CFF" },
  { label: "Git", color: "#F05032" },
  { label: "Figma", color: "#F24E1E" },
  { label: "CSS", color: "#1572B6" },
  { label: "HTML", color: "#E34F26" },
  { label: "Linux", color: "#FCC624" },
  { label: "Docker", color: "#2496ED" },
  { label: "GSAP", color: "#88CE02" },
  { label: "Tailwind", color: "#06B6D4" },
  { label: "VS Code", color: "#007ACC" },
  { label: "Next.js", color: "#ffffff" },
  { label: "GraphQL", color: "#E10098" },
];

export default function IconCloud({ className }: IconCloudProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const tagsRef = useRef<
    Array<{ x: number; y: number; z: number; label: string; color: string }>
  >([]);
  const speedRef = useRef({ x: 0.003, y: 0.005 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const W = canvas.offsetWidth;
    const H = canvas.offsetHeight;
    canvas.width = W;
    canvas.height = H;

    const R = Math.min(W, H) * 0.38;
    const items = TECH_ICONS;
    const n = items.length;

    // Fibonacci sphere distribution
    const tags = items.map((item, i) => {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / n);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      return {
        x: Math.sin(phi) * Math.cos(theta),
        y: Math.sin(phi) * Math.sin(theta),
        z: Math.cos(phi),
        label: item.label,
        color: item.color,
      };
    });
    tagsRef.current = tags;

    let mouseX = 0;
    let mouseY = 0;

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = (e.clientX - rect.left - W / 2) / W;
      mouseY = (e.clientY - rect.top - H / 2) / H;
      speedRef.current = { x: mouseY * 0.02, y: mouseX * 0.02 };
    };
    canvas.parentElement?.addEventListener("mousemove", onMouseMove);

    const rotateX = (tags: typeof tagsRef.current, angle: number) => {
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      tags.forEach((t) => {
        const y = t.y * cos - t.z * sin;
        const z = t.y * sin + t.z * cos;
        t.y = y;
        t.z = z;
      });
    };

    const rotateY = (tags: typeof tagsRef.current, angle: number) => {
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      tags.forEach((t) => {
        const x = t.x * cos + t.z * sin;
        const z = -t.x * sin + t.z * cos;
        t.x = x;
        t.z = z;
      });
    };

    const draw = () => {
      ctx.clearRect(0, 0, W, H);

      rotateX(tagsRef.current, speedRef.current.x);
      rotateY(tagsRef.current, speedRef.current.y);

      // Sort by z (painter's algorithm)
      const sorted = [...tagsRef.current].sort((a, b) => a.z - b.z);

      sorted.forEach((tag) => {
        const scale = (tag.z + 1.5) / 2.5;
        const x = W / 2 + tag.x * R * scale;
        const y = H / 2 + tag.y * R * scale;
        const alpha = (tag.z + 1) / 2;
        const fontSize = Math.round(10 + scale * 6);

        ctx.save();
        ctx.globalAlpha = 0.4 + alpha * 0.6;
        ctx.fillStyle = tag.color;
        ctx.font = `${scale > 0.95 ? "600" : "400"} ${fontSize}px Space Grotesk, sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(tag.label, x, y);
        ctx.restore();
      });

      animRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animRef.current);
      canvas.parentElement?.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  return (
    <div className={cn("relative w-full h-full", className)}>
      <canvas
        ref={canvasRef}
        className="w-full h-full"
        style={{ background: "transparent" }}
      />
    </div>
  );
}
