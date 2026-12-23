import { useIsMobile } from "../hooks/use-mobile";
import { useEffect, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { makeSpreads, StoryImage, type Spread } from '../components/services/StorybookPages';
import type { Achievement } from '../data/servicesContent';
import '../components/services/storybook.css';

type Mode = 'cover' | 'book' | 'plain';
type PageSide = 'left' | 'right';
type PageTurn = {
  from: number;
  to: number;
  fromSide: PageSide;
  toSide: PageSide;
  single: boolean;
  forward: boolean;
};
const PAGE_TURN_MS = 1050;

const motionAllowed = () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const chapterId = (hash: string) => hash === '#weekly-tests' ? 'doubt-solving' : hash.slice(1);
function NotebookBinding({ cover = false }: { cover?: boolean }) {
  return <span className={`notebook-binding${cover ? ' cover-binding' : ''}`} aria-hidden="true" />;
}
function CoverArt() {
  return <>
    <NotebookBinding cover />
    <div className="cover-frame">
      <small className="cover-brand">EFFORTS ACADEMY</small>
      <div className="rule"/>
      <h2>Coaching<br/>Prospectus</h2>
      <span className="cover-classes">Classes 1–10</span>
      <div className="cover-heritage">Over Two Decades<br/>of Academic Excellence</div>
    </div>
  </>;
}
function Page({content,side,number,total,final=false}:{content:ReactNode;side:'left'|'right';number:number;total:number;final?:boolean}) {
  return <article className={`page ${side}${final?' final-page':''}`}>{content}<div className="page-num">{String(number).padStart(2,'0')} / {total}</div></article>;
}
export default function Services() {
  const location=useLocation();
  const [mode,setMode]=useState<Mode>(location.hash?'book':'cover');
  const [current,setCurrent]=useState(0);
  const single = useIsMobile();
  const [side, setSide] = useState<PageSide>('left');
  const [opening,setOpening]=useState(false);
  const [closing,setClosing]=useState(false);
  const [turn,setTurn]=useState<PageTurn|null>(null);
  const [photo,setPhoto]=useState<Achievement|null>(null);
  const timer=useRef<number|undefined>(undefined);
  const reader=useRef<HTMLElement>(null), openButton=useRef<HTMLButtonElement>(null), chapterTitle=useRef<HTMLHeadingElement>(null);
  const coverButton=useRef<HTMLButtonElement>(null);
  const dialog=useRef<HTMLDialogElement>(null), photoTrigger=useRef<HTMLElement|null>(null);
  const busy=useRef(false);
  const pendingTurn=useRef<PageTurn|null>(null);
  const clearTimer=()=>{
    window.clearTimeout(timer.current);
    pendingTurn.current=null;
    busy.current=false;
  };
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
    if(!location.hash){clearTimer();setTurn(null);setOpening(false);setClosing(false);setMode('cover');setCurrent(0);return;}
    const index=spreads.findIndex(s=>s.id===chapterId(location.hash));
    if(index<0)return;
    clearTimer();setOpening(false);setClosing(false);setTurn(null);setCurrent(index);setMode('book');scrollReader();
    // Spread IDs come from module-level programme data; only route navigation should trigger this reset.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  },[location.key,location.hash]);
  function openBook(){
    if(busy.current)return;
    const finish=()=>{busy.current=false;setOpening(false);setCurrent(0);setSide('left');setMode('book');scrollReader();requestAnimationFrame(()=>chapterTitle.current?.focus({preventScroll:true}));};
    if(!motionAllowed()){finish();return;}
    if (coverButton.current) {
      const transform=window.getComputedStyle(coverButton.current).transform;
      coverButton.current.style.setProperty('--ea-opening-from',transform);
    }
    busy.current=true;setOpening(true);timer.current=window.setTimeout(finish,600);
  }
  function closeBook(animate = false){
    if (animate && busy.current) return;
    const finish = () => {
      clearTimer();setTurn(null);setOpening(false);setClosing(false);setMode('cover');setCurrent(0);setSide('left');
      requestAnimationFrame(()=>{
        openButton.current?.focus({preventScroll:true});
        openButton.current?.closest('section')?.scrollIntoView({block:'start',behavior:'instant' as ScrollBehavior});
      });
    };
    if (!animate || !motionAllowed()) { finish(); return; }
    busy.current=true;
    setClosing(true);
    timer.current=window.setTimeout(finish,650);
  }
  function turnPage(delta: number) {
    const target = position + delta;
    if (target === length && delta > 0) { closeBook(true); return; }
    if (target < 0 || target >= length) return;
    if (single) go(Math.floor(target / 2), target % 2 ? 'right' : 'left');
    else go(target);
  }
  function advanceFromPage(event: MouseEvent<HTMLDivElement>) {
    if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey || busy.current || photo) return;
    const target = event.target;
    if (!(target instanceof Element) || target.closest('a,button,input,select,textarea,label,summary,[role="button"],[contenteditable="true"]')) return;
    // Selecting a passage to read or copy should never turn the page.
    const selection = window.getSelection();
    if (selection && !selection.isCollapsed) return;
    turnPage(1);
  }
  function finishTurn(sheet: PageTurn) {
    if (pendingTurn.current !== sheet) return;
    clearTimer();
    setCurrent(sheet.to);
    setSide(sheet.toSide);
    setTurn(null);
    scrollReader();
  }
  function go(next: number, nextSide: PageSide = 'left') {
    if (busy.current || next < 0 || next >= spreads.length) return;
    const fromSide = single ? side : 'left';
    const from = single ? current * 2 + Number(fromSide === 'right') : current;
    const to = single ? next * 2 + Number(nextSide === 'right') : next;
    if (from === to) return;

    if (!motionAllowed()) {
      setCurrent(next);
      setSide(nextSide);
      scrollReader();
      return;
    }

    const sheet: PageTurn = {
      from: current, to: next, fromSide, toSide: nextSide, single, forward: to > from,
    };
    busy.current=true;
    pendingTurn.current=sheet;
    setTurn(sheet);
    // The animation finishes the turn; a fallback covers interrupted animations.
    timer.current=window.setTimeout(()=>finishTurn(sheet), PAGE_TURN_MS + 100);
  }
  useEffect(()=>{
    // An orientation change may replace a one-page reader with a two-page spread.
    if(turn && turn.single !== single) finishTurn(turn);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  },[single,turn]);
  useEffect(()=>{
    if(mode!=='book')return;
    const key=(event:KeyboardEvent)=>{if(photo||event.defaultPrevented||event.altKey||event.ctrlKey||event.metaKey||['INPUT','SELECT','TEXTAREA','BUTTON','A'].includes((event.target as HTMLElement)?.tagName))return;if(event.key==='ArrowRight'||event.key==='ArrowLeft'){event.preventDefault();turnPage(event.key==='ArrowRight'?1:-1);}};
    window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key);
    // go uses the current spread and a synchronous busy guard.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  },[mode,current,photo,spreads.length,side,single]);
  function page(s:Spread,i:number,side:'left'|'right',key?:string){return <Page key={key??`${s.id}-${side}`} content={s[side]} side={side} number={i*2+(side==='left'?1:2)} total={total} final={side==='right'&&s.final}/>;}
  function turningPages(sheet: PageTurn) {
    const forward=sheet.forward;
    const oldSpread=staticSpreads[sheet.from];
    const newSpread=staticSpreads[sheet.to];
    return <div className="turn-layers" aria-hidden="true" ref={node=>{if(node)node.setAttribute('inert','');}}>
      <div className="base-pages">
        {sheet.single
          ? page(newSpread,sheet.to,sheet.toSide)
          : <>
              {page(forward?oldSpread:newSpread,forward?sheet.from:sheet.to,'left')}
              {page(forward?newSpread:oldSpread,forward?sheet.to:sheet.from,'right')}
            </>}
      </div>
      <div
        className={`flip ${sheet.single?'single ':''}${forward?'fwd':'back'}`}
        onAnimationEnd={event=>{
          if (event.target === event.currentTarget && event.animationName.startsWith('ea-page-turn-')) finishTurn(sheet);
        }}
      >
        <div className="flip-face">
          {page(oldSpread,sheet.from,sheet.single?sheet.fromSide:(forward?'right':'left'))}
        </div>
        <div className={`flip-face reverse${sheet.single?' paper-back':''}`}>
          {!sheet.single && page(newSpread,sheet.to,forward?'left':'right')}
        </div>
      </div>
    </div>;
  }
  return <div className="ea-storybook">
    {mode==='cover'?<section className={`cover-stage${opening?' opening':''}`}><div className="cover-copy"><h1>Coaching for<br/><em>Classes 1–10</em></h1><p>Explore subjects and student work by class.</p><div className="cover-actions"><button type="button" ref={openButton} className="primary" disabled={opening} onClick={openBook}>Open the book</button><button type="button" className="secondary" disabled={opening} onClick={()=>{setMode('plain');scrollReader();}}>Read as webpage</button></div></div><div className="cover-art"><div className="cover-shadow" aria-hidden="true"/><button ref={coverButton} type="button" className="closed-book" disabled={opening} aria-label="Open the book" onClick={openBook}><CoverArt/></button></div></section>:<section className={`reader${mode==='plain'?' plain':''}`} ref={reader} aria-label="Interactive academy prospectus"><div className="reader-top"><div><h1 tabIndex={-1} ref={chapterTitle}>Coaching Prospectus</h1><small aria-live="polite">{mode==='plain'?'Reading view':active.title}</small></div><div className="chapter-select"><label htmlFor="ea-chapter-select">Jump to chapter</label><select id="ea-chapter-select" disabled={!!turn||closing} value={mode==='plain'?'':active.id} onChange={e=>jump(e.target.value)}>{mode==='plain'&&<option value="">Choose a chapter</option>}{spreads.map((s,i)=><option key={s.id} value={s.id}>{String(i+1).padStart(2,'0')} · {s.title}</option>)}</select></div><button type="button" className="secondary" disabled={!!turn||closing} onClick={()=>{setMode(mode==='plain'?'book':'plain');scrollReader();}}>{mode==='plain'?'Read as book':'Read as webpage'}</button><button type="button" className="secondary" disabled={!!turn||closing} onClick={()=>closeBook()}>Close book ×</button></div>
    {mode==='plain'?<div>{spreads.map((s,i)=><section className="book-shell" id={s.id} key={s.id} style={{scrollMarginTop:95}}><div className="spread">{page(s,i,'left')}{page(s,i,'right')}</div></section>)}</div>:<>
      <div className={`book-shell${turn?' is-turning':''}${closing?' is-closing':''}`}>
        <div
          className={`spread${single?' single-page':''}${turn?` turning ${turn.forward?'forward':'backward'}`:closing?'':' tap-to-advance'}`}
          id={active.id}
          aria-busy={!!turn||closing}
          style={{'--ea-turn-duration':`${PAGE_TURN_MS}ms`} as CSSProperties}
          onClick={advanceFromPage}
        >
          {turn ? turningPages(turn) : single ? page(active,current,side) : <>{page(active,current,'left')}{page(active,current,'right')}</>}
        </div>
        <NotebookBinding />
      </div><div className="footer-controls"><button type="button" className="secondary" disabled={!!turn||closing||position===0} onClick={()=>turnPage(-1)}>← Previous</button><div className="middle"><span aria-live="polite">{single ? 'Page' : 'Spread'} {position+1} of {length}</span><div className="progress" aria-hidden="true"><i style={{width:`${(position+1)/length*100}%`}}/></div></div><button type="button" className="primary" disabled={!!turn||closing} onClick={()=>turnPage(1)}>{position===length-1?'Close notebook':'Next page →'}</button></div></>}
    <p className="reader-note">{mode==='plain'?'Choose a chapter above. Tap a photo to enlarge it.':position===length-1?'Tap the final page to close the notebook.':'Tap a page or use the arrows to continue. Tap photos to enlarge them.'}</p></section>}
    <dialog className="lightbox" ref={dialog} onClose={closePhoto} onClick={e=>{if(e.target===dialog.current)dialog.current?.close();}} aria-labelledby="ea-photo-title" data-lenis-prevent>{photo&&<><div className="dialog-top"><b id="ea-photo-title">{photo.name}</b><button type="button" onClick={()=>dialog.current?.close()}>Close ×</button></div><StoryImage photo={photo}/><p>{[photo.score,photo.achievement].filter(Boolean).join(' · ')}</p></>}</dialog>
  </div>;
}
