import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { serviceReviews } from '../../data/servicesContent';
import { useEaAutoplay } from '../../hooks/use-ea-autoplay';

export default function ServicesReviews() {
  // Preview only: production shows only verified testimonials.
  const reviews = import.meta.env.DEV ? serviceReviews : serviceReviews.filter(r => r.approved && !r.demo);
  const count = reviews.length;
  const { index, playing, setPlaying, setIndex } = useEaAutoplay(count, 5000);
  if (!count) return null;
  const review = reviews[index];
  return <section className="ea-services-reviews" aria-label="Testimonials">
    <div className="ea-services-eyebrow">Voices of our community</div><h2>What families say</h2>
    {import.meta.env.DEV && <p className="ea-services-muted">Preview testimonials — verify existing copy and replace all demo reviews before publishing.</p>}
    <div className="ea-review-stage" aria-live={playing ? 'off' : 'polite'}>
      <article key={review.name} className="ea-review-enter">
        <Quote size={42} aria-hidden="true" />
        {!review.approved && <span className="ea-review-label">{review.demo ? 'Demo only' : 'Existing copy · not verified'}</span>}
        <blockquote>“{review.quote}”</blockquote><p className="ea-review-name">{review.name}</p><p>{review.role}</p>
      </article>
    </div>
    {count > 1 && <><div className="ea-review-controls"><button type="button" aria-label="Previous testimonial" onClick={()=>setIndex(i=>(i-1+count)%count)}><ChevronLeft/></button><span>{index+1} / {count}</span><button type="button" aria-label="Next testimonial" onClick={()=>setIndex(i=>(i+1)%count)}><ChevronRight/></button></div>
      <button type="button" className="ea-auto-label mx-auto underline underline-offset-4 focus-visible:outline focus-visible:outline-2" onClick={()=>setPlaying(p=>!p)}>{playing ? 'Pause rotation' : 'Resume rotation'}</button></>}
  </section>;
}
