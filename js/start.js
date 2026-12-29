/* Tattoo Hope – Startseite. Alles scrollt normal, nichts wird festgehalten. */
(function(){
const $=(q,c)=>(c||document).querySelector(q),$$=(q,c)=>[...(c||document).querySelectorAll(q)],root=document.documentElement;
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches,HOVER=matchMedia('(hover:hover) and (pointer:fine)').matches;
const cl=(v,a,b)=>Math.min(b,Math.max(a,v)),ez=t=>1-Math.pow(1-t,3);

/* alte Links auf Impressum/Datenschutz weiterleiten */
if(location.hash==='#impressum'||location.hash==='#datenschutz')location.replace('/'+location.hash.slice(1)+'/');

/* Kopf + Menü */
const top=$('.top'),bg=$('.burger'),menu=o=>{root.classList.toggle('open',o);bg.setAttribute('aria-expanded',o);bg.setAttribute('aria-label',o?'Menü schließen':'Menü öffnen');root.style.overflow=o?'hidden':''};
bg.addEventListener('click',()=>menu(!root.classList.contains('open')));$$('.nav a').forEach(a=>a.addEventListener('click',()=>menu(false)));
addEventListener('keydown',e=>{if(e.key==='Escape'&&root.classList.contains('open')){menu(false);bg.focus()}});
matchMedia('(min-width:941px)').addEventListener('change',()=>menu(false));
const onS=()=>top.classList.toggle('on',scrollY>innerHeight*.55);addEventListener('scroll',onS,{passive:true});onS();
const nav=$$('.nav a'),so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)nav.forEach(a=>a.classList.toggle('on',a.hash==='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});nav.forEach(a=>{const s=$(a.hash);if(s)so.observe(s)});

/* Großansicht */
const works=$$('#gallery .work'),lb=$('#lb'),im=$('#lbImg'),vid=$('#lbVid'),cap=$('#lbCap'),out=[top,$('main'),$('footer')];let cur=0,last;
function show(i){cur=(i+works.length)%works.length;const w=works[cur],t=$('img',w);cap.textContent=$('b',w).textContent+' · '+$('i',w).textContent;
 const v=!!w.dataset.video;im.hidden=v;vid.hidden=!v;if(v){vid.src=w.dataset.video;vid.setAttribute('aria-label',t.alt);vid.play().catch(()=>{})}else{vid.pause();im.src=w.dataset.full;im.alt=t.alt}}
function open(i){last=document.activeElement;show(i);lb.hidden=false;out.forEach(e=>e.inert=true);root.style.overflow='hidden';$('#lbX').focus()}
function close(){vid.pause();lb.hidden=true;out.forEach(e=>e.inert=false);root.style.overflow='';if(last)last.focus({preventScroll:true})}
works.forEach((w,i)=>{w.style.setProperty('--n',Math.min(i,16));w.addEventListener('click',()=>open(i))});
$('#lbX').onclick=close;$('#lbP').onclick=()=>show(cur-1);$('#lbN').onclick=()=>show(cur+1);
lb.addEventListener('click',e=>{if(e.target===lb||e.target.tagName==='FIGURE')close()});
let tx=null;lb.addEventListener('touchstart',e=>tx=e.touches[0].clientX,{passive:true});lb.addEventListener('touchend',e=>{if(tx===null)return;const d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>50)show(cur+(d<0?1:-1));tx=null});
addEventListener('keydown',e=>{if(lb.hidden)return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(cur-1);if(e.key==='ArrowRight')show(cur+1);
 if(e.key==='Tab'){const b=$$('button',lb);e.preventDefault();b[(b.indexOf(document.activeElement)+(e.shiftKey?-1:1)+b.length)%b.length].focus()}});

/* Vorher/Nachher */
$$('.ba').forEach(b=>{const r=$('input',b);r.addEventListener('input',()=>{b.dataset.t=1;b.style.setProperty('--x',r.value+'%')})});
if(RM)return;
root.classList.add('fx');

/* Auftritte, jeder nur einmal */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);e.target.classList.add('in');
 if(e.target.matches('.ba')&&!e.target.dataset.t){const b=e.target,r=$('input',b),t0=performance.now()+500;(function f(t){if(b.dataset.t)return;const p=cl((t-t0)/1700,0,1),x=50+Math.sin(p*Math.PI*2)*22*(1-p*.4);b.style.setProperty('--x',x+'%');if(p<1)requestAnimationFrame(f);else r.value=50})(t0)}
}),{threshold:.22,rootMargin:'0px 0px -6% 0px'});
$$('.lines,.wipe,.up,.towns,.ph,.steps li,.ba').forEach(e=>io.observe(e));

