// ===== v1.5: Liquid physics app drawer (rain, gravity, bounce, collision, tilt, inertia, idle float) =====
const LQD={lqOn:true,lqRain:true,lqGrav:true,lqTilt:true,lqBounce:45,lqColl:true,lqLiquid:40,lqIdle:true,lqRand:true,lqInt:100,lqSens:5,lqQ:'high',lqSaver:false,lqEvery:false};
for(const k in LQD)if(L.set[k]===undefined)L.set[k]=LQD[k];
const lqStyle=document.createElement('style');lqStyle.textContent=`#lqw{display:none;flex:1;position:relative;overflow:hidden;touch-action:none;margin-top:2px;-webkit-user-select:none;user-select:none}#drawer.lq #lqw{display:block;flex:1 1 0;min-height:0;height:auto}#drawer.lq #dlist,#drawer.lq #dx{display:none!important}#drawer.lq{background:var(--bg)!important}
.lqb{position:absolute;left:0;top:0;border-radius:50%;display:flex;flex-direction:column;align-items:center;justify-content:center;will-change:transform;pointer-events:none;opacity:0}.lqb .li{display:flex;align-items:center;justify-content:center}.lqb .ln{font-size:10px;max-width:96%;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;color:var(--fg);margin-top:2px;text-shadow:0 1px 3px #0009}.lqb .li{filter:drop-shadow(0 2px 4px rgba(0,0,0,.45))}.lqb.pr .li{transform:scale(1.14)!important;filter:drop-shadow(0 0 10px var(--acc))}.lqb .ln{font-size:11px;font-weight:500;text-shadow:0 1px 3px #000,0 0 6px #000c}#drawer.lq #dq{background:rgba(255,255,255,.06)}#drawer.lq #dtool{opacity:.9}`;document.head.appendChild(lqStyle);
const lw=document.createElement('div');lw.id='lqw';$('#drawer').insertBefore(lw,$('#dlist'));
const Q={on:false,bodies:new Map(),W:0,H:0,VH:0,r:34,cam:0,camV:0,g:{x:0,y:1},tg:{x:0,y:1},raf:0,tm:0,last:0,t:0,still:0,mode:'run',nosensor:false,touchG:0,sensorOn:false,gotEv:0,lastEv:0,filled:false};
const lq=k=>L.set[k];
const clampN=(v,a,b)=>Math.max(a,Math.min(b,v));
const qq=()=>lq('lqSaver')?'bat':lq('lqQ');
const lqActive=()=>lq('lqOn')&&!$('#dq').value.trim();
function lqSize(){const r=lw.getBoundingClientRect();Q.W=Math.max(200,Math.round(r.width));Q.VH=Math.max(200,Math.round(r.height));Q.r=Math.round(clampN(Q.W/11,28,38));const n=Math.max(1,Q.bodies.size||APPS.length),area=n*Math.pow(Q.r*2.05,2)*1.35;Q.H=Math.max(Q.VH,Math.ceil(area/Q.W)+Q.VH*.3);Q.cam=clampN(Q.cam,0,Q.H-Q.VH)}
function lqSpawn(b,pre){const W=Q.W,r=Q.r,idx=b.i,s=L.set;b.r=r;const rainOn=lq('lqRain')&&lq('lqGrav')&&!pre;
 b.x=lq('lqRand')?r+Math.random()*(W-2*r):r+((idx*73)%Math.max(1,Math.floor((W-2*r)/8)))*8%(W-2*r);
 if(rainOn){b.y=Q.cam-r-Math.random()*Q.VH*.55;b.delay=Math.random()*(1.5+4.5*(lq('lqInt')/100));b.vy=30+Math.random()*110}else{b.y=Q.H-r-Math.random()*Q.H*.9;b.delay=0;b.vy=0}
 b.vx=(Math.random()-.5)*60;b.a=(Math.random()-.5)*1.2;b.va=(Math.random()-.5)*.5;b.df=.7+Math.random()*.8;b.m=.85+Math.random()*.4;b.ph=Math.random()*6.28;b.sp=0}
