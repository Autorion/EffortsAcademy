import AcademyScene from "../components/experience/AcademyScene";
import { useState } from 'react';
import { ArrowRight, Award, BookOpen, ChevronLeft, ChevronRight, GraduationCap, Images, Trophy, ZoomIn } from 'lucide-react';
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
  { id:'all', label:'All classes', icon:Images },
  { id:'coaching-1-4', label:'Classes 1–4', icon:BookOpen },
  { id:'coaching-5-7', label:'Classes 5–7', icon:Award },
  { id:'coaching-8-10', label:'Classes 8–10', icon:GraduationCap },
];

function PhotoCard({ moment, large = false, onOpen }: { moment: Moment; large?: boolean; onOpen: (moment: Moment) => void }) {
  return <button type="button" className={`ea-gallery-card ${large ? 'ea-gallery-featured' : ''}`} onClick={() => onOpen(moment)} aria-label={`Enlarge photo: ${moment.name}, ${moment.achievement}`}>
    <div className={`ea-gallery-photo ${moment.score ? 'ea-gallery-portrait' : ''}`}>
      <img key={moment.id} src={media(moment.image)} alt={moment.achievement} decoding="async" className="ea-gallery-photo-enter" />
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
  const { index, playing, setIndex } = useEaAutoplay(pool.length, 3000, !!selected);
  const visible = Array.from({ length: Math.min(5,pool.length) }, (_, i) => pool[(index+i)%pool.length]);
  const move = (step: number) => { if(pool.length) setIndex(i => (i+step+pool.length)%pool.length); };
  return <div className="ea-gallery">
    <div className="page-lead">
      <h1>Student gallery</h1>
      <AcademyScene models={["frame", "trophy"]} compact />
    </div>
    <section className="ea-gallery-wrap" aria-label="Student achievement gallery">
      <div className="ea-gallery-filters" role="group" aria-label="Filter by standard">
        {filters.map(f => <button key={f.id} type="button" aria-pressed={filter===f.id} onClick={()=>{setFilter(f.id);setIndex(0);}}><f.icon size={21} aria-hidden="true"/><span>{f.label}</span></button>)}
      </div>

      {visible.length > 0 ? <>
        <div className="ea-gallery-mosaic" aria-live={playing ? 'off' : 'polite'}>
          <PhotoCard moment={visible[0]} large onOpen={setSelected}/>
          <div className="ea-gallery-side">{visible.slice(1).map((m,i) => <PhotoCard key={i} moment={m} onOpen={setSelected}/>)}</div>
        </div>
        {pool.length > 1 && <div className="ea-gallery-controls">
          <button type="button" className="ea-gallery-arrow" aria-label="Previous featured moment" onClick={()=>move(-1)}><ChevronLeft/></button>
          <div className="ea-gallery-position"><span>Moment {index+1} of {pool.length}</span><div className="ea-gallery-progress" aria-hidden="true"><i style={{width:`${(index+1)/pool.length*100}%`}}/></div></div>
          <button type="button" className="ea-gallery-arrow" aria-label="Next featured moment" onClick={()=>move(1)}><ChevronRight/></button>
        </div>}
      </> : <p className="ea-gallery-empty">No photos yet for this class group. Try another group.</p>}
      <div className="ea-gallery-footer" data-scroll-reveal="up"><div><h2>What will your child study?</h2></div><Link to="/services">View programmes <ArrowRight size={19} aria-hidden="true"/></Link></div>
    </section>
    <Dialog open={!!selected} onOpenChange={open=>{if(!open)setSelected(null);}}>
      <DialogContent className="ea-gallery-dialog" onCloseAutoFocus={e=>{e.preventDefault();document.querySelector<HTMLButtonElement>('.ea-gallery-featured')?.focus();}}>
        {selected && <><DialogTitle>{selected.name}{selected.score ? ` · ${selected.score}` : ''}</DialogTitle><DialogDescription>{selected.achievement} · {selected.programme} Standard programme</DialogDescription><img src={media(selected.image)} alt={selected.achievement}/></>}
      </DialogContent>
    </Dialog>
  </div>;
}
