// Small, dependency-free polygon renderer. Models are decorative, not downloaded assets.
const blue='#286bd5',navy='#173d88',gold='#e5ae3d',cream='#fff1cf',light='#79b9f1',white='#f8fbff';
const ry=([x,y,z],a)=>[x*Math.cos(a)+z*Math.sin(a),y,-x*Math.sin(a)+z*Math.cos(a)];
const rx=([x,y,z],a)=>[x,y*Math.cos(a)-z*Math.sin(a),y*Math.sin(a)+z*Math.cos(a)];
const rz=([x,y,z],a)=>[x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a),z];
const add=(p,q)=>p.map((x,i)=>x+q[i]); const sub=(p,q)=>p.map((x,i)=>x-q[i]);
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const unit=a=>{const n=Math.hypot(...a)||1;return a.map(x=>x/n)};
function mesh(kind){const faces=[];const poly=(p,c)=>faces.push({p,c});
function box(x,y,z,w,h,d,c,tilt=0){const p=[[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]].map(([a,b,k])=>add(rz([a*w/2,b*h/2,k*d/2],tilt),[x,y,z]));for(const f of [[0,3,2,1],[4,5,6,7],[0,4,7,3],[1,2,6,5],[0,1,5,4],[3,7,6,2]])poly(f.map(i=>p[i]),c)}
function lathe(profile,c,axis='y',offset=[0,0,0]){const n=24;const point=(r,y,i)=>{let a=i*2*Math.PI/n,p=[r*Math.cos(a),y,r*Math.sin(a)];return add(axis==='z'?rx(p,Math.PI/2):p,offset)};for(let j=0;j<profile.length-1;j++)for(let i=0;i<n;i++){const [r,y]=profile[j], [s,t]=profile[j+1];poly([point(r,y,i),point(s,t,i),point(s,t,i+1),point(r,y,i+1)],typeof c==='function'?c(j,i):c)}}
function ball(x,y,z,r,c){lathe(Array.from({length:13},(_,i)=>[r*Math.sin(Math.PI*i/12),r*Math.cos(Math.PI*i/12)]),c,'y',[x,y,z])}
function book(y,c){box(0,y,0,1.62,.25,1.13,cream);box(0,y+.16,0,1.78,.07,1.22,c);box(0,y-.16,0,1.78,.07,1.22,c);box(-.83,y,0,.12,.32,1.22,c);for(let i=0;i<3;i++)box(0,y-.08+i*.08,.568,1.5,.009,.015,'#c4bda9')}
function medal(){lathe([[0,-.10],[.66,-.10],[.72,-.07],[.72,.07],[.66,.1],[0,.1]],gold,'z');lathe([[0,-.12],[.48,-.12],[.48,.12],[0,.12]],'#f7d67a','z');box(-.24,.83,-.04,.24,.95,.08,blue,-.38);box(.24,.83,-.04,.24,.95,.08,navy,.38);for(let i=0;i<5;i++){const a=i*2*Math.PI/5;box(Math.sin(a)*.19,Math.cos(a)*.19,.15,.16,.34,.045,navy,-a)}}
switch(kind){
case 'globe': ball(0,.25,0,.79,(j,i)=> ((j>=3&&j<=8&&((i+j*2)%11<4))||(j>7&&i>12&&i<17))?'#63b699':blue);lathe([[0,-.83],[.55,-.83],[.55,-.71],[.13,-.61],[.13,-.48]],gold);break;
case 'bulb':ball(0,.25,0,.66,(j)=>j<7?'#fbd76e':gold);lathe([[.31,-.16],[.25,-.49],[.25,-.66],[.19,-.76],[0,-.78]],navy);for(let i=0;i<3;i++)lathe([[.26,-.38-i*.10],[.29,-.40-i*.10],[.26,-.44-i*.10]],gold);break;
case 'clipboard':box(0,0,0,1.37,1.82,.22,blue);box(0,-.02,.13,1.15,1.57,.07,white);box(0,.78,.19,.61,.28,.14,gold);for(let i=0;i<3;i++){let y=.42-i*.44;box(-.37,y,.19,.18,.18,.035,'#83cdb0');box(-.36,y,.22,.07,.22,.035,'#197a59',-.6);box(.14,y,.19,.48,.047,.035,light)}break;
case 'cap':lathe([[0,-.48],[.55,-.48],[.55,.06],[0,.06]],navy);box(0,.16,0,1.94,.11,1.94,blue);box(.86,-.07,.75,.055,.49,.055,gold);box(.86,-.38,.75,.14,.25,.14,gold);break;
case 'pin':lathe([[0,-.92],[.18,-.62],[.42,-.25],[.59,.10],[.64,.40],[.56,.65],[.39,.79],[0,.84]],'#d95847');lathe([[0,-.08],[.23,-.08],[.23,.08],[0,.08]],white,'z',[0,.39,.59]);break;
case 'compass':lathe([[0,-.19],[.82,-.19],[.87,-.1],[.87,.10],[.78,.19],[0,.19]],gold,'z');lathe([[0,-.20],[.72,-.20],[.72,.20],[0,.20]],navy,'z');poly([[0,.67,.23],[-.20,0,.23],[0,-.62,.23],[.20,0,.23]],white);poly([[0,.67,.24],[-.20,0,.24],[.20,0,.24]],'#d95847');ball(0,0,.24,.09,gold);break;
case 'trophy':lathe([[0,-.83],[.55,-.83],[.55,-.65],[.19,-.60],[.17,-.23],[.37,-.12],[.62,.25],[.73,.76],[.65,.76],[.50,.29],[.24,-.03],[0,-.06]],gold);for(const side of [-1,1]){box(side*.68,.40,0,.43,.10,.14,gold);box(side*.86,.20,0,.10,.39,.14,gold);box(side*.66,.03,0,.43,.10,.14,gold)}break;
case 'frame':box(0,0,0,1.65,1.35,.19,navy);box(0,.04,.12,1.42,1.08,.07,light);ball(.37,.30,.18,.13,gold);poly([[-.68,-.41,.18],[-.18,.25,.18],[.18,-.41,.18]],blue);poly([[-.12,-.41,.19],[.33,.10,.19],[.69,-.41,.19]],'#6db4a5');break;
case 'books':book(-.45,navy);book(-.04,blue);book(.37,gold);break;
case 'certificate':box(0,0,0,1.64,1.25,.12,cream);for(let i=0;i<4;i++)box(-.08,.33-i*.20,.08,1.06-i*.12,.045,.025,blue);lathe([[0,-.06],[.24,-.06],[.24,.06],[0,.06]],gold,'z',[.49,-.38,.11]);break;
case 'medal':medal();break;
default:book(0,blue);
}return faces;}
export function mountScene(canvas,models){const ctx=canvas.getContext('2d');if(!ctx)return ()=>{};const shapes=models.map(mesh);let frame=0,visible=false,disposed=false,w=1,h=1,t=0,last=0;const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
function render(){ctx.clearRect(0,0,w,h);const scale=Math.min(w/(models.length===1?3.1:5.7),h/3.0);const lightDir=unit([-1,1,1]);shapes.forEach((faces,i)=>{const cx=w*(shapes.length===1?.5:i===0?.27:.73),cy=h*.48+Math.sin(t+i)*scale*.07;const gradient=ctx.createRadialGradient(cx,cy+scale*1.07,0,cx,cy+scale*1.07,scale*.9);gradient.addColorStop(0,'#1d407938');gradient.addColorStop(1,'#1d407900');ctx.save();ctx.translate(cx,cy+scale*1.07);ctx.scale(1,.24);ctx.translate(-cx,-cy-scale*1.07);ctx.fillStyle=gradient;ctx.fillRect(cx-scale,cy,scale*2,scale*2.1);ctx.restore();const a = models[i] === 'globe'
  ? -.35 - t * Math.PI / 8
  : -.35 + Math.sin(t*.65+i*.9)*.45;
const pp=faces.map(f=>{const p=f.p.map(v=>rx(ry(v,a),.20));const n=unit(cross(sub(p[1],p[0]),sub(p[2],p[0])));return {p,c:f.c,z:p.reduce((s,v)=>s+v[2],0)/p.length,k:.68+.43*Math.abs(n.reduce((s,x,j)=>s+x*lightDir[j],0))}}).sort((a,b)=>a.z-b.z);for(const f of pp){ctx.beginPath();f.p.forEach(([x,y,z],j)=>{const q=6/(6-z);ctx[j?'lineTo':'moveTo'](cx+x*scale*q,cy-y*scale*q)});ctx.closePath();const color=f.c.slice(1).match(/../g).map(x=>Math.min(255,Math.round(parseInt(x,16)*f.k)));ctx.fillStyle=`rgb(${color.join(',')})`;ctx.fill();ctx.strokeStyle=ctx.fillStyle;ctx.lineWidth=.55;ctx.stroke()}})}
function resize(){const b=canvas.getBoundingClientRect(),d=Math.min(window.devicePixelRatio||1,1.75);w=Math.max(1,b.width);h=Math.max(1,b.height);canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);ctx.setTransform(d,0,0,d,0,0);render()}
function active(){return visible&&!document.hidden&&!reduced.matches&&!disposed}function tick(now){frame=0;if(!active())return;if(!last||now-last>=30){t+=Math.min(now-(last||now),70)/1000;last=now;render()}frame=requestAnimationFrame(tick)}function sync(){cancelAnimationFrame(frame);frame=0;last=0;if(active())frame=requestAnimationFrame(tick);else render()}
const ro=new ResizeObserver(resize);ro.observe(canvas);const io=new IntersectionObserver(e=>{visible=e[0].isIntersecting;sync()});io.observe(canvas);reduced.addEventListener('change',sync);document.addEventListener('visibilitychange',sync);resize();return ()=>{disposed=true;cancelAnimationFrame(frame);ro.disconnect();io.disconnect();reduced.removeEventListener('change',sync);document.removeEventListener('visibilitychange',sync)};}
