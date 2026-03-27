'use client';

import { useRef, useEffect, useState } from 'react';

interface Particle {
  x: number;
  y: number;
  dx: number;
  dy: number;
  size: number;
  color: string;
}

export default function ParticleNetwork() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const connectionDistRef = useRef(180);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];

    function createParticle(
      canvasW: number,
      canvasH: number,
      size: number,
      speed: number,
      color: string,
    ): Particle {
      return {
        x: Math.random() * canvasW,
        y: Math.random() * canvasH,
        dx: (Math.random() - 0.5) * speed,
        dy: (Math.random() - 0.5) * speed,
        size,
        color,
      };
    }

    function init() {
      particles = [];
      const rect = canvas!.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      const isMobile = w < 768;

      connectionDistRef.current = isMobile ? 120 : 180;

      const count = isMobile
        ? Math.min(30, Math.floor((w * h) / 40000))
        : Math.min(60, Math.floor((w * h) / 25000));

      for (let i = 0; i < count; i++) {
        const size = Math.random() * 1.5 + 1;
        particles.push(
          createParticle(w, h, size, 0.16, 'rgba(250, 251, 243, 0.15)'),
        );
      }

      for (let i = 0; i < 5; i++) {
        particles.push(
          createParticle(w, h, 3, 0.12, 'rgba(74, 111, 165, 0.3)'),
        );
      }
    }

    function drawParticle(p: Particle) {
      ctx!.beginPath();
      ctx!.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx!.fillStyle = p.color;
      ctx!.fill();
    }

    function updateParticle(p: Particle) {
      const rect = canvas!.getBoundingClientRect();
      if (p.x > rect.width || p.x < 0) p.dx = -p.dx;
      if (p.y > rect.height || p.y < 0) p.dy = -p.dy;
      p.x += p.dx;
      p.y += p.dy;
      drawParticle(p);
    }

    function connect() {
      const dist = connectionDistRef.current;
      for (let a = 0; a < particles.length; a++) {
        for (let b = a + 1; b < particles.length; b++) {
          const dx = particles[a].x - particles[b].x;
          const dy = particles[a].y - particles[b].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < dist) {
            const opacity = 0.06 * (1 - distance / dist);
            ctx!.strokeStyle = `rgba(74, 111, 165, ${opacity})`;
            ctx!.lineWidth = 0.5;
            ctx!.beginPath();
            ctx!.moveTo(particles[a].x, particles[a].y);
            ctx!.lineTo(particles[b].x, particles[b].y);
            ctx!.stroke();
          }
        }
      }
    }

    function animate() {
      animationFrameId = requestAnimationFrame(animate);
      const rect = canvas!.getBoundingClientRect();
      ctx!.setTransform(1, 0, 0, 1, 0, 0);
      ctx!.fillStyle = '#020d2e';
      ctx!.fillRect(0, 0, rect.width, rect.height);
      particles.forEach(updateParticle);
      connect();
    }

    function resize() {
      const rect = canvas!.getBoundingClientRect();
      canvas!.width = rect.width;
      canvas!.height = rect.height;
      init();
    }

    window.addEventListener('resize', resize);
    resize();
    animate();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [reducedMotion]);

  if (reducedMotion) {
    return (
      <div
        className="absolute inset-0"
        style={{ backgroundColor: '#020d2e', zIndex: 0 }}
      />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      className="absolute top-0 left-0 w-full h-full"
      style={{ zIndex: 0 }}
      aria-hidden="true"
    />
  );
}
