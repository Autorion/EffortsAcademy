import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { makeSpreads, StoryImage, type Spread } from '../components/services/StorybookPages';
import type { Achievement } from '../data/servicesContent';
import '../components/services/storybook.css';

type Mode = 'cover' | 'book' | 'plain';
const motionAllowed = () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches && !window.matchMedia('(max-width:650px)').matches;
const chapterId = (hash: string) => hash === '#weekly-tests' ? 'doubt-solving' : hash.slice(1);
function CoverArt() {
  return <div className="cover-frame"><small>EFFORTS ACADEMY</small><svg viewBox="0 0 120 90" fill="none" aria-hidden="true"><path d="M60 27C43 13 24 12 5 19v50c19-7 38-6 55 8 17-14 36-15 55-8V19c-19-7-38-6-55 8Z" stroke="#eacb82" strokeWidth="2"/><path d="M60 27v50M13 30c15-4 28-1 39 7M13 41c15-4 28-1 39 7M13 52c15-4 28-1 39 7M68 37c11-8 24-11 39-7M68 48c11-8 24-11 39-7M68 59c11-8 24-11 39-7" stroke="#eacb82" strokeWidth="1.5"/><path d="m60 0 4 10 11 1-8 7 2 11-9-6-9 6 2-11-8-7 11-1Z" fill="#eacb82"/></svg><h2>The Book<br/>of Learning</h2><div className="rule"/><small>FOUNDATIONS TO FUTURES</small><span className="edition">THE ACADEMY PROSPECTUS</span></div>;
}
function Page({content,side,number,total,final=false}:{content:ReactNode;side:'left'|'right';number:number;total:number;final?:boolean}) {
  return <article className={`page ${side}${final?' final-page':''}`}>{content}<div className="page-num">{String(number).padStart(2,'0')} / {total}</div></article>;
}
export default function Services() {
  const location=useLocation();
  const [mode,setMode]=useState<Mode>(location.hash?'book':'cover');
  const [current,setCurrent]=useState(0);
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
    go(next);
  };
  const spreads=makeSpreads(openPhoto,jump);
  const staticSpreads=turn?makeSpreads(()=>{},()=>{},false):spreads;
  const total=spreads.length*2;
  const active=spreads[Math.min(current,spreads.length-1)];
  // Retain existing Services dropdown destinations, including a direct link to Weekly Test Series.
  useEffect(()=>{
    if(!location.hash){clearTimer();setTurn(null);setOpening(false);setMode('cover');setCurrent(0);return;}
    const index=spreads.findIndex(s=>s.id===chapterId(location.hash));
    if(index<0)return;
    clearTimer();setOpening(false);setTurn(null);setCurrent(index);setMode('book');scrollReader();
    // Spread IDs come from module-level programme data; only route navigation should trigger this reset.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  },[location.key,location.hash]);
  function openBook(){
    if(busy.current)return;
    const finish=()=>{busy.current=false;setOpening(false);setCurrent(0);setMode('book');scrollReader();requestAnimationFrame(()=>chapterTitle.current?.focus({preventScroll:true}));};
    if(!motionAllowed()){finish();return;}
    busy.current=true;setOpening(true);timer.current=window.setTimeout(finish,670);
  }
  function closeBook(){clearTimer();setTurn(null);setOpening(false);setMode('cover');setCurrent(0);requestAnimationFrame(()=>{openButton.current?.focus({preventScroll:true});openButton.current?.closest('section')?.scrollIntoView({block:'start'});});}
  function go(next:number){
    if(busy.current||next===current||next<0||next>=spreads.length)return;
    if(!motionAllowed()){setCurrent(next);scrollReader();return;}
    busy.current=true;setTurn({from:current,to:next});
    // After the sheet turns, mount only the new live spread (and its review timer).
    timer.current=window.setTimeout(()=>{setCurrent(next);setTurn(null);busy.current=false;scrollReader();},740);
  }
  useEffect(()=>{
    if(mode!=='book')return;
    const key=(event:KeyboardEvent)=>{if(photo||event.defaultPrevented||event.altKey||event.ctrlKey||event.metaKey||['INPUT','SELECT','TEXTAREA','BUTTON','A'].includes((event.target as HTMLElement)?.tagName))return;if(event.key==='ArrowRight'||event.key==='ArrowLeft'){event.preventDefault();go(current+(event.key==='ArrowRight'?1:-1));}};
    window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key);
    // go uses the current spread and a synchronous busy guard.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  },[mode,current,photo,spreads.length]);
  function page(s:Spread,i:number,side:'left'|'right',key?:string){return <Page key={key??`${s.id}-${side}`} content={s[side]} side={side} number={i*2+(side==='left'?1:2)} total={total} final={side==='right'&&s.final}/>;}
  const forward=!!turn&&turn.to>turn.from;
  return <div className="ea-storybook">
    {mode==='cover'?<section className={`cover-stage${opening?' opening':''}`}><div className="cover-copy"><div className="eyebrow">Inspire · Learn · Grow</div><h1>Every stage.<br/><em>A brighter future.</em></h1><p>Discover the Efforts Academy learning journey, from joyful foundations to confident board examination preparation — one chapter at a time.</p><button type="button" ref={openButton} className="primary" disabled={opening} onClick={openBook}>Open the book <span aria-hidden="true">↗</span></button><button type="button" className="secondary" disabled={opening} onClick={()=>{setMode('plain');scrollReader();}}>Read as webpage</button><p className="note">An interactive prospectus · Standards 1st to 10th</p></div><div className="cover-art"><div className="cover-shadow" aria-hidden="true"/><button type="button" className="closed-book" disabled={opening} aria-label="Open the book" onClick={openBook}><CoverArt/></button></div></section>:<section className={`reader${mode==='plain'?' plain':''}`} ref={reader} aria-label="Interactive academy prospectus"><div className="reader-top"><div><h1 tabIndex={-1} ref={chapterTitle}>The Book of Learning</h1><small aria-live="polite">{mode==='plain'?'Reading view':active.title}</small></div><div className="chapter-select"><label htmlFor="ea-chapter-select">Jump to chapter</label><select id="ea-chapter-select" disabled={!!turn} value={mode==='plain'?'':active.id} onChange={e=>jump(e.target.value)}>{mode==='plain'&&<option value="">Choose a chapter</option>}{spreads.map((s,i)=><option key={s.id} value={s.id}>{String(i+1).padStart(2,'0')} · {s.title}</option>)}</select></div><button type="button" className="secondary" disabled={!!turn} onClick={()=>{setMode(mode==='plain'?'book':'plain');scrollReader();}}>{mode==='plain'?'Read as book':'Read as webpage'}</button><button type="button" className="secondary" disabled={!!turn} onClick={closeBook}>Close book ×</button></div>
    {mode==='plain'?<div>{spreads.map((s,i)=><section className="book-shell" id={s.id} key={s.id} style={{scrollMarginTop:95}}><div className="spread">{page(s,i,'left')}{page(s,i,'right')}</div></section>)}</div>:<><div className="book-shell"><div className="spread" id={active.id} aria-busy={!!turn}>{turn?<><div className="base-pages" aria-hidden="true" ref={node=>{if(node)node.setAttribute('inert','');}}>{page(staticSpreads[forward?turn.from:turn.to],forward?turn.from:turn.to,'left')}{page(staticSpreads[forward?turn.to:turn.from],forward?turn.to:turn.from,'right')}</div><div className={`flip ${forward?'fwd':'back'}`} aria-hidden="true" ref={node=>{if(node)node.setAttribute('inert','');}}><div className="flip-face">{page(staticSpreads[turn.from],turn.from,forward?'right':'left')}</div><div className="flip-face reverse">{page(staticSpreads[turn.to],turn.to,forward?'left':'right')}</div></div></>:<>{page(active,current,'left')}{page(active,current,'right')}</>}</div></div><div className="footer-controls"><button type="button" className="secondary" disabled={!!turn||current===0} onClick={()=>go(current-1)}>← Previous</button><div className="middle"><span aria-live="polite">Spread {current+1} of {spreads.length}</span><div className="progress" aria-hidden="true"><i style={{width:`${(current+1)/spreads.length*100}%`}}/></div></div><button type="button" className="primary" disabled={!!turn||current===spreads.length-1} onClick={()=>go(current+1)}>Next page →</button></div></>}
    <p className="reader-note">Use the arrows or chapter menu. Tap photographs to enlarge. Confirm current offers with the academy.</p></section>}
    <dialog className="lightbox" ref={dialog} onClose={closePhoto} onClick={e=>{if(e.target===dialog.current)dialog.current?.close();}} aria-labelledby="ea-photo-title" data-lenis-prevent>{photo&&<><div className="dialog-top"><b id="ea-photo-title">{photo.name}</b><button type="button" onClick={()=>dialog.current?.close()}>Close ×</button></div><StoryImage photo={photo}/><p>{[photo.score,photo.achievement].filter(Boolean).join(' · ')}</p></>}</dialog>
  </div>;
}
