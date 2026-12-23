import { useLayoutEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";


export default function ScrollExperience() {
  const { pathname, hash, key } = useLocation();
  const navigationType = useNavigationType();
  useLayoutEffect(() => {
    if (hash || (navigationType === "POP" && pathname !== "/contact")) return;
    const reset = () => window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    reset();
    const frame = requestAnimationFrame(reset);
    return () => cancelAnimationFrame(frame);
  }, [key, pathname, hash, navigationType]);

  useLayoutEffect(() => {
    const main = document.querySelector("main");
    if (!main?.animate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const fade = main.animate([{ opacity: 0.65 }, { opacity: 1 }], {
      duration: 170, easing: "ease-out",
    });
    return () => fade.cancel();
  }, [pathname]);
  return null;
}
