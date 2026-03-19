"use client";

import { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  r: number;
  speed: number;
  opacity: number;
  hue: number;
  twinkleSpeed: number;
  twinklePhase: number;
}

export default function StarField({ count = 150 }: { count?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let mouseX = 0;
    let mouseY = 0;
    const stars: Star[] = [];
    const shootingStars: {
      x: number; y: number; vx: number; vy: number;
      length: number; opacity: number; life: number;
    }[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const init = () => {
      resize();
      stars.length = 0;
      for (let i = 0; i < count; i++) {
        const depth = Math.random();
        stars.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          r: depth < 0.3 ? Math.random() * 0.8 + 0.3 : depth < 0.7 ? Math.random() * 1.2 + 0.5 : Math.random() * 2 + 0.8,
          speed: depth * 0.15 + 0.02,
          opacity: depth < 0.3 ? Math.random() * 0.3 + 0.1 : Math.random() * 0.6 + 0.2,
          hue: Math.random() > 0.85 ? (Math.random() > 0.5 ? 210 : 30) : 0,
          twinkleSpeed: Math.random() * 0.02 + 0.005,
          twinklePhase: Math.random() * Math.PI * 2,
        });
      }
    };

    let time = 0;
    const draw = () => {
      time += 1;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Mouse parallax offset
      const mx = (mouseX - canvas.width / 2) * 0.01;
      const my = (mouseY - canvas.height / 2) * 0.01;

      for (const star of stars) {
        star.y -= star.speed;
        if (star.y < -5) {
          star.y = canvas.height + 5;
          star.x = Math.random() * canvas.width;
        }

        const twinkle = Math.sin(time * star.twinkleSpeed + star.twinklePhase) * 0.3 + 0.7;
        const parallaxX = star.x + mx * star.r;
        const parallaxY = star.y + my * star.r;

        ctx.beginPath();
        ctx.arc(parallaxX, parallaxY, star.r, 0, Math.PI * 2);

        if (star.hue > 0) {
          ctx.fillStyle = `hsla(${star.hue}, 40%, 80%, ${star.opacity * twinkle})`;
        } else {
          ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity * twinkle})`;
        }
        ctx.fill();
      }

      // Shooting stars
      if (Math.random() < 0.002 && shootingStars.length < 2) {
        const angle = Math.PI * 0.15 + Math.random() * 0.3;
        shootingStars.push({
          x: Math.random() * canvas.width * 0.8,
          y: Math.random() * canvas.height * 0.3,
          vx: Math.cos(angle) * 8,
          vy: Math.sin(angle) * 8,
          length: 60 + Math.random() * 40,
          opacity: 0.7,
          life: 1,
        });
      }

      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const s = shootingStars[i];
        s.x += s.vx;
        s.y += s.vy;
        s.life -= 0.015;
        s.opacity = s.life;

        if (s.life <= 0) {
          shootingStars.splice(i, 1);
          continue;
        }

        const grad = ctx.createLinearGradient(
          s.x, s.y,
          s.x - s.vx * (s.length / 8),
          s.y - s.vy * (s.length / 8)
        );
        grad.addColorStop(0, `rgba(255, 255, 255, ${s.opacity})`);
        grad.addColorStop(1, `rgba(255, 255, 255, 0)`);

        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(
          s.x - s.vx * (s.length / 8),
          s.y - s.vy * (s.length / 8)
        );
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }

      animationId = requestAnimationFrame(draw);
    };

    const onMouse = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    init();
    draw();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouse, { passive: true });

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouse);
    };
  }, [count]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      aria-hidden="true"
      suppressHydrationWarning
    />
  );
}
