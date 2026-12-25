import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  velocityX: number;
  velocityY: number;
  size: number;
  life: number;
  decay: number;
  color: string;
}

const randomBetween = (min: number, max: number) =>
  min + Math.random() * (max - min);

export function GoldGlitter({ active }: { active: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    let width = 0;
    let height = 0;
    let animationFrame = 0;
    let burstTimer = 0;
    let stopBurstTimer = 0;
    let burstInterval = 0;
    let particles: Particle[] = [];

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const bounds = canvas.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const draw = () => {
      context.clearRect(0, 0, width, height);
      particles = particles.filter((particle) => particle.life > 0);

      for (const particle of particles) {
        particle.x += particle.velocityX;
        particle.y += particle.velocityY;
        particle.velocityY += 0.09;
        particle.velocityX *= 0.985;
        particle.life -= particle.decay;
        context.globalAlpha = Math.max(0, particle.life);
        context.fillStyle = particle.color;
        context.beginPath();

        if (particle.size > 2) {
          const radius = particle.size * 1.8;
          context.moveTo(particle.x, particle.y - radius);
          context.quadraticCurveTo(particle.x, particle.y, particle.x + radius, particle.y);
          context.quadraticCurveTo(particle.x, particle.y, particle.x, particle.y + radius);
          context.quadraticCurveTo(particle.x, particle.y, particle.x - radius, particle.y);
          context.quadraticCurveTo(particle.x, particle.y, particle.x, particle.y - radius);
        } else {
          context.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        }

        context.fill();
      }

      context.globalAlpha = 1;
      if (particles.length > 0) {
        animationFrame = window.requestAnimationFrame(draw);
      } else {
        animationFrame = 0;
      }
    };

    const addParticles = (count: number) => {
      for (let index = 0; index < count; index += 1) {
        const angle = randomBetween(-2.6, -0.54);
        const velocity = randomBetween(1.5, 8);
        const colors = ["#e7c25a", "#c9a24b", "#fff0b8", "#f6d98a"];
        particles.push({
          x: width / 2 + randomBetween(-70, 70),
          y: height * 0.57 - randomBetween(10, 40),
          velocityX: Math.cos(angle) * velocity,
          velocityY: Math.sin(angle) * velocity,
          size: randomBetween(0.8, 2.6),
          life: 1,
          decay: randomBetween(0.008, 0.02),
          color: colors[Math.floor(Math.random() * colors.length)],
        });
      }

      if (!animationFrame) animationFrame = window.requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);

    if (active) {
      burstTimer = window.setTimeout(() => {
        addParticles(22);
        burstInterval = window.setInterval(() => addParticles(22), 140);
      }, 1500);
      stopBurstTimer = window.setTimeout(
        () => window.clearInterval(burstInterval),
        3500,
      );
    }

    return () => {
      window.removeEventListener("resize", resize);
      window.clearTimeout(burstTimer);
      window.clearTimeout(stopBurstTimer);
      window.clearInterval(burstInterval);
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
    };
  }, [active]);

  return <canvas id="fx" ref={canvasRef} aria-hidden="true" />;
}