/* Neigen mit der Maus */
if(HOVER)$$('.tilt').forEach(t=>{const c=t.firstElementChild;t.addEventListener('pointermove',e=>{const r=t.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;c.style.transform='rotateY('+((x-.5)*16).toFixed(1)+'deg) rotateX('+((.5-y)*12).toFixed(1)+'deg)';c.style.setProperty('--gx',x*100+'%');c.style.setProperty('--gy',y*100+'%')});t.addEventListener('pointerleave',()=>c.style.transform='')});

/* 3D-Ring */
(function(){const ring=$('.ring'),spin=$('.spin'),title=$('#ringT'),kind=$('#ringK'),keys=ring.dataset.items.split(' ');
 const pans=keys.map(k=>{const i=works.findIndex(w=>(w.dataset.full||'').includes('/'+k+'_l.')),w=works[i],b=document.createElement('button');b.className='pan';b.type='button';b.setAttribute('aria-label',$('b',w).textContent+' groß ansehen');
  const m=new Image();m.loading='lazy';m.alt='';m.draggable=false;m.src=$('img',w).getAttribute('src');b.append(m);spin.append(b);b.dataset.i=i;return b});
 const n=pans.length,st=360/n,MIN=.6;let R=0,W=0,a=0,v=0,goal=0,drag=null,moved=0,on=false,lt=0,act=-1,next=0;
 const now=()=>performance.now(),wait=ms=>{next=now()+ms};
 const size=()=>{W=pans[0].offsetWidth;R=W*MIN/2/Math.tan(Math.PI/n)*1.3;draw()};
 /* Das vordere Bild wächst und kommt nach vorn, die anderen bleiben klein */
 function draw(){spin.style.transform='translateZ('+(-R).toFixed(1)+'px) rotateX(-6deg) rotateY('+a.toFixed(3)+'deg)';let best=0,bc=-2;
  pans.forEach((p,i)=>{const g=a+i*st,c=Math.cos(g*Math.PI/180),off=Math.abs(((g+180)%360+360)%360-180),q=Math.max(0,1-off/st),k=q*q*(3-2*q);if(c>bc){bc=c;best=i}
   p.style.transform='rotateY('+(i*st)+'deg) translateZ('+(R+k*W*.28).toFixed(1)+'px) scale('+(MIN+(1-MIN)*k).toFixed(4)+')';
   p.style.opacity=(c>0?.25+.4*c+.35*k:.14).toFixed(3);p.style.pointerEvents=c>.35?'auto':'none';p.tabIndex=c>.5?0:-1});
  if(best!==act){if(act>=0)pans[act].classList.remove('on');act=best;pans[act].classList.add('on');const w=works[pans[act].dataset.i];title.textContent=$('b',w).textContent;kind.textContent=$('i',w).textContent;title.classList.remove('neu');void title.offsetWidth;title.classList.add('neu')}}
 function f(t){if(!on)return;const d=Math.min((t-lt)/1000,.034);lt=t;if(!drag){if(t>next&&lb.hidden){goal-=st;wait(2600)}
   v+=((goal-a)*46-v*9.6)*d;a+=v*d}draw();requestAnimationFrame(f)}
 new IntersectionObserver(([e])=>{const w=on;on=e.isIntersecting;if(on&&!w){lt=now();wait(1500);requestAnimationFrame(f)}}).observe(ring);
 const step=s=>{goal+=s*st;wait(7000)};$('#ringP').onclick=()=>step(1);$('#ringN').onclick=()=>step(-1);
 ring.addEventListener('pointerdown',e=>{if(e.button)return;drag={x:e.clientX,t:e.timeStamp};moved=0;v=0});
 addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x,k=57.3/R*.8;moved+=Math.abs(dx);a+=dx*k;v=cl(dx*k/Math.max(e.timeStamp-drag.t,8)*1000,-260,260);drag={x:e.clientX,t:e.timeStamp}});
 const end=e=>{if(!drag)return;if(e.timeStamp-drag.t>90)v=0;drag=null;goal=Math.round((a+v*.3)/st)*st;wait(5000)};addEventListener('pointerup',end);addEventListener('pointercancel',end);
 pans.forEach((p,i)=>{p.addEventListener('click',()=>{if(moved>=8)return;if(i===act)open(+p.dataset.i);else{goal=-i*st;goal+=Math.round((a-goal)/360)*360;wait(5000)}moved=0});p.addEventListener('focus',()=>{if(p.matches(':focus-visible'))next=Infinity});p.addEventListener('blur',()=>wait(4000))});
 addEventListener('resize',size);size();
 $('#all').addEventListener('click',e=>{$('#gallery').classList.add('all');e.currentTarget.style.display='none';works[0].focus({preventScroll:true});$('#gallery').scrollIntoView({block:'start'})});
 const gv=$('.work video');if(gv)new IntersectionObserver(([e])=>e.isIntersecting?gv.play().catch(()=>{}):gv.pause(),{threshold:.3}).observe(gv);
})();

