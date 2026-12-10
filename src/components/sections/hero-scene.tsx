"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export function HeroScene() {
  const scene = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!scene.current) return;
    const media = gsap.matchMedia();
    media.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const timeline = gsap.timeline();
        timeline
          .fromTo(
            ".hero-picture",
            { scale: 1.035 },
            { scale: 1, duration: 1.65, ease: "power2.out" },
          )
          .fromTo(
            ".hero-atmosphere",
            { opacity: 0.15 },
            { opacity: 0.75, duration: 1.2 },
            0.08,
          );
      },
      scene.current,
    );
    return () => media.revert();
  }, []);

  return (
    <div className="hero-scene" ref={scene} aria-hidden="true">
      <picture className="hero-picture">
        <source
          media="(max-width: 700px)"
          srcSet="/images/hero/academy-winter-mobile.webp"
        />
        {/* Art-directed local WebP variants are already optimized. */}
        <img
          src="/images/hero/academy-winter-desktop.webp"
          width="1600"
          height="900"
          alt=""
          fetchPriority="high"
        />
      </picture>
      <div className="hero-atmosphere" />
    </div>
  );
}
