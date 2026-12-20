"use client";

import { useEffect, useRef } from "react";

const ink = "#e7e7e7";
const accent = "#d4f534";

function sampleWord(word: string, width: number, height: number, gap: number) {
  const mask = document.createElement("canvas");
  mask.width = width;
  mask.height = height;
  const ctx = mask.getContext("2d");
  if (!ctx) return [];

  const face = '"Cabinet Grotesk", Arial, sans-serif';
  ctx.font = `800 100px ${face}`;
  const size = (width * 99) / ctx.measureText(word).width;
  ctx.font = `800 ${size}px ${face}`;
  const box = ctx.measureText(word);
  ctx.fillText(word, (width - box.width) / 2, height + box.actualBoundingBoxAscent * 0.09);
  const pixels = ctx.getImageData(0, 0, width, height).data;
  const dots = [];
  for (let y = gap / 2; y < height; y += gap) {
    for (let x = gap / 2; x < width; x += gap) {
      // Sample nine points so dots taper along each letter's outline.
      let coverage = 0;
      for (let j = -1; j <= 1; j++) {
        for (let i = -1; i <= 1; i++) {
          const col = Math.floor(x + i * gap / 3);
          const row = Math.floor(y + j * gap / 3);
          if (col < width && row < height) coverage += pixels[(row * width + col) * 4 + 3];
        }
      }
      if (coverage > 135) {
        dots.push({ x, y, dx: 0, dy: 0, vx: 0, vy: 0, radius: Math.sqrt(coverage / 2295) * gap * 0.46 });
      }
    }
  }
  return dots;
}

export default function HalftoneWordmarkFooter({ wordmark }: { wordmark: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let dots: ReturnType<typeof sampleWord> = [];
    let pointer: { x: number; y: number } | null = null;
    let ripple: { x: number; y: number; time: number } | null = null;
    let frame = 0;
    let visible = false;
    let dirty = true;
    let width = 0;
    let height = 0;

    function wake() {
      if (visible && !frame) frame = requestAnimationFrame(draw);
    }

    const draw = (now: number) => {
      frame = 0;
      if (!visible) return;
      if (dirty) {
        width = canvas.clientWidth;
        height = canvas.clientHeight;
        if (!width || !height) return;
        const scale = Math.min(devicePixelRatio, 2);
        canvas.width = Math.round(width * scale);
        canvas.height = Math.round(height * scale);
        ctx.setTransform(scale, 0, 0, scale, 0, 0);
        dots = sampleWord(wordmark, width, height, Math.max(2.5, width / 235));
        dirty = false;
      }

      ctx.clearRect(0, 0, width, height);
      const reach = Math.min(86, width * 0.095);
      const age = ripple ? now - ripple.time : Infinity;
      if (age > 900) ripple = null;
      let moving = false;
      ctx.fillStyle = ink;
      ctx.beginPath();
      for (const dot of dots) {
        if (ripple) {
          const x = dot.x - ripple.x;
          const y = dot.y - ripple.y;
          const distance = Math.hypot(x, y) || 1;
          const band = Math.max(0, 1 - Math.abs(distance - age * width / 850) / (reach * 0.45));
          const force = band * (1 - age / 900) * reach * 0.04 / distance;
          dot.vx += x * force;
          dot.vy += y * force;
        }
        if (pointer) {
          const x = dot.x + dot.dx - pointer.x;
          const y = dot.y + dot.dy - pointer.y;
          const distance = Math.sqrt(x * x + y * y) || 1;
          if (distance < reach) {
            const push = (reach - distance) * 0.033 / distance;
            dot.vx += x * push;
            dot.vy += y * push;
          }
        }
        dot.vx = (dot.vx - dot.dx * 0.05) * 0.84;
        dot.vy = (dot.vy - dot.dy * 0.05) * 0.84;
        dot.dx += dot.vx;
        dot.dy += dot.vy;
        const displaced = Math.abs(dot.dx) + Math.abs(dot.dy) >= 0.05;
        if (Math.abs(dot.vx) + Math.abs(dot.vy) > 0.015 || (!pointer && displaced)) moving = true;
        if (Math.abs(dot.dx) + Math.abs(dot.dy) < 0.05) {
          ctx.moveTo(dot.x + dot.radius, dot.y);
          ctx.arc(dot.x, dot.y, dot.radius, 0, Math.PI * 2);
        }
      }
      // Paint stationary dots together. Only displaced dots need individual colours.
      ctx.fill();
      for (const dot of dots) {
        if (Math.abs(dot.dx) + Math.abs(dot.dy) < 0.05) continue;
        const heat = Math.min(1, Math.hypot(dot.dx, dot.dy) / (reach * 0.3));
        ctx.fillStyle = heat === 1 ? accent : `rgb(${231 - 19 * heat},${231 + 14 * heat},${231 - 179 * heat})`;
        ctx.beginPath();
        ctx.arc(dot.x + dot.dx, dot.y + dot.dy, dot.radius, 0, Math.PI * 2);
        ctx.fill();
      }
      canvas.parentElement?.classList.toggle("text-transparent", dots.length > 0);
      if (moving || ripple) wake();
    };

    const reset = () => {
      dirty = true;
      pointer = ripple = null;
      wake();
    };
    const move = (event: PointerEvent) => {
      if (reduced.matches || event.pointerType === "touch") return;
      pointer = { x: event.offsetX, y: event.offsetY };
      wake();
    };
    const leave = () => {
      pointer = null;
      wake();
    };
    const tap = (event: PointerEvent) => {
      if (reduced.matches) return;
      ripple = { x: event.offsetX, y: event.offsetY, time: performance.now() };
      wake();
    };
    const resize = new ResizeObserver(reset);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) wake();
      else reset();
    }, { rootMargin: "160px 0px" });
    resize.observe(canvas);
    observer.observe(canvas);
    reduced.addEventListener("change", reset);
    document.fonts.addEventListener("loadingdone", reset);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerleave", leave);
    canvas.addEventListener("pointercancel", leave);
    canvas.addEventListener("pointerdown", tap);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      observer.disconnect();
      reduced.removeEventListener("change", reset);
      document.fonts.removeEventListener("loadingdone", reset);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerleave", leave);
      canvas.removeEventListener("pointercancel", leave);
      canvas.removeEventListener("pointerdown", tap);
    };
  }, [wordmark]);

  return (
    <h2 className="relative aspect-[5/1] w-full shrink-0 select-none overflow-hidden text-center text-[22vw] font-extrabold leading-none">
      {wordmark}
      <canvas ref={ref} aria-hidden="true" className="absolute inset-0 h-full w-full" />
    </h2>
  );
}
