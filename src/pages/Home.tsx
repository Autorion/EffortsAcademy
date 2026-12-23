import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import LearningHero from "../components/home/LearningHero";
import TestimonialCarousel from "@/components/TestimonialCarousel";

const courses = [
  ["coaching-1-4", "Classes 1–4", "Reading, writing and maths"],
  ["coaching-5-7", "Classes 5–7", "Maths and science practice"],
  ["coaching-8-10", "Classes 8–10", "SSC exam preparation"],
];

const reasons = ["Small batches", "Weekly tests", "One-to-one help", "Progress reports"];

export default function Home() {
  return (
    <div className="academy-home">
      <LearningHero />
      <section className="academy-reasons" aria-label="Why Efforts Academy">
        <div className="academy-experience">
          <strong>26<span>+</span></strong>
          <span>Years of Teaching Experience</span>
        </div>
        <ul>
          {reasons.map(reason => (
            <li key={reason}><Check size={17} aria-hidden="true" />{reason}</li>
          ))}
        </ul>
      </section>
      <section>
        <h2>Choose a class</h2>
        <div className="academy-courses">
          {courses.map(([id, title, description]) => (
            <Link key={id} to={`/services#${id}`}>
              <h3>{title}</h3>
              <p>{description}</p>
              <ArrowRight size={20} aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>
      <section>
        <h2>Student &amp; parent reviews</h2>
        <TestimonialCarousel />
      </section>
      <section className="academy-admissions">
        <h2>Questions about admission?</h2>
        <p>Ask about fees and batch timings.</p>
        <div className="academy-links">
          <Link to="/contact">Contact us</Link>
          <Link to="/register">Register</Link>
        </div>
      </section>
    </div>
  );
}