function lqSync(){const apps=APPS.filter(a=>!L.hidden.includes(a.pk)),keys=new Set(apps.map(a=>a.pk));let added=[];
 for(const [pk,b] of Q.bodies)if(!keys.has(pk)){b.el.remove();Q.bodies.delete(pk)}
 apps.forEach((a,i)=>{if(Q.bodies.has(a.pk))return;const el=document.createElement('div');el.className='lqb';el.innerHTML=`<div class="li">${icHTML(a.pk,44)}</div><div class="ln">${esc(lab(a.pk))}</div>`;lw.appendChild(el);const b={pk:a.pk,el,i,x:0,y:0,vx:0,vy:0,a:0,va:0,r:Q.r};Q.bodies.set(a.pk,b);added.push(b)});
 lqSize();Q.bodies.forEach(b=>{const s=Math.round(b.r*2);b.el.style.width=b.el.style.height=s+'px'});return added}
function lqPre(){const n=lq('lqQ')==='bat'?200:300;for(let i=0;i<n;i++)lqStep(1/60,1,true);Q.bodies.forEach(b=>{b.vx=b.vy=b.va=0})}
function lqStep(dt,iters,pre){const s=L.set,r=Q.r,W=Q.W,H=Q.H,bl=[];const e=clampN((lq('lqBounce')||0)/100,0,.9),liq=(lq('lqLiquid')||0)/100,G=1700*(.55+lq('lqInt')/220),damp=.12+liq*2.4;
 const g=pre?{x:0,y:1}:Q.g;let maxv=0;
 Q.bodies.forEach(b=>{if(!pre&&Q.t<b.delay)return;bl.push(b);b.vx+=g.x*G*dt;b.vy+=g.y*G*dt;const d=Math.max(0,1-damp*b.df*dt);b.vx*=d;b.vy*=d;b.x+=b.vx*dt;b.y+=b.vy*dt;b.a+=b.va*dt;b.va*=Math.max(0,1-4*dt);});
 if(lq('lqColl')!==false){for(let it=0;it<iters;it++){const cs=r*2,gr=new Map();bl.forEach(b=>{const k=(Math.floor(b.x/cs))+','+(Math.floor(b.y/cs));let a=gr.get(k);if(!a)gr.set(k,a=[]);a.push(b)});
  bl.forEach(a=>{const cx=Math.floor(a.x/cs),cy=Math.floor(a.y/cs);for(let ox=-1;ox<=1;ox++)for(let oy=-1;oy<=1;oy++){const c=gr.get((cx+ox)+','+(cy+oy));if(!c)continue;for(const b of c){if(b===a||b.i<a.i)continue;let dx=b.x-a.x,dy=b.y-a.y,d2=dx*dx+dy*dy,min=cs*.97;if(d2>=min*min||d2===0)continue;const d=Math.sqrt(d2),nx=dx/d,ny=dy/d,pen=min-d,im=1/a.m,jm=1/b.m,sm=im+jm;a.x-=nx*pen*(im/sm)*.9;a.y-=ny*pen*(im/sm)*.9;b.x+=nx*pen*(jm/sm)*.9;b.y+=ny*pen*(jm/sm)*.9;const rvx=b.vx-a.vx,rvy=b.vy-a.vy,vn=rvx*nx+rvy*ny;if(vn<0){const j=-(1+e*.8)*vn/sm;a.vx-=j*nx*im;a.vy-=j*ny*im;b.vx+=j*nx*jm;b.vy+=j*ny*jm;const tx=-ny,ty=nx,vt=rvx*tx+rvy*ty;a.va-=vt*.0012;b.va-=vt*.0012}}}})}}
 bl.forEach(b=>{let hit=0;if(b.x<r){b.x=r;if(b.vx<0){b.vx=-b.vx*e;if(Math.abs(b.vx)<25)b.vx=0}}else if(b.x>W-r){b.x=W-r;if(b.vx>0){b.vx=-b.vx*e;if(Math.abs(b.vx)<25)b.vx=0}}
  if(b.y>H-r){b.y=H-r;if(b.vy>0){b.vy=-b.vy*e;if(Math.abs(b.vy)<40)b.vy=0}hit=1;b.vx*=Math.max(0,1-5*dt);b.va+=(b.vx/r*.3-b.va)*Math.min(1,4*dt)}
  else if(b.y<r&&Q.t>0&&(g.y<0||pre)){b.y=r;if(b.vy<0){b.vy=-b.vy*e;if(Math.abs(b.vy)<40)b.vy=0}}
  if(b.va>.7)b.va=.7;else if(b.va<-.7)b.va=-.7;maxv=Math.max(maxv,Math.abs(b.vx)+Math.abs(b.vy))});return maxv}
