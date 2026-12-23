import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, MapPin } from "lucide-react";
import { mountLearningWorld } from "./learning-world.js";
import "./learning-hero.css";


export default function LearningHero() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (!canvas.current) return;
    const book = mountLearningWorld(canvas.current);
    return () => book?.dispose();
  }, []);

  return (
    <section className="academy-intro" aria-label="Efforts Academy">
      <div className="academy-heading">
        <p className="academy-location"><MapPin size={15} aria-hidden="true" /> Pune</p>
        <h1>Coaching for <span>Classes 1–10</span></h1>
      </div>
      <canvas className="academy-book" ref={canvas} aria-hidden="true" />
      <div className="academy-summary">
        <div className="academy-links">
          <Link to="/contact">Enquire now <ArrowRight size={17} /></Link>
          <Link to="/register">Register</Link>
        </div>
      </div>
    </section>
  );
}
