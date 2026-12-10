"use client";

import { animate } from "motion/mini";
import { useReducedMotion } from "./use-reduced-motion";
import { useEffect, useRef } from "react";

export const interfaceEase = [0.2, 0.75, 0.25, 1] as const;

export function AnimatedValue({
  value,
  className,
}: {
  value: string | number;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const previous = useRef(value);
  const node = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const changed = previous.current !== value;
    previous.current = value;
    if (reduced !== false || !changed || !node.current) return;
    const animation = animate(
      node.current,
      { opacity: [0.76, 1], transform: ["translateY(3px)", "translateY(0)"] },
      { duration: 0.155, ease: interfaceEase },
    );
    return () => animation.cancel();
  }, [value, reduced]);

  return (
    <span ref={node} className={className}>
      {value}
    </span>
  );
}
