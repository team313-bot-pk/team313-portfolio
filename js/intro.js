// Robot welcome act: blink, jump, run, wave, giggle. Replays from the robot menu.
(()=>{const pal=document.getElementById('pal'),bot=document.getElementById('bot'),q=s=>pal.querySelector(s);
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const quip=document.createElement('p');quip.id='quip';quip.hidden=true;quip.setAttribute('role','status');pal.append(quip);
const legs=[...pal.querySelectorAll('rect[y="190"]')];let anims=[],run=0;
const go=(el,frames,o)=>{const a=el.animate(frames,typeof o==='number'?{duration:o,easing:'ease-in-out',fill:'forwards'}:o);anims.push(a);return a.finished};
const T=(...v)=>v.map(transform=>({transform}));
const say=t=>{quip.textContent=t;quip.hidden=!t};
const blink=()=>Promise.all([...pal.querySelectorAll('.eye')].map(e=>go(e,T('scaleY(1)','scaleY(.05)','scaleY(1)','scaleY(.05)','scaleY(1)'),{duration:520})));
const hop=h=>go(bot,T('translateY(0) scale(1)','translateY(5px) scale(1.12,.86)',`translateY(-${h}px) scale(.93,1.09)`,'translateY(0) scale(1.1,.9)','translateY(0) scale(1)'),700);
const dash=async(from,to,lean)=>{const step={duration:200,iterations:5,direction:'alternate'};
  const moving=legs.map((l,i)=>go(l,T('translateY(0)','translateY(-14px)'),{...step,delay:i*100}));
  go(bot,T('rotate(0)',`rotate(${lean}deg)`,`rotate(${lean}deg)`,'rotate(0)'),1000);
  await Promise.all([go(pal,T(`translateX(${from}px)`,`translateX(${to}px)`),1000),...moving])};
function stop(){run++;anims.forEach(a=>a.cancel());anims=[];say('')}
async function act(){stop();if(calm){say('Welcome! Tap me for a tour.');setTimeout(()=>say(''),3500);return}
  const me=run,far=-Math.min(170,innerWidth*.45);
  const steps=[()=>{say('Oh! A visitor!');return blink()},()=>hop(46),()=>{say('Catch me if you can!');return dash(0,far,-12)},
    ()=>{say('Hiii! 👋');return Promise.all([go(q('#arm'),T('rotate(0)','rotate(-140deg)','rotate(-95deg)','rotate(-145deg)','rotate(-95deg)','rotate(0)'),1600),go(q('#arm2'),T('rotate(0)','rotate(140deg)','rotate(95deg)','rotate(145deg)','rotate(95deg)','rotate(0)'),1600),hop(18)])},
    ()=>{say('Oops… dizzy! 😵');return go(q('#head'),T('rotate(0)','rotate(22deg)','rotate(-22deg)','rotate(14deg)','rotate(-8deg)','rotate(0)'),1100)},
    ()=>{say('Heading back!');return dash(far,0,12)},()=>{say('Welcome! Tap me for a tour. 💙');return blink()}];
  try{for(const s of steps){await s();if(me!==run)return}}catch(e){return}
  setTimeout(()=>{if(me===run)stop()},2500)}
bot.addEventListener('click',stop);
const b=document.createElement('button');b.type='button';b.textContent='Do your trick again';b.onclick=()=>{document.getElementById('panel').hidden=true;bot.setAttribute('aria-expanded','false');act()};
document.getElementById('panel').append(b);
setTimeout(()=>{if(document.getElementById('panel').hidden&&!document.hidden)act()},1700)})();
