import { ModelStrip } from "../components/experience/AcademyScene";
import { useState } from 'react';
import { ArrowRight, Award, BookOpen, ChevronLeft, ChevronRight, GraduationCap, Images, Sparkles, Trophy, ZoomIn } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '../components/ui/dialog';
import { programmes, type Achievement } from '../data/servicesContent';
import { useEaAutoplay } from '../hooks/use-ea-autoplay';
import '../components/gallery/gallery-showcase.css';

type Moment = Achievement & { programme: string; programmeId: string };
const media = (file: string) => `${import.meta.env.BASE_URL}services-media/${file}`;
// The same data powers Services and Gallery. New students automatically enter the gallery.
const allMoments: Moment[] = programmes.flatMap(p => p.achievements.map(a => ({ ...a, programme: p.range, programmeId: p.id })));
const featuredOrder = ['middle-scholarship','primary-scholarship','primary-project','middle-certificate','primary-map','middle-art','primary-speaking','middle-project','middle-performance','primary-tables'];
const priority = (id: string) => { const i = featuredOrder.indexOf(id); return i === -1 ? featuredOrder.length : i; };
const moments = [...allMoments].sort((a,b) => priority(a.id)-priority(b.id));
const filters = [
  { id:'all', label:'All moments', icon:Images },
  { id:'coaching-1-4', label:'1st – 4th Standard', icon:BookOpen },
  { id:'coaching-5-7', label:'5th – 7th Standard', icon:Award },
  { id:'coaching-8-10', label:'8th – 10th Standard', icon:GraduationCap },
];

function PhotoCard({ moment, large = false, onOpen }: { moment: Moment; large?: boolean; onOpen: (moment: Moment) => void }) {
  return <button type="button" className={`ea-gallery-card ${large ? 'ea-gallery-featured' : ''}`} onClick={() => onOpen(moment)} aria-label={`Enlarge photo: ${moment.name}, ${moment.achievement}`}>
    <div className={`ea-gallery-photo ${moment.score ? 'ea-gallery-portrait' : ''}`}>
      <img key={moment.id} src={media(moment.image)} alt={moment.achievement} decoding="async" className="ea-gallery-photo-enter" />
      {large && <span className="ea-gallery-ribbon"><Sparkles size={15} aria-hidden="true"/> Featured moment</span>}
      <span className="ea-gallery-zoom" aria-hidden="true"><ZoomIn size={19}/></span>
    </div>
    <div className="ea-gallery-caption">
      <span className="ea-gallery-medal" aria-hidden="true">{moment.score ? <Trophy/> : <Award/>}</span>
      <div className="ea-gallery-caption-copy" key={moment.id}>
        <h3>{moment.name}</h3><p>{moment.achievement}</p>
        <span className="ea-gallery-grade">{moment.score ? <><strong>{moment.score}</strong> · </> : null}{moment.programme} Standard programme</span>
      </div>
    </div>
  </button>;
}

export default function Gallery() {
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState<Moment | null>(null);
  const pool = filter === 'all' ? moments : moments.filter(m => m.programmeId === filter);
  const { index, playing, setPlaying, setIndex } = useEaAutoplay(pool.length, 3000, !!selected);
  const visible = Array.from({ length: Math.min(5,pool.length) }, (_, i) => pool[(index+i)%pool.length]);
  const move = (step: number) => { if(pool.length) setIndex(i => (i+step+pool.length)%pool.length); };
  return <div className="ea-gallery">
    <section className="ea-gallery-hero">
      <span className="ea-gallery-hero-kicker"><span/> THE EFFORTS EXPERIENCE <span/></span>
      <h1>Our Gallery</h1><p>Real moments. Real effort. A journey worth celebrating.</p>
      <svg className="ea-gallery-wave" viewBox="0 0 1440 95" preserveAspectRatio="none" aria-hidden="true"><path d="M0 30 Q320 105 720 42 T1440 30 V95 H0Z" fill="#e6b957"/><path d="M0 37 Q320 112 720 49 T1440 37 V95 H0Z" fill="#f7f9fd"/></svg>
    </section>
    <ModelStrip models={["frame","trophy"]} title="Moments worth remembering" copy="Celebrate student effort and achievements in the original photographs below."/>
    <section className="ea-gallery-wrap" aria-label="Student achievement gallery">
      <div className="ea-gallery-filters" role="group" aria-label="Filter by standard">
        {filters.map(f => <button key={f.id} type="button" aria-pressed={filter===f.id} onClick={()=>{setFilter(f.id);setIndex(0);}}><f.icon size={21} aria-hidden="true"/><span>{f.label}</span></button>)}
      </div>
      <header className="ea-gallery-heading" data-scroll-reveal="up">
        <span className="ea-gallery-trophy"><Trophy size={29} aria-hidden="true"/></span>
        <h2>Our Achievers <span>&amp; Best Moments</span></h2><p>Celebrating curiosity, confidence and academic achievement.</p><i aria-hidden="true"/>
      </header>
      {visible.length > 0 ? <>
        <div className="ea-gallery-mosaic" aria-live={playing ? 'off' : 'polite'}>
          <PhotoCard moment={visible[0]} large onOpen={setSelected}/>
          <div className="ea-gallery-side">{visible.slice(1).map((m,i) => <PhotoCard key={i} moment={m} onOpen={setSelected}/>)}</div>
        </div>
        {pool.length > 1 && <div className="ea-gallery-controls">
          <button type="button" className="ea-gallery-arrow" aria-label="Previous featured moment" onClick={()=>move(-1)}><ChevronLeft/></button>
          <div className="ea-gallery-position"><span>Moment {index+1} of {pool.length}</span><div className="ea-gallery-progress" aria-hidden="true"><i style={{width:`${(index+1)/pool.length*100}%`}}/></div></div>
          <button type="button" className="ea-gallery-arrow" aria-label="Next featured moment" onClick={()=>move(1)}><ChevronRight/></button>
          <button type="button" className="ea-gallery-pause" onClick={()=>setPlaying(p=>!p)}>{playing?'Pause':'Play'}</button>
        </div>}
      </> : <p className="ea-gallery-empty">New achievements will appear here as they are added.</p>}
      <div className="ea-gallery-footer" data-scroll-reveal="up"><div><span>THE NEXT CHAPTER</span><h2>Every achievement begins with a little effort.</h2></div><Link to="/services">Explore our programmes <ArrowRight size={19} aria-hidden="true"/></Link></div>
    </section>
    <Dialog open={!!selected} onOpenChange={open=>{if(!open)setSelected(null);}}>
      <DialogContent className="ea-gallery-dialog" onCloseAutoFocus={e=>{e.preventDefault();document.querySelector<HTMLButtonElement>('.ea-gallery-featured')?.focus();}}>
        {selected && <><DialogTitle>{selected.name}{selected.score ? ` · ${selected.score}` : ''}</DialogTitle><DialogDescription>{selected.achievement} · {selected.programme} Standard programme</DialogDescription><img src={media(selected.image)} alt={selected.achievement}/></>}
      </DialogContent>
    </Dialog>
  </div>;
}
