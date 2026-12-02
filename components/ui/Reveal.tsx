"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

type RevealFrom = "up" | "left" | "right";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  /** Side the block travels in from. Defaults to a short rise. */
  from?: RevealFrom;
};

/**
 * Slides a block in the first time it is on screen.
 * The block stays visible in the HTML. The animation is extra,
 * and it is skipped when the visitor prefers less motion.
 */
const enterFrom: Record<RevealFrom, string> = {
  up: "translateY(28px)",
  left: "translateX(-72px)",
  right: "translateX(72px)",
};

export function Reveal({ children, className, delay = 0, from = "up" }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const play = () => {
      node.animate(
        [
          { opacity: 0, transform: enterFrom[from] },
          { opacity: 1, transform: "translate(0, 0)" },
        ],
        { duration: 780, delay, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "both" },
      );
    };

    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92) {
      play();
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        play();
        observer.disconnect();
      },
      { threshold: 0.16 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [delay, from]);

  return (
    <div ref={ref} className={cn(className)}>
      {children}
    </div>
  );
}
