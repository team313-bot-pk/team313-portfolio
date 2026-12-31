// Browser-only demos. Nothing is sent anywhere.
(()=>{
let n=0;document.querySelector('#sales button').onclick=()=>{document.querySelector('#sales output').textContent=++n+(n>1?' activations today':' activation today')};
const log=document.querySelector('#chat .log'),say=(t,me)=>{const d=document.createElement('div');d.textContent=t;if(me)d.className='me';log.append(d);log.scrollTop=log.scrollHeight};
const reply={'.menu':()=>'TEAM 313 menu\nGroup tools\nIslamic\nUtilities\nGames','.calc 25*4':()=>'25 × 4 = 100','.flip':()=>Math.random()<.5?'Heads':'Tails','.dice':()=>'You rolled '+(1+Math.floor(Math.random()*6))};
say('Tap a command to try it.');
document.querySelectorAll('.cmds button').forEach(b=>b.onclick=()=>{const c=b.textContent;say(c,true);setTimeout(()=>say(reply[c]()),350)});})();
