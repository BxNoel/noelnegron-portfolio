"use client";

import { useEffect, useRef } from "react";

const TILE_SIZE = 24;
const SPOTLIGHT_RADIUS = 140;
const MAX_OPACITY = 0.22;
const GRID_LINE = "rgba(226, 232, 240, 0.5)";
const LERP_SPEED = 0.14;
const PULSE_AMOUNT = 0.07;
const PULSE_SPEED = 0.0035;
const IDLE_THRESHOLD = 0.003;

export default function CursorTileSpotlight() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -1000, y: -1000, active: false });
  const frameRef = useRef<number>(0);
  const boundsRef = useRef({ width: 0, height: 0 });
  const gridRef = useRef({ cols: 0, rows: 0, opacities: new Float32Array(0) });
  const startTimeRef = useRef(0);
  const loopActiveRef = useRef(false);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion) return;

    startTimeRef.current = performance.now();

    const initGrid = (width: number, height: number) => {
      const cols = Math.ceil(width / TILE_SIZE);
      const rows = Math.ceil(height / TILE_SIZE);
      gridRef.current = { cols, rows, opacities: new Float32Array(cols * rows) };
    };

    const setSize = () => {
      const dpr = window.devicePixelRatio || 1;
      const { width, height } = container.getBoundingClientRect();
      boundsRef.current = { width, height };

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initGrid(width, height);
    };

    const getTargetOpacity = (
      col: number,
      row: number,
      x: number,
      y: number,
      active: boolean,
    ) => {
      if (!active) return 0;

      const centerX = col * TILE_SIZE + TILE_SIZE / 2;
      const centerY = row * TILE_SIZE + TILE_SIZE / 2;
      const distance = Math.hypot(x - centerX, y - centerY);

      if (distance >= SPOTLIGHT_RADIUS) return 0;

      const intensity = 1 - distance / SPOTLIGHT_RADIUS;
      return intensity * intensity * MAX_OPACITY;
    };

    const draw = (time: number) => {
      const { width: w, height: h } = boundsRef.current;
      const { x, y, active } = mouseRef.current;
      const { cols, rows, opacities } = gridRef.current;
      const elapsed = time - startTimeRef.current;

      ctx.clearRect(0, 0, w, h);

      let keepAnimating = active;

      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const index = row * cols + col;
          const tileX = col * TILE_SIZE;
          const tileY = row * TILE_SIZE;

          const target = getTargetOpacity(col, row, x, y, active);
          const current = opacities[index];
          const next = current + (target - current) * LERP_SPEED;
          opacities[index] = next;

          if (
            Math.abs(next - target) > IDLE_THRESHOLD ||
            next > IDLE_THRESHOLD
          ) {
            keepAnimating = true;
          }

          if (next > IDLE_THRESHOLD) {
            const phase = col * 0.65 + row * 0.45;
            const pulse = 1 + PULSE_AMOUNT * Math.sin(elapsed * PULSE_SPEED + phase);
            const displayOpacity = Math.min(next * pulse, MAX_OPACITY * 1.1);

            const fillProgress = Math.min(next / MAX_OPACITY, 1);
            const inset = (1 - fillProgress) * 4;
            const size = TILE_SIZE - 1 - inset * 2;

            ctx.fillStyle = `rgba(37, 99, 235, ${displayOpacity})`;
            ctx.fillRect(
              tileX + 0.5 + inset,
              tileY + 0.5 + inset,
              size,
              size,
            );
          }

          const linePulse =
            0.45 + 0.15 * Math.sin(elapsed * PULSE_SPEED * 0.6 + col * 0.4 + row * 0.6);
          ctx.strokeStyle = `rgba(226, 232, 240, ${linePulse})`;
          ctx.lineWidth = 1;
          ctx.strokeRect(tileX + 0.5, tileY + 0.5, TILE_SIZE - 1, TILE_SIZE - 1);
        }
      }

      if (keepAnimating) {
        frameRef.current = requestAnimationFrame(draw);
      } else {
        loopActiveRef.current = false;
        frameRef.current = 0;
      }
    };

    const startLoop = () => {
      if (loopActiveRef.current) return;
      loopActiveRef.current = true;
      frameRef.current = requestAnimationFrame(draw);
    };

    const onMouseMove = (event: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const mx = event.clientX - rect.left;
      const my = event.clientY - rect.top;
      const inside =
        mx >= 0 && my >= 0 && mx <= rect.width && my <= rect.height;

      mouseRef.current = { x: mx, y: my, active: inside };
      startLoop();
    };

    const onMouseLeave = () => {
      mouseRef.current.active = false;
      startLoop();
    };

    setSize();
    startLoop();

    const resizeObserver = new ResizeObserver(() => {
      setSize();
      startLoop();
    });
    resizeObserver.observe(container);

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    container.addEventListener("mouseleave", onMouseLeave);
    window.addEventListener("resize", setSize);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("mousemove", onMouseMove);
      container.removeEventListener("mouseleave", onMouseLeave);
      window.removeEventListener("resize", setSize);
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, []);

  return (
    <div ref={containerRef} className="pointer-events-none absolute inset-0">
      <canvas ref={canvasRef} aria-hidden className="h-full w-full" />
    </div>
  );
}
