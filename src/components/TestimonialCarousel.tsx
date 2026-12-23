import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import "./TestimonialCarousel.css";

type Testimonial = { name: string; text: string; std: string; };

const testimonials: Testimonial[] = [
  { name: "Priya Sharma", text: "My daughter's grades improved significantly after joining Efforts Academy. The teachers are very supportive!", std: "Parent of 7th Std Student" },
  { name: "Rahul Patil", text: "The weekly test series really helped me prepare for my board exams. I scored 95%!", std: "10th Std Student" },
  { name: "Anita Desai", text: "Excellent coaching institute with a personal touch. Highly recommended for all parents.", std: "Parent of 4th Std Student" },
];

function useMedia(query: string) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const media = window.matchMedia(query);
    const update = () => setMatches(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, [query]);
  return matches;
}

function ReviewCard({ review, behind = false }: { review: Testimonial; behind?: boolean }) {
  return (
    <article aria-hidden={behind || undefined} className={`academy-review-card rounded-2xl border bg-card p-6 card-shadow ${behind ? "academy-review-behind" : "academy-review-front"}`}>
      <div className="mb-4 flex items-center justify-between gap-2">
        <div className="flex gap-1 text-amber-400" aria-label="5 out of 5 stars">
          {Array.from({ length: 5 }, (_, i) => <Star key={i} aria-hidden="true" size={14} fill="currentColor" />)}
        </div>
      </div>
      <p className="text-muted-foreground italic">&quot;{review.text}&quot;</p>
      <div className="mt-auto pt-4">
        <div className="border-t pt-4">
          <p className="font-heading font-semibold text-foreground">{review.name}</p>
          <p className="text-sm text-muted-foreground">{review.std}</p>
        </div>
      </div>
    </article>
  );
}

export default function TestimonialCarousel() {
  const count = 2;
  const reducedMotion = useMedia("(prefers-reduced-motion: reduce)");
  const [index, setIndex] = useState(0);

  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const total = testimonials.length;
  const start = index;
  const auto = !reducedMotion && !hovered && !focused;

  useEffect(() => {
    if (!auto) return;
    const timer = window.setTimeout(() => setIndex((start + 1) % total), 8000);
    return () => window.clearTimeout(timer);
  }, [auto, start, total]);

  const move = (direction: number) => setIndex((start + direction + total) % total);
  const controlClass = "inline-flex h-11 w-11 items-center justify-center rounded-full border bg-card text-primary transition-colors hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

  return (
    <div className="mt-4 md:mt-12" role="region" aria-roledescription="carousel" aria-label="Student testimonials"
      onFocusCapture={(event) => setFocused(event.target.matches(":focus-visible"))}
      onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}>
      <div className="academy-review-grid" aria-live={auto ? "off" : "polite"}
        onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
        {Array.from({ length: count }, (_, lane) => {
          const current = testimonials[(start + lane) % total];
          const next = testimonials[(start + 1 + lane) % total];
          return (
            <div className="academy-review-stack" key={lane}>
              <div className="academy-review-back-edge" aria-hidden="true" />
              <ReviewCard review={next} behind />
              <ReviewCard key={current.name} review={current} />
            </div>
          );
        })}
      </div>
      <div className="mt-3 md:mt-7 flex flex-wrap items-center justify-center gap-3">
        <button type="button" className={controlClass} aria-label="Previous testimonials" onClick={() => move(-1)}><ChevronLeft aria-hidden="true" size={20} /></button>
        <span className="min-w-[4rem] text-center text-sm text-muted-foreground tabular-nums">{start + 1} / {total}</span>
        <button type="button" className={controlClass} aria-label="Next testimonials" onClick={() => move(1)}><ChevronRight aria-hidden="true" size={20} /></button>

      </div>
    </div>
  );
}