function lqRender(){const r=Q.r,cam=Q.cam,t=Q.t,idle=lq('lqIdle')&&!lq('lqSaver');Q.bodies.forEach(b=>{const vis=Q.t>=b.delay&&b.y-cam>-r*2&&b.y-cam<Q.VH+r*2;if(!vis){if(b.shown){b.el.style.opacity=0;b.shown=0}return}
 let ox=0,oy=0,ra=b.a;if(idle&&Q.mode==='idle'){ox=Math.sin(t*.9+b.ph)*1.8;oy=Math.cos(t*1.1+b.ph)*1.8;ra+=Math.sin(t*.5+b.ph)*.02}
 b.el.style.transform=`translate3d(${(b.x-r+ox).toFixed(1)}px,${(b.y-r-cam+oy).toFixed(1)}px,0)`;if(!b.shown){b.el.style.opacity=1;b.shown=1}b.el.firstChild.style.transform=`rotate(${ra.toFixed(3)}rad)`})}
function lqLoop(ts){Q.raf=0;if(!Q.on)return;const bat=qq()==='bat';const dtms=ts-Q.last;if(bat&&dtms<30){Q.raf=requestAnimationFrame(lqLoop);return}if(!Q.drag&&(lw.clientHeight!==Q.VH||lw.clientWidth!==Q.W)&&lw.clientHeight>0&&!Q.rzp){Q.rzp=1;requestAnimationFrame(()=>{Q.rzp=0;lqRz()})}Q.last=ts;const dt=Math.min(.033,dtms/1000||.016);Q.t+=dt;
 // camera inertia
 if(Math.abs(Q.camV)>4&&!Q.drag){Q.cam=clampN(Q.cam+Q.camV*dt,0,Q.H-Q.VH);Q.camV*=Math.pow(.92,dt*60)}else if(!Q.drag)Q.camV=0;
 // gravity (smooth, gradual)
 if(Q.nosensor||!lq('lqTilt')||!lq('lqGrav')){Q.touchG*=Math.pow(.97,dt*60);Q.tg.x=lq('lqGrav')?Q.touchG:0;Q.tg.y=1}
 const k=1-Math.pow(1-.06,dt*60),gdx=Q.tg.x-Q.g.x,gdy=Q.tg.y-Q.g.y;Q.g.x+=gdx*k;Q.g.y+=gdy*k;
 let mv=0;if(Q.mode==='run'){const sub=qq()==='high'?2:1,it=qq()==='high'?2:1;for(let i=0;i<sub;i++)mv=Math.max(mv,lqStep(dt/sub,it,false))}
 lqRender();
 const calm=mv<10&&Math.abs(gdx)+Math.abs(gdy)<.01&&Q.bodies.size&&[...Q.bodies.values()].every(b=>Q.t>=b.delay);
 if(Q.mode==='run'){Q.still=calm?Q.still+1:0;if(Q.still>90){Q.mode='idle'}}
 if(Q.mode==='idle'){if(!calm){Q.mode='run';Q.still=0}else if(lq('lqIdle')&&!lq('lqSaver')){Q.tm=setTimeout(()=>{Q.tm=0;lqKick()},50);return}else{return}}
 Q.raf=requestAnimationFrame(lqLoop)}
function lqKick(){if(!Q.on||Q.raf||Q.tm)return;Q.raf=requestAnimationFrame(lqLoop)}
function lqWake(){Q.mode='run';Q.still=0;if(Q.tm){clearTimeout(Q.tm);Q.tm=0}lqKick()}
// sensors
let sLast=0;function onMotion(ev){const a=ev.accelerationIncludingGravity;if(!a||a.x==null||a.y==null)return;const now=performance.now(),gap=qq()==='bat'?50:16;if(now-sLast<gap)return;sLast=now;Q.gotEv=1;Q.nosensor=false;
 const k=.5+(lq('lqSens')||5)*.18;let gx=clampN(-a.x/9.81*k,-1.3,1.3),gy=clampN(a.y/9.81,-1.1,1.1);if(Math.hypot(gx,gy)<.3){gx=0;gy=.35}
 if(Math.abs(gx-Q.tg.x)>.03||Math.abs(gy-Q.tg.y)>.03)lqWake();Q.tg.x=gx;Q.tg.y=gy}