/* Goldstaub */
function dust(cv,num){const c=cv.getContext('2d');let w,h,P=[],on=false,lt=0;const S=[];const size=()=>{w=cv.width=cv.offsetWidth;h=cv.height=cv.offsetHeight};size();addEventListener('resize',size);
 for(let i=0;i<num;i++)P.push({x:Math.random(),y:Math.random(),z:.3+Math.random(),p:Math.random()*6});
 function f(t){if(!on)return;const d=Math.min((t-lt)/1000,.05);lt=t;c.clearRect(0,0,w,h);c.fillStyle='#f2cd7c';
  P.forEach(q=>{q.y-=d*.014*q.z;q.x+=Math.sin(t/2600+q.p)*d*.006;if(q.y<-.02){q.y=1.02;q.x=Math.random()}c.globalAlpha=(.16+.3*Math.sin(t/900+q.p*3)**2)*q.z;c.beginPath();c.arc(q.x*w,q.y*h,1.25*q.z,0,7);c.fill()});
  for(let i=S.length;i--;){const s=S[i];s.l-=d*1.5;if(s.l<=0){S.splice(i,1);continue}s.vy+=420*d;s.x+=s.vx*d;s.y+=s.vy*d;c.globalAlpha=s.l;c.fillStyle=s.l>.6?'#fff0c0':'#f0a63c';c.beginPath();c.arc(s.x,s.y,1.6*s.l+.3,0,7);c.fill()}
  c.globalAlpha=1;requestAnimationFrame(f)}
 new IntersectionObserver(([e])=>{const o=on;on=e.isIntersecting;if(on&&!o){lt=performance.now();requestAnimationFrame(f)}}).observe(cv);
 return(x,y)=>{if(S.length<130)S.push({x:x,y:y,vx:(Math.random()-.25)*260,vy:-Math.random()*230,l:.6+Math.random()*.5})}}
const spark=dust($('.hero .dust'),HOVER?60:30);dust($('.end .dust'),HOVER?70:34);

