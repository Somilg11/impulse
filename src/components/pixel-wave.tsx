"use client";

import { useEffect, useRef } from "react";

const COLORS = ["#142a48", "#1c416e", "#285b96", "#3479c1", "#579ee4", "#8bc8fa"];
const CELL = 5;

export function PixelWave({ className, variant = "wave" }: { className?: string; variant?: "wave" | "frame" }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let frame = 0;
    let lastDraw = 0;
    let visible = true;

    const draw = (time: number) => {
      context.clearRect(0, 0, width, height);
      const phase = time * 0.0006;

      for (let x = 0, column = 0; x < width; x += CELL, column++) {
        const edge = height * 0.53
          + 19 * Math.sin(x * 0.012 + phase)
          + 13 * Math.sin(x * 0.027 - phase * 0.8)
          + 7 * Math.sin(x * 0.055 + phase * 1.2);

        for (let y = 0, row = 0; y < height; y += CELL, row++) {
          if (variant === "frame" && x > 65 && x < width - 65 && y > 65 && y < height - 65) continue;
          const flow = Math.sin(x * 0.019 + y * 0.038 + phase)
            + 0.65 * Math.sin(x * 0.037 - y * 0.023 - phase * 1.35)
            + 0.35 * Math.sin(x * 0.065 + y * 0.043 + phase * 0.7);
          const noise = ((column * 73 + row * 151 + column * row * 13) % 101) / 101;
          const checker = (column + row) % 2;
          const coverage = variant === "frame" ? 1.05 + flow * 0.55 : (edge - y) / 28 + flow * 0.5;

          if (coverage < noise * 1.1 + (checker ? 0.6 : -0.12)) continue;

          const light = Math.max(0, Math.min(5, Math.floor(2.3 + flow * 1.05 + noise)));
          context.fillStyle = COLORS[light];
          context.fillRect(x, y, 3, 3);
        }
      }
    };

    const animate = (time: number) => {
      if (!visible || reducedMotion.matches) return;
      if (time - lastDraw >= 42) {
        draw(time);
        lastDraw = time;
      }
      frame = window.requestAnimationFrame(animate);
    };

    const start = () => {
      window.cancelAnimationFrame(frame);
      if (!visible) return;
      draw(performance.now());
      if (!reducedMotion.matches) frame = window.requestAnimationFrame(animate);
    };

    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      start();
    };

    const resizeObserver = new ResizeObserver(resize);
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      start();
    });
    resizeObserver.observe(canvas);
    intersectionObserver.observe(canvas);
    reducedMotion.addEventListener("change", start);
    resize();

    return () => {
      window.cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      reducedMotion.removeEventListener("change", start);
    };
  }, [variant]);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}
