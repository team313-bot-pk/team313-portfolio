let W,H;

const $=i=>document.getElementById(i),all=q=>document.querySelectorAll(q),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(!still&&'IntersectionObserver'in window){document.body.classList.add('js');const o=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){const t=x.target;t.classList.add('in');o.unobserve(t);setTimeout(()=>t.classList.remove('r','in'),800)}}));all('.r').forEach(el=>o.observe(el))}
const roles=['Web Developer','App Developer','IT Expert','WhatsApp Bot Builder'];let r=0,n=0,d=1;
function type(){const w=roles[r];n+=d;$('type').textContent=w.slice(0,n);let t=d>0?90:40;if(n===w.length){d=-1;t=1400}else if(!n){d=1;r=(r+1)%4}setTimeout(type,t)}
if(!still)type();
all('.card').forEach(c=>{c.onpointermove=e=>{const b=c.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top;c.style.setProperty('--x',x+'px');c.style.setProperty('--y',y+'px');if(!still)c.style.transform=`perspective(700px) rotateY(${(x/b.width-.5)*10}deg) rotateX(${(.5-y/b.height)*10}deg)`};c.onpointerleave=()=>c.style.transform=''});
addEventListener('scroll',()=>$('bar').style.transform=`scaleX(${scrollY/(document.documentElement.scrollHeight-innerHeight||1)})`);
const c=$('net'),g=c.getContext('2d'),m={x:-999,y:-999};let p=[];
function size(){const q=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;c.width=W*q;c.height=H*q;g.setTransform(q,0,0,q,0,0);p=Array.from({length:Math.min(80,innerWidth/14|0)},()=>({x:Math.random()*W,y:Math.random()*H,u:Math.random()-.5,v:Math.random()-.5}))}
addEventListener('resize',size);addEventListener('pointermove',e=>{m.x=e.clientX;m.y=e.clientY});size();
function draw(){g.clearRect(0,0,W,H);p.forEach((a,i)=>{a.x=(a.x+a.u+W)%W;a.y=(a.y+a.v+H)%H;g.fillStyle='#8be9ff';g.fillRect(a.x,a.y,2,2);p.slice(i+1).concat(m).forEach(b=>{const q=Math.hypot(a.x-b.x,a.y-b.y);if(q<120){g.strokeStyle=`rgba(139,92,246,${1-q/120})`;g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.stroke()}})});if(!still)requestAnimationFrame(draw)}
draw();
