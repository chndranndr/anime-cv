"use client";

import { useEffect, useRef } from "react";
import { annotate } from "rough-notation";
import { useMotion } from "@/lib/motion";
import { RED, RED_WASH } from "@/lib/palette";

type Kind = "underline" | "circle" | "box" | "highlight" | "strike-through" | "bracket";

// Hand-drawn marks from rough-notation, drawn when scrolled into view.
export function Annotate({
  children,
  type = "underline",
  color = RED,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  type?: Kind;
  color?: string;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const motion = useMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || !motion) return;
    const a = annotate(el, {
      type,
      color: type === "highlight" ? RED_WASH : color,
      strokeWidth: type === "highlight" ? 1 : 2.5,
      padding: type === "circle" ? 8 : type === "box" ? 4 : 2,
      animationDuration: 700,
      iterations: type === "highlight" ? 1 : 2,
      multiline: true,
    });
    let timer: ReturnType<typeof setTimeout>;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          timer = setTimeout(() => a.show(), delay);
          io.disconnect();
        }
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      clearTimeout(timer);
      io.disconnect();
      a.remove();
    };
  }, [motion, type, color, delay]);

  return (
    <span ref={ref} className={className}>
      {children}
    </span>
  );
}
