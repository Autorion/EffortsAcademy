import { ModelStrip } from "../components/experience/AcademyScene";
import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, Award, BookOpen, CheckCircle2, GraduationCap, Sprout, Sparkles, X, ZoomIn } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '../components/ui/dialog';
import { programmes, smartValues, type Achievement } from '../data/servicesContent';
import ServicesReviews from '../components/services/ServicesReviews';
import '../components/services/services.css';

const media = (file: string) => `${import.meta.env.BASE_URL}services-media/${file}`;
const isProgramme = (id: string) => programmes.some(p => p.id === id);
const support = [
 {id:'doubt-solving',title:'Doubt Solving Sessions',desc:'Dedicated sessions where students can get their doubts cleared by subject experts in a comfortable environment.',features:['One-on-one sessions','Subject experts','Flexible timings','No extra charge']},
 {id:'weekly-tests',title:'Weekly Test Series',desc:'Regular assessments to track progress, identify weak areas, and build exam confidence through practice.',features:['Chapter-wise tests','Performance analysis','Rank system','Parent reports']},
];

function Offer() {
 return <div className="ea-offer">
   <div className="ea-offer-copy"><div className="ea-offer-kicker"><Sparkles size={17}/> Rainbow of Success</div><div className="ea-offer-number">50<span>%</span> <small>OFF</small></div><h2>Fee concession for girls</h2><p>Under the Beti Bachao Beti Padhao initiative, the academy’s pamphlets advertise a 50% concession on annual coaching fees.</p><Link to="/register" className="ea-services-button ea-offer-button">Enquire about admission <ArrowRight size={17}/></Link><small>Confirm current eligibility and terms with the academy.</small></div>
   <div className="ea-offer-art"><div className="ea-rainbow" aria-hidden="true"/><img src={media('rainbow-medals.webp')} alt="Academy pamphlet photograph of a student holding two medals" width="651" height="1151" /></div>
 </div>;
}

function AchievementCard({item,order,onSelect}:{item:Achievement;order:number;onSelect:(item:Achievement)=>void}) {
 return <article className={`ea-achievement ${item.score?'ea-result-card':''}`} data-scroll-reveal="up" data-scroll-order={order%3}>
   <button type="button" className="ea-achievement-photo" onClick={()=>onSelect(item)} aria-label={`Enlarge achievement photograph: ${item.name}`}>
    <img src={media(item.image)} alt={item.name + ' — ' + item.achievement} loading="lazy" decoding="async" style={item.position ? {objectPosition:item.position}:undefined}/><span className="ea-zoom"><ZoomIn size={17}/></span>
   </button>
   <div className="ea-achievement-copy">{item.score && <div className="ea-score">{item.score}</div>}<h3>{item.name}</h3><p>{item.achievement}</p></div>
 </article>;
}

