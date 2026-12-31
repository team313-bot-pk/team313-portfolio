

// 3D globe: drag to spin, sleeps when off screen
(()=>{const v=$('globe'),x=v.getContext('2d'),q=Math.min(devicePixelRatio||1,2),S=318;v.width=v.height=S*q;x.scale(q,q);
const pts=Array.from({length:220},(_,i)=>{const y=1-2*(i+.5)/220,r=Math.sqrt(1-y*y),t=i*2.39996;return[Math.cos(t)*r,y,Math.sin(t)*r]});
let ang=0,vel=.004,last=null,seen=true,id=0;
function frame(){id=0;x.clearRect(0,0,S,S);ang+=vel;vel+=(.004-vel)*.03;const co=Math.cos(ang),si=Math.sin(ang);
for(const[a,b,c]of pts){const X=a*co-c*si,Z=a*si+c*co,k=3/(3-Z);x.globalAlpha=.15+(Z+1)*.4;x.fillStyle=Z>0?'#22d3ee':'#8b5cf6';x.beginPath();x.arc(S/2+X*105*k,S/2+b*105*k,1.3*k,0,7);x.fill()}run()}
function run(){if(!id&&seen&&!still)id=requestAnimationFrame(frame)}
v.onpointerdown=e=>last=e.clientX;v.onpointermove=e=>{if(last!==null){vel=(e.clientX-last)*.008;last=e.clientX}};
v.onpointerup=v.onpointercancel=v.onpointerleave=()=>last=null;
new IntersectionObserver(e=>{seen=e[0].isIntersecting;run()}).observe(v);frame()})();

// Robot guide: idle, think, point, party
const pal=$('pal'),panel=$('panel'),bot=$('bot');let timer;
const state=(s,ms)=>{clearTimeout(timer);pal.className=s;if(ms)timer=setTimeout(()=>pal.className='',ms)};
const open=o=>{panel.hidden=!o;bot.setAttribute('aria-expanded',o)};
bot.onclick=()=>{open(panel.hidden);state('point',900)};
const lines={services:'Web apps, mobile apps, WhatsApp bots and IT support.',work:'Here are the projects. Tap GitHub for the code.',ai:'Tap a command in the demo chat.',contact:'WhatsApp is the easiest way. Tap the green card.'};
panel.querySelectorAll('button').forEach(b=>b.onclick=()=>{const k=b.dataset.go;state('think');$('say').textContent='Let me show you…';
setTimeout(()=>{const t=$(k);t.scrollIntoView({behavior:still?'auto':'smooth'});t.classList.add('lit');setTimeout(()=>t.classList.remove('lit'),2500);$('say').textContent=lines[k];state('point',2500)},500)});
addEventListener('keydown',e=>{if(e.key==='Escape')open(false)});
addEventListener('pointerdown',e=>{if(!pal.contains(e.target))open(false)});
all('#contact a').forEach(a=>a.addEventListener('click',()=>state('party',1300)));
const follow=e=>{if(still)return;const r=bot.getBoundingClientRect(),f=v=>Math.max(-1,Math.min(1,v/160)),X=f(e.clientX-r.x-r.width/2),Y=f(e.clientY-r.y-r.height/3);$('eyes').style.transform=`translate(${X*7}px,${Y*5}px)`;$('head').style.transform=`rotate(${X*8}deg)`};
addEventListener('pointermove',follow);addEventListener('pointerdown',follow);

// Dock highlight
const spy=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting)all('#dock a').forEach(a=>a.classList.toggle('on',a.hash==='#'+x.target.id))}),{rootMargin:'-45% 0px -50%'});
['home','services','work','contact'].forEach(i=>spy.observe($(i)));
