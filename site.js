const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const I={
lock:'<rect x="14" y="28" width="36" height="28" rx="4"/><path d="M20 28v-8a12 12 0 0 1 24 0v8"/><circle cx="32" cy="40" r="4"/><path d="M32 44v6"/>',
needle:'<path d="M50 8L18 46l-4 10 9-6L52 11z"/><path d="M44 16c12 8 8 22-4 20s-14 10-2 14 14 6 18 2"/>',
plane:'<path d="M32 6c4 4 4 12 4 18l22 12v6l-22-6-1 12 7 5v4l-10-3-10 3v-4l7-5-1-12-22 6v-6l22-12c0-6 0-14 4-18z"/>',
pot:'<path d="M12 28h40v18a8 8 0 0 1-8 8H20a8 8 0 0 1-8-8z"/><path d="M8 28h48M6 36h6M52 36h6M24 20c-4-5 4-7 0-12M34 20c-4-5 4-7 0-12M44 20c-4-5 4-7 0-12"/><path d="M20 40c6 7 18 7 24 0"/>',
gear:'<circle cx="32" cy="32" r="15"/><circle cx="32" cy="32" r="5"/><path d="M32 6v11M32 47v11M6 32h11M47 32h11M14 14l8 8M42 42l8 8M50 14l-8 8M22 42l-8 8"/>',
candle:'<path d="M24 28h16v28H24zM16 56h32"/><path d="M32 28v-5M32 22c-8-6 0-11 0-17 0 6 8 11 0 17z"/><path d="M24 36c4 0 3 6 5 6"/>',
compass:'<circle cx="32" cy="32" r="25"/><path d="M42 22l-6 14-14 6 6-14z"/><path d="M32 7v5M32 52v5M7 32h5M52 32h5"/>',
daisy:'<circle cx="32" cy="26" r="6"/><path d="M32 20c-6-12 6-12 0 0M32 32c-6 12 6 12 0 0M26 26c-12-6-12 6 0 0M38 26c12-6 12 6 0 0M28 22c-13-4-5-12 0 0M36 22c13-4 5-12 0 0M28 30c-13 4-5 12 0 0M36 30c13 4 5 12 0 0M32 40v18M32 52c8 0 10-4 11-8"/>',
liner:'<path d="M4 34c10-14 28-14 44-9v18c-16 5-34 5-44-9z"/><path d="M48 27l10-7v28l-10-7M28 23l8-12h8l-4 13M28 45l8 9h8l-4-10"/><circle cx="18" cy="34" r="3"/><circle cx="28" cy="34" r="3"/><circle cx="38" cy="34" r="3"/>',
bottle:'<path d="M27 6h10v12c0 5 8 6 8 14v22a4 4 0 0 1-4 4H23a4 4 0 0 1-4-4V32c0-8 8-9 8-14z"/><path d="M19 36h26v13H19zM24 42h16M27 12h10"/>',
hat:'<path d="M6 44c14 7 38 7 52 0M16 44c-1-14 2-26 8-27 4 0 5 3 8 3s4-3 8-3c6 1 9 13 8 27"/><path d="M15 37c10 5 24 5 34 0"/>',
eye:'<path d="M4 32c14-20 42-20 56 0-14 20-42 20-56 0z"/><circle cx="32" cy="32" r="10"/><path d="M32 27v10"/>',
plate:'<circle cx="32" cy="32" r="17"/><circle cx="32" cy="32" r="10"/><path d="M6 12v12c0 5 5 5 5 0V12M8.500 28v26M56 54V12c-5 4-6 14-4 22h4"/>',
glass:'<path d="M10 10h44L32 34zM32 34v20M20 56h24M18 18h28"/><circle cx="44" cy="10" r="4"/>',
egg:'<path d="M20 34c0-12 6-22 12-22s12 10 12 22a12 12 0 0 1-24 0z"/><path d="M18 44c4 8 24 8 28 0M32 50v7M24 57h16"/>'};
const ico=k=>`<svg class="ico" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[k]}</svg>`;
const pic=(p,alt='')=>`<img src="${p}" alt="${alt}" loading="lazy" onerror="this.remove()">`;
const col=m=>`--c:${m.c};--d:${m.d}`;
const store={get(k){try{return localStorage.getItem(k)}catch(e){}},set(k){try{localStorage.setItem(k,1)}catch(e){}}};
const damask=`<svg xmlns="http://www.w3.org/2000/svg" width="120" height="150" viewBox="0 0 120 150"><g fill="none" stroke="#ff8f9a" stroke-opacity=".2" stroke-width="2"><path d="M60 14c20 18 22 34 0 52-22-18-20-34 0-52zM60 30c8 9 8 16 0 24-8-8-8-15 0-24zM60 66c4 16 26 10 24 26-10 2-18-4-24-14-6 10-14 16-24 14-2-16 20-10 24-26z"/><path d="M0 89c20 18 22 34 0 52M120 89c-20 18-22 34 0 52M0 105c8 9 8 16 0 24M120 105c-8 9-8 16 0 24"/></g></svg>`;
document.documentElement.style.setProperty('--damask',`url("data:image/svg+xml,${encodeURIComponent(damask)}")`);
const M=window.MEN,G=window.GUEST,by=id=>id===G.id?G:M.find(m=>m.id===id);
/* postcards */
$('#cards').innerHTML=M.map(m=>`<article class="card" data-id="${m.id}" style="${col(m)}"><div class="in"><button class="side front" aria-label="Postcard from ${m.name}. Turn it over."><span class="art">${ico(m.i)}${pic(`img/men/${m.id}.jpg`)}<span class="cap"><small>Greetings from ${m.from}</small><b>${m.name}</b><i>${m.hook}</i></span></span></button><div class="side back" inert><div><span class="stamp">${ico(m.i)}</span><p class="say">${m.say}</p><p>${m.blurb}</p></div><button class="btn open">Open his file</button></div></div></article>`).join('');
$('#cards').onclick=e=>{const c=e.target.closest('.card');if(!c)return;if(e.target.closest('.open'))return man(c.dataset.id);const f=c.classList.toggle('flip');$('.back',c).inert=!f;$('.front',c).inert=f;if(f)$('.open',c).focus({preventScroll:true});else $('.front',c).focus({preventScroll:true})};
/* a man's page */
const MOOD={f:'😂 funny',s:'😱 scary',c:'😭 sad',h:'🔥 filthy',w:'🖤 slow burn'},dlg=$('#dlg');
function show(h){dlg.innerHTML=`<button class="x" aria-label="Close">×</button>`+h;if(!dlg.open)dlg.showModal();dlg.scrollTop=0;document.documentElement.style.overflow='hidden'}
dlg.addEventListener('close',()=>{document.documentElement.style.overflow='';document.body.classList.remove('dim')});
dlg.onclick=e=>{if(e.target===dlg||e.target.closest('.x'))dlg.close();const pl=e.target.closest('.peel .btn');if(pl){const h=pl.closest('.dhead'),o=h.classList.toggle('openup'),id=(h.querySelector('.two').getAttribute('src').match(/men\/(\w+)-2/)||[])[1];pl.setAttribute('aria-pressed',o);pl.textContent=o?window.INSIDE[id][2]||'Close him back up':window.INSIDE[id][0];pl.nextElementSibling.textContent=o?window.INSIDE[id][1]:''}const c=e.target.closest('.cloth');if(c){c.parentNode.classList.add('up');$('.peek',c.parentNode).inert=false}};
function man(id){const m=by(id),l=(window.BOT_LINKS||{})[id],last=m===G;
show(`<div style="${col(m)}"><div class="dhead"><div class="art">${ico(m.i)}${pic(`img/men/${id}.jpg`,m.name)}<img class="two" src="img/men/${id}-2.jpg?v=2" alt="" onload="this.closest('.dhead').classList.add('has')" onerror="this.closest('.dhead').querySelector('.peel').remove();this.remove()"></div><div class="peel"><button class="btn" aria-pressed="false">${window.INSIDE[id][0]}</button><p aria-live="polite"></p></div><h2 id="dname">${m.name}</h2><p>${m.job}. ${m.hook}</p></div><div class="dbody"><p>${m.blurb}</p>${l?`<p><a class="btn" href="${l}" target="_blank" rel="noopener">Play ${m.name}</a></p>`:''}
<h3>His medical file</h3><div class="file"><dl><dt>Patient</dt><dd>${m.name}, ${m.job.toLowerCase()}</dd><dt>Complaint</dt><dd>${m.cc}</dd><dt>Findings</dt><dd><ul>${m.f.map(x=>`<li>${x}</li>`).join('')}</ul></dd><dt>Below the belt</dt><dd class="sheet"><div class="peek" inert><b>${m.b}</b>${m.bt}</div><button class="cloth">Lift the sheet<br>(warm your hands first)</button></dd><dt>Treatment</dt><dd>${m.rx}</dd></dl><p class="note">${m.n}</p></div>
<h3>His ten stories</h3>${last?'<p>He gives away the whole mystery, so play the others first.</p>':''}<ol class="ints">${window.INTROS[id].map(([t,k])=>`<li>${t}<em>${MOOD[k]}</em></li>`).join('')}</ol></div></div>`)}
/* dinner */
const T=$('#table');let asked=0;
T.innerHTML=M.map((m,i)=>`<button class="plate${i>7?' near':''}" data-id="${m.id}" style="${col(m)};--lean:${i==8?-50:50}deg"><span class="flame"></span><span class="dish">${ico(m.i)}${pic(`img/plates/${m.id}.webp`)}</span><span>${m.name.replace(/^(Dr\. Miklos|Father|Captain Peregrine) /,x=>({'D':'Dr. ','F':'Father ','C':'Captain '})[x[0]]).replace(/^Father Mateo Aguilar/,'Father Mateo')}</span></button>`).join('')+`<button class="plate last" aria-label="An eleventh plate"><span class="flame"></span><span class="dish">${ico('egg')}${pic('img/plates/somers.webp')}</span><span>&nbsp;</span></button>`;
const ask=["“Please don’t ask about that one,” says the Captain.","The candles are leaning away from it. “It hears you when you ask,” says the Pilot.","Somebody’s eaten the egg. The Cook’s gone white. “Just be polite, hen.”"];
T.onclick=e=>{const p=e.target.closest('.plate');if(!p)return;const s=$('#say');if(p.dataset.id)return man(p.dataset.id);
if(asked<3&&!store.get('wywh-sat')){s.textContent=ask[asked++];if(asked==3){s.innerHTML+='<br><button class="btn" id="sit">Sit down next to it</button>';$('#sit').onclick=sit}}else sit()};
function sit(){document.body.classList.add('dim');$('#say').textContent='“Good evening,” says somebody.';store.set('wywh-sat');setTimeout(()=>{$('.plate.last span:last-child').textContent='Mr. Somers';man('somers')},calm?200:2300)}
if(store.get('wywh-sat'))$('.plate.last span:last-child').textContent='Mr. Somers';
/* deck plan */
$('#ship').innerHTML=`<div class="dome" aria-hidden="true"></div><div class="hull">`+window.DECKS.map(([n,r])=>`<div class="deck"><h3>${n}</h3>${r.map(x=>`<button class="room${r.length==1?' only':''}" data-r="${x[0]}"><span class="win">${ico(x[2])}${pic(`img/rooms/${x[0]}.jpg`)}</span><b>${x[1]}</b></button>`).join('')}</div>`).join('')+'</div><div class="jets" aria-hidden="true"><i></i><i></i><i></i></div>';
$('#ship').onclick=e=>{const b=e.target.closest('.room');if(!b)return;const x=window.DECKS.flatMap(d=>d[1]).find(r=>r[0]===b.dataset.r);show(`<div class="rpic">${ico(x[2])}${pic(`img/rooms/${x[0]}.jpg`,x[1])}</div><div class="dbody"><h2 id="dname" style="color:#8e1428;font-size:2.1rem">${x[1]}</h2><p>${x[3]}</p><p class="tip">${x[4]}</p></div>`)};
$('#rulelist').innerHTML=window.RULES.map(r=>`<li>${r[0]}<span>${r[1]}</span></li>`).join('');
/* moods */
const mo=$('.moods');mo.innerHTML=window.MOODS.map((m,i)=>`<button aria-pressed="false" data-i="${i}">${m[0]}</button>`).join('');
function mood(i){$$('button',mo).forEach((b,j)=>b.setAttribute('aria-pressed',i==j));$('.picks').innerHTML=window.MOODS[i][1].map(id=>{const m=by(id);return `<button class="pick" data-id="${id}" style="${col(m)}"><span class="pi">${ico(m.i)}${pic(`img/men/${id}.jpg`)}</span><span><b>${m.name}</b>${m.hook}</span></button>`}).join('')}
mo.onclick=e=>{const b=e.target.closest('button');if(b)mood(+b.dataset.i)};$('.picks').onclick=e=>{const b=e.target.closest('.pick');if(b)man(b.dataset.id)};mood(0);
/* somebody barefoot is walking down the carpet with you, and near the end there's somebody else */
const foot='<path d="M12 40c-7 0-7-9-6-16C7 15 6 12 12 12s8 6 7 13-1 15-7 15z"/><circle cx="6" cy="8" r="2.600"/><circle cx="10.500" cy="5.500" r="2.400"/><circle cx="15" cy="6" r="2.100"/><circle cx="19" cy="9" r="1.900"/>',shoe='<path d="M12 26C5 26 5 4 12 4s7 22 0 22zM7 30h10v5c0 6-10 6-10 0z"/>';
const box=$('#prints');let pr=[];
function lay(){const H=document.body.scrollHeight-60,w=box.parentNode.offsetWidth,s=w>40?20:13,top=$('.hero').offsetHeight+30,st=w>40?84:64;let h='',n=0;pr=[];
for(let y=top;y<H;y+=st){const l=n++%2,x=l?w*.14:w-s-w*.14;h+=`<svg viewBox="0 0 24 44" style="top:${y}px;left:${x}px;transform:rotate(180deg) scaleX(${l?1:-1})">${foot}</svg>`;pr.push(y);if(y>H*.72){h+=`<svg class="shoe" viewBox="0 0 24 44" style="top:${y+st/2}px;left:${l?w-s-w*.14:w*.14}px;transform:rotate(180deg)">${shoe}</svg>`;pr.push(y+st/2)}}
box.innerHTML=h;step()}
function step(){const y=scrollY+innerHeight*.72;[...box.children].forEach((s,i)=>s.classList.toggle('on',pr[i]<y))}
let tk;addEventListener('scroll',()=>{tk||(tk=requestAnimationFrame(()=>{tk=0;step()}))},{passive:true});document.body.style.position='relative';
let lh=0;new ResizeObserver(()=>{const h=document.body.scrollHeight;if(Math.abs(h-lh)>40){lh=h;lay()}}).observe(document.body);lay();
/* the ship: some of those aren't stars, and she smiles */
const cv=$('#sea'),x=cv.getContext('2d');let W,Hh,dp,stars=[],eyes=[],grin=0,want=0,vis=true;
function size(){const r=cv.getBoundingClientRect();dp=Math.min(2,devicePixelRatio||1);W=r.width;Hh=r.height;cv.width=W*dp;cv.height=Hh*dp;let a=7;const R=()=>(a=a*16807%2147483647)/2147483647;stars=Array.from({length:Math.round(W*Hh/2600)},()=>[R()*W,R()*Hh*.8,R()*1.3+.3,R()*6]);eyes=Array.from({length:7},(_,i)=>[(.06+.88*R())*W,(.07+.2*R()+(i%2?.0:.03))*Hh,3+R()*3.500,R()*9])}
function ship(t){const s=Math.min(W/760,1.25)*(W<600?1.2:1),cx=W*(W<600?.41:.6),cy=Hh*(W<600?.36:.31)+(calm?0:Math.sin(t*.7)*5);x.save();x.translate(cx,cy);x.scale(s,s);x.rotate(calm?0:Math.sin(t*.5)*.012);
const g=x.createRadialGradient(0,0,20,0,0,330);g.addColorStop(0,'#ff8a4a55');g.addColorStop(1,'#ff5a4a00');x.fillStyle=g;x.fillRect(-340,-340,680,680);
[-20,14,48].forEach((y,i)=>{const L=(calm?95:85+30*Math.sin(t*9+i*2)+14*Math.sin(t*23+i)),f=x.createLinearGradient(236,0,236+L,0);f.addColorStop(0,'#fff3c4');f.addColorStop(.25,'#ff9ac0');f.addColorStop(1,'#a43aff00');x.fillStyle=f;x.beginPath();x.moveTo(232,y-12);x.quadraticCurveTo(250+L*.4,y-9,236+L,y);x.quadraticCurveTo(250+L*.4,y+9,232,y+12);x.fill();x.fillStyle='#d9a441';x.beginPath();x.moveTo(206,y-9);x.lineTo(238,y-14);x.lineTo(238,y+14);x.lineTo(206,y+9);x.fill()});
x.fillStyle='#a8322f';x.beginPath();x.moveTo(84,-24);x.quadraticCurveTo(140,-60,186,-128);x.lineTo(214,-128);x.quadraticCurveTo(192,-60,206,-10);x.fill();x.beginPath();x.moveTo(60,60);x.quadraticCurveTo(120,86,158,124);x.lineTo(190,124);x.quadraticCurveTo(170,86,186,50);x.fill();
x.fillStyle='#9fd4ff33';x.strokeStyle='#d9a441';x.lineWidth=3;x.beginPath();x.arc(-40,-46,40,Math.PI,0);x.fill();x.stroke();x.lineWidth=1.5;x.beginPath();x.moveTo(-40,-86);x.lineTo(-40,-46);x.moveTo(-62,-79);x.quadraticCurveTo(-56,-60,-56,-46);x.moveTo(-18,-79);x.quadraticCurveTo(-24,-60,-24,-46);x.stroke();
x.fillStyle='#e9d6b2';x.beginPath();x.moveTo(-134,-24);x.quadraticCurveTo(-124,-48,-96,-48);x.lineTo(96,-48);x.quadraticCurveTo(116,-46,122,-24);x.fill();x.fillStyle='#d9c198';x.beginPath();x.moveTo(-196,0);x.quadraticCurveTo(-176,-26,-146,-26);x.lineTo(150,-26);x.lineTo(212,0);x.fill();
x.fillStyle='#24101c';x.beginPath();x.moveTo(-236,-8);x.quadraticCurveTo(-10,-14,212,-16);x.lineTo(212,46);x.quadraticCurveTo(120,86,-60,74);x.quadraticCurveTo(-196,60,-236,-8);x.fill();x.fillStyle='#a8322f';x.beginPath();x.moveTo(-180,48);x.lineTo(210,46);x.quadraticCurveTo(120,86,-60,74);x.quadraticCurveTo(-140,68,-180,48);x.fill();x.fillStyle='#d9a441';x.fillRect(-186,45,397,3);
for(let r=0;r<4;r++)for(let i=0;i<24;i++){const px=[-122,-150,-186,-160][r]+i*[9.700,12.300,16,15][r],py=[-41,-18,8,27][r];if(px>[104,134,196,190][r])break;const on=calm||Math.sin(t*1.300+i*7.100+r*3)>-.93;x.fillStyle=on?(r==2&&i==11&&Math.sin(t*2)>.2?'#ff7f9a':'#ffd98a'):'#4a2a1a';r<2?x.fillRect(px,py,5.500,9):(x.beginPath(),x.arc(px,py,4,0,7),x.fill())}
if(grin>.02){x.save();x.translate(-212,10);const o=grin;x.fillStyle='#e0485c';x.beginPath();x.moveTo(-22,-15);x.quadraticCurveTo(66,18-34*o,128,24-6*o);x.quadraticCurveTo(66,26+44*o,14,34*o+6);x.closePath();x.fill();x.fillStyle='#fff6e8';for(let i=0;i<9;i++){const u=i/9,a=-10+u*124,yt=-11+u*31-Math.sin(u*3.100)*14*o,yb=30*o+4-u*8*o+Math.sin(u*3.100)*7*o+u*18;x.beginPath();x.moveTo(a,yt);x.lineTo(a+12,yt+3);x.lineTo(a+6,yt+13*o);x.fill();if(i>1){x.beginPath();x.moveTo(a,yb);x.lineTo(a+12,yb);x.lineTo(a+6,yb-12*o);x.fill()}}x.restore()}
x.restore()}
function draw(ms){const t=ms/1000;x.setTransform(dp,0,0,dp,0,0);x.clearRect(0,0,W,Hh);const has=$('.hero .bg');{const g=x.createLinearGradient(0,0,0,Hh);g.addColorStop(0,'#07060f');g.addColorStop(.6,'#241034');g.addColorStop(1,'#1b070e');x.fillStyle=g;x.fillRect(0,0,W,Hh);stars.forEach(s=>{x.globalAlpha=calm?.8:.45+.5*Math.sin(t*1.500+s[3]);x.fillStyle='#fff2da';x.beginPath();x.arc(s[0],s[1],s[2],0,7);x.fill()});x.globalAlpha=1;if(has)return;const pr=Math.min(W*.42,300),px=W*(W<600?.93:.86),py=Hh*.17,pg=x.createRadialGradient(px-pr*.5,py-pr*.3,pr*.1,px,py,pr);pg.addColorStop(0,'#8a3f7a');pg.addColorStop(.7,'#3a1548');pg.addColorStop(1,'#170a24');x.fillStyle=pg;x.beginPath();x.arc(px,py,pr*.62,0,7);x.fill();}
eyes.forEach(e=>{const c=(t+e[3])%7,o=calm?1:c<.35?Math.abs(c-.175)/.175:1,r=e[2];[-1,1].forEach(k=>{x.fillStyle='#ffd84a';x.beginPath();x.ellipse(e[0]+k*r*1.700,e[1],r,r*o*.8+.2,0,0,7);x.fill();if(o>.4){x.fillStyle='#1a0610';x.beginPath();x.ellipse(e[0]+k*r*1.700,e[1],r*.22,r*.62*o,0,0,7);x.fill()}})});
if(!has){grin+=((want||(!calm&&t%11>8.600&&t%11<10.200)?1:0)-grin)*.09;ship(t)}}
size();addEventListener('resize',size);if(calm)setTimeout(()=>draw(0),300);else{const loop=m=>{if(vis)draw(m);requestAnimationFrame(loop)};requestAnimationFrame(loop);new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(cv)}
$('.hero').addEventListener('pointerdown',()=>{want=1;setTimeout(()=>want=0,1400);const s=$('.ship');if(s&&!calm){s.classList.remove('bite');void s.offsetWidth;s.classList.add('bite')}});
/* links like /wish-you-were-here/#keir open that man's page */
const route=()=>{const id=location.hash.slice(1);if(id&&by(id)&&(id!=='somers'||store.get('wywh-sat')))man(id)};addEventListener('hashchange',route);route();
