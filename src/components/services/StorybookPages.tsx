import { useEffect, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { programmes, smartValues, serviceReviews, type Achievement, type Programme } from '../../data/servicesContent';
import { useEaAutoplay } from '../../hooks/use-ea-autoplay';

export type PhotoHandler = (photo: Achievement) => void;
export type Spread = { id: string; title: string; left: ReactNode; right: ReactNode; final?: boolean };
const rainbow: Achievement = { id:'rainbow-medals', image:'rainbow-medals.webp', name:'Rainbow of Success', achievement:'Academy pamphlet photograph of a student holding two medals' };
// Vite serves public files relative to the configured deployment base, not the current route.
export const media = (file: string) => `${import.meta.env.BASE_URL.replace(/\/?$/, '/') }services-media/${encodeURIComponent(file)}`;
export function StoryImage({ photo, className }: { photo: Achievement; className?: string }) {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [photo.image]);
  if (failed) return <span className="image-unavailable">Photograph unavailable. {photo.name} — {photo.achievement}</span>;
  return <img className={className} src={media(photo.image)} alt={`${photo.name} — ${photo.achievement}`} decoding="async" onError={() => setFailed(true)} style={photo.position ? { objectPosition: photo.position } : undefined} />;
}
const chapter = (number: string, title: string) => <div className="chapter">{number} / {title}</div>;
const features = (items: string[]) => <ul className="feature-list">{items.map(item => <li key={item}>{item}</li>)}</ul>;
const subjects = (items: string[]) => <div className="subject-grid">{items.map(item => <div key={item}>{item}</div>)}</div>;
const action = (label: string, to: string) => <Link className="primary" to={to}>{label} <span aria-hidden="true">→</span></Link>;
function Photos({ items, kind = '', onPhoto }: { items: Achievement[]; kind?: string; onPhoto: PhotoHandler }) {
  return <div className={`photo-grid ${kind}`}>{items.map(photo => <button type="button" className="photo-card" key={photo.id} onClick={() => onPhoto(photo)} aria-label={`Enlarge photograph: ${photo.name}`}><StoryImage photo={photo}/><span className="caption">{photo.score && <strong>{photo.score}</strong>}<b>{photo.name}</b><small>{photo.achievement}</small></span></button>)}</div>;
}
function Concession({ jump }: { jump?: () => void }) {
  return <div className="offer"><div className="big">50% <small>OFF</small></div><h3>Annual coaching fees for girls</h3><p>The academy lists this concession under Beti Bachao Beti Padhao. Ask us about current eligibility and terms.</p>{jump && <button type="button" className="secondary" onClick={jump}>View concession details →</button>}</div>;
}
function Teaching({ prog, number }: { prog: Programme; number: string }) {
  return <>{chapter(number, `Standards ${prog.range}`)}<h2>{prog.title}</h2><p>{prog.description}</p><h3>Subject focus</h3>{subjects(prog.subjects)}<div className="divider"/>{action('Register now','/register')}</>;
}
function Extra({ prog }: { prog: Programme }) {
  if (prog.id === 'coaching-5-7') return <><h3>Be a SMART Student</h3><div className="smart">{smartValues.map(([letter,title,desc]) => <div key={letter}><b>{letter}</b><small>{title}</small><small>{desc}</small></div>)}</div></>;
  if (prog.id === 'coaching-8-10') return <><h3>Options after Class 10</h3><p>Discuss your interests and subject choices with the academy before deciding what to study next.</p><Link to="/contact" className="secondary">Ask about career counselling →</Link><div className="offer"><h3>10–75% merit scholarships</h3><p>For boys and girls, as advertised in the senior programme pamphlet. Confirm current terms.</p></div></>;
  return <div className="hero-quote">Ask us how to support revision at home.</div>;
}
function BookReviews({ animate = true }: { animate?: boolean }) {
  const reviews = import.meta.env.DEV ? serviceReviews : serviceReviews.filter(r => r.approved && !r.demo);
  const count = reviews.length;
  const {index,playing,setIndex} = useEaAutoplay(count,5000,!animate);
  const review = reviews[index];
  if (!review) return <p>Contact the academy to learn more about the experiences of its students and families.</p>;
  return <>{import.meta.env.DEV && <p>Preview testimonials — verify existing copy and replace demo reviews before publishing.</p>}<div className="quote-card" aria-live={playing && animate ? 'off' : 'polite'}>{!review.approved && <small>{review.demo?'DEMO ONLY':'EXISTING COPY · NOT VERIFIED'}</small>}<q>{review.quote}</q><b>{review.name}</b><small>{review.role}</small></div>{count > 1 && animate && <div className="quote-controls"><button type="button" aria-label="Previous testimonial" onClick={()=>setIndex(i=>(i-1+count)%count)}>←</button><span>{index+1} / {count}</span><button type="button" aria-label="Next testimonial" onClick={()=>setIndex(i=>(i+1)%count)}>→</button></div>}</>;
}
// Paginate from the live programme data. Future student records are never silently dropped.
export function makeSpreads(onPhoto: PhotoHandler, onJump: (id: string) => void, animateReviews = true): Spread[] {
  const spreads: Spread[] = [];
  const add = (id: string,title: string,left: ReactNode,right: ReactNode,final = false) => spreads.push({id,title,left,right,final});
  add('scholarships','Rainbow of Success',<>{chapter('01','Scholarship')}<h2>Fee concessions for girls</h2><Concession/>{action('Enquire about admission','/register')}</>,<>{chapter('01','Rainbow of Success')}<h2>Our students</h2><button type="button" className="photo-button" onClick={()=>onPhoto(rainbow)} aria-label="Enlarge Rainbow of Success photograph"><StoryImage photo={rainbow} className="photo-hero"/></button><div className="hero-quote">Students share their work through projects and performances.</div><p>Select a photograph for a closer look.</p></>);
  programmes.forEach((prog,i)=>{
    const number = String(i+2).padStart(2,'0');
    add(prog.id,`${prog.short} · ${prog.range}`,<Teaching prog={prog} number={number}/>,<>{chapter(number,'How we teach')}<h2>What lessons include</h2>{features(prog.features)}<Extra prog={prog}/></>);
    const senior=prog.id==='coaching-8-10', size=senior?8:5;
    for(let offset=0;offset<prog.achievements.length;offset+=size){
      const chunk=prog.achievements.slice(offset,offset+size), split=senior?4:3;
      const heading=senior?'Academic results':'Young achievers';
      add(`${prog.id}-achievements-${offset/size+1}`,`${heading} · ${prog.range}${offset?` (${offset/size+1})`:''}`,<>{chapter(number,'Celebrating progress')}<h2>{senior && !offset?'SSC board results':heading}</h2><p>From the Efforts Academy prospectus.</p><Photos items={chunk.slice(0,split)} kind={senior?'portraits':'single-feature'} onPhoto={onPhoto}/></>,<>{chapter(number,'Celebrating progress')}<h2>{senior?'Student results':'Student highlights'}</h2><Photos items={chunk.slice(split)} kind={senior?'portraits':''} onPhoto={onPhoto}/><div className="hero-quote">Select a photograph for a closer look.</div></>);
    }
  });
  add('doubt-solving','Support beyond the classroom',<>{chapter('05','Beyond the classroom')}<h2>Time for questions</h2><div className="support-box"><h3>Doubt Solving Sessions</h3><p>Bring a question from class or homework and work through it with a subject teacher.</p>{features(['One-on-one sessions','Subject experts','Flexible timings','No extra charge'])}</div></>,<>{chapter('05','Beyond the classroom')}<h2>What weekly tests tell us</h2><div className="support-box" id="weekly-tests"><h3>Weekly Test Series</h3><p>Chapter tests help teachers spot gaps early and show students what to revise.</p>{features(['Chapter-wise tests','Performance analysis','Rank system','Parent reports'])}</div></>);
  add('family-voices','Family voices & admission',<>{chapter('06','Voices of our community')}<h2>What families say</h2><BookReviews animate={animateReviews}/></>,<>{chapter('Final','Admissions')}<h2>Ask about a batch</h2><p>Share your child’s class and ask about the timetable, subjects and fees.</p>{action('Register now','/register')}<Link className="secondary" to="/contact">Contact the academy</Link><div className="chapter-foot">EFFORTS ACADEMY · STANDARDS 1–10</div></>,true);
  const contents=spreads.map((s,i)=><button type="button" key={s.id} onClick={()=>onJump(s.id)}><span>{String(i+1).padStart(2,'0')}</span>{s.title}<span>→</span></button>);
  spreads.unshift({id:'programmes',title:'Welcome & contents',left:<>{chapter('Opening','Welcome')}<h2>Your guide to Classes 1–10</h2><p>Find your child’s class in the contents to see subjects, lessons and assessments.</p><div className="notebook-heritage"><strong>Over Two Decades</strong><span>of Academic Excellence</span></div><Concession jump={()=>onJump('scholarships')}/><div className="chapter-foot">Efforts Academy · Shaniwar Peth, Pune</div></>,right:<>{chapter('Index','Contents')}<h2>Choose your chapter</h2><div className="toc">{contents}</div></>});
  return spreads;
}
