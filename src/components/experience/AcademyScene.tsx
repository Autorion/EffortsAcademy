import { useEffect, useRef } from 'react';
import { mountScene } from './scene.js';
import './experience.css';
export default function AcademyScene({ models, compact=false }: { models: string[]; compact?: boolean }) {
 const ref=useRef<HTMLCanvasElement>(null); const key=models.join(',');
 useEffect(()=>{if(ref.current) return mountScene(ref.current,key.split(','));},[key]);
 return <div className={`ea-x-scene ${compact?'ea-x-scene-small':''}`} aria-hidden="true"><canvas ref={ref}/></div>;
}
export function ModelStrip({models,title,copy}:{models:string[];title:string;copy:string}){return <section className="ea-x-strip"><div><span className="ea-x-kicker">THE EFFORTS EXPERIENCE</span><h2>{title}</h2><p>{copy}</p></div><AcademyScene models={models} compact/></section>}