function lqSensor(on){if(on&&!Q.sensorOn&&lq('lqTilt')&&lq('lqGrav')){window.addEventListener('devicemotion',onMotion);Q.sensorOn=true;Q.gotEv=0;setTimeout(()=>{if(Q.sensorOn&&!Q.gotEv){Q.nosensor=true}},1500)}else if(!on&&Q.sensorOn){window.removeEventListener('devicemotion',onMotion);Q.sensorOn=false}}
function lqStart(){if(!lqActive()){lqStop();return}if(!$('#drawer').classList.contains('lq'))$('#drawer').classList.add('lq');Q.on=true;
 requestAnimationFrame(()=>{const first=!Q.filled;lqSize();const added=lqSync();const fresh=first||lq('lqEvery');
  if(fresh){Q.cam=Math.max(0,Q.H-Q.VH);Q.t=0;Q.bodies.forEach(b=>lqSpawn(b,!(lq('lqRain')&&lq('lqGrav'))));if(!(lq('lqRain')&&lq('lqGrav')))lqPre();Q.filled=true}
  else added.forEach(b=>{lqSpawn(b,false);b.delay=Q.t+Math.random()*.8});
  Q.cam=fresh?Math.max(0,Q.H-Q.VH):clampN(Q.cam,0,Q.H-Q.VH);loadIcons(lw);lqSensor(true);lqWake()})}
function lqStop(){Q.on=false;if(Q.raf){cancelAnimationFrame(Q.raf);Q.raf=0}if(Q.tm){clearTimeout(Q.tm);Q.tm=0}lqSensor(false);if($('#drawer').classList.contains('lq'))$('#drawer').classList.remove('lq')}
const _rdLq=renderDrawer;renderDrawer=function(){_rdLq.apply(this,arguments);if(lqActive()){$('#dlist').innerHTML='';const x=$('#dx');if(x)x.innerHTML=''}};
if(window.ResizeObserver)new ResizeObserver(()=>{if(Q.on)lqRz()}).observe(lw);
// observers: open/close, search typing, app install/uninstall
new MutationObserver(()=>{const on=$('#drawer').classList.contains('on');if(on&&lq('lqOn')){if(!Q.on)lqStart()}else if(!on&&Q.on)lqStop()}).observe($('#drawer'),{attributes:true,attributeFilter:['class']});
$('#dq').addEventListener('input',()=>{if($('#drawer').classList.contains('on')){if(lqActive()){$('#dlist').innerHTML='';const x=$('#dx');if(x)x.innerHTML=''}if(lqActive()&&!Q.on)lqStart();else if(!lqActive()&&Q.on)lqStop()}});
window.addEventListener('focus',()=>{if(Q.on){const a=lqSync();a.forEach(b=>{lqSpawn(b,false);b.delay=Q.t+Math.random()*.8});lqWake()}});
const lqRz=()=>{if(Q.on){requestAnimationFrame(()=>{lqSize();Q.bodies.forEach(b=>{b.r=Q.r;const s=Math.round(b.r*2);b.el.style.width=b.el.style.height=s+'px';b.x=clampN(b.x,b.r,Q.W-b.r);b.y=Math.min(b.y,Q.H-b.r)});lqWake()})}};window.addEventListener('resize',lqRz);window.addEventListener('orientationchange',()=>setTimeout(lqRz,250));if(window.visualViewport)visualViewport.addEventListener('resize',lqRz);
// touch: scroll world, tap to launch, touch-fallback gravity
let TP=null;
lw.addEventListener('pointerdown',e=>{try{lw.setPointerCapture(e.pointerId)}catch(x){}TP={x:e.clientX,y:e.clientY,lx:e.clientX,ly:e.clientY,t:performance.now(),lt:performance.now(),moved:false};Q.drag=true;Q.camV=0});
lw.addEventListener('pointermove',e=>{if(!TP)return;const now=performance.now(),dx=e.clientX-TP.lx,dy=e.clientY-TP.ly,dtt=Math.max(1,now-TP.lt);if(!TP.moved&&Math.hypot(e.clientX-TP.x,e.clientY-TP.y)>9)TP.moved=true;if(!TP.moved)return;
 Q.cam=clampN(Q.cam-dy,0,Q.H-Q.VH);Q.camV=-dy/dtt*1000*.8+Q.camV*.2;if(Q.nosensor||!lq('lqTilt'))Q.touchG=clampN(Q.touchG+dx*.004,-1,1);TP.lx=e.clientX;TP.ly=e.clientY;TP.lt=now;lqWake()});
