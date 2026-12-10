import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import "./TestimonialCarousel.css";

type Testimonial = { name: string; text: string; std: string; sample?: boolean };

const testimonials: Testimonial[] = [
  { name: "Priya Sharma", text: "My daughter's grades improved significantly after joining Efforts Academy. The teachers are very supportive!", std: "Parent of 7th Std Student" },
  { name: "Rahul Patil", text: "The weekly test series really helped me prepare for my board exams. I scored 95%!", std: "10th Std Student" },
  { name: "Anita Desai", text: "Excellent coaching institute with a personal touch. Highly recommended for all parents.", std: "Parent of 4th Std Student" },
  // Demo content only. Replace with approved, genuine reviews before publishing.
  { name: "Sample Parent 1", text: "The regular practice sessions make it easier for my child to understand difficult topics.", std: "Example: Parent of 6th Std Student", sample: true },
  { name: "Sample Student 1", text: "I feel more confident asking questions and revising lessons before tests.", std: "Example: 9th Std Student", sample: true },
  { name: "Sample Parent 2", text: "The small batches and individual attention are what we appreciate most.", std: "Example: Parent of 3rd Std Student", sample: true },
  { name: "Sample Student 2", text: "The doubt-solving sessions help me understand concepts at my own pace.", std: "Example: 8th Std Student", sample: true },
  { name: "Sample Parent 3", text: "The structured lessons and weekly assessments help us follow our child's progress.", std: "Example: Parent of 5th Std Student", sample: true },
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
          {Array.from({ length: 5 }, (_, i) => <i key={i} aria-hidden="true" className="fas fa-star text-sm" />)}
        </div>
        {review.sample && <span className="rounded bg-secondary px-2 py-1 text-xs text-secondary-foreground">Demo only</span>}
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
  const count = useMedia("(min-width: 768px)") ? 2 : 1;
  const reducedMotion = useMedia("(prefers-reduced-motion: reduce)");
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const total = testimonials.length;
  const start = Math.floor(index / count) * count;
  const auto = !reducedMotion && !paused && !hovered && !focused;

  useEffect(() => {
    if (!auto) return;
    const timer = window.setTimeout(() => setIndex((start + count) % total), 8000);
    return () => window.clearTimeout(timer);
  }, [auto, start, count, total]);

  const move = (direction: number) => setIndex((start + direction * count + total) % total);
  const controlClass = "inline-flex h-11 w-11 items-center justify-center rounded-full border bg-card text-primary transition-colors hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

  return (
    <div className="mt-12" role="region" aria-roledescription="carousel" aria-label="Student testimonials"
      onFocusCapture={(event) => setFocused(event.target.matches(":focus-visible"))}
      onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}>
      <div className="academy-review-grid" aria-live={auto ? "off" : "polite"}
        onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
        {Array.from({ length: count }, (_, lane) => {
          const current = testimonials[(start + lane) % total];
          const next = testimonials[(start + count + lane) % total];
          return (
            <div className="academy-review-stack" key={lane}>
              <div className="academy-review-back-edge" aria-hidden="true" />
              <ReviewCard review={next} behind />
              <ReviewCard key={current.name} review={current} />
            </div>
          );
        })}
      </div>
      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <button type="button" className={controlClass} aria-label="Previous testimonials" onClick={() => move(-1)}><ChevronLeft aria-hidden="true" size={20} /></button>
        <span className="min-w-[4rem] text-center text-sm text-muted-foreground tabular-nums">{start + 1}{count > 1 ? `–${start + count}` : ""} / {total}</span>
        <button type="button" className={controlClass} aria-label="Next testimonials" onClick={() => move(1)}><ChevronRight aria-hidden="true" size={20} /></button>

      </div>
      {!reducedMotion && (
        <div className="mt-2 text-center">
          <button type="button" className="rounded px-2 py-1 text-xs text-muted-foreground underline underline-offset-2 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" onClick={() => setPaused(value => !value)}>
            {paused ? "Resume autoplay" : "Pause autoplay"}
          </button>
        </div>
      )}
    </div>
  );
}
