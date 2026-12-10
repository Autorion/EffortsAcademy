
import { createRoot } from "react-dom/client";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import App from "./App.tsx";
import "./index.css";

const lenis = new Lenis({
  autoRaf: true,
  lerp: 0.035,
  smoothWheel: true,
  wheelMultiplier: 1.3,
});

createRoot(document.getElementById("root")!).render(<App />);
