/* Tattoo Hope – Unterseiten: Menü, Auftritte, Vorher/Nachher, Goldstaub */
(function(){
const $=(q,c)=>(c||document).querySelector(q),$$=(q,c)=>[...(c||document).querySelectorAll(q)],root=document.documentElement;
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches,cl=(v,a,b)=>Math.min(b,Math.max(a,v));
const top=$('.top'),bg=$('.burger'),menu=o=>{root.classList.toggle('open',o);bg.setAttribute('aria-expanded',o);bg.setAttribute('aria-label',o?'Menü schließen':'Menü öffnen');root.style.overflow=o?'hidden':''};
bg.addEventListener('click',()=>menu(!root.classList.contains('open')));$$('.nav a').forEach(a=>a.addEventListener('click',()=>menu(false)));
addEventListener('keydown',e=>{if(e.key==='Escape'&&root.classList.contains('open')){menu(false);bg.focus()}});
addEventListener('pageshow',()=>menu(false));matchMedia('(min-width:941px)').addEventListener('change',()=>menu(false));
const onS=()=>top.classList.toggle('on',scrollY>40);addEventListener('scroll',onS,{passive:true});onS();
$$('.ba').forEach(b=>{const r=$('input',b);r.addEventListener('input',()=>{b.dataset.t=1;b.style.setProperty('--x',r.value+'%')})});
if(RM)return;root.classList.add('fx');
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);e.target.classList.add('in');
 if(e.target.matches('.ba')&&!e.target.dataset.t){const b=e.target,r=$('input',b),t0=performance.now()+500;(function f(t){if(b.dataset.t)return;const p=cl((t-t0)/1700,0,1);b.style.setProperty('--x',50+Math.sin(p*Math.PI*2)*22*(1-p*.4)+'%');if(p<1)requestAnimationFrame(f);else r.value=50})(t0)}
}),{threshold:.2,rootMargin:'0px 0px -5% 0px'});
$$('.lines,.wipe,.up,.towns,.ph,.steps li,.ba').forEach(e=>io.observe(e));
$$('.dust').forEach(cv=>{const c=cv.getContext('2d');let w,h,on=false,lt=0;const size=()=>{w=cv.width=cv.offsetWidth;h=cv.height=cv.offsetHeight};size();addEventListener('resize',size);
 const P=Array.from({length:innerWidth>820?60:30},()=>({x:Math.random(),y:Math.random(),z:.3+Math.random(),p:Math.random()*6}));
 function f(t){if(!on)return;const d=Math.min((t-lt)/1000,.05);lt=t;c.clearRect(0,0,w,h);c.fillStyle='#f2cd7c';
  P.forEach(q=>{q.y-=d*.014*q.z;q.x+=Math.sin(t/2600+q.p)*d*.006;if(q.y<-.02){q.y=1.02;q.x=Math.random()}c.globalAlpha=(.16+.3*Math.sin(t/900+q.p*3)**2)*q.z;c.beginPath();c.arc(q.x*w,q.y*h,1.25*q.z,0,7);c.fill()});requestAnimationFrame(f)}
 new IntersectionObserver(([e])=>{const o=on;on=e.isIntersecting;if(on&&!o){lt=performance.now();requestAnimationFrame(f)}}).observe(cv)});
})();
