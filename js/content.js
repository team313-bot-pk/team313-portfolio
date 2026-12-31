// Add your projects here. They appear under "Selected work".
// Example: {title:'My Shop', text:'Online store', url:'https://example.com'}
const PROJECTS=[];
for(const p of PROJECTS){const a=document.createElement('a'),h=document.createElement('h3'),t=document.createElement('p');a.className='card';a.style.setProperty('--c','#22d3ee');a.href=p.url;a.target='_blank';a.rel='noopener';h.textContent=p.title;t.textContent=p.text;const i=document.createElement('em');i.textContent=p.icon;a.append(i,h,t);document.querySelector('#work .grid').append(a)}
