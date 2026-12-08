// Procedural 3D geometry from the approved World of Learning preview.
// Canvas 2D projects real polygon coordinates; no network or WebGL required.
export function mountLearningWorld(c) {
 const ctx=c.getContext('2d');
 if(!ctx) return null;
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
 let paused=reduced.matches, angle=-.55, drag=false,last=0,frame=0,t0=0, visible=true,disposed=false;
 let W=600,H=470,D=1,meshes=[];
 const P={navy:'#153869',blue:'#2465c0',light:'#78a5e2',gold:'#e7b94f',cream:'#fff2d2',paper:'#f9f5e8',white:'#f2f6ff',dark:'#102745'};
const v=(x,y,z)=>[x,y,z], add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],norm=a=>{let m=Math.hypot(...a)||1;return a.map(x=>x/m)};function ry(p,a){return [p[0]*Math.cos(a)+p[2]*Math.sin(a),p[1],-p[0]*Math.sin(a)+p[2]*Math.cos(a)]}
function rz(p,a){return [p[0]*Math.cos(a)-p[1]*Math.sin(a),p[0]*Math.sin(a)+p[1]*Math.cos(a),p[2]]}
function rx(p,a){return [p[0],p[1]*Math.cos(a)-p[2]*Math.sin(a),p[1]*Math.sin(a)+p[2]*Math.cos(a)]}
function poly(points,color,group='main'){meshes.push({points,color,group})}
function box(x,y,z,w,h,d,color,rot=0,group='main'){let pts=[[-w/2,-h/2,-d/2],[w/2,-h/2,-d/2],[w/2,h/2,-d/2],[-w/2,h/2,-d/2],[-w/2,-h/2,d/2],[w/2,-h/2,d/2],[w/2,h/2,d/2],[-w/2,h/2,d/2]].map(p=>add(ry(p,rot),[x,y,z]));[[0,3,2,1],[4,5,6,7],[0,4,7,3],[1,2,6,5],[0,1,5,4],[3,7,6,2]].forEach(f=>poly(f.map(i=>pts[i]),color,group))}
function sphere(x,y,z,r,col,group='main'){const n=18,m=10;let p=(i,j)=>[x+r*Math.sin(i*Math.PI/m)*Math.cos(j*2*Math.PI/n),y+r*Math.cos(i*Math.PI/m),z+r*Math.sin(i*Math.PI/m)*Math.sin(j*2*Math.PI/n)];for(let i=0;i<m;i++)for(let j=0;j<n;j++)poly([p(i,j),p(i+1,j),p(i+1,j+1),p(i,j+1)],col,group)}
function torus(x,y,z,R,r,col,tilt=.0,group='main'){let n=44,m=7,p=(i,j)=>{let a=i*2*Math.PI/n,b=j*2*Math.PI/m;return add(rz([ (R+r*Math.cos(b))*Math.cos(a),r*Math.sin(b),(R+r*Math.cos(b))*Math.sin(a)],tilt),[x,y,z])};for(let i=0;i<n;i++)for(let j=0;j<m;j++)poly([p(i,j),p(i+1,j),p(i+1,j+1),p(i,j+1)],col,group)}
function book(x,y,z,w,d,h,col,rot){box(x,y,z,w-0.13,h*.69,d-.08,P.paper,rot);box(x,y-h*.43,z,w,.07,d,col,rot);box(x,y+h*.43,z,w,.07,d,col,rot);let q=ry([-w/2+.055,0,0],rot);box(x+q[0],y,z+q[2],.11,h,d,col,rot);for(let i=0;i<3;i++){let q=ry([0,0,d/2-.035],rot);box(x+q[0],y-h*.21+i*h*.20,z+q[2],w-.19,.008,.01,'#c7bfa8',rot)}}
function star(x,y,z,r,col,group){let a=[],b=[];for(let i=0;i<10;i++){let q=i*Math.PI/5+Math.PI/2,rr=i%2?r*.45:r;a.push([x+rr*Math.cos(q),y+rr*Math.sin(q),z-.07]);b.push([x+rr*Math.cos(q),y+rr*Math.sin(q),z+.07])}for(let i=0;i<10;i++){let j=(i+1)%10;poly([a[i],a[j],b[j],b[i]],col,group);poly([[x,y,z+.07],b[i],b[j]],col,group);poly([[x,y,z-.07],a[j],a[i]],col,group)}}
function openBook(){for(const side of [-1,1]){let w=1.52,d=1.92;const pt=(u,z,y)=>[side*u,-.30+u*.24+y,z];poly([pt(0,-d/2,-.13),pt(w,-d/2,-.13),pt(w,d/2,-.13),pt(0,d/2,-.13)],P.blue);poly([pt(0,-d/2,.10),pt(w-.05,-d/2,.10),pt(w-.05,d/2,.10),pt(0,d/2,.10)],P.paper);for(let z of [-d/2,d/2])poly([pt(0,z,-.10),pt(w,z,-.10),pt(w,z,.10),pt(0,z,.10)],'#d8cba7');poly([pt(w,-d/2,-.10),pt(w,d/2,-.10),pt(w,d/2,.10),pt(w,-d/2,.10)],'#d8cba7');for(let i=0;i<6;i++){let z=-.68+i*.23;poly([pt(.20,z,.112),pt(1.24-(i%3)*.13,z,.112),pt(1.24-(i%3)*.13,z+.035,.112),pt(.20,z+.035,.112)],'#aebdd2')} }box(0,-.36,0,.12,.16,1.97,P.navy)}
openBook();box(-1.02,1.0,.08,.56,.56,.56,P.blue,.45,'float');box(.88,1.37,-.23,.61,.61,.61,P.gold,-.28,'float');sphere(-.15,1.65,.14,.28,P.light,'float');star(1.57,.57,.45,.40,P.gold,'float');star(-1.62,.40,-.35,.27,P.gold,'float');torus(0,.76,0,1.86,.027,P.gold,.34,'orbit');book(.12,-1.12,0,2.12,1.35,.30,P.navy,.08)
function shade(hex,k){let a=hex.match(/\w\w/g).map(x=>parseInt(x,16));return 'rgb('+a.map(x=>Math.max(0,Math.min(255,Math.round(x*k)))).join(',')+')'}
function resize(){let b=c.getBoundingClientRect();D=Math.min(devicePixelRatio||1,2);W=Math.max(1,b.width);H=Math.max(1,b.height);c.width=Math.round(W*D);c.height=Math.round(H*D);ctx.setTransform(D,0,0,D,0,0);draw(performance.now())}
function draw(now){ctx.clearRect(0,0,W,H);let scale=Math.min(W/5.15,H/4.95),cx=W*.50,cy=H*.52;const bob=paused?0:Math.sin(now*.0015)*.08;const a=angle;const cam=p=>rx(ry(p,a),.26);const project=p=>{let q=7/(7-p[2]);return [cx+p[0]*scale*q,cy-p[1]*scale*q]};let shadow=ctx.createRadialGradient(cx,cy+scale*1.65,3,cx,cy+scale*1.65,scale*1.65);shadow.addColorStop(0,'#27477335');shadow.addColorStop(1,'#00000000');ctx.save();ctx.translate(cx,cy+scale*1.65);ctx.scale(1,.26);ctx.translate(-cx,-cy-scale*1.65);ctx.fillStyle=shadow;ctx.fillRect(cx-scale*2,cy-scale*.4,scale*4,scale*4);ctx.restore();const light=norm([-0.55,.88,1]);const faces=meshes.map(m=>{let pp=m.points.map(p=>cam(add(p,[0,bob+(m.group==='float'&&!paused?Math.sin(now*.002+p[0])*.07:0),0])));let n=norm(cross(sub(pp[1],pp[0]),sub(pp[2],pp[0])));let z=pp.reduce((s,p)=>s+p[2],0)/pp.length;let k=.69+.40*Math.max(0,dot(n,light));return {pp,z,k,color:m.color}}).sort((a,b)=>a.z-b.z);for(let f of faces){let p=f.pp.map(project);ctx.beginPath();ctx.moveTo(...p[0]);for(let i=1;i<p.length;i++)ctx.lineTo(...p[i]);ctx.closePath();ctx.fillStyle=shade(f.color,f.k);ctx.fill();ctx.strokeStyle=ctx.fillStyle;ctx.lineWidth=.5;ctx.stroke()}}

 function stop(){if(frame) cancelAnimationFrame(frame);frame=0;t0=0;}
 function active(){return !disposed&&visible&&!document.hidden&&!paused;}
 function tick(now){frame=0;if(!active())return;if(!drag)angle+=Math.min(now-(t0||now),40)*.00032;t0=now;draw(now);frame=requestAnimationFrame(tick);}
 function start(){if(active()&&!frame){t0=0;frame=requestAnimationFrame(tick);}}
 function sync(){stop();if(!disposed&&!document.hidden&&visible){draw(performance.now());start();}}
 const ro=new ResizeObserver(()=>{if(!disposed)resize();});ro.observe(c);
 const io=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync();},{threshold:0});io.observe(c);
 const down=e=>{if(e.pointerType==='touch'||e.button!==0)return;drag=true;last=e.clientX;c.setPointerCapture(e.pointerId);};
 const move=e=>{if(!drag)return;angle+=(e.clientX-last)*.012;last=e.clientX;draw(performance.now());};
 const up=()=>{drag=false;};
 const media=()=>{paused=reduced.matches;sync();};
 c.addEventListener('pointerdown',down);c.addEventListener('pointermove',move);
 for(const ev of ['pointerup','pointercancel','lostpointercapture'])c.addEventListener(ev,up);
 reduced.addEventListener('change',media);document.addEventListener('visibilitychange',sync);
 resize();start();
 return {setPaused(value){paused=value;sync();},rotate(delta){angle+=delta;draw(performance.now());},reset(){angle=-.55;draw(performance.now());},dispose(){disposed=true;stop();ro.disconnect();io.disconnect();reduced.removeEventListener('change',media);document.removeEventListener('visibilitychange',sync);c.removeEventListener('pointerdown',down);c.removeEventListener('pointermove',move);for(const ev of ['pointerup','pointercancel','lostpointercapture'])c.removeEventListener(ev,up);}};
}
