/* Tattoo Hope – Fahrt in den Sonnenuntergang. Eigene kleine 3D-Szene auf Canvas, Maße in Metern. */
(function(){
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches,T=Math.PI*2,TOUR=['Wuppertal','Hamburg','Magdeburg','Darmstadt','Mannheim','Würzburg','Stuttgart'];
const rnd=n=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)},cl=(v,a,b)=>Math.min(b,Math.max(a,v));
const logo=new Image();logo.src='/img/logo_klein.webp';
/* Verlauf der Straße */
const PX=s=>26*Math.sin(s*.0105)+9*Math.sin(s*.023+1),DX=s=>26*.0105*Math.cos(s*.0105)+9*.023*Math.cos(s*.023+1),PY=s=>1.5*Math.sin(s*.017);
document.querySelectorAll('.road').forEach(box=>{
 const cv=document.createElement('canvas');box.append(cv);box.classList.add('szene');const c=cv.getContext('2d');
 let W=0,H=0,hz=0,f=0,cx=0,s0=40,v=15,on=false,lt=0,mx=0,mxs=0,ly=scrollY,boost=0;const cam=2.15,CZ=11.5;
 function size(){W=cv.offsetWidth;H=cv.offsetHeight;const d=Math.min(devicePixelRatio||1,W<700?2:1.5);cv.width=W*d;cv.height=H*d;c.setTransform(d,0,0,d,0,0);const hb=Math.min(box.offsetHeight*.66,H*.6);hz=H-hb;f=hb*3.35;cx=W/2;if(!on)draw(0)}
 let hx=0,ox=0,y0=0;
 const P=(X,Y,z)=>{const s=s0+z,k=f/z;return[cx+(PX(s)-ox-hx*z+X)*k,hz+(cam-(PY(s)-y0)*.8-Y)*k,k]};
 function strip(x1,x2,z1,z2,n){c.beginPath();const r=Math.pow(z2/z1,1/n);let z=z1;for(let i=0;i<=n;i++,z*=r){const p=P(x1,0,z);i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])}z=z2;for(let i=0;i<=n;i++,z/=r){const p=P(x2,0,z);c.lineTo(p[0],p[1])}c.closePath();c.fill()}
 function ridge(seed,h,shift,fill,line,step){const at=x=>{const u=(x-cx+shift)/step+seed*50,i=Math.floor(u),t=u-i,a=rnd(i+seed),b=rnd(i+1+seed);return hz-h*(.18+.82*(a+(b-a)*t)*(i%2?.62:1))};
  const pts=[];for(let i=Math.floor((-cx+shift)/step+seed*50);;i++){const x=(i-seed*50)*step-shift+cx;pts.push([x,at(x+.01)]);if(x>W)break}
  c.beginPath();c.moveTo(-5,hz+2);pts.forEach(p=>c.lineTo(p[0],p[1]));c.lineTo(W+5,hz+2);c.fillStyle=fill;c.fill();
  c.strokeStyle=line;c.lineWidth=1.1;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke();
  /* Schraffur wie gestochen */
  c.lineWidth=.6;c.beginPath();for(let i=0;i<pts.length-1;i++){const a=pts[i],b=pts[i+1],up=a[1]<b[1];for(let k=0;k<7;k++){const t=k/7,x=a[0]+(b[0]-a[0])*t,y=a[1]+(b[1]-a[1])*t,l=(hz-y)*(.5-.28*t);if(up&&l>2){c.moveTo(x,y);c.lineTo(x+l*.34,y+l)}}}c.stroke()}
 function pine(X,z,h,a){const p=P(X,0,z),k=p[2],x=p[0],y=p[1],s=X>0?-1:1;if(x<-90||x>W+90)return;c.globalAlpha=a;c.fillStyle='#0b0805';c.strokeStyle='rgba(226,176,88,.75)';c.lineWidth=Math.max(.6,k*.025);
  for(let i=0;i<5;i++){const b=y-k*h*(.1+i*.17),t=y-k*h*(.38+i*.155),w=k*h*(.235-i*.038);c.beginPath();c.moveTo(x-w,b);c.lineTo(x,t);c.lineTo(x+w,b);c.quadraticCurveTo(x,b-k*h*.035,x-w,b);c.fill();c.beginPath();c.moveTo(x,t);c.lineTo(x+s*w,b);c.stroke()}c.globalAlpha=1}
 function sign(n,z,a,X){const p=P(X,0,z),k=p[2],x=p[0],y=p[1],w=3.5*k,h=1.7*k,b=y-1.25*k;if(x-w/2>W+20||x+w/2<-20||w>W*1.1)return;c.globalAlpha=a;c.fillStyle='#6d5a38';c.fillRect(x-w*.36,b-2,k*.09,y-b+2);c.fillRect(x+w*.36-k*.09,b-2,k*.09,y-b+2);
  const g=c.createLinearGradient(0,b-h,0,b);g.addColorStop(0,'#f7dc94');g.addColorStop(1,'#cf9f49');c.fillStyle=g;c.beginPath();c.roundRect(x-w/2,b-h,w,h,k*.12);c.fill();c.strokeStyle='#1b1206';c.lineWidth=k*.05;c.beginPath();c.roundRect(x-w/2+k*.09,b-h+k*.09,w-k*.18,h-k*.18,k*.08);c.stroke();
  if(k>5){c.fillStyle='#1b1206';c.textAlign='center';c.textBaseline='middle';c.font='700 '+(k*.56).toFixed(1)+'px Manrope,sans-serif';c.fillText(n,x,b-h*.6,w*.86);c.font='600 '+(k*.22).toFixed(1)+'px Manrope,sans-serif';c.fillText('Tattoo Hope on the Road',x,b-h*.24,w*.84)}c.globalAlpha=1}
 function camper(t){const lane=1.75,p=P(lane,0,CZ),k=p[2],a=(DX(s0+CZ)-hx),bump=RM?0:Math.sin(t*.011)*.012+Math.sin(t*.0047)*.014;c.save();c.translate(p[0],p[1]);
  c.fillStyle='rgba(0,0,0,.6)';c.beginPath();c.ellipse(0,k*.03,k*1.35,k*.14,0,0,T);c.fill();
  c.fillStyle='#050403';[-1.02,.7].forEach(x=>{c.beginPath();c.roundRect(x*k,-.62*k,.32*k,.62*k,.07*k);c.fill()});
  c.fillRect(-.95*k,-.4*k,1.9*k,.4*k);c.translate(0,-bump*k);c.rotate(cl(a*.16,-.03,.03));
  const R=(x,y,w,h,r)=>{c.beginPath();c.roundRect(x*k,-(y+h)*k,w*k,h*k,r*k)};
  /* Seitenwand in der Kurve */
  const sw=cl(a*2.4,-.5,.5);if(Math.abs(sw)>.02){c.fillStyle='#120d08';c.strokeStyle='rgba(226,176,88,.55)';c.lineWidth=k*.02;const e=sw>0?-1.15:1.15;c.beginPath();c.moveTo(e*k,-.5*k);c.lineTo((e-sw*.0)*k,-2.78*k);c.lineTo((e-sw)*k,-2.62*k);c.lineTo((e-sw)*k,-.62*k);c.closePath();c.fill();c.stroke()}
  let g=c.createLinearGradient(0,-2.9*k,0,-.4*k);g.addColorStop(0,'#5d4a30');g.addColorStop(.25,'#3a2d1d');g.addColorStop(1,'#1d160e');
  R(-.55,2.8,.62,.2,.05);c.fillStyle='#17110b';c.fill();
  R(-1.17,.42,2.34,2.44,.24);c.fillStyle=g;c.fill();c.strokeStyle='#e9bd66';c.lineWidth=Math.max(1.2,k*.032);c.stroke();
  c.fillStyle='#c9964a';R(-1.16,1.52,2.32,.05,0);c.fill();R(-1.16,1.43,2.32,.025,0);c.fill();
  /* Heckfenster mit warmem Licht und Vorhang */
  g=c.createLinearGradient(0,-2.5*k,0,-1.75*k);g.addColorStop(0,'#ffe2a0');g.addColorStop(1,'#d9892f');c.shadowColor='rgba(255,180,80,.8)';c.shadowBlur=k*.3;R(-.68,1.76,1.36,.72,.1);c.fillStyle=g;c.fill();c.shadowBlur=0;
  c.fillStyle='rgba(110,58,18,.6)';[-.68,.42].forEach(x=>{R(x,1.76,.26,.72,.06);c.fill()});c.strokeStyle='#120c06';c.lineWidth=k*.05;R(-.68,1.76,1.36,.72,.1);c.stroke();
  /* Leiter */
  c.strokeStyle='#d8ab58';c.lineWidth=k*.028;c.beginPath();[.82,1.04].forEach(x=>{c.moveTo(x*k,-.85*k);c.lineTo(x*k,-2.86*k)});for(let y=1.05;y<2.8;y+=.3){c.moveTo(.82*k,-y*k);c.lineTo(1.04*k,-y*k)}c.stroke();
  if(logo.complete&&logo.naturalWidth)c.drawImage(logo,-.36*k,-1.4*k,.72*k,.65*k);
  /* Stoßstange, Kennzeichen, Rücklichter */
  R(-1.2,.36,2.4,.2,.06);c.fillStyle='#0d0a07';c.fill();c.strokeStyle='rgba(226,176,88,.6)';c.lineWidth=k*.018;c.stroke();
  R(-.3,.59,.6,.14,.02);c.fillStyle='#f1e6cc';c.fill();if(k>34){c.fillStyle='#1b1206';c.font='700 '+(k*.115).toFixed(1)+'px Manrope,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('TH 2013',0,-.655*k)}
  c.globalCompositeOperation='lighter';[-1,1].forEach(q=>{const x=q*.98*k,y=-.82*k,r=k*.62,h=c.createRadialGradient(x,y,0,x,y,r);h.addColorStop(0,'rgba(255,60,26,.75)');h.addColorStop(.25,'rgba(230,40,14,.28)');h.addColorStop(1,'rgba(200,30,10,0)');c.fillStyle=h;c.fillRect(x-r,y-r,2*r,2*r)});c.globalCompositeOperation='source-over';
  c.fillStyle='#ff5a36';[-1.06,.92].forEach(x=>{R(x,.68,.14,.3,.04);c.fill()});c.restore()}
 function draw(t){if(!W)return;c.clearRect(0,0,W,H);ox=PX(s0)+1.0+mxs*1.2;hx=DX(s0);y0=PY(s0);
  const far=-hx*f*.55,sx=cx+far,sr=Math.min(box.offsetHeight*.25,W*.2,130),sy=hz-sr*.3;
  /* Himmel, Strahlen, Sonne */
  let g=c.createRadialGradient(sx,hz,0,sx,hz,Math.max(W*.55,H));g.addColorStop(0,'rgba(236,150,54,.62)');g.addColorStop(.22,'rgba(176,98,30,.34)');g.addColorStop(.6,'rgba(90,50,18,.12)');g.addColorStop(1,'rgba(20,12,6,0)');c.fillStyle=g;c.fillRect(0,0,W,hz+2);
  for(let i=0;i<46;i++){const y=rnd(i+9)*hz*.75;c.globalAlpha=(.15+.55*Math.pow(Math.sin(t*.0009+i*2.4),2))*(1-y/hz);c.fillStyle='#fff0cc';c.fillRect(rnd(i)*W,y,1.4,1.4)}c.globalAlpha=1;
  const rl=Math.min(H*.95,sr*4.4);g=c.createRadialGradient(sx,sy,sr,sx,sy,rl);g.addColorStop(0,'rgba(250,206,120,.62)');g.addColorStop(1,'rgba(250,190,90,0)');c.fillStyle=g;c.beginPath();for(let i=0;i<44;i++){const a=i/44*T+t*.000025,w=i%2?.007:.017,l=rl*(i%2?.72:1);c.moveTo(sx+Math.cos(a-w)*sr*1.12,sy+Math.sin(a-w)*sr*1.12);c.lineTo(sx+Math.cos(a)*l,sy+Math.sin(a)*l);c.lineTo(sx+Math.cos(a+w)*sr*1.12,sy+Math.sin(a+w)*sr*1.12)}c.fill();
  g=c.createLinearGradient(0,sy-sr,0,sy+sr);g.addColorStop(0,'#fff0bd');g.addColorStop(.45,'#f3c367');g.addColorStop(1,'#c4742a');c.fillStyle=g;c.shadowColor='rgba(255,176,70,.9)';c.shadowBlur=sr*.55;c.beginPath();c.arc(sx,sy,sr,0,T);c.fill();c.shadowBlur=0;
  const mh=Math.min(H*.2,150);ridge(3,mh,-far*.8,'#2a1a0c','rgba(236,184,96,.55)',Math.max(74,W*.075));ridge(8,mh*.6,-far*1.15,'#150e07','rgba(226,170,80,.75)',Math.max(52,W*.05));
  /* Boden */
  g=c.createLinearGradient(0,hz-2,0,H);g.addColorStop(0,'#3a230e');g.addColorStop(.12,'#1b1209');g.addColorStop(.6,'#0c0906');g.addColorStop(1,'#080706');c.fillStyle=g;c.fillRect(0,hz,W,H-hz);
  const zn=f*cam/(H-hz)*.86;
  c.strokeStyle='#c99a4c';c.lineWidth=1;for(let i=Math.ceil((s0+zn)/2.2);i<(s0+70)/2.2;i++){const z=i*2.2-s0,q=rnd(i*3.3);for(let e=-1;e<2;e+=2){const p=P(e*(5+rnd(i+e*7)*26),0,z);if(p[0]<0||p[0]>W)continue;c.globalAlpha=.42*(1-z/70);const l=p[2]*(.18+q*.22);c.beginPath();c.moveTo(p[0],p[1]);c.lineTo(p[0]-l*.3,p[1]-l);c.moveTo(p[0],p[1]);c.lineTo(p[0]+l*.35,p[1]-l*.8);c.stroke()}}c.globalAlpha=1;
  g=c.createLinearGradient(0,hz,0,H);g.addColorStop(0,'#6b4219');g.addColorStop(.1,'#2e1f10');g.addColorStop(.4,'#17120c');g.addColorStop(1,'#100d0a');c.fillStyle=g;strip(-3.9,3.9,zn,420,60);
  /* Scheinwerfer */
  const l1=P(1.75,0,CZ+2),l2=P(1.4,0,60);g=c.createLinearGradient(0,l1[1],0,l2[1]);g.addColorStop(0,'rgba(255,214,140,.42)');g.addColorStop(1,'rgba(255,190,100,0)');c.fillStyle=g;c.beginPath();[[.8,CZ+1],[-2.6,34],[-3.4,60],[5.4,60],[4.6,34],[2.7,CZ+1]].forEach((q,i)=>{const p=P(q[0],0,q[1]);i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])});c.fill();
  c.fillStyle='#e9bb62';strip(-3.62,-3.44,zn,320,50);strip(3.44,3.62,zn,320,50);
  c.fillStyle='#ffe9b4';for(let i=Math.floor((s0+zn)/9);i<(s0+190)/9;i++){const a=Math.max(i*9-s0,zn),b=i*9+4-s0;if(b>a)strip(-.09,.09,a,b,3)}
  /* Alles am Straßenrand, von hinten nach vorn */
  const L=[];for(let i=Math.ceil((s0+3)/11);i<(s0+210)/11;i++){const z=i*11-s0;[-1,1].forEach(e=>{const r=rnd(i*2.7+e*13);if(r>.24)L.push([z,()=>pine(e*(9.5+r*19),z,5+rnd(i+e)*5,cl((210-z)/50,0,1))])});}
  for(let i=Math.ceil((s0+3)/22);i<(s0+130)/22;i++){const z=i*22-s0;[-4.5,4.5].forEach(X=>L.push([z,()=>{const p=P(X,0,z),k=p[2];c.fillStyle='#b9a682';c.fillRect(p[0]-k*.06,p[1]-k*.95,k*.12,k*.95);c.fillStyle='#ffd27a';c.fillRect(p[0]-k*.045,p[1]-k*.8,k*.09,k*.17)}]))}
  for(let i=Math.ceil((s0+3.6)/46);i<(s0+190)/46;i++){const z=i*46-s0;L.push([z,()=>sign(TOUR[i%TOUR.length],z,cl((190-z)/40,0,1)*cl((z-3.6)/1.6,0,1),i%2?6.4:-6.8)])}
  L.push([CZ,()=>camper(t)]);L.sort((a,b)=>b[0]-a[0]).forEach(o=>o[1]())}
 function tick(t){if(!on)return;const d=Math.min((t-lt)/1000,.05);lt=t;boost+=(cl(Math.abs(scrollY-ly)*.9,0,26)-boost)*.07;ly=scrollY;mxs+=(mx-mxs)*.04;s0+=(v+boost)*d;draw(t);requestAnimationFrame(tick)}
 size();new ResizeObserver(size).observe(box);logo.addEventListener('load',()=>{if(!on)draw(0)});if(document.fonts)document.fonts.load('700 20px Manrope').then(()=>{if(!on)draw(0)}).catch(()=>{});
 if(RM)return;if(matchMedia('(hover:hover)').matches)addEventListener('pointermove',e=>mx=(e.clientX/innerWidth-.5)*2,{passive:true});
 new IntersectionObserver(([e])=>{const o=on;on=e.isIntersecting;if(on&&!o){lt=performance.now();ly=scrollY;requestAnimationFrame(tick)}}).observe(cv)});
})();
