"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function Motion() {
  const path = usePathname();

  useEffect(() => {
    if (path.startsWith("/admin")) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const fine = matchMedia("(hover: hover) and (pointer: fine)");
    const seen = new WeakSet<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const node = entry.target as HTMLElement;
        observer.unobserve(node);
        if (reduced.matches || node.matches(":focus-within")) continue;
        const mask = node.dataset.reveal === "mask";
        node.animate(
          mask
            ? [{ clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0)" }]
            : [{ opacity: 0, transform: "translateY(32px)" }, { opacity: 1, transform: "none" }],
          { duration: mask ? 950 : 720, easing: "cubic-bezier(.2,.75,.2,1)", delay: Number(node.dataset.delay || 0), fill: "backwards" },
        );
      }
    }, { rootMargin: "0px 0px -3%" });

    function register() {
      document.querySelectorAll("[data-reveal]").forEach((element) => {
        if (!seen.has(element)) {
          seen.add(element);
          observer.observe(element);
        }
      });
    }
    register();
    // Suspense can stream in a new chapter after navigation has finished.
    const mutations = new MutationObserver(register);
    mutations.observe(document.querySelector("main")!, { childList: true, subtree: true });

    let magnet: HTMLElement | null = null;
    function reset() {
      if (magnet) magnet.style.removeProperty("translate");
      magnet = null;
    }
    function move(event: PointerEvent) {
      if (reduced.matches || !fine.matches) return;
      const button = (event.target as Element).closest<HTMLElement>("[data-magnetic]");
      if (magnet !== button) reset();
      if (!button) return;
      magnet = button;
      const bounds = button.getBoundingClientRect();
      const x = (event.clientX - bounds.left - bounds.width / 2) * 0.14;
      const y = (event.clientY - bounds.top - bounds.height / 2) * 0.22;
      button.style.translate = `${x}px ${y}px`;
    }
    document.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", reset);
    return () => {
      observer.disconnect();
      mutations.disconnect();
      reset();
      document.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", reset);
    };
  }, [path]);

  return null;
}
