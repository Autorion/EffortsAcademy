import { useIsMobile } from "../hooks/use-mobile";
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { makeSpreads, StoryImage, type Spread } from '../components/services/StorybookPages';
import type { Achievement } from '../data/servicesContent';
import '../components/services/storybook.css';

type Mode = 'cover' | 'book' | 'plain';
const motionAllowed = () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches && !window.matchMedia('(max-width:650px)').matches;
const chapterId = (hash: string) => hash === '#weekly-tests' ? 'doubt-solving' : hash.slice(1);
function CoverArt() {
  return <div className="cover-frame"><small>EFFORTS ACADEMY</small><svg viewBox="0 0 120 90" fill="none" aria-hidden="true"><path d="M60 27C43 13 24 12 5 19v50c19-7 38-6 55 8 17-14 36-15 55-8V19c-19-7-38-6-55 8Z" stroke="#eacb82" strokeWidth="2"/><path d="M60 27v50M13 30c15-4 28-1 39 7M13 41c15-4 28-1 39 7M13 52c15-4 28-1 39 7M68 37c11-8 24-11 39-7M68 48c11-8 24-11 39-7M68 59c11-8 24-11 39-7" stroke="#eacb82" strokeWidth="1.5"/><path d="m60 0 4 10 11 1-8 7 2 11-9-6-9 6 2-11-8-7 11-1Z" fill="#eacb82"/></svg><h2>The Book<br/>of Learning</h2><div className="rule"/><small>CLASSES 1–10</small></div>;
}
function Page({content,side,number,total,final=false}:{content:ReactNode;side:'left'|'right';number:number;total:number;final?:boolean}) {
  return <article className={`page ${side}${final?' final-page':''}`}>{content}<div className="page-num">{String(number).padStart(2,'0')} / {total}</div></article>;
}
export default function Services() {
  const location=useLocation();
  const [mode,setMode]=useState<Mode>(location.hash?'book':'cover');
  const [current,setCurrent]=useState(0);
  const single = useIsMobile();
  const [side, setSide] = useState<'left' | 'right'>('left');
  const [opening,setOpening]=useState(false);
  const [turn,setTurn]=useState<{from:number;to:number}|null>(null);
  const [photo,setPhoto]=useState<Achievement|null>(null);
  const timer=useRef<number|undefined>(undefined);
  const reader=useRef<HTMLElement>(null), openButton=useRef<HTMLButtonElement>(null), chapterTitle=useRef<HTMLHeadingElement>(null);
  const dialog=useRef<HTMLDialogElement>(null), photoTrigger=useRef<HTMLElement|null>(null);
  const busy=useRef(false);
  const clearTimer=()=>{window.clearTimeout(timer.current);busy.current=false;};
  useEffect(()=>()=>window.clearTimeout(timer.current),[]);
  const scrollReader=()=>requestAnimationFrame(()=>reader.current?.scrollIntoView({block:'start',behavior:'instant' as ScrollBehavior}));
  const openPhoto=(item:Achievement)=>{if(busy.current)return;photoTrigger.current=document.activeElement as HTMLElement;setPhoto(item);};
  useEffect(()=>{if(photo && dialog.current && !dialog.current.open)dialog.current.showModal();},[photo]);
  const closePhoto=()=>{setPhoto(null);photoTrigger.current?.focus();};
  const jump=(id:string)=>{
    const next=spreads.findIndex(s=>s.id===id);
    if(next<0)return;
    if(mode==='plain'){requestAnimationFrame(()=>document.getElementById(id)?.scrollIntoView({block:'start'}));return;}
    go(next, "left");
  };
  const spreads=makeSpreads(openPhoto,jump);
  const staticSpreads=turn?makeSpreads(()=>{},()=>{},false):spreads;
  const total=spreads.length*2;
  const position = single ? current * 2 + Number(side === 'right') : current;
  const length = single ? total : spreads.length;
  const active=spreads[Math.min(current,spreads.length-1)];
  // Retain existing Services dropdown destinations, including a direct link to Weekly Test Series.
  useEffect(()=>{
    setSide(location.hash === '#weekly-tests' ? 'right' : 'left');
    if(!location.hash){clearTimer();setTurn(null);setOpening(false);setMode('cover');setCurrent(0);return;}
    const index=spreads.findIndex(s=>s.id===chapterId(location.hash));
    if(index<0)return;
    clearTimer();setOpening(false);setTurn(null);setCurrent(index);setMode('book');scrollReader();
    // Spread IDs come from module-level programme data; only route navigation should trigger this reset.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  },[location.key,location.hash]);
  function openBook(){
    if(busy.current)return;
    const finish=()=>{busy.current=false;setOpening(false);setCurrent(0);setSide('left');setMode('book');scrollReader();requestAnimationFrame(()=>chapterTitle.current?.focus({preventScroll:true}));};
    if(!motionAllowed()){finish();return;}
    busy.current=true;setOpening(true);timer.current=window.setTimeout(finish,360);
  }
  function closeBook(){clearTimer();setTurn(null);setOpening(false);setMode('cover');setCurrent(0);requestAnimationFrame(()=>{openButton.current?.focus({preventScroll:true});openButton.current?.closest('section')?.scrollIntoView({block:'start'});});}
  function turnPage(delta: number) {
    const target = position + delta;
    if (target < 0 || target >= length) return;
    if (single) go(Math.floor(target / 2), target % 2 ? 'right' : 'left');
    else go(target);
  }
  function go(next:number, nextSide: 'left' | 'right' = 'left'){
    if (single && !busy.current) {
      setCurrent(next);
      setSide(nextSide);
      scrollReader();
      return;
    }
    setSide('left');
    if(busy.current||next===current||next<0||next>=spreads.length)return;
    if(!motionAllowed()){setCurrent(next);scrollReader();return;}
    busy.current=true;setTurn({from:current,to:next});
    // After the sheet turns, mount only the new live spread (and its review timer).
    timer.current=window.setTimeout(()=>{setCurrent(next);setTurn(null);busy.current=false;scrollReader();},420);
  }
  useEffect(()=>{
    if(mode!=='book')return;
    const key=(event:KeyboardEvent)=>{if(photo||event.defaultPrevented||event.altKey||event.ctrlKey||event.metaKey||['INPUT','SELECT','TEXTAREA','BUTTON','A'].includes((event.target as HTMLElement)?.tagName))return;if(event.key==='ArrowRight'||event.key==='ArrowLeft'){event.preventDefault();turnPage(event.key==='ArrowRight'?1:-1);}};
    window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key);
    // go uses the current spread and a synchronous busy guard.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  },[mode,current,photo,spreads.length,side,single]);
  function page(s:Spread,i:number,side:'left'|'right',key?:string){return <Page key={key??`${s.id}-${side}`} content={s[side]} side={side} number={i*2+(side==='left'?1:2)} total={total} final={side==='right'&&s.final}/>;}
  const forward=!!turn&&turn.to>turn.from;
  return <div className="ea-storybook">
    {mode==='cover'?<section className={`cover-stage${opening?' opening':''}`}><div className="cover-copy"><h1>Coaching for<br/><em>Classes 1–10</em></h1><p>Explore subjects and student work by class.</p><div className="cover-actions"><button type="button" ref={openButton} className="primary" disabled={opening} onClick={openBook}>Open the book</button><button type="button" className="secondary" disabled={opening} onClick={()=>{setMode('plain');scrollReader();}}>Read as webpage</button></div></div><div className="cover-art"><div className="cover-shadow" aria-hidden="true"/><button type="button" className="closed-book" disabled={opening} aria-label="Open the book" onClick={openBook}><CoverArt/></button></div></section>:<section className={`reader${mode==='plain'?' plain':''}`} ref={reader} aria-label="Interactive academy prospectus"><div className="reader-top"><div><h1 tabIndex={-1} ref={chapterTitle}>The Book of Learning</h1><small aria-live="polite">{mode==='plain'?'Reading view':active.title}</small></div><div className="chapter-select"><label htmlFor="ea-chapter-select">Jump to chapter</label><select id="ea-chapter-select" disabled={!!turn} value={mode==='plain'?'':active.id} onChange={e=>jump(e.target.value)}>{mode==='plain'&&<option value="">Choose a chapter</option>}{spreads.map((s,i)=><option key={s.id} value={s.id}>{String(i+1).padStart(2,'0')} · {s.title}</option>)}</select></div><button type="button" className="secondary" disabled={!!turn} onClick={()=>{setMode(mode==='plain'?'book':'plain');scrollReader();}}>{mode==='plain'?'Read as book':'Read as webpage'}</button><button type="button" className="secondary" disabled={!!turn} onClick={closeBook}>Close book ×</button></div>
    {mode==='plain'?<div>{spreads.map((s,i)=><section className="book-shell" id={s.id} key={s.id} style={{scrollMarginTop:95}}><div className="spread">{page(s,i,'left')}{page(s,i,'right')}</div></section>)}</div>:<><div className="book-shell"><div className="spread" id={active.id} aria-busy={!!turn}>{single ? page(active,current,side) : turn?<><div className="base-pages" aria-hidden="true" ref={node=>{if(node)node.setAttribute('inert','');}}>{page(staticSpreads[forward?turn.from:turn.to],forward?turn.from:turn.to,'left')}{page(staticSpreads[forward?turn.to:turn.from],forward?turn.to:turn.from,'right')}</div><div className={`flip ${forward?'fwd':'back'}`} aria-hidden="true" ref={node=>{if(node)node.setAttribute('inert','');}}><div className="flip-face">{page(staticSpreads[turn.from],turn.from,forward?'right':'left')}</div><div className="flip-face reverse">{page(staticSpreads[turn.to],turn.to,forward?'left':'right')}</div></div></>:<>{page(active,current,'left')}{page(active,current,'right')}</>}</div></div><div className="footer-controls"><button type="button" className="secondary" disabled={!!turn||position===0} onClick={()=>turnPage(-1)}>← Previous</button><div className="middle"><span aria-live="polite">{single ? 'Page' : 'Spread'} {position+1} of {length}</span><div className="progress" aria-hidden="true"><i style={{width:`${(position+1)/length*100}%`}}/></div></div><button type="button" className="primary" disabled={!!turn||position===length-1} onClick={()=>turnPage(1)}>Next page →</button></div></>}
    <p className="reader-note">Use the arrows to turn pages or choose a chapter above. Tap a photo to enlarge it.</p></section>}
    <dialog className="lightbox" ref={dialog} onClose={closePhoto} onClick={e=>{if(e.target===dialog.current)dialog.current?.close();}} aria-labelledby="ea-photo-title" data-lenis-prevent>{photo&&<><div className="dialog-top"><b id="ea-photo-title">{photo.name}</b><button type="button" onClick={()=>dialog.current?.close()}>Close ×</button></div><StoryImage photo={photo}/><p>{[photo.score,photo.achievement].filter(Boolean).join(' · ')}</p></>}</dialog>
  </div>;
}
