"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const pos = useRef({ x: 0, y: 0 });
  const ringPos = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number>(0);

  useEffect(() => {
    // Only show on non-touch devices
    if (window.matchMedia("(pointer: coarse)").matches) return;
    setIsVisible(true);

    const onMove = (e: MouseEvent) => {
      pos.current = { x: e.clientX, y: e.clientY };
    };
    const onEnter = () => setIsHovering(true);
    const onLeave = () => setIsHovering(false);

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseleave", () => setIsVisible(false));
    document.addEventListener("mouseenter", () => setIsVisible(true));

    // Delegate hover detection
    document.addEventListener("mouseover", (e) => {
      const el = (e.target as HTMLElement).closest("a, button, [data-cursor='hover']");
      if (el) setIsHovering(true);
      else setIsHovering(false);
    });

    // Smooth ring follow with lerp
    const animate = () => {
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${pos.current.x - 4}px, ${pos.current.y - 4}px)`;
      }
      if (ringRef.current) {
        ringPos.current.x += (pos.current.x - ringPos.current.x) * 0.12;
        ringPos.current.y += (pos.current.y - ringPos.current.y) * 0.12;
        ringRef.current.style.transform = `translate(${ringPos.current.x - 20}px, ${ringPos.current.y - 20}px)`;
      }
      rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <>
      {/* Dot — snaps instantly */}
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 z-[9999] pointer-events-none w-2 h-2 rounded-full mix-blend-difference transition-transform duration-0 ${
          isHovering ? "bg-white scale-0" : "bg-white"
        }`}
        style={{ willChange: "transform" }}
      />
      {/* Ring — lags behind */}
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 z-[9999] pointer-events-none rounded-full border border-white mix-blend-difference transition-all duration-300 ${
          isHovering ? "w-14 h-14 -translate-x-3 -translate-y-3" : "w-10 h-10"
        }`}
        style={{ willChange: "transform" }}
      />
    </>
  );
}
