import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, GraduationCap, Users, ClipboardCheck, RotateCcw } from 'lucide-react';
import { mountLearningWorld } from './learning-world.js';
import './learning-hero.css';

export default function LearningHero() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const model = useRef<ReturnType<typeof mountLearningWorld>>(null);
  const [paused, setPaused] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (!canvas.current) return;
    const instance = mountLearningWorld(canvas.current);
    model.current = instance;
    setReady(Boolean(instance));
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const change = () => setPaused(media.matches);
    media.addEventListener('change', change);
    return () => { media.removeEventListener('change', change); instance?.dispose(); model.current = null; };
  }, []);
  useEffect(() => { model.current?.setPaused(paused); }, [paused]);
  return (
    <section className="ea-learning-hero" aria-label="Welcome to Efforts Academy">
      <div className="ea-learning-inner">
        <div className="ea-learning-copy">
          <span className="ea-learning-eyebrow"><GraduationCap size={17} aria-hidden="true"/> Curiosity starts here · Standards 1–10</span>
          <h1>Open a world <em>of possibilities.</em></h1>
          <p>From joyful learning to conceptual understanding, we help young minds build the confidence to explore, question and achieve.</p>
          <div className="ea-learning-actions">
            <Link className="ea-learning-primary" to="/register">Register now <ArrowRight size={19}/></Link>
            <Link className="ea-learning-secondary" to="/services">Explore programmes <ArrowRight size={17}/></Link>
          </div>
          <div className="ea-learning-motto"><span aria-hidden="true"/> Inspire. Learn. Grow.</div>
        </div>
        <div className="ea-learning-model">
          <span className="ea-learning-modeltag">THE WORLD OF LEARNING</span>
          <canvas ref={canvas} aria-label="Rotating three-dimensional open book with floating educational shapes" role="img" />
          {!ready && <div className="ea-learning-fallback" aria-hidden="true"><BookOpen size={120} strokeWidth={1}/></div>}
          {ready && <div className="ea-learning-controls" aria-label="3D model controls">
            <span className="ea-learning-drag">Drag to rotate</span>
            <button type="button" onClick={() => model.current?.rotate(-.35)} aria-label="Rotate model left">←</button>
            <button type="button" onClick={() => model.current?.rotate(.35)} aria-label="Rotate model right">→</button>
            <button type="button" onClick={() => setPaused(v => !v)}>{paused ? 'Resume motion' : 'Pause motion'}</button>
            <button type="button" onClick={() => model.current?.reset()} aria-label="Reset model angle"><RotateCcw size={15}/></button>
          </div>}
        </div>
      </div>
      <div className="ea-learning-strip">
        <div><BookOpen size={23}/><span><b>Conceptual learning</b><small>Strong academic foundations</small></span></div>
        <div><Users size={23}/><span><b>Personal attention</b><small>Guidance for every learner</small></span></div>
        <div><ClipboardCheck size={23}/><span><b>Regular assessments</b><small>Practice, revision and progress</small></span></div>
      </div>
    </section>
  );
}
