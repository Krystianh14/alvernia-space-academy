import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const ease = "power3.out";
const clear = "transform,opacity";

export function startLandingSequences() {
  const page = document.querySelector<HTMLElement>("main");
  if (!page) return () => {};
  gsap.registerPlugin(ScrollTrigger);
  const media = gsap.matchMedia();

  media.add(
    { mobile: "(max-width: 760px)", desktop: "(min-width: 761px)" },
    (context) => {
      const mobile = Boolean(context.conditions?.mobile);
      const hero = page.querySelector(".hero");
      if (hero) {
        if (hero.getBoundingClientRect().top >= -12 && !location.hash) {
          gsap
            .timeline({
              defaults: { ease, clearProps: clear },
              autoRemoveChildren: true,
            })
            .fromTo(
              ".hero-picture img",
              { scale: 1.09 },
              { scale: 1, duration: 1.05, clearProps: "transform" },
              0,
            )
            .fromTo(
              ".hero-atmosphere",
              { opacity: 0.3 },
              { opacity: 1, duration: 0.95 },
              0,
            )
            .fromTo(".hero-eyebrow", { y: 7 }, { y: 0, duration: 0.38 }, 0)
            .fromTo(
              ".hero h1",
              { y: 12, opacity: 0.88 },
              { y: 0, opacity: 1, duration: 0.54 },
              0.045,
            )
            .fromTo(
              ".hero-copy, .hero .button-row",
              { y: 8, opacity: 0.89 },
              { y: 0, opacity: 1, duration: 0.45, stagger: 0.055 },
              0.15,
            );
        }

        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: hero,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          })
          .to(
            ".hero-picture",
            { y: mobile ? 16 : 39, scale: mobile ? 1.045 : 1.085 },
            0,
          )
          .to(".hero-stars", { y: mobile ? -12 : -27, opacity: 0.15 }, 0)
          .to(".hero-horizon", { y: mobile ? 10 : 24, opacity: 0 }, 0);
      }

      function reveal(node: Element, animate: () => void, start = "top 88%") {
        // Late hydration, deep links, and restored scroll always keep visible content at rest.
        if (node.getBoundingClientRect().top < window.innerHeight * 0.86)
          return;
        ScrollTrigger.create({
          trigger: node,
          start,
          once: true,
          onEnter: () => {
            context.add(() => {
              if (node.getBoundingClientRect().bottom > 0) animate();
            });
          },
        });
      }

      for (const header of page.querySelectorAll(".section-heading")) {
        if (header.closest(".closing")) continue;
        reveal(header, () => {
          gsap.fromTo(
            header.children,
            { y: 10, opacity: 0.86 },
            {
              y: 0,
              opacity: 1,
              duration: 0.46,
              stagger: 0.055,
              ease,
              clearProps: clear,
            },
          );
        });
      }

      const introduction = page.querySelector(".introduction-inner");
      if (introduction) {
        reveal(introduction, () => {
          gsap.fromTo(
            introduction.querySelectorAll(":scope > div, :scope > p"),
            { y: 12, opacity: 0.87 },
            {
              y: 0,
              opacity: 1,
              duration: 0.55,
              stagger: 0.075,
              ease,
              clearProps: clear,
            },
          );
        });
      }

      const route = page.querySelector(".missions");
      if (route) {
        gsap.fromTo(
          ".mission-route-progress",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            immediateRender: false,
            scrollTrigger: {
              trigger: route,
              start: "top 72%",
              end: "bottom 68%",
              scrub: true,
            },
          },
        );
      }

      for (const [index, mission] of Array.from(
        page.querySelectorAll(".mission"),
      ).entries()) {
        const image = mission.querySelector(".mission-scene img");
        const body = mission.querySelector(".mission-body");
        if (!image || !body) continue;
        reveal(mission, () => {
          gsap
            .timeline({ defaults: { ease, clearProps: clear } })
            .fromTo(image, { scale: 1.075 }, { scale: 1, duration: 0.7 }, 0)
            .fromTo(
              body,
              { x: mobile ? 0 : index % 2 ? -14 : 14, y: mobile ? 12 : 0 },
              { x: 0, y: 0, duration: 0.55 },
              0.08,
            );
        });
      }

      const passport = page.querySelector(".passport-art");
      if (passport) {
        const image = passport.querySelector("img");
        reveal(passport, () => {
          gsap.fromTo(
            passport,
            { y: 15, rotate: mobile ? 0 : -1.6 },
            {
              y: 0,
              rotate: 0,
              ease,
              duration: 0.68,
              clearProps: clear,
            },
          );
          if (image)
            gsap.fromTo(
              image,
              { scale: 1.065 },
              { scale: 1, ease, duration: 0.82, clearProps: clear },
            );
        });
      }

      const family = page.querySelector(".family");
      if (family) {
        const benefits = family.querySelectorAll(".family-benefits li");
        if (benefits.length)
          reveal(benefits[0], () => {
            gsap.fromTo(
              benefits,
              { y: 11 },
              { y: 0, duration: 0.43, stagger: 0.065, ease, clearProps: clear },
            );
          });
      }

      const closing = page.querySelector(".closing");
      if (closing) {
        reveal(closing, () => {
          const image = closing.querySelector(".narrative-art img");
          const copy = closing.querySelector(".section-heading");
          const light = closing.querySelector(".closing-light");
          const sequence = gsap.timeline({
            defaults: { ease, clearProps: clear },
          });
          if (image)
            sequence.fromTo(
              image,
              { scale: 1.085 },
              { scale: 1, duration: 0.86 },
              0,
            );
          if (copy)
            sequence.fromTo(copy, { y: 14 }, { y: 0, duration: 0.54 }, 0.06);
          if (light)
            sequence.fromTo(
              light,
              { xPercent: -14, opacity: 0.18 },
              { xPercent: 0, opacity: 0.85, duration: 0.85 },
              0,
            );
        });
      }
    },
    page,
  );
  return () => media.revert();
}
