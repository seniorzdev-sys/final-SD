import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useIsomorphicLayoutEffect } from "./useIsomorphicLayoutEffect";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Declarative scroll motion driven by data attributes inside `scope`:
 *   [data-split]           headline words rise from a mask
 *   [data-reveal]          fade + rise once
 *   [data-reveal-group]    children with [data-reveal-item] stagger in
 *   [data-parallax="0.1"]  subtle scrubbed vertical drift
 *   [data-process]         progress line + active steps
 *   [data-img-reveal]      cinematic fade + lift
 *   [data-hero-media]      scale-in on load
 * Only transform and opacity are animated. Skipped entirely for reduced motion,
 * in which case all content stays in its final, visible state.
 * All triggers/tweens are reverted on unmount via gsap.context.
 */
export default function useMotion(scope, routeKey) {
  useIsomorphicLayoutEffect(() => {
    const root = scope.current;
    if (!root) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const ctx = gsap.context(() => {
      const enter = (el, extra = {}) => ({
        trigger: el,
        start: "top 88%",
        once: true,
        ...extra,
      });

      gsap.utils.toArray("[data-split]").forEach((el) => {
        const words = el.querySelectorAll(".word-inner");
        if (!words.length) return;
        gsap.from(words, {
          yPercent: 115,
          duration: 0.9,
          ease: "power4.out",
          stagger: 0.06,
          scrollTrigger: enter(el, { start: "top 92%" }),
        });
      });

      gsap.utils.toArray("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: enter(el),
        });
      });

      gsap.utils.toArray("[data-reveal-group]").forEach((group) => {
        const items = group.querySelectorAll("[data-reveal-item]");
        if (!items.length) return;
        gsap.from(items, {
          y: 34,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.09,
          scrollTrigger: enter(group),
        });
      });

      gsap.utils.toArray("[data-hero-media]").forEach((el) => {
        gsap.from(el, { scale: 0.96, opacity: 0, duration: 1.1, ease: "power3.out", delay: 0.2 });
      });

      // Cinematic image entrance: no opaque curtain or sideways movement.
      // A dedicated layer keeps the reveal independent from image parallax.
      gsap.utils.toArray("[data-img-reveal]").forEach((frame) => {
        const layer = frame.querySelector(".image-reveal-layer");
        const glow = frame.querySelector(".image-reveal-glow");
        if (!layer || !glow) return;
        const tl = gsap.timeline({
          scrollTrigger: enter(frame, { start: "top 94%" }),
        });
        tl.fromTo(layer,
          { opacity: 0, y: 18, scale: 1.045 },
          { opacity: 1, y: 0, scale: 1, duration: 0.95, ease: "power3.out", clearProps: "opacity,transform" }
        );
        tl.fromTo(glow,
          { opacity: 0, yPercent: 35 },
          { opacity: 0.55, yPercent: 0, duration: 0.38, ease: "power2.out" }, 0.12
        ).to(glow,
          { opacity: 0, yPercent: -35, duration: 0.65, ease: "power2.out", clearProps: "opacity,transform" }, 0.5
        );
      });

      // Parallax. Images are held 14% larger so they can drift without exposing their edges;
      // other elements (e.g. the robot stage) only translate.
      gsap.utils.toArray("[data-parallax]").forEach((el) => {
        if (window.matchMedia("(pointer: coarse), (max-width: 720px)").matches) return;
        const amount = parseFloat(el.dataset.parallax) || 0.1;
        const isImg = el.tagName === "IMG";
        gsap.fromTo(
          el,
          { yPercent: -amount * 100, ...(isImg ? { scale: 1.14 } : {}) },
          {
            yPercent: amount * 100,
            ...(isImg ? { scale: 1.14 } : {}),
            ease: "none",
            scrollTrigger: {
              trigger: isImg ? (el.closest(".media") || el.parentElement) : el.parentElement,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });

      gsap.utils.toArray("[data-process]").forEach((wrap) => {
        const line = wrap.querySelector("[data-process-line]");
        if (line) {
          gsap.fromTo(
            line,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: "none",
              transformOrigin: "top center",
              scrollTrigger: { trigger: wrap, start: "top 65%", end: "bottom 65%", scrub: true },
            }
          );
        }
        wrap.querySelectorAll("[data-process-step]").forEach((step) => {
          ScrollTrigger.create({
            trigger: step,
            start: "top 65%",
            toggleClass: { targets: step, className: "is-active" },
          });
        });
      });
    }, root);

    let cancelled = false;
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) ScrollTrigger.refresh();
      });
    }

    return () => {
      cancelled = true;
      ctx.revert();
    };
  }, [scope, routeKey]);
}
