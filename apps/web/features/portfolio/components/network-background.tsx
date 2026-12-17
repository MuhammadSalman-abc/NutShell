"use client";

import { useEffect, useRef } from "react";

type NetworkNode = { x: number; y: number; depth: number; phase: number; velocityX: number; velocityY: number };

const NetworkBackground = (): React.ReactElement => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return undefined;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let frame = 0;
    let nodes: NetworkNode[] = [];

    const resize = (): void => {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = Math.min(138, Math.max(58, Math.round((width * height) / 11500)));
      nodes = Array.from({ length: count }, (_, index) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        depth: 0.45 + Math.random() * 0.85,
        phase: index * 1.7,
        velocityX: (Math.random() - 0.5) * 0.085,
        velocityY: (Math.random() - 0.5) * 0.085
      }));
    };

    const draw = (time: number): void => {
      context.clearRect(0, 0, width, height);
      const linkDistance = Math.min(205, Math.max(125, width * 0.14));
      const wrap = (value: number, limit: number): number => ((value % limit) + limit) % limit;

      nodes.forEach((node, index) => {
        const driftX = reducedMotion ? 0 : Math.sin(time * 0.00052 + node.phase) * 22 * node.depth + time * node.velocityX;
        const driftY = reducedMotion ? 0 : Math.cos(time * 0.00044 + node.phase) * 25 * node.depth + time * node.velocityY;
        const x = wrap(node.x + driftX, width);
        const y = wrap(node.y + driftY, height);

        for (let nextIndex = index + 1; nextIndex < nodes.length; nextIndex += 1) {
          const next = nodes[nextIndex];
          if (!next) continue;
          const nextX = wrap(next.x + (reducedMotion ? 0 : Math.sin(time * 0.00052 + next.phase) * 22 * next.depth + time * next.velocityX), width);
          const nextY = wrap(next.y + (reducedMotion ? 0 : Math.cos(time * 0.00044 + next.phase) * 25 * next.depth + time * next.velocityY), height);
          const distance = Math.hypot(nextX - x, nextY - y);
          if (distance < linkDistance) {
            const alpha = (1 - distance / linkDistance) * 0.48;
            const blue = index % 5 === 0 ? "147, 91, 255" : "48, 173, 255";
            context.strokeStyle = `rgba(${blue}, ${alpha})`;
            context.lineWidth = 0.75 + node.depth * 0.65;
            context.beginPath();
            context.moveTo(x, y);
            context.lineTo(nextX, nextY);
            context.stroke();
          }
        }

        const pulse = reducedMotion ? 1 : 0.7 + (Math.sin(time * 0.0027 + node.phase) + 1) * 0.2;
        context.beginPath();
        context.arc(x, y, (1.1 + node.depth * 1.6) * pulse, 0, Math.PI * 2);
        context.fillStyle = `rgba(104, 190, 255, ${0.35 + pulse * 0.55})`;
        context.shadowColor = "rgba(32, 135, 255, 0.9)";
        context.shadowBlur = 10 + node.depth * 9;
        context.fill();
        context.shadowBlur = 0;

        if (index % 8 === 0) {
          context.beginPath();
          context.arc(x, y, (7 + node.depth * 12) * pulse, 0, Math.PI * 2);
          context.strokeStyle = `rgba(50, 184, 255, ${0.15 * pulse})`;
          context.lineWidth = 0.8;
          context.stroke();
        }
      });

      if (!reducedMotion) frame = window.requestAnimationFrame(draw);
    };

    resize();
    frame = window.requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas aria-hidden="true" className="network-background" ref={canvasRef} />;
};

export { NetworkBackground };
