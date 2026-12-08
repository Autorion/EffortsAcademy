import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import "./ScrollExperience.css";

// One observer for all explicitly marked page elements. No scroll hijacking.
export default function ScrollExperience() {
  const { pathname } = useLocation();
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const progress = progressRef.current;
    if (!progress) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const root = document.scrollingElement || document.documentElement;
      const range = root.scrollHeight - root.clientHeight;
      const fraction = range > 0 ? Math.min(1, Math.max(0, root.scrollTop / range)) : 0;
      progress.style.transform = `scaleX(${fraction})`;
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    const resize = typeof ResizeObserver !== "undefined" ? new ResizeObserver(schedule) : null;
    resize?.observe(document.body);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      resize?.disconnect();
      window.cancelAnimationFrame(frame);
    };
  }, [pathname]);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (preference.matches || !("IntersectionObserver" in window) || !("animate" in HTMLElement.prototype)) return;
    const running = new Map<HTMLElement, Animation>();
    // The three page grids have the same structure with or without earlier patches.
    const elements = Array.from(document.querySelectorAll<HTMLElement>("main [data-scroll-reveal]"));
    const pageKinds: Record<string, string> = {
      "/gallery": "image", "/schemes": "up", "/services": "alternate",
    };
    const pageKind = pageKinds[pathname.replace(/\/$/, "")];
    const extraKinds = new Map<HTMLElement, { kind: string; order: number }>();
    if (pageKind) {
      const cards = document.querySelectorAll<HTMLElement>(
        "main section.section-padding > div > div.rounded-2xl"
      );
      cards.forEach((card, index) => {
        if (elements.includes(card)) return;
        extraKinds.set(card, {
          kind: pageKind === "alternate" ? (index % 2 === 0 ? "left" : "right") : pageKind,
          order: pageKind === "image" ? index % 3 : pageKind === "up" ? index % 2 : 0,
        });
        elements.push(card);
      });
    }
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const element = entry.target as HTMLElement;
        observer.unobserve(element); // Reveal once per visit, not on every scroll.
        const hashTarget = document.getElementById(window.location.hash.slice(1));
        if (preference.matches || element.contains(document.activeElement) ||
          (hashTarget && (element.contains(hashTarget) || hashTarget.contains(element)))) continue;
        const kind = element.dataset.scrollReveal ?? extraKinds.get(element)?.kind;
        const narrow = window.innerWidth < 1024;
        const offset = narrow ? 20 : 36;
        const start = kind === "left" && !narrow ? `${-offset}px 0px`
          : kind === "right" && !narrow ? `${offset}px 0px`
          : kind === "panel" ? "0px 0px" : `0px ${offset}px`;
        const delay = Math.min(3, Math.max(0, Number(element.dataset.scrollOrder ?? extraKinds.get(element)?.order) || 0)) * 95;
        const first: Keyframe = { opacity: kind === "panel" ? 0.7 : 0.18, translate: start };
        const last: Keyframe = { opacity: 1, translate: "0px 0px" };
        if (kind === "image") {
          first.clipPath = "inset(0 0 13% 0 round 16px)";
          last.clipPath = "inset(0 0 0 0 round 16px)";
        }
        // Individual translate leaves existing hover/tilt transforms alone.
        const animation = element.animate([first, last], {
          duration: kind === "panel" ? 420 : 760,
          delay: narrow ? Math.min(delay, 95) : delay,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          fill: "backwards",
        });
        running.set(element, animation);
        animation.onfinish = animation.oncancel = () => {
          if (running.get(element) === animation) running.delete(element);
        };
      }
    }, { rootMargin: "0px 0px 24px 0px", threshold: 0 });

    // Never hide existing content; animate just before it enters the viewport.
    // Skip already visible items, deep-linked sections, and restored positions.
    elements.forEach(element => {
      const rect = element.getBoundingClientRect();
      if (rect.top >= window.innerHeight) observer.observe(element);
    });
    const cancelFocused = (event: FocusEvent) => {
      const target = event.target;
      if (!(target instanceof HTMLElement)) return;
      for (const [element, animation] of running) {
        if (element.contains(target)) animation.cancel();
      }
      elements.forEach(element => {
        if (element.contains(target)) observer.unobserve(element);
      });
    };
    const stop = () => {
      observer.disconnect();
      running.forEach(animation => animation.cancel());
      running.clear();
    };
    const onPreference = () => { if (preference.matches) stop(); };
    document.addEventListener("focusin", cancelFocused);
    preference.addEventListener("change", onPreference);
    return () => {
      stop();
      document.removeEventListener("focusin", cancelFocused);
      preference.removeEventListener("change", onPreference);
    };
  }, [pathname]);

  return <div ref={progressRef} className="academy-reading-progress" aria-hidden="true" />;
}
