"use client";

import React, { useRef, useCallback } from "react";

interface TiltCard3DProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  maxTilt?: number;
  id?: string;
}

export default function TiltCard3D({
  children,
  className = "",
  style,
  maxTilt = 4.5,
  id,
}: TiltCard3DProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const el = cardRef.current;
      if (!el) return;
      if (
        typeof window !== "undefined" &&
        (window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
          !window.matchMedia("(hover: hover) and (pointer: fine)").matches)
      ) {
        return;
      }

      const clientX = e.clientX;
      const clientY = e.clientY;

      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const px = (clientX - rect.left) / rect.width;
        const py = (clientY - rect.top) / rect.height;

        const rotateY = ((px - 0.5) * 2 * maxTilt).toFixed(2);
        const rotateX = ((0.5 - py) * 2 * maxTilt).toFixed(2);

        el.style.setProperty("--mx-3d", `${(px * 100).toFixed(1)}%`);
        el.style.setProperty("--my-3d", `${(py * 100).toFixed(1)}%`);
        el.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-2px)`;
      });
    },
    [maxTilt]
  );

  const handleMouseLeave = useCallback(() => {
    const el = cardRef.current;
    if (!el) return;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    el.style.transform = "perspective(1200px) rotateX(0deg) rotateY(0deg) translateY(0px)";
    el.style.setProperty("--mx-3d", "50%");
    el.style.setProperty("--my-3d", "0%");
  }, []);

  return (
    <div
      id={id}
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`card-3d ${className}`}
      style={style}
    >
      {children}
    </div>
  );
}
