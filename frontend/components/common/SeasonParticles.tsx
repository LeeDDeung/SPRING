"use client";

import { useEffect, useRef } from "react";
import { useSeason, type Season } from "@/hooks/useSeason";

interface Particle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  opacity: number;
  rotation: number;
  rotationSpeed: number;
}

const PARTICLE_CONFIG: Record<Season, { chars: string[]; count: number; color: string }> = {
  spring: { chars: ["🌸", "🌷", "💮"], count: 15, color: "#f5a0b5" },
  summer: { chars: ["💧", "✨", "🫧"], count: 12, color: "#60b5f0" },
  autumn: { chars: ["🍁", "🍂", "🍃"], count: 15, color: "#d4883c" },
  winter: { chars: ["❄️", "❅", "✦"], count: 12, color: "#a8c8e8" },
};

export function SeasonParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { season } = useSeason();

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const config = PARTICLE_CONFIG[season];
    const isMobile = window.innerWidth < 768;
    const count = isMobile ? Math.floor(config.count / 2) : config.count;

    let animationId: number;
    let particles: Particle[] = [];

    function resize() {
      canvas!.width = window.innerWidth;
      canvas!.height = window.innerHeight;
    }

    function createParticle(): Particle {
      return {
        x: Math.random() * canvas!.width,
        y: -20 - Math.random() * canvas!.height * 0.5,
        size: 10 + Math.random() * 10,
        speedY: 0.3 + Math.random() * 0.8,
        speedX: (Math.random() - 0.5) * 0.5,
        opacity: 0.3 + Math.random() * 0.5,
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 2,
      };
    }

    function animate() {
      ctx!.clearRect(0, 0, canvas!.width, canvas!.height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.y += p.speedY;
        p.x += p.speedX + Math.sin(p.y * 0.01) * 0.3;
        p.rotation += p.rotationSpeed;

        if (p.y > canvas!.height + 20) {
          particles[i] = createParticle();
          continue;
        }

        ctx!.save();
        ctx!.translate(p.x, p.y);
        ctx!.rotate((p.rotation * Math.PI) / 180);
        ctx!.globalAlpha = p.opacity;
        ctx!.font = `${p.size}px serif`;
        ctx!.textAlign = "center";
        ctx!.textBaseline = "middle";
        ctx!.fillText(config.chars[i % config.chars.length], 0, 0);
        ctx!.restore();
      }

      animationId = requestAnimationFrame(animate);
    }

    resize();
    particles = Array.from({ length: count }, () => {
      const p = createParticle();
      p.y = Math.random() * canvas!.height;
      return p;
    });
    animate();

    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, [season]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      aria-hidden="true"
    />
  );
}
