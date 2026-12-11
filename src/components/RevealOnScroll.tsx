"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface RevealOnScrollProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** Element to render, so the wrapper can itself be a list item when needed. */
  as?: "div" | "li";
}

/**
 * Fades and slides content into view when it enters the viewport.
 * Respects prefers-reduced-motion by rendering immediately without animation.
 */
export function RevealOnScroll({
  children,
  className = "",
  delay = 0,
  as = "div",
}: RevealOnScrollProps) {
  const divRef = useRef<HTMLDivElement>(null);
  const liRef = useRef<HTMLLIElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const [isVisible, setIsVisible] = useState(prefersReducedMotion);

  useEffect(() => {
    if (prefersReducedMotion) {
      setIsVisible(true);
      return;
    }

    const element = divRef.current ?? liRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(element);
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  const props = {
    className: `transition-all duration-500 ease-out motion-reduce:transition-none ${
      isVisible
        ? "translate-y-0 opacity-100"
        : "translate-y-4 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100"
    } ${className}`,
    style: { transitionDelay: isVisible ? `${delay}ms` : "0ms" },
  };

  return as === "li" ? (
    <li ref={liRef} {...props}>
      {children}
    </li>
  ) : (
    <div ref={divRef} {...props}>
      {children}
    </div>
  );
}
