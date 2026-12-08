import { useEffect, useRef, useState, type ReactNode } from "react";
import "./PaintHeading.css";

export default function PaintHeading({ children }: { children: ReactNode }) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [painted, setPainted] = useState(false);

  useEffect(() => {
    const heading = headingRef.current;
    if (!heading) return;
    if (!("IntersectionObserver" in window)) {
      setPainted(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setPainted(true);
        observer.disconnect();
      }
    }, { threshold: 0.5 });
    observer.observe(heading);
    return () => observer.disconnect();
  }, []);

  return (
    <h2 ref={headingRef} className="text-center font-heading text-3xl font-bold text-foreground md:text-4xl">
      <span className={`academy-paint-heading${painted ? " is-painted" : ""}`}>
        <svg aria-hidden="true" className="academy-paint-stroke" viewBox="0 0 400 36" preserveAspectRatio="none" focusable="false">
          <path fill="currentColor" d="M3 15 16 11 7 8 48 7 35 4 110 6 177 3 235 5 305 2 389 5 378 9 397 12 386 17 400 20 382 25 393 28 355 30 366 33 287 30 214 34 158 31 80 34 18 30 27 27 1 25 12 21Z" />
          <path fill="currentColor" opacity=".35" d="M20 2 96 1 141 3 70 4ZM280 34 372 31 390 34 318 36Z" />
        </svg>
        <span className="relative">{children}</span>
      </span>
    </h2>
  );
}
