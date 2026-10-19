"use client";

import { useEffect } from "react";

// Adds .is-in to [data-reveal] elements once they enter the viewport.
// Siblings inside one section are staggered by their order.
export default function Reveal() {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("js-reveal");
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const groups = new Map<Element, number>();
    els.forEach((el) => {
      const section = el.closest("section, footer") ?? document.body;
      const i = groups.get(section) ?? 0;
      groups.set(section, i + 1);
      el.style.setProperty("--d", `${Math.min(i, 8) * 75}ms`);
    });
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
    );
    els.forEach((el) => io.observe(el));

    // Scroll-linked: the round logo turns like a canvas on the pouring wheel.
    const spinners = Array.from(document.querySelectorAll<HTMLElement>("[data-spin]"));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        spinners.forEach((s) => (s.style.transform = `rotate(${window.scrollY * 0.08}deg)`));
      });
    };
    if (!reduced && spinners.length) {
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
  return null;
}