/* Logo aus Gold */
(function(){const cv=$('#gold'),box=$('.logo3d'),hero=$('.hero');let R;
 if(navigator.connection&&navigator.connection.saveData)return;
 try{R=LogoRelief(cv,{height:'img/logo_relief.webp',color:'img/logo_farbe.webp'})}catch(e){R=null}
 if(!R)return;
 cv.addEventListener('webglcontextlost',()=>root.classList.remove('gl'));
 let late=false,go=false,t0=0,on=true,run=false,mx=0,my=0,cx=0,cy=0,free=0,pt=0,sum=0,cnt=0;const to=setTimeout(()=>late=true,4000);
 let q=2;const size=()=>{const d=HOVER?q:Math.min(devicePixelRatio||1,q);cv.width=Math.round(cv.offsetWidth*d);cv.height=Math.round(cv.offsetHeight*d)};
 R.ready.then(()=>{clearTimeout(to);if(late)return;size();go=true;t0=performance.now();root.classList.add('gl');kick()}).catch(()=>{});
 addEventListener('resize',()=>{if(go)size()});
 if(HOVER)hero.addEventListener('pointermove',e=>{mx=(e.clientX/innerWidth-.5)*2;my=(e.clientY/innerHeight-.5)*2;free=performance.now()+2500});
 /* Handy: Logo folgt der Neigung. Mitte ist immer die Haltung, in der man das Handy gerade hält. Daten bleiben im Gerät. */
 let sensor=false,nx=null,np=0,st=0;
 function tilt(e){if(e.beta==null||e.gamma==null)return;const r=Math.PI/180,b=e.beta*r,g=e.gamma*r,a=((screen.orientation&&screen.orientation.angle)||0)*r;
  const X=Math.cos(b)*Math.sin(g),Y=-Math.sin(b),Z=-Math.cos(b)*Math.cos(g),x=X*Math.cos(a)-Y*Math.sin(a),y=X*Math.sin(a)+Y*Math.cos(a),p=Math.atan2(-y,-Z),t=performance.now();
  if(nx===null||t-st>1500){nx=x;np=p}const w=1-Math.exp(-Math.min(t-st,100)/7000);st=t;
  let dp=p-np;dp=Math.atan2(Math.sin(dp),Math.cos(dp));nx+=(x-nx)*w;np+=dp*w;mx=cl((x-nx)*4,-1.25,1.25);my=cl(dp*2.8,-1.25,1.25);sensor=true;free=t+1000}
 if(!HOVER&&!RM&&window.DeviceOrientationEvent){const D=DeviceOrientationEvent,hint=$('#kipp');addEventListener('deviceorientation',tilt);
  /* iPhone gibt den Sensor erst nach Antippen und Erlaubnis frei */
  if(typeof D.requestPermission==='function'){try{D.requestPermission().catch(()=>{})}catch(e){} /* schon erlaubt: startet ohne Antippen */
   const ask=()=>{box.removeEventListener('click',ask);hint.hidden=true;if(!sensor)D.requestPermission().catch(()=>{})};
   box.addEventListener('click',ask);hint.addEventListener('click',ask);R.ready.then(()=>setTimeout(()=>{if(late)return;if(sensor)box.removeEventListener('click',ask);else hint.hidden=false},2200)).catch(()=>{})}}
 function f(t){if(!on||!go){run=false;return}if(pt&&t-pt<200){sum+=t-pt;if(++cnt===45){if(sum/45>21&&q>1){q-=.35;size()}sum=cnt=0}}pt=t;const s=(t-t0)/1000,idle=t>free,k=cl(scrollY/innerHeight,0,1);
  /* Handy ohne Sensorfreigabe: Logo kippt von selbst deutlich hin und her */
  const solo=!HOVER&&!sensor,wx=Math.sin(s*(solo?1.05:.55))*(solo?1.75:1),wy=Math.sin(s*(solo?.75:.4)+1)*(solo?2.2:1),gx=idle?wx*.75:mx+(sensor?wx*.15:0),gy=idle?wy*.4:my+(sensor?wy*.1:0),e=sensor&&!idle?.1:.045;cx+=(gx-cx)*e;cy+=(gy-cy)*e;
  const inr=cl(s/2.3,0,1);R.intro=inr<1?inr:1;R.rot=[cx*(sensor?.3:.19),cy*(sensor?.17:.09)+k*.3+(1-ez(cl(s/2.6,0,1)))*.3];R.L=[cx*1.15,-cy*.7+k*1.1];
  const w=(s%8.5-3.2)/1.7;R.sweep=w>0&&w<1?-.2+w*1.8:-9;R.draw();
  if(inr<.86){const r=box.getBoundingClientRect(),o=hero.getBoundingClientRect(),b=inr*1.6;for(let i=0;i<2;i++){const y=.12+Math.random()*.75,x=b-(1-y)*.35;if(x>.04&&x<.96)spark(r.left-o.left+x*r.width,r.top-o.top+y*r.height)}}
  requestAnimationFrame(f)}
 function kick(){if(!run&&on&&go){run=true;requestAnimationFrame(f)}}
 new IntersectionObserver(([e])=>{on=e.isIntersecting;kick()}).observe(hero);
})();
})();
