import { ModelStrip } from "../components/experience/AcademyScene";
import LearningHero from "../components/home/LearningHero";
import { Link } from "react-router-dom";
import PaintHeading from "@/components/PaintHeading";
import TestimonialCarousel from "@/components/TestimonialCarousel";

const courses = [
  { title: "1st – 4th Standard", desc: "Strong foundation in core subjects with activity based learning methods.", icon: "fas fa-seedling" },
  { title: "5th – 7th Standard", desc: "Concept-driven teaching to prepare for higher studies.", icon: "fas fa-book-open" },
  { title: "8th – 10th Standard", desc: "Board exam preparation with practice tests and mentoring.", icon: "fas fa-graduation-cap" },
];

const whyUs = [
  { title: "Expert Faculty", desc: "Highly qualified and experienced teachers dedicated to academic improvement of students leading to greater success.", icon: "fas fa-chalkboard-teacher" },
  { title: "Small Batches", desc: "Personal attention with limited students per batch.", icon: "fas fa-users" },
  { title: "Regular Tests", desc: "Weekly tests and progress tracking for continuous improvement.", icon: "fas fa-clipboard-check" },
  { title: "Affordable Fees", desc: "Quality education accessible to all with flexible payment options.", icon: "fas fa-hand-holding-heart" },
];

const Home = () => (
  <div>
    {/* Hero */}
    <LearningHero />
    <ModelStrip models={["globe"]} title="Explore a world of possibilities" copy="Strong foundations today. Confident learners tomorrow."/>

    {/* Why Choose Us */}
    <section className="section-padding bg-background">
      <div className="mx-auto max-w-6xl">
        <PaintHeading>
          Why Choose <span className="text-gradient">Us</span>
        </PaintHeading>
        <p data-scroll-reveal="up" className="mx-auto mt-3 max-w-xl text-center text-muted-foreground">
          We provide a nurturing environment where every student can excel.
        </p>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {whyUs.map((item, i) => (
            <div key={item.title} data-scroll-reveal="up" data-scroll-order={i} className="group rounded-2xl border bg-card p-6 card-shadow transition-all duration-300 hover:card-shadow-hover hover:-translate-y-1">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <i className={`${item.icon} text-xl`}></i>
              </div>
              <h3 className="font-heading text-lg font-semibold text-foreground">{item.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Courses */}
    <section className="section-padding bg-secondary/50">
      <div className="mx-auto max-w-6xl">
        <PaintHeading>
          Our <span className="text-gradient">Courses</span>
        </PaintHeading>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {courses.map((c, i) => (
            <div key={c.title} data-scroll-reveal="up" data-scroll-order={i} className="group rounded-2xl border bg-card p-8 card-shadow transition-all duration-300 hover:card-shadow-hover hover:-translate-y-1">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground text-2xl">
                <i className={c.icon}></i>
              </div>
              <h3 className="font-heading text-xl font-bold text-foreground">{c.title}</h3>
              <p className="mt-3 text-muted-foreground">{c.desc}</p>
              <Link to="/services" className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary transition-colors hover:text-accent">
                Learn more <i className="fas fa-arrow-right text-xs"></i>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Testimonials */}
    <section className="section-padding bg-background">
      <div className="mx-auto max-w-6xl">
        <PaintHeading>
          Student <span className="text-gradient">Testimonials</span>
        </PaintHeading>
        <div data-scroll-reveal="up">
          <TestimonialCarousel />
        </div>
      </div>
    </section>

    {/* Quick Contact */}
    <section className="hero-gradient section-padding text-primary-foreground">
      <div data-scroll-reveal="up" className="mx-auto max-w-3xl text-center">
        <h2 className="font-heading text-3xl font-bold md:text-4xl">Ready to Get Started?</h2>
        <p className="mt-3 text-primary-foreground/70">Contact us today and give your child the best education they deserve.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link to="/register" className="rounded-full bg-secondary px-8 py-3 font-heading font-semibold text-secondary-foreground transition-all hover:scale-105">
            Register Now
          </Link>
          <Link to="/contact" className="rounded-full border-2 border-primary-foreground/30 px-8 py-3 font-heading font-semibold text-primary-foreground transition-all hover:bg-primary-foreground/10 hover:scale-105">
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  </div>
);

export default Home;