function lqEnd(e){if(!TP)return;const P=TP;TP=null;Q.drag=false;if(!P.moved&&performance.now()-P.t<600){lqTap(e)}else if(performance.now()-P.lt>90)Q.camV=0}
lw.addEventListener('pointerup',lqEnd);lw.addEventListener('pointercancel',()=>{TP=null;Q.drag=false});
function lqTap(e){const rc=lw.getBoundingClientRect(),wx=e.clientX-rc.left,wy=e.clientY-rc.top+Q.cam;let best=null,bd=1e9;Q.bodies.forEach(b=>{if(Q.t<b.delay)return;const d=Math.hypot(b.x-wx,b.y-wy);if(d<bd){bd=d;best=b}});
 if(best&&bd<=best.r*1.02){best.el.classList.add('pr');setTimeout(()=>best.el.classList.remove('pr'),180);Q.mode='idle';Q.still=0;openApp(best.pk)}}
// settings
CAT6.liq=['💧','লিকুইড অ্যাপ ড্রয়ার','রেইন ফিজিক্স, টিল্ট, ব্যাটারি',[['💧 লিকুইড ড্রয়ার',[['💧','লিকুইড ড্রয়ার সেটিংস','liq']]]]];ROOTC.splice(2,0,'liq');
const _rs12=renderSet;renderSet=function(p){if(p==='cat:liq')p='liq';if(p!=='liq')return _rs12(p);SP=p;const s=L.set;
 $('#set').innerHTML=sHead('💧 লিকুইড অ্যাপ ড্রয়ার')+tgl('lqOn','লিকুইড ড্রয়ার চালু',s.lqOn)+
 `<details class="grp" open><summary>🌧️ বৃষ্টি ও পড়া<span></span></summary>${tgl('lqRain','রেইন অ্যানিমেশন',s.lqRain)}${tgl('lqRand','র‍্যান্ডম স্পন',s.lqRand)}${tgl('lqEvery','প্রতিবার রেইন অ্যানিমেশন',s.lqEvery)}${rng('lqInt','অ্যানিমেশন তীব্রতা',30,150,5,s.lqInt)}</details>`+
 `<details class="grp"><summary>⚙️ ফিজিক্স<span></span></summary>${tgl('lqGrav','গ্র্যাভিটি ফিজিক্স',s.lqGrav)}${tgl('lqColl','অ্যাপে অ্যাপে সংঘর্ষ',s.lqColl)}${rng('lqBounce','বাউন্স',0,90,5,s.lqBounce)}${rng('lqLiquid','তরলের মতো প্রবাহ (ঘনত্ব)',0,100,5,s.lqLiquid)}${tgl('lqIdle','আইডল ভাসা (হালকা দুলুনি)',s.lqIdle)}</details>`+
 `<details class="grp"><summary>📱 ফোন কাত করা<span></span></summary>${tgl('lqTilt','ডিভাইস টিল্ট ইন্টারঅ্যাকশন',s.lqTilt)}${rng('lqSens','গ্র্যাভিটি সংবেদনশীলতা (কম ← → বেশি)',1,10,1,s.lqSens)}<div style="color:var(--mut);font-size:12px;line-height:1.6;padding:6px 4px">সেন্সর না থাকলে/না চললে: স্ট্যাটিক গ্র্যাভিটি + আঙুলে অনুভূমিক টানলে ঝোঁক (টাচ-ভিত্তিক)।</div></details>`+
 `<details class="grp"><summary>🔋 পারফরম্যান্স<span></span></summary>${sel('lqQ','পারফরম্যান্স প্রিসেট',{high:'High Performance (পূর্ণ ফিজিক্স, ৬০fps)',bal:'Balanced (মাঝারি ফিজিক্স)',bat:'Battery Saver (হালকা, ৩০fps, কম সেন্সর)'},s.lqQ)}${tgl('lqSaver','ব্যাটারি সেভার মোড (সবকিছু হালকা)',s.lqSaver)}<div style="color:var(--mut);font-size:12px;line-height:1.6;padding:6px 4px">ফিজিক্স বিশ্রামে গেলে নিজে থেমে যায়; ড্রয়ার বন্ধ হলে সেন্সর ও অ্যানিমেশন সম্পূর্ণ বন্ধ।</div></details></div>`};
document.addEventListener('change',e=>{if($('#drawer').classList.contains('on')&&/^lq/.test(e.target.dataset&&e.target.dataset.k||'')){setTimeout(()=>{if(Q.on){if(!lq('lqOn'))lqStop();else{lqSensor(false);lqSensor(true);lqWake()}}},50)}},true);
window.__Q=Q;
