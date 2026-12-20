"use client";

import { useEffect, useRef, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  as?: "div" | "h2" | "p" | "span";
  className?: string;
  perspective?: boolean;
  stagger?: number;
  delay?: number;
  duration?: number;
  threshold?: number;
  distance?: number;
};

// Keep layout and text available from the first render. Only create animations
// when the group enters view, including one continuous stagger across a job row.
export function WordReveal({
  children, as: Tag = "div", className, perspective, stagger = 20,
  delay = 0, duration = 800, threshold = 0, distance = 110,
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const group = ref.current;
    if (!group || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting && entry.intersectionRatio >= threshold)) return;
      observer.disconnect();
      group.querySelectorAll<HTMLElement>(".reveal-word").forEach((word, index) => {
        word.animate(
          [
            { transform: `translateY(${distance}%) rotateX(-15deg)`, opacity: 0, clipPath: "inset(-50% -10% 100%)" },
            { transform: "translateY(0) rotateX(0deg)", opacity: 1, clipPath: "inset(-50% -10% 0%)" },
          ],
          { duration, delay: delay + stagger * index, easing: "cubic-bezier(.33,1,.68,1)", fill: "backwards" },
        );
      });
    }, { threshold });

    observer.observe(group);
    return () => observer.disconnect();
  }, [delay, distance, duration, stagger, threshold]);

  return (
    <Tag
      ref={(node) => { ref.current = node; }}
      className={className}
      style={perspective ? { perspective: "1000px" } : undefined}
    >
      {children}
    </Tag>
  );
}

export function Words({ words, compact, paragraph }: {
  words: string[];
  compact?: boolean;
  paragraph?: boolean;
}) {
  const spacing = compact
    ? "pb-[0.2rem] leading-none overflow-hidden"
    : paragraph ? "leading-[1.3]" : "leading-tight";

  return words.map((word, index) => (
    <span key={index} className={`reveal-word ${spacing}`}>
      {word}{index < words.length - 1 ? " " : ""}
    </span>
  ));
}
