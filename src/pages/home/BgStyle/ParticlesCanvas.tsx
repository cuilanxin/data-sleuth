import { useEffect, useRef } from "react";
import styles from "./index.module.less";
import { useHomeContext } from "../context";
import { themes } from "../shared";


function brighten(rgb: string): string {
  return rgb
    .split(",")
    .map(part => {
      const c = parseInt(part.trim(), 10);
      return Math.round(c + (255 - c) * 0.35);
    })
    .join(", ");
}

function ParticlesCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { theme } = useHomeContext();
  const themeItem = themes.find(it => it.value === theme);

  const accent = themeItem?.rgb || "167, 139, 250";
  const bright = brighten(accent);
  const colorRef = useRef({ accent, bright });
  colorRef.current = { accent, bright };

  useEffect(() => {
    const canvas: HTMLCanvasElement = canvasRef.current!;
    const ctx: CanvasRenderingContext2D = canvas.getContext("2d")!;
    if (!ctx) return;

    const LINK_DIST = 170;
    let particles: { x: number; y: number; vx: number; vy: number; r: number }[] = [];

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      const count = Math.floor((canvas.width * canvas.height) / 12000);
      particles = [];
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.8,
          vy: (Math.random() - 0.5) * 0.8,
          r: Math.random() * 1.6 + 0.6
        });
      }
    }
    resize();
    window.addEventListener("resize", resize);

    const timer = setInterval(() => {
      const { accent, bright } = colorRef.current;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle =
          Math.random() > 0.97
            ? `rgba(${bright}, 0.95)`
            : `rgba(${accent}, 0.8)`;
        ctx.fill();
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const d = dx * dx + dy * dy;
          if (d < LINK_DIST * LINK_DIST) {
            const a = 1 - Math.sqrt(d) / LINK_DIST;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(${accent}, ${(a * 0.42).toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
    }, 33);

    return () => {
      clearInterval(timer);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className={styles.particles} />;
}

export default ParticlesCanvas