export default function Services() {
 const location = useLocation(); const navigate = useNavigate();
 const hash = location.hash.slice(1);
 const [lastCourse,setLastCourse] = useState(programmes[0].id);
 const selected = isProgramme(hash) ? hash : lastCourse;
 const [photo,setPhoto] = useState<Achievement|null>(null);
 const photoTrigger = useRef<HTMLElement|null>(null);
 const openPhoto = (item:Achievement) => { photoTrigger.current = document.activeElement instanceof HTMLElement ? document.activeElement : null; setPhoto(item); };
 const [offerOpen,setOfferOpen] = useState(false);
 useEffect(()=>{if(isProgramme(hash)) setLastCourse(hash);},[hash]);
 // Each original navbar destination remains addressable. Scroll after React renders the selected tab.
 useEffect(()=>{if(!hash) return; const frame=requestAnimationFrame(()=>{document.getElementById(hash)?.scrollIntoView({block:'start',behavior:'instant' as ScrollBehavior});}); return ()=>cancelAnimationFrame(frame);},[hash,location.key]);
 // An inline offer is always visible; a dismissible non-modal welcome card appears once per session when entering Services.
 useEffect(()=>{
   let seen=false; try {seen=sessionStorage.getItem('ea-services-offer-seen')==='1';} catch { /* session storage may be unavailable */ }
   if(seen) return;
   const timer=window.setTimeout(()=>{setOfferOpen(true);try {sessionStorage.setItem('ea-services-offer-seen','1');} catch { /* ignore */ }},650);
   return ()=>window.clearTimeout(timer);
 },[]);
 return <div className="ea-services">
   <section className="ea-services-hero"><div className="ea-services-container"><div className="ea-services-eyebrow">Inspire · Learn · Grow</div><h1>Every stage.<br/><em>A brighter future.</em></h1><p>Coaching for Standards 1st to 10th — from joyful foundations to confident board exam preparation.</p><Link to="#programmes" className="ea-services-button">Explore programmes <ArrowRight size={18}/></Link></div></section>
    <ModelStrip models={["books","medal"]} title="Learning at every stage" copy="Build knowledge, practise regularly and celebrate progress."/>
   <div className="ea-services-container ea-services-body">
    <Offer />
    <section id="programmes" className="ea-programmes" aria-label="Coaching programmes">
      <div className="ea-services-eyebrow">Choose your learning stage</div><h2>Find the right programme</h2>
      <Tabs value={selected} onValueChange={id=>{if(isProgramme(id)){setLastCourse(id);navigate({pathname:'/services',hash:'#'+id});}}}>
       <TabsList aria-label="Standard groups" className="ea-programme-tabs">
         {programmes.map((p,i)=>{const Icon=[Sprout,BookOpen,GraduationCap][i];return <TabsTrigger key={p.id} value={p.id} className="ea-programme-tab"><Icon size={25}/><strong id={p.id} className="ea-tab-anchor">{p.range}</strong><span>{p.short}</span></TabsTrigger>})}
       </TabsList>
       {programmes.map(p=><TabsContent key={p.id} value={p.id} className="ea-programme-panel">
        <div className="ea-programme-intro"><div><span className="ea-services-eyebrow">Standards {p.range}</span><h2>{p.title}</h2><p>{p.description}</p></div><Link to="/register" className="ea-services-button">Register now <ArrowRight size={17}/></Link></div>
        <h3 className="ea-services-subheading">Subject focus</h3><div className="ea-subjects">{p.subjects.map(s=><div key={s}><BookOpen size={17}/>{s}</div>)}</div>
        <h3 className="ea-services-subheading">How we teach</h3><div className="ea-teaching">{p.features.map(f=><div key={f}><CheckCircle2 size={20}/><span>{f}</span></div>)}</div>
        <div className="ea-achievement-heading"><div className="ea-services-eyebrow"><Award size={18}/> Celebrating progress</div><h2>{p.id==='coaching-8-10'?'Staying Ahead of Competition':'Young Achievers'}</h2><p>Student achievements featured in the academy’s pamphlets.</p></div>
        <div className={`ea-achievements ${p.id==='coaching-8-10'?'ea-achievements-results':''}`}>
         {p.achievements.map((item,i)=><AchievementCard key={item.id} item={item} order={i} onSelect={openPhoto}/>)}
        </div>
        {p.id==='coaching-5-7' && <div className="ea-special"><div className="ea-services-eyebrow">Inspire · Learn · Grow</div><h3>Be a SMART Student</h3><div className="ea-smart">{smartValues.map(([letter,title,desc])=><div key={letter}><strong>{letter}</strong><b>{title}</b><span>{desc}</span></div>)}</div></div>}
        {p.id==='coaching-8-10' && <div className="ea-special"><div className="ea-services-eyebrow">Future = Education</div><h3>Preparing for greater careers</h3><p>Creating awareness, developing responsibility, building confidence and laying the groundwork for future careers.</p><Link to="/contact" className="ea-services-textlink">Ask about career counselling <ArrowRight size={16}/></Link><div className="ea-merit"><strong>10–75%</strong><div><b>Merit scholarships for boys and girls</b><p>Advertised in the senior programme pamphlet. Confirm current terms with the academy.</p></div></div></div>}
        {p.id==='coaching-1-4' && <div className="ea-special"><div className="ea-services-eyebrow">Rainbow of Success</div><h3>We inculcate the habit of winning at a very early age.</h3><p>Care, discipline, strong values and individual attention.</p></div>}
       </TabsContent>)}
      </Tabs>
    </section>
    <section className="ea-support" aria-label="Additional services"><div className="ea-services-eyebrow">Beyond the classroom</div><h2>Support at every step</h2>{support.map((s,i)=><article key={s.id} id={s.id} data-scroll-reveal="up" className="ea-support-card"><div><div className="ea-services-eyebrow">0{i+1}</div><h3>{s.title}</h3><p>{s.desc}</p></div><div className="ea-teaching">{s.features.map(f=><div key={f}><CheckCircle2 size={19}/>{f}</div>)}</div></article>)}</section>
    <ServicesReviews />
    <section className="ea-services-cta"><h2>Take the next step.</h2><p>Talk to the academy about the right coaching programme for your child.</p><Link to="/register" className="ea-services-button">Register now <ArrowRight size={18}/></Link></section>
   </div>
   {offerOpen && <aside className="ea-welcome-offer" aria-label="Welcome scholarship offer"><button type="button" className="ea-welcome-close" onClick={()=>setOfferOpen(false)} aria-label="Dismiss welcome offer"><X size={21}/></button><div className="ea-services-eyebrow"><Sparkles size={16}/> Rainbow of Success</div><div className="ea-welcome-number">50% <span>OFF</span></div><p><b>Annual coaching fee concession for girls</b></p><p className="ea-services-muted">Confirm terms with the academy.</p><Link to="/register" className="ea-services-button" onClick={()=>setOfferOpen(false)}>Enquire now <ArrowRight size={17}/></Link></aside>}
   <Dialog open={!!photo} onOpenChange={open=>{if(!open)setPhoto(null);}}><DialogContent className="ea-photo-dialog" data-lenis-prevent onCloseAutoFocus={e=>{if(photoTrigger.current?.isConnected){e.preventDefault();photoTrigger.current.focus();}}}>{photo && <><DialogTitle>{photo.name}</DialogTitle><DialogDescription>{photo.score?`${photo.score} · `:''}{photo.achievement}</DialogDescription><img src={media(photo.image)} alt={`${photo.name} — ${photo.achievement}`} /></>}</DialogContent></Dialog>
 </div>;
}
