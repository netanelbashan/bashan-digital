const d=document,r=d.documentElement,$=s=>d.querySelector(s),$$=s=>[...d.querySelectorAll(s)],v=$('#v'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,shot=location.hash.includes('shot');
let stopped=calm;const still=()=>{const i=new Image;i.alt='';i.src=v.poster;v.replaceWith(i)};v.addEventListener('error',still);v.querySelector('source:last-of-type').addEventListener('error',still);const play=()=>{if(!stopped)v.play().catch(()=>{})};
if(calm){v.querySelectorAll('source').forEach(s=>s.remove());v.load()}else{play();d.addEventListener('visibilitychange',()=>d.hidden?v.pause():play());if(!shot){if(r.classList.contains('intro'))addEventListener('introdone',()=>d.body.classList.add('go'),{once:true});else if($('.hero'))d.body.classList.add('go')}}
const menu=$('#menu');$('#mb').onclick=()=>menu.showModal();$('#mx').onclick=()=>menu.close();menu.addEventListener('click',e=>{if(e.target.closest('nav a'))menu.close()});
const EN=r.lang==='en',HOME=!!$('.hero'),path=$('#path'),end=HOME?$('#end'):null;let tick=0;function on(){tick=0;const y=scrollY,h=innerHeight,a=Math.min(1,Math.max(0,(y-h*.12)/(h*.62))),b=end?end.getBoundingClientRect().top:1e6,back=Math.min(1,Math.max(0,(h*.75-b)/(h*.7)));r.style.setProperty('--v',(HOME?a*(1-back)*.76:.78+a*.1).toFixed(3));r.style.setProperty('--sh',(Math.min(1,y/h)*(1-back)).toFixed(3));d.body.classList.toggle('scrolled',y>h*.25);
if(!path)return;const p=path.getBoundingClientRect(),pr=Math.min(1,Math.max(0,innerWidth<760?(h*.82-p.top)/p.height:(h*1.06-p.top)/(h*.28)));path.style.setProperty('--pr',pr.toFixed(3));$('.stairs').style.setProperty('--cl',[100,83.2,69.7,56.5,43.5,30.5,17.2,0][[...path.children].filter((l,i)=>pr>=i/6.4+.01).length]+'%');[...path.children].forEach((l,i)=>l.classList.toggle('lit',pr>=i/6.4+.01))}
addEventListener('scroll',()=>{if(!tick)tick=requestAnimationFrame(on)},{passive:true});addEventListener('resize',on);on();
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -10% 0px'});$$('.rv').forEach(x=>shot?x.classList.add('in'):io.observe(x));

/* the floating preview for the demo sites */
{const pk=$('.peek'),pi=pk&&pk.querySelector('img');if(pk&&matchMedia('(hover:hover)').matches){let x=0,y=0,tx=0,ty=0,on=0,run=0;const step=()=>{x+=(tx-x)*(calm?1:.16);y+=(ty-y)*(calm?1:.16);pk.style.translate=`${Math.round(x)}px ${Math.round(y)}px`;pk.style.rotate=calm?'0deg':`${Math.max(-6,Math.min(6,(tx-x)*.04)).toFixed(2)}deg`;if(on||Math.abs(tx-x)>.5)requestAnimationFrame(step);else run=0};
const place=e=>{const w=pk.offsetWidth,h=pk.offsetHeight;tx=Math.min(innerWidth-w-16,Math.max(16,EN?e.clientX+34:e.clientX-w-34));ty=Math.min(innerHeight-h-16,Math.max(80,e.clientY-h/2))};
$$('.demos a').forEach(a=>{a.addEventListener('pointerenter',e=>{if(e.pointerType==='touch')return;pi.src=a.dataset.img;place(e);if(!on){x=tx;y=ty}on=1;pk.classList.add('on');if(!run){run=1;requestAnimationFrame(step)}});a.addEventListener('pointermove',place);a.addEventListener('pointerleave',()=>{on=0;pk.classList.remove('on')})})}}
/* on a phone there is no hover: each site scrolls once when it is in the middle of the screen */
{const wins=$$('.win');wins.forEach(w=>{const i=w.querySelector('img'),set=()=>w.style.setProperty('--dur',Math.max(6,Math.min(14,i.naturalHeight/i.naturalWidth*1.6)).toFixed(1)+'s');i.complete?set():i.addEventListener('load',set)});
if(!calm&&!matchMedia('(hover:hover)').matches){const io=new IntersectionObserver(es=>es.forEach(e=>{e.target.classList.toggle('play',e.intersectionRatio>.75)}),{threshold:[0,.75,1]});wins.forEach(w=>io.observe(w))}}
/* scroll parallax: [data-p] is the speed. Uses the translate property, so it never fights the entrance transform */
const px=$$('[data-p]').map(e=>({e,s:+e.dataset.p,u:'up' in e.dataset,c:0,h:0,v:0})),panes=$$('.wk .fr').map((e,i)=>({e,d:i%2?1:-1,c:0,v:null}));
if(!calm&&!shot){const measure=()=>{const y=scrollY;px.forEach(o=>{const t=o.e.style.translate;o.e.style.translate='none';const b=o.e.getBoundingClientRect();o.c=b.top+y+b.height/2;o.h=b.height;o.e.style.translate=t});panes.forEach(o=>{const b=o.e.parentElement.getBoundingClientRect();o.c=b.top+y+b.height/2})};
let live=0,last=0;const step=()=>{const h=innerHeight,m=scrollY+h/2,k=innerWidth<760?.55:1;let mv=0;px.forEach(o=>{const q=Math.max(o.u?0:-1.3,Math.min(1.3,(o.c-m)/h-(o.u?.12:0))),t=q*o.s*h*k;o.v+=(t-o.v)*.14;if(Math.abs(t-o.v)>.15)mv=1;o.e.style.translate='0 '+o.v.toFixed(1)+'px'});
panes.forEach(o=>{const q=Math.max(-1,Math.min(1,(o.c-m)/h)),t=o.d*(4+q*16)*k;o.v=o.v===null?t:o.v+(t-o.v)*.14;if(Math.abs(t-o.v)>.02)mv=1;o.e.style.setProperty('--ry',o.v.toFixed(2)+'deg');o.e.style.setProperty('--sx',(q*90).toFixed(1)+'%')});
if(mv||performance.now()-last<200)requestAnimationFrame(step);else live=0};
const go=()=>{last=performance.now();if(!live){live=1;requestAnimationFrame(step)}};addEventListener('scroll',go,{passive:true});let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{measure();go()},150)});addEventListener('load',()=>{measure();go()});d.fonts.ready.then(()=>{measure();go()});measure();go()}
/* phones: the contact bar is there only while no other contact button is on the screen */
{const bar=$('#cta');if(bar){const seen=new Map,io=new IntersectionObserver(es=>{es.forEach(e=>seen.set(e.target,e.isIntersecting));bar.classList.toggle('on',![...seen.values()].includes(true))});$$('.hero,footer,main .bt.p,.band .bt').forEach(e=>io.observe(e))}}
(()=>{const D=document,R=D.documentElement,fine=matchMedia('(hover:hover) and (pointer:fine)').matches,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;if(!fine||calm)return;
const cv=D.getElementById('cc'),g=cv.getContext('2d'),ch=D.getElementById('ch');let W,H,k;const size=()=>{k=Math.min(devicePixelRatio||1,1.5);W=innerWidth;H=innerHeight;cv.width=W*k;cv.height=H*k;g.setTransform(k,0,0,k,0,0)};size();addEventListener('resize',size);
let mode=1,x=-99,y=-99,live=0,seen=0,a1={x:0,y:0},tr=[];
R.classList.add('cur');ch.innerHTML='<i class="ring"></i><i class="pt"></i><b class="lbl">'+(R.lang==='en'?'View':'לצפייה')+'</b>';
const place=(e,X,Y,t='')=>e&&(e.style.translate=X+'px '+Y+'px',e.style.transform=t);
const go=()=>{if(!live&&mode){live=1;requestAnimationFrame(tick)}};
function look(t){const q=t&&t.closest?t:null,w=q&&q.closest('.wk a,.shot'),l=q&&q.closest('a,button,label');ch.classList.toggle('view',!!w);ch.classList.toggle('link',!!l&&!w);ch.classList.toggle('dark',!!(q&&(q.closest('.bt.p,.up li:last-child,.band,.scrolled .nv .go,[aria-pressed=true]')||q.closest('.split')&&(x>innerWidth/2)===(R.lang!=='en'))))}
addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;x=e.clientX;y=e.clientY;if(!seen){seen=1;a1.x=x;a1.y=y}ch.classList.remove('off');look(e.target);if(mode===1&&!calm){const p=tr[tr.length-1];if(!p||Math.hypot(p.x-x,p.y-y)>5)tr.push({x,y,t:performance.now()})}go()},{passive:true});
D.documentElement.addEventListener('mouseleave',()=>{ch.classList.add('off');tr=[]});addEventListener('scroll',()=>{if(seen)look(D.elementFromPoint(x,y))},{passive:true});
function paint(now){g.clearRect(0,0,W,H);const life=760;while(tr.length&&now-tr[0].t>life)tr.shift();const pts=tr.concat({x,y,t:now});
 // the fresh part is wet paint
 for(let i=1;i<pts.length;i++){const p=pts[i-1],q=pts[i],f=1-(now-q.t)/330;if(f<=0)continue;g.lineCap='round';g.lineWidth=1+f*f*12;g.strokeStyle='#8f6226';g.beginPath();g.moveTo(p.x,p.y+1.5);g.lineTo(q.x,q.y+1.5);g.stroke();g.lineWidth=f*f*10;g.strokeStyle='#EBC071';g.beginPath();g.moveTo(p.x,p.y);g.lineTo(q.x,q.y);g.stroke();g.lineWidth=f*f*2.6;g.strokeStyle='#fff3d2';g.beginPath();g.moveTo(p.x,p.y-f*2);g.lineTo(q.x,q.y-f*2);g.stroke()}
 // the older part turns into the light mesh
 const net=[];pts.forEach((p,i)=>{if(i%2)return;const age=now-p.t;if(age<190||age>life)return;const o=1-(age-190)/(life-190),s=Math.min(1,(age-190)/260)*15,n=pts[Math.min(i+1,pts.length-1)],z=pts[Math.max(i-1,0)],r=Math.atan2(n.y-z.y,n.x-z.x)+Math.PI/2;net.push([-1,0,1].map(j=>({x:p.x+Math.cos(r)*s*j,y:p.y+Math.sin(r)*s*j+Math.sin(now/170+i+j)*1.6,o})))});
 g.lineWidth=1;net.forEach((c,i)=>{const n=net[i+1];const ln=(a,b)=>{g.globalAlpha=Math.min(a.o,b.o)*.6;g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.stroke()};g.strokeStyle='#7FD0CF';ln(c[0],c[1]);ln(c[1],c[2]);if(n)[0,1,2].forEach(j=>{if(Math.hypot(n[j].x-c[j].x,n[j].y-c[j].y)<70)ln(c[j],n[j])});c.forEach((p,j)=>{g.globalAlpha=p.o;g.fillStyle=(i+j)%3?'#7FD0CF':'#EBC071';g.beginPath();g.arc(p.x,p.y,1.9,0,7);g.fill()})});g.globalAlpha=1;return tr.length>0}
function tick(now){let mv=0;const f=(o,t,s)=>{o.x+=(t.x-o.x)*s;o.y+=(t.y-o.y)*s;if(Math.hypot(t.x-o.x,t.y-o.y)>.2)mv=1};const m={x,y};f(a1,m,.34);const ring=ch.querySelector('.ring'),lbl=ch.querySelector('.lbl');place(ring,a1.x,a1.y);place(lbl,a1.x,a1.y);
 if(mode===1){place(ch.querySelector('.pt'),x,y);if(!calm&&paint(now))mv=1}
 if(mv&&mode)requestAnimationFrame(tick);else live=0}
})()
{const f=document.getElementById('meet');if(f){const EN=document.documentElement.lang==='en',e1=document.getElementById('e1'),e2=document.getElementById('e2'),sent=document.getElementById('sent'),name=f.elements.name;
name.addEventListener('input',()=>{e1.textContent='';name.removeAttribute('aria-invalid')});f.addEventListener('change',e=>{if(e.target.name==='need')e2.textContent=''});
f.addEventListener('submit',e=>{e.preventDefault();const n=name.value.trim(),need=f.elements.need.value,more=f.elements.more.value.trim();
e1.textContent=n?'':EN?'Please write your name, so we know who to reply to.':'כתבו שם, כדי שנדע למי לחזור.';n?name.removeAttribute('aria-invalid'):name.setAttribute('aria-invalid','true');
e2.textContent=need?'':EN?'Choose one. “Not sure yet” is fine too.':'בחרו אפשרות אחת. גם "עוד לא יודעים" זו תשובה.';
if(!n){name.focus();return}if(!need){f.querySelector('[name=need]').focus();return}
const t=EN?`Hi, my name is ${n} and I found you through the website.\nWhat the business needs: ${need}.${more?'\n'+more:''}\nI would like to set up an intro meeting.`:`היי, קוראים לי ${n} והגעתי מהאתר.\nמה העסק צריך: ${need}.${more?'\n'+more:''}\nאשמח לתאם פגישת היכרות.`;
const u='https://wa.me/972534986768?text='+encodeURIComponent(t);sent.querySelector('a').href=u;sent.hidden=false;window.open(u,'_blank','noopener')})}}
