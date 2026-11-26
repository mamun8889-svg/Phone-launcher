// ===== v0.6: unified back-stack, side navigation, settings center, real quick actions, wallpaper layer, immersive =====
Object.assign(L.set,{sideOn:L.set.sideOn??true,sideEdge:L.set.sideEdge??true,sideW:L.set.sideW??78,backFirst:L.set.backFirst??true,eL:L.set.eL||'smart',eR:L.set.eR||'back',eB:L.set.eB||'hd',eT:L.set.eT||'notif',qaOff:L.set.qaOff||[],qaOrd:L.set.qaOrd||[]});
const SVG=(d,s=22)=>`<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="flex:0 0 auto"><path d="${d}"/></svg>`;
const SI={home:'M3 11l9-8 9 8v10h-6v-6H9v6H3z',apps:'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',bolt:'M13 2L4 14h7l-1 8 9-12h-7z',gear:'M12 9a3 3 0 100 6 3 3 0 000-6zM19.4 13a7.5 7.5 0 000-2l2-1.5-2-3.4-2.3 1a7 7 0 00-1.7-1L15 3.5h-4l-.4 2.6a7 7 0 00-1.7 1l-2.3-1-2 3.4 2 1.5a7.5 7.5 0 000 2l-2 1.5 2 3.4 2.3-1a7 7 0 001.7 1l.4 2.6h4l.4-2.6a7 7 0 001.7-1l2.3 1 2-3.4z',image:'M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4M9 9.5h.01',palette:'M12 3a9 9 0 100 18c1.5 0 2-1 1.5-2s0-2 1.5-2h2a3 3 0 003-3c0-5-4-11-8-11zM8 11h.01M12 8h.01M16 11h.01',sliders:'M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1M15 4v4M9 10v4M17 16v4',widgets:'M4 4h7v7H4zM13 4h7v4h-7zM13 11h7v9h-7zM4 14h7v6H4z',link:'M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1',ai:'M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z',info:'M12 3a9 9 0 100 18 9 9 0 000-18zM12 11v6M12 7.5v.5',menu:'M4 7h16M4 12h16M4 17h16',back:'M15 5l-7 7 7 7',x:'M6 6l12 12M18 6L6 18',shelf:'M5 4h14v16H5zM5 12h14',chev:'M9 5l7 7-7 7'};
const IS=(k,s)=>SVG(SI[k]||SI.info,s);

if(L.set.navV!==2){L.set.eL='back';L.set.eR='back';L.set.eB='miui';L.set.eT='notif';L.set.navV=2;try{save()}catch(x){}}
L.set.navMode=L.set.navMode||'both';
// ---------- native/immersive/back readiness
let immR=null;const imm=()=>{if(A2)immR=a2('navBar',!!L.set.sideOn);a2('gestEx')};imm();[300,1000,2500,5000].forEach(t=>setTimeout(imm,t));document.addEventListener('touchend',()=>setTimeout(imm,250),{passive:true});['focus','resize'].forEach(e=>window.addEventListener(e,imm));
document.addEventListener('visibilitychange',()=>{if(!document.hidden){imm();if($('#qp').classList.contains('on'))renderQP()}});
window.addEventListener('focus',()=>{if($('#qp').classList.contains('on'))renderQP()});
if(REAL&&typeof Android!=='undefined'&&Android.ready){try{Android.ready()}catch(e){}}

// ---------- CSS
const st6=document.createElement('style');st6.textContent=`
@keyframes fi{from{opacity:0;transform:scale(.985)}to{opacity:1;transform:none}}@keyframes pop{from{opacity:0;transform:translate(-50%,-47%) scale(.96)}to{opacity:1;transform:translate(-50%,-50%)}}
#drawer.on,#set.on,#ai.on,#shelf.on,#wp.on,#qp.on{animation:fi var(--spd,.2s) ease}
#sheet{top:50%;left:50%;right:auto;bottom:auto;transform:translate(-50%,-50%);width:min(90%,400px);border-radius:26px;padding:16px 8px;max-height:80%;box-shadow:0 20px 60px rgba(0,0,0,.55);z-index:20}#sheet.on{animation:pop .18s ease}
#shade{z-index:19}#shade.on{background:rgba(0,0,0,.5)}
#wall{position:fixed;inset:0;z-index:0;overflow:hidden;pointer-events:none}#wallov{position:fixed;inset:0;z-index:0;pointer-events:none}
#wall img,.wpv img{position:absolute;inset:0;width:100%;height:100%}
#home{z-index:1}#drawer,#fold,#set,#ai,#shelf{z-index:6}
#wp,#qp{position:fixed;inset:0;z-index:6;background:var(--bg);display:none;flex-direction:column;padding-top:env(safe-area-inset-top)}#wp.on,#qp.on{display:flex}#wp .in,#qp .in{flex:1;overflow:auto;padding:4px 16px 28px}
.tb button:not(#bmenu):not(#bgear){display:none}.tb button{width:40px;height:40px;display:flex;align-items:center;justify-content:center;padding:0}.tb{gap:10px}
#prof{padding-right:110px!important}
#edge,#edgeR,#edgeB,#edgeT{position:fixed;z-index:25}#edge{left:0;top:70px;bottom:50px;width:26px;touch-action:pan-y}#edgeR{right:0;top:70px;bottom:50px;width:26px;touch-action:pan-y}#edgeB{bottom:0;left:30px;right:30px;height:28px;touch-action:none}#edgeT{top:0;left:30px;right:30px;height:22px;touch-action:none}
#sidesc{position:fixed;inset:0;z-index:30;background:rgba(0,0,0,.5);opacity:0;pointer-events:none;transition:opacity .25s}#sidesc.on{opacity:1;pointer-events:auto}
#side{position:fixed;left:0;top:0;bottom:0;width:calc(var(--sw,78)*1%);max-width:340px;z-index:31;background:var(--sheet);color:var(--fg);transform:translateX(-102%);transition:transform .27s cubic-bezier(.2,.8,.2,1);display:flex;flex-direction:column;padding-top:env(safe-area-inset-top);box-shadow:8px 0 40px rgba(0,0,0,.45);border-radius:0 26px 26px 0;overflow:hidden}#side.on{transform:none}
#side .sh1{display:flex;align-items:center;gap:12px;padding:22px 20px 16px}#side .sh1 img{width:52px;height:52px;border-radius:50%;object-fit:cover;border:2px solid var(--acc)}#side .sh1 b{font-size:17px;display:block}#side .sh1 small{opacity:.7;font-size:12px}
#side .sl{flex:1;overflow:auto;padding:4px 10px 18px}#side .si{display:flex;align-items:center;gap:14px;padding:13px 14px;border-radius:16px;font-size:15.5px;min-height:48px}#side .si:active{background:var(--card)}#side .si small{opacity:.55;font-size:11.5px;margin-left:auto}#side .si svg{color:var(--acc)}
.cat{display:flex;align-items:center;gap:12px;padding:14px;margin:8px 0;border-radius:18px;background:var(--card)}.cat .t{flex:1}.cat .t b{display:block;font-size:15.5px}.cat .t small{opacity:.65;font-size:12px}.cat svg,.cat .ci{color:var(--acc)}.ci{font-size:22px}
.tag6{font-size:10.5px;padding:2px 8px;border-radius:10px;background:#8883;margin-left:6px;white-space:nowrap}
.qt{display:flex;flex-direction:column;align-items:center;gap:5px;padding:14px 4px 10px;border-radius:18px;background:var(--card);text-align:center;min-height:96px}.qt .qi{font-size:26px}.qt b{font-size:12.5px;font-weight:600}.qt small{font-size:10px;opacity:.7;line-height:1.25}.qt.on{background:var(--acc);color:#fff}.qt.on small{opacity:.9}
.qg{display:grid;grid-template-columns:repeat(3,1fr);gap:9px}.qs{padding:14px;border-radius:18px;background:var(--card);margin-bottom:9px}.qs input[type=range]{width:100%;margin-top:8px}
.wpv{position:relative;overflow:hidden;border-radius:22px;margin:8px auto 12px;height:44vh;max-width:100%;background:linear-gradient(160deg,var(--w1,#1b2a4a),var(--w2,#0b1020));box-shadow:0 8px 26px rgba(0,0,0,.4)}.wpv .pc{position:absolute;left:0;right:0;top:12%;text-align:center;color:#fff;font-size:34px;font-weight:300;text-shadow:0 2px 8px #0008;z-index:2}.wpv .po{position:absolute;inset:0;z-index:1}
.wpt{display:flex;gap:9px;overflow:auto;padding:4px 0}.wpt img{width:64px;height:100px;object-fit:cover;border-radius:12px;border:2px solid transparent;flex:0 0 auto}
.row>.btn:first-child{flex:0 0 auto!important}
.seg{display:flex;gap:6px}
details.grp{margin:8px 0;border-radius:18px;background:var(--card);overflow:hidden}details.grp summary{list-style:none;padding:14px 16px;font-weight:600;display:flex;justify-content:space-between;align-items:center}details.grp summary::-webkit-details-marker{display:none}details.grp summary span{opacity:.6;font-size:12px;font-weight:400}details.grp summary::after{content:'▾';margin-left:10px;opacity:.7}details.grp[open] summary::after{content:'▴'}details.grp .ch{margin:0;border-radius:0;border-top:1px solid #8882;background:transparent}
#set .ch>div:first-child{flex:1;min-width:0}#set .ch select{flex:0 1 48%;max-width:48%;text-overflow:ellipsis}
#nbar{position:fixed;left:0;right:0;bottom:0;height:46px;z-index:26;display:none;justify-content:space-around;align-items:center;background:var(--sheet);border-top:1px solid #8883}#nbar button{background:none;border:0;color:var(--fg);width:30%;height:100%;display:flex;align-items:center;justify-content:center}#nbar button:active{background:var(--card)}
body.nbar #home,body.nbar #drawer,body.nbar #set,body.nbar #wp,body.nbar #qp,body.nbar #ai,body.nbar #shelf,body.nbar #fold{bottom:46px}body.nbar #edge,body.nbar #edgeR{bottom:60px}.seg .btn.p{background:var(--acc);color:#fff}
`;document.head.appendChild(st6);

// ---------- DOM
const wall=document.createElement('div');wall.id='wall';const wallov=document.createElement('div');wallov.id='wallov';document.body.insertBefore(wallov,document.body.firstChild);document.body.insertBefore(wall,document.body.firstChild);
['wp','qp'].forEach(i=>{const d=document.createElement('div');d.id=i;document.body.appendChild(d)});
const edge=document.createElement('div');edge.id='edge';document.body.appendChild(edge);const EG={};['R','B','T'].forEach(k=>{const d=document.createElement('div');d.id='edge'+k;document.body.appendChild(d);EG[k]=d});
const scrim=document.createElement('div');scrim.id='sidesc';document.body.appendChild(scrim);
const side=document.createElement('div');side.id='side';document.body.appendChild(side);
const dt6=$('#dtool'),bd6=document.createElement('button');bd6.id='bmenu2';bd6.className='btn';bd6.innerHTML=IS('menu',20);bd6.onclick=()=>openSide();bd6.style.cssText='position:absolute;left:16px;bottom:calc(18px + env(safe-area-inset-bottom));width:50px;height:50px;border-radius:50%;display:flex;align-items:center;justify-content:center;padding:0;z-index:3;box-shadow:0 4px 14px #0006';$('#drawer').appendChild(bd6);
const tb6=$('.tb');const bm=document.createElement('button');bm.id='bmenu';bm.title='মেনু';bm.innerHTML=IS('menu');tb6.insertBefore(bm,tb6.firstChild);
const bg=document.createElement('button');bg.id='bgear';bg.title='সেটিংস';bg.innerHTML=IS('gear');tb6.appendChild(bg);

// ---------- wallpaper store
const WPK='ail.wp',WDEF={img:'',fit:'cover',zoom:100,px:50,py:50,dim:0,grad:true};
let WP={cur:{...WDEF},rec:[]};try{const j=JSON.parse(localStorage.getItem(WPK)||'null');if(j&&j.cur)WP={cur:{...WDEF,...j.cur},rec:j.rec||[]}}catch(e){}
if(!WP.cur.img&&L.set.wallImg){WP.cur.img=L.set.wallImg}
function wpSave(){for(let k=0;k<5;k++){try{localStorage.setItem(WPK,JSON.stringify(WP));return true}catch(e){if(WP.rec.length)WP.rec.pop();else return false}}return false}
const wImg=c=>c.img?`<img src="${c.img}" alt="" style="object-fit:${c.fit==='fit'?'contain':'cover'};object-position:${c.px}% ${c.py}%;transform-origin:${c.px}% ${c.py}%;transform:scale(${c.zoom/100})">`:'';
const wOv=c=>`${c.dim?`linear-gradient(rgba(0,0,0,${c.dim/100}),rgba(0,0,0,${c.dim/100}))${c.grad?',':''}`:''}${c.grad?'linear-gradient(rgba(0,0,0,.38),rgba(0,0,0,0) 30%,rgba(0,0,0,0) 62%,rgba(0,0,0,.5))':''}`||'none';
function applyWall(){if(applyWall.n!==!!L.set.sideOn){applyWall.n=!!L.set.sideOn;imm()}const c=WP.cur,sig=[c.img.length,c.img.slice(-30),c.fit,c.zoom,c.px,c.py,c.dim,c.grad].join('|');document.documentElement.style.setProperty('--sw',L.set.sideW||78);[edge,EG.R,EG.B,EG.T].forEach(d=>d.style.display=L.set.sideEdge?'block':'none');bm.style.display=L.set.sideOn?'flex':'none';if(applyWall.s===sig)return;applyWall.s=sig;wall.innerHTML=wImg(c);wallov.style.background=c.img?wOv(c):'none';document.body.classList.toggle('haswall',!!c.img)}
const _as6=applyStyle;applyStyle=function(){_as6();applyWall()};

// ---------- view manager + back stack
const NAV=[];window.__NAV=NAV;
const sideOpen=()=>side.classList.contains('on');
function openSide(){if(!L.set.sideOn)return;hideSheet();side.style.transition='';side.style.transform='';renderSide();side.classList.add('on');scrim.classList.add('on');scrim.style.opacity=''}
function closeSide(){side.style.transition='';side.style.transform='';side.classList.remove('on');scrim.classList.remove('on');scrim.style.opacity=''}
function hideAll(){['#set','#wp','#qp','#ai','#shelf','#fold'].forEach(q=>$(q).classList.remove('on'));if(DOPEN)closeDrawer();hideSheet();closeSide()}
function showHome(){NAV.length=0;hideAll()}
function render(v){hideAll();const[k,p]=[v.split(':')[0],v.slice(v.indexOf(':')+1)];
 if(k==='apps')openDrawer(false);else if(k==='qp'){renderQP();$('#qp').classList.add('on')}else if(k==='wp')openWP();else if(k==='ai'){openAI();$('#ai').classList.add('on')}else if(k==='shelf'){openShelf();$('#shelf').classList.add('on')}else if(k==='set'){$('#set').classList.add('on');renderSet(p)}}
function go(v,reset){if(reset||!panelOn())NAV.length=0;if(NAV[NAV.length-1]!==v)NAV.push(v);render(v)}
const _o5=openSettings;
openSettings=function(p){p=(typeof p==='string'&&p)?p:'root';if(p==='wall'||p==='wp')return go('wp');if(p==='qa')return go('qp');if(p==='close')return showHome();
 const v='set:'+p;if(!panelOn())NAV.length=0;if(NAV[NAV.length-1]!==v){if(!$('#set').classList.contains('on'))hideAll();NAV.push(v)}$('#set').classList.add('on');renderSet(p)};
const panelOn=()=>['#set','#wp','#qp','#ai','#shelf'].some(q=>$(q).classList.contains('on'))||DOPEN;
let lastHomeBack=0;
window.__back=function(){
 if($('#sheet').classList.contains('on'))return hideSheet();
 if(sideOpen())return closeSide();
 if($('#fold').classList.contains('on'))return $('#fold').classList.remove('on');
 if(typeof EDIT!=='undefined'&&EDIT&&typeof setEdit==='function')return setEdit(false);
 if(NAV.length&&!panelOn())NAV.length=0;
 if(NAV.length){NAV.pop();if(NAV.length)render(NAV[NAV.length-1]);else showHome();return}
 if(DOPEN)return closeDrawer();
 for(const q of ['#ai','#shelf','#set','#wp','#qp'])if($(q).classList.contains('on'))return $(q).classList.remove('on');
 if(L.set.backFirst&&CUR>0){CUR=0;$('#pages').scrollTo({left:0,behavior:'smooth'});return}
 const n=Date.now();if(n-lastHomeBack>1500)toast('আপনি হোম স্ক্রিনে আছেন');lastHomeBack=n};

// ---------- side navigation
const SN=[['home','home','হোম','Home'],['apps','apps','অ্যাপস','Apps'],['qp','bolt','কুইক অ্যাকশন','Quick Actions'],['set','gear','সেটিংস','Settings'],['wp','image','ওয়ালপেপার','Wallpaper'],['appear','palette','অ্যাপিয়ারেন্স','Appearance'],['custom','sliders','কাস্টমাইজেশন','Customization'],['widgets','widgets','উইজেট','Widgets'],['short','link','শর্টকাট','Shortcuts'],['ai','ai','AI ফিচার','AI Features'],['shelf','shelf','স্মার্ট শেল্ফ','Shelf'],['about','info','সম্পর্কে','About']];
function renderSide(){side.innerHTML=`<div class="sh1"><img src="${AVATAR}" alt=""><div><b>${esc(L.set.pname||'আমার ফোন')}</b><small>${N.isHome()?'✅ ডিফল্ট লঞ্চার':'⚠️ ডিফল্ট নয়'}</small></div></div><div class="sl">${SN.map(s=>`<div class="si" data-sn="${s[0]}">${IS(s[1])}<span>${s[2]}</span><small>${s[3]}</small></div>`).join('')}</div>`}
function sideGo(k){closeSide();NAV.length=0;hideAll();
 if(k==='home')return;if(k==='apps')return go('apps',1);if(k==='qp')return go('qp',1);if(k==='wp')return go('wp',1);if(k==='ai')return go('ai',1);if(k==='shelf')return go('shelf',1);
 if(k==='widgets')return widgetPick();
 openSettings({set:'root',appear:'cat:app',custom:'cat:custom',short:'cat:short',about:'about'}[k])}
bm.onclick=()=>openSide();bg.onclick=()=>{closeSide();NAV.length=0;hideAll();openSettings('root')};scrim.onclick=()=>closeSide();
side.addEventListener('click',e=>{const i=e.target.closest('[data-sn]');if(i)sideGo(i.dataset.sn)});
// edge swipe (strip catches touches so pages don't scroll) + swipe-left-to-close
let ES=null;edge.addEventListener('touchstart',e=>{const t=e.touches[0];ES={x:t.clientX,y:t.clientY,on:false};},{passive:true});
edge.addEventListener('touchmove',e=>{if(!ES)return;const t=e.touches[0],dx=t.clientX-ES.x,dy=Math.abs(t.clientY-ES.y);if(!ES.on){if(dx>12&&dx>dy*1.4){ES.on=true;if((L.set.eL!=='smart'&&L.set.eL!=='side')||panelOn()||sideOpen()){return}renderSide();side.style.transition='none';scrim.style.transition='none';scrim.classList.add('on')}else if(dy>24){ES=null;return}}
 if(ES.on){const w=side.offsetWidth;side.style.transform=`translateX(${Math.min(0,-w+dx)}px)`;scrim.style.opacity=Math.min(1,dx/w)}},{passive:true});
edge.addEventListener('touchend',e=>{if(!ES)return;const on=ES.on,t=e.changedTouches[0],dx=t.clientX-ES.x;ES=null;scrim.style.transition='';if(!on)return;if(dx>70)edgeAct(L.set.eL);else closeSide()},{passive:true});
let SS=null;side.addEventListener('touchstart',e=>{const t=e.touches[0];SS={x:t.clientX,y:t.clientY}},{passive:true});
side.addEventListener('touchend',e=>{if(!SS)return;const t=e.changedTouches[0],dx=t.clientX-SS.x,dy=Math.abs(t.clientY-SS.y);SS=null;if(dx<-60&&Math.abs(dx)>dy*1.5)closeSide()},{passive:true});

// ---------- settings center
const CAT6={
 gen:['⚙️','সাধারণ','লঞ্চার, প্রোফাইল, ভাষা, থিম',[['🏠 লঞ্চার ও পরিচয়',[['🏠','ডিফল্ট লঞ্চার সেট করুন','act:home'],['👤','প্রোফাইল ও পরিচয়','prof'],['🗂️','ওয়ার্কস্পেস','ws']]],['🌐 ভাষা ও থিম',[['🌐','ভাষা','info:এখন শুধু বাংলা ইন্টারফেস আছে। বহুভাষা সাপোর্ট এখনো তৈরি হয়নি।','ni'],['🎭','থিম','themes']]]]],
 app:['🎨','অ্যাপিয়ারেন্স','ওয়ালপেপার, আইকন, ফন্ট, রং, অ্যানিমেশন',[['🖼️ ওয়ালপেপার',[['🖼️','ওয়ালপেপার বদলান','wp'],['🌈','গ্রেডিয়েন্ট ও সময়ভিত্তিক','wallold']]],['🔷 আইকন ও লেখা',[['🔷','আইকন স্টাইল ও স্বচ্ছতা','icons'],['🔤','ফন্ট','fonts']]],['🎭 রং ও গতি',[['🎭','রং ও থিম','themes'],['✨','অ্যানিমেশন','anim']]]]],
 home:['🏠','হোম স্ক্রিন','ঘড়ি, গ্রিড, ডক, ড্রয়ার, উইজেট',[['🏠 হোম পেজ',[['🕐','ঘড়ি, গ্রিড ও ডক','hs']]],['🗂️ ড্রয়ার ও ফোল্ডার',[['🗂️','অ্যাপ ড্রয়ার','drawer'],['📁','ফোল্ডার','folders']]],['🧩 উইজেট ও খোঁজা',[['🧩','উইজেট যোগ করুন','act:widgets'],['🔎','কন্টাক্ট/ফাইল খোঁজা','srch']]]]],
 nav:['🧭','নেভিগেশন','সাইড মেনু, জেসচার, Back',[['☰ নেভিগেশন ও Back',[['☰','নেভিগেশন ধরন, সাইড মেনু, কিনারার জেসচার','nav']]],['👆 জেসচার',[['👆','হোম জেসচার (সোয়াইপ, ডাবল ট্যাপ)','gest']]]]],
 qa:['⚡','কুইক অ্যাকশন','নির্বাচন ও ক্রম',[['⚡ কুইক অ্যাকশন',[['⚙️','বাছাই ও ক্রম','qsel'],['⚡','প্যানেল খুলুন','act:qp']]]]],
 ai:['🤖','AI','সহকারী ও অফলাইন ফিচার',[['🤖 সহকারী',[['🤖','AI সহকারী','act:ai']]],['🧠 অফলাইন ফিচার (এখনো নেই)',[['🧠','Offline AI মডেল','info:এই লঞ্চারে অফলাইন AI মডেল এখনো নেই (Not Implemented)। বর্তমান সহকারী নিয়মভিত্তিক।','ni'],['📂','ফাইল অর্গানাইজার','info:ফাইল অর্গানাইজার আলাদা “AI Phone Organizer” অ্যাপে আছে; এখানে যুক্ত হয়নি (Not Implemented)।','ni'],['🖼️','ইমেজ ফিচার','info:ইমেজ ফিচার আলাদা অর্গানাইজার অ্যাপে আছে; লঞ্চারে নেই (Not Implemented)।','ni'],['📄','ডকুমেন্ট ফিচার','info:এখনো তৈরি হয়নি (Not Implemented)।','ni']]]]],
 sec:['🔒','সিকিউরিটি ও প্রাইভেসি','অ্যাপ লক, প্রাইভেসি, পারমিশন',[['🔐 লক',[['🔐','অ্যাপ লক (PIN/বায়োমেট্রিক)','info:অ্যাপ লক এখনো তৈরি হয়নি — আপনার নির্দেশনার অপেক্ষায় (Not Implemented)।','ni']]],['🛡️ প্রাইভেসি ও পারমিশন',[['🛡️','প্রাইভেসি সেটিংস','sec'],['🔑','পারমিশন স্ট্যাটাস','perm']]]]],
 adv:['🔧','অ্যাডভান্সড','পারফরম্যান্স, ব্যাটারি, ডিবাগ, ব্যাকআপ',[['🚀 পারফরম্যান্স ও ব্যাটারি',[['🚀','অ্যানিমেশন (পারফরম্যান্স)','anim'],['🔋','ব্যাটারি অপ্টিমাইজেশন','os:android.settings.IGNORE_BATTERY_OPTIMIZATION_SETTINGS']]],['🧪 ডেভেলপার',[['🧪','ফিচারের অবস্থা / ডিবাগ','stat'],['🔌','Shizuku / ADB ব্রিজ','adv'],['📊','ড্যাশবোর্ড','dash']]],['💾 ব্যাকআপ ও রিসেট',[['💾','ব্যাকআপ ও রিস্টোর','bak'],['♻️','রিসেট','reset']]],['❓ সাহায্য',[['❓','সাহায্য ও টিপস','help']]]]],
 custom:['🎛️','কাস্টমাইজেশন','আইকন, থিম, ফন্ট, ফোল্ডার, জেসচার, প্রোফাইল',[['🎨 চেহারা',[['🔷','আইকন','icons'],['🎭','থিম','themes'],['🔤','ফন্ট','fonts'],['✨','অ্যানিমেশন','anim']]],['🏠 হোম ও ড্রয়ার',[['🏠','হোম স্ক্রিন','hs'],['🗂️','অ্যাপ ড্রয়ার','drawer'],['📁','ফোল্ডার','folders']]],['👤 অন্যান্য',[['👆','জেসচার','gest'],['👤','প্রোফাইল','prof']]]]],
 short:['🔗','শর্টকাট','জেসচার ও কুইক অ্যাকশন',[['🔗 শর্টকাট',[['👆','জেসচার শর্টকাট','gest'],['⚡','কুইক অ্যাকশন বাছাই','qsel'],['▶️','কুইক অ্যাকশন প্যানেল','act:qp'],['📌','অ্যাপের লং-প্রেস শর্টকাট','info:অ্যাপের নিজস্ব শর্টকাট দেখাতে LauncherApps API লাগে — এখনো যুক্ত হয়নি (Not Implemented)।','ni']]]]]};
const ROOTC=['gen','app','home','nav','qa','ai','sec','adv'];
const sHead=(T,back=true)=>`<div class="row" style="padding:14px 16px">${back?`<button class="btn" data-x="root" aria-label="পেছনে">‹ পেছনে</button>`:''}<b style="font-size:18px;flex:1;margin-left:6px">${T}</b><button class="btn" data-x="close">✕</button></div><div class="in">`;
function rowHTML(r){const t=r[3]==='ni'?'<span class="tag6">Not Implemented</span>':r[3]==='lim'?'<span class="tag6">Android Limited</span>':'';return `<div class="ch" data-go="${esc(r[2])}"><div><span class="ec">${r[0]}</span>${r[1]}${t}</div><div>›</div></div>`}
function renderSet(p){const S=$('#set'),s=L.set;SP=p;
 if(p==='root'){S.innerHTML=sHead('⚙️ সেটিংস')+`<input class="t" data-sq placeholder="🔍 সেটিংস খুঁজুন (যেমন: আইকন বড় করতে চাই)" style="width:100%;margin-bottom:8px"><div id="sres"></div>`+ROOTC.map(k=>{const c=CAT6[k];return `<div class="cat" data-go="cat:${k}"><span class="ci">${c[0]}</span><div class="t"><b>${c[1]}</b><small>${c[2]}</small></div>${IS('chev',18)}</div>`}).join('')+`<div class="cat" data-go="about"><span class="ci">ℹ️</span><div class="t"><b>সম্পর্কে</b><small>সংস্করণ, ডিফল্ট লঞ্চার, অবস্থা</small></div>${IS('chev',18)}</div></div>`;return}
 if(p.startsWith('cat:')){const c=CAT6[p.slice(4)];if(!c)return renderSet('root');const gs=c[3],one=gs.length===1;S.innerHTML=sHead(c[0]+' '+c[1])+`<div style="color:var(--mut);font-size:12.5px;padding:2px 4px 8px">${c[2]}</div>`+gs.map((g,k)=>one?g[1].map(rowHTML).join(''):`<details class="grp" ${k===0?'open':''}><summary>${g[0]}<span>${g[1].length}</span></summary>${g[1].map(rowHTML).join('')}</details>`).join('')+'</div>';return}
 if(p==='nav'){S.innerHTML=sHead('☰ সাইড নেভিগেশন ও Back')+sel('navMode','নেভিগেশন ধরন',{gest:'শুধু জেসচার',btn:'শুধু বোতাম (অ্যাপের নিজস্ব বার)',both:'জেসচার + বোতাম'},s.navMode)+tgl('sideOn','সাইড নেভিগেশন চালু',s.sideOn)+tgl('sideEdge','কিনারার সোয়াইপ জেসচার (চার দিক)',s.sideEdge)+sel('eL','⬅️ বাম কিনারা → ডানে সোয়াইপ',EA,s.eL)+sel('eR','➡️ ডান কিনারা → বামে সোয়াইপ',EA,s.eR)+sel('eB','⬇️ নিচের কিনারা → উপরে সোয়াইপ',EA,s.eB)+sel('eT','⬆️ উপরের কিনারা → নিচে সোয়াইপ',EA,s.eT)+rng('sideW','প্যানেলের প্রস্থ (%)',60,90,2,s.sideW)+tgl('backFirst','হোমে Back চাপলে প্রথম পেজে ফিরুন',s.backFirst)+`<div style="color:var(--mut);font-size:12.5px;line-height:1.7;padding:10px 4px">• Back-এর ক্রম: ডায়ালগ → সাইড মেনু → সেটিংসের সাব-পেজ (আগের পেজে) → সেটিংস মূল পেজ → হোম। হোমে Back দিলে লঞ্চার কখনো বন্ধ হয় না।<br>• জেসচার-নেভিগেশনে বাম কিনারার সোয়াইপ Android নিজেই Back হিসেবে ধরে। অ্যাপ শুধু বাম কিনারার মাঝের প্রায় ২০০dp অংশ (স্ক্রিনের মাঝামাঝি) ছাড়িয়ে নিতে পারে — তাই সোয়াইপ মাঝখান থেকে করুন। কাজ না করলে ☰ বোতাম ব্যবহার করুন (Android Limited)।<br>• সাইড নেভিগেশন চালু থাকলে ফোনের নিচের বার (তিন বোতাম) লুকানো থাকে; বন্ধ করলে ফিরে আসে। লুকানো অবস্থায় নিচ থেকে টানলে সাময়িক দেখা যায়।</div></div>`;return}
 if(p==='qsel'){const o=qOrder(true);S.innerHTML=sHead('⚡ কুইক অ্যাকশন বাছাই')+o.map((q,i)=>`<div class="ch"><div><span class="ec">${q.i}</span>${q.n}</div><div><button class="btn" data-qo="${q.id}:-1" ${i?'':'disabled'}>▲</button> <button class="btn" data-qo="${q.id}:1" ${i<o.length-1?'':'disabled'}>▼</button> <button class="btn ${s.qaOff.includes(q.id)?'':'p'}" data-qt="${q.id}">${s.qaOff.includes(q.id)?'বন্ধ':'চালু'}</button></div></div>`).join('')+`<div class="ch"><div>ডিফল্ট ক্রমে ফেরান</div><button class="btn" data-qo="reset">রিসেট</button></div></div>`;return}
 if(p==='about'){S.innerHTML=sHead('ℹ️ সম্পর্কে')+`<div class="cat"><span class="ci">🏠</span><div class="t"><b>AI Personal Launcher</b><small>সংস্করণ ০.৬ · bd.ailauncher.home</small></div></div><div class="ch"><div>ডিফল্ট হোম</div><div>${N.isHome()?'✅ হ্যাঁ':'না'}</div></div><div class="ch"><div>নেভ বার লুকানো (ইমারসিভ)<div style="font-size:12px;color:var(--mut)">Android2: ${A2?'সংযুক্ত':'নেই'} · নতুন মেথড: ${A2&&typeof Android2.immersive==='function'?'আছে':'নেই'} · কলের ফল: ${String(immR)}</div></div><button class="btn p" data-go="act:imm">আবার চেষ্টা</button></div><div class="ch"><div>পুরো ফিচারের অবস্থা</div><button class="btn" data-go="stat">দেখুন</button></div><div style="color:var(--mut);font-size:12px;line-height:1.7;padding:10px 4px">নেটিভ কোড (টর্চ, ব্রাইটনেস, ভলিউম, লক, স্ক্রিনশট) ডিভাইসে আপনার পরীক্ষার অপেক্ষায় — যা কাজ করে না তা UI-তে স্পষ্ট লেখা থাকে।</div></div>`;return}
 if(p==='wallold')return _o5('wall');
 _o5(p)}

// ---------- quick actions
const QT=[
 {id:'torch',i:'🔦',n:'টর্চ',k:'direct'},{id:'bri',i:'☀️',n:'ব্রাইটনেস',k:'slider'},{id:'vol',i:'🔊',n:'ভলিউম',k:'slider'},
 {id:'wifi',i:'📶',n:'Wi-Fi / ইন্টারনেট',k:'panel',a:'android.settings.panel.action.INTERNET_CONNECTIVITY',fb:'android.settings.WIFI_SETTINGS'},
 {id:'data',i:'📡',n:'মোবাইল ডেটা',k:'panel',a:'android.settings.panel.action.INTERNET_CONNECTIVITY',fb:'android.settings.DATA_ROAMING_SETTINGS'},
 {id:'bt',i:'🔵',n:'ব্লুটুথ',k:'set',a:'android.settings.BLUETOOTH_SETTINGS'},
 {id:'rot',i:'🔄',n:'অটো-রোটেট',k:'write'},
 {id:'shot',i:'📸',n:'স্ক্রিনশট',k:'acc',g:9},{id:'lock',i:'🔒',n:'স্ক্রিন লক',k:'acc',g:8},
 {id:'noti',i:'🔔',n:'নোটিফিকেশন',k:'acc',g:4},{id:'rec',i:'🗂️',n:'রিসেন্ট অ্যাপস',k:'acc',g:3},
 {id:'dnd',i:'🌙',n:'বিরক্ত করবেন না',k:'set',a:'android.settings.ZEN_MODE_SETTINGS'},
 {id:'air',i:'✈️',n:'ফ্লাইট মোড',k:'set',a:'android.settings.AIRPLANE_MODE_SETTINGS'},
 {id:'batt',i:'🔋',n:'ব্যাটারি',k:'set',a:'android.intent.action.POWER_USAGE_SUMMARY'},
 {id:'loc',i:'📍',n:'লোকেশন',k:'set',a:'android.settings.LOCATION_SOURCE_SETTINGS'},
 {id:'nfc',i:'📲',n:'NFC',k:'panel',a:'android.settings.panel.action.NFC',fb:'android.settings.NFC_SETTINGS'},
 {id:'stor',i:'💽',n:'স্টোরেজ',k:'set',a:'android.settings.INTERNAL_STORAGE_SETTINGS'},
 {id:'all',i:'⚙️',n:'সব সেটিংস',k:'set',a:'android.settings.SETTINGS'}];
function qOrder(all){const ord=L.set.qaOrd||[],l=[...QT].sort((a,b)=>{const x=ord.indexOf(a.id),y=ord.indexOf(b.id);return(x<0?999:x)-(y<0?999:y)||QT.indexOf(a)-QT.indexOf(b)});return all?l:l.filter(q=>!L.set.qaOff.includes(q.id))}
const QS={torch:false};window.__qalog=[];
const canW=()=>A2?!!a2('canWrite'):false,accOn=()=>A2?!!a2('accOn'):false;
function qState(q){
 if(!A2)return q.k==='direct'||q.k==='slider'?['ডেমো (ব্রাউজার)','']:q.k==='panel'||q.k==='set'?['সেটিংস পেজ','']:['শুধু Android-এ',''];
 if(q.k==='direct')return['সরাসরি অন/অফ',QS.torch?'on':''];
 if(q.k==='panel')return['সিস্টেম প্যানেল · সরাসরি অন/অফ Android দেয় না',''];
 if(q.k==='set')return['সেটিংস পেজ খোলে',''];
 if(q.k==='write'){const w=canW();return[w?'সরাসরি':'অনুমতি দরকার',w&&a2('getRotation')?'on':'']}
 if(q.k==='acc')return[accOn()?'সরাসরি':'Accessibility দরকার',''];return['','']}
function renderQP(){const P=$('#qp'),list=qOrder();let sl='',tl='';
 for(const q of list){const[st,on]=qState(q);
  if(q.k==='slider'){if(q.id==='bri'){const w=canW();sl+=`<div class="qs"><div style="display:flex;justify-content:space-between"><b>☀️ ব্রাইটনেস</b><small style="opacity:.7">${A2?(w?'সরাসরি':'অনুমতি দরকার'):'ডেমো'}</small></div>${A2&&!w?'<button class="btn p" style="margin-top:8px" data-q="perm">Modify system settings অনুমতি দিন</button>':`<input type="range" min="1" max="255" value="${A2?a2('getBrightness'):128}" data-qs="bri">`}</div>`}
   else sl+=`<div class="qs"><div style="display:flex;justify-content:space-between"><b>🔊 ভলিউম (মিডিয়া)</b><small style="opacity:.7">${A2?'সরাসরি':'ডেমো'}</small></div><input type="range" min="0" max="100" value="${A2?Math.max(0,a2('setVolume',-1)):50}" data-qs="vol"></div>`;continue}
  tl+=`<div class="qt ${on}" data-q="${q.id}"><span class="qi">${q.i}</span><b>${q.n}${q.id==='batt'&&N.sys()?` ${bn(N.sys().batt)}%`:''}</b><small>${st}</small></div>`}
 P.innerHTML=`<div class="row" style="padding:14px 16px"><button class="btn" data-x="root">‹ পেছনে</button><b style="font-size:18px;flex:1;margin-left:6px">⚡ কুইক অ্যাকশন</b><button class="btn" data-x="close">✕</button></div><div class="in">${sl}<div class="qg">${tl||'<div style="color:var(--mut)">সব অ্যাকশন বন্ধ — সেটিংস › কুইক অ্যাকশন থেকে চালু করুন।</div>'}</div><div style="color:var(--mut);font-size:12px;line-height:1.7;padding:12px 4px">• “সরাসরি” = অ্যাপ নিজেই কাজটি করে।<br>• Wi-Fi, মোবাইল ডেটা, ব্লুটুথ, ফ্লাইট মোড, DND: Android সাধারণ অ্যাপকে সরাসরি অন/অফ করতে দেয় না — সিস্টেম প্যানেল/সেটিংস খোলা হয়।<br>• স্ক্রিনশট, স্ক্রিন লক, নোটিফিকেশন, রিসেন্টস: Accessibility সার্ভিস চালু লাগে (এটি স্ক্রিনের কিছু পড়ে না)।<br>• ব্রাইটনেস ও অটো-রোটেট: “Modify system settings” অনুমতি লাগে।</div></div>`}
function dlg(t,b,btns){showSheet(`<h4>${t}</h4><div style="padding:4px 16px 8px;line-height:1.7;font-size:14px">${b}</div>${btns.map(x=>`<button data-dg="${x[0]}">${x[1]}</button>`).join('')}`)}
function qRun(id){const q=QT.find(x=>x.id===id);if(!q)return;window.__qalog.push(id);
 if(!A2){if(q.k==='direct'){QS.torch=!QS.torch;window.__torch=QS.torch;toast('ডেমো: টর্চ '+(QS.torch?'চালু':'বন্ধ'));return renderQP()}if(q.k==='panel'||q.k==='set'){return osOpen(q.a)}return toast('এটি শুধু Android ডিভাইসে কাজ করে')}
 if(q.k==='direct'){const n=!QS.torch;if(a2('torch',n)){QS.torch=n;toast(n?'টর্চ চালু':'টর্চ বন্ধ')}else toast('টর্চ চালানো যায়নি — ফ্ল্যাশ নেই বা অন্য অ্যাপ ব্যবহার করছে');return renderQP()}
 if(q.k==='panel'){if(a2('open',q.a)!==true&&q.fb)osOpen(q.fb);return}
 if(q.k==='set'){return osOpen(q.a)}
 if(q.k==='write'){if(!canW())return dlg('অনুমতি দরকার','অটো-রোটেট বদলাতে “Modify system settings” অনুমতি লাগে। পরের পেজে এই অ্যাপের জন্য অন করুন, তারপর ফিরে আসুন।',[['perm','অনুমতি দিন'],['x','এখন নয়']]);const n=!a2('getRotation');a2('rotation',n);toast('অটো-রোটেট '+(n?'চালু':'বন্ধ'));return renderQP()}
 if(q.k==='acc'){if(!accOn())return dlg('Accessibility সার্ভিস দরকার',`“${q.n}” করতে Android-এর Accessibility সার্ভিস চালু করতে হয়। সেটিংসে Accessibility › Installed/Downloaded apps থেকে এই লঞ্চারের নাম খুঁজে চালু করুন। সার্ভিসটি স্ক্রিনের কোনো লেখা পড়ে না বা সংগ্রহ করে না — শুধু এই কাজগুলোর জন্য।`,accBtns());if(!a2('global',q.g))toast('কাজটি হয়নি — Android সংস্করণ সাপোর্ট করছে না হতে পারে (Android Limited)');return}}
document.addEventListener('click',e=>{
 const d=e.target.closest('#sheet [data-dg]');if(d){const k=d.dataset.dg;hideSheet();if(k==='perm')a2('writeSettings');if(k==='acc')osOpen('android.settings.ACCESSIBILITY_SETTINGS');if(k==='autoacc')autoAcc();e.stopPropagation();return}
 const q=e.target.closest('#qp [data-q]');if(q){e.stopPropagation();if(q.dataset.q==='perm'){if(A2)a2('writeSettings');else toast('শুধু Android-এ');return}return qRun(q.dataset.q)}
 const x=e.target.closest('#set [data-x],#wp [data-x],#qp [data-x]');if(x&&(x.dataset.x==='root'||x.dataset.x==='close')){e.stopPropagation();e.preventDefault();return x.dataset.x==='close'?showHome():window.__back()}
 const g=e.target.closest('#set [data-go]');if(g){e.stopPropagation();const v=g.dataset.go;
  if(v.startsWith('act:')){const a=v.slice(4);if(a==='imm'){imm();return setTimeout(()=>renderSet('about'),400)}if(a==='home')return N.homeSettings();if(a==='widgets'){showHome();return widgetPick()}if(a==='qp')return go('qp');if(a==='ai')return go('ai')}
  else if(v.startsWith('info:'))return dlg('ℹ️ তথ্য',esc(v.slice(5)),[['x','ঠিক আছে']]);
  else if(v.startsWith('os:'))return osOpen(v.slice(3));
  else return openSettings(v);return}
 const o=e.target.closest('#set [data-qo]');if(o){e.stopPropagation();const[id,dr]=o.dataset.qo.split(':');if(id==='reset'){L.set.qaOrd=[];L.set.qaOff=[]}else{const ids=qOrder(true).map(q=>q.id),i=ids.indexOf(id),j=i+(+dr);if(j>=0&&j<ids.length){[ids[i],ids[j]]=[ids[j],ids[i]];L.set.qaOrd=ids}}save();return renderSet('qsel')}
 const t=e.target.closest('#set [data-qt]');if(t){e.stopPropagation();const id=t.dataset.qt,a=L.set.qaOff;L.set.qaOff=a.includes(id)?a.filter(z=>z!==id):[...a,id];save();return renderSet('qsel')}
 if(e.target.closest('#sheet [data-dg=x]')){hideSheet()}
},true);
document.addEventListener('input',e=>{const t=e.target;if(t.dataset&&t.dataset.qs){const v=+t.value;if(t.dataset.qs==='bri')a2('brightness',v);else a2('setVolume',v);window.__qalog.push(t.dataset.qs+'='+v)}},true);

// ---------- wallpaper page
let WDR=null,WRCNT=0;
function openWP(){WDR={...WP.cur};drawWP();$('#wp').classList.add('on')}
function wpPrev(){const v=$('#wpv');if(!v)return;v.innerHTML=wImg(WDR)+`<div class="po" style="background:${wOv(WDR)}"></div><div class="pc">১২:৩০</div>`}
function drawWP(){const c=WDR,rec=WP.rec;$('#wp').innerHTML=`<div class="row" style="padding:14px 16px"><button class="btn" data-x="root">‹ পেছনে</button><b style="font-size:18px;flex:1;margin-left:6px">🖼️ ওয়ালপেপার</b><button class="btn" data-x="close">✕</button></div><div class="in"><div class="wpv" id="wpv" style="aspect-ratio:${innerWidth}/${innerHeight}"></div>
<div class="ch" style="border:0"><button class="btn p" data-wp="pick">🖼️ গ্যালারি থেকে ছবি বাছুন</button><button class="btn" data-wp="def">ডিফল্ট</button></div>
<div class="ch"><div>ছবির ধরন</div><div class="seg"><button class="btn ${c.fit==='cover'?'p':''}" data-wp="fit:cover">ক্রপ (ভরাট)</button><button class="btn ${c.fit==='fit'?'p':''}" data-wp="fit:fit">ফিট</button></div></div>
<div class="ch"><div>জুম</div><input type="range" data-wd="zoom" min="100" max="300" step="5" value="${c.zoom}"></div>
<div class="ch"><div>অবস্থান ↔</div><input type="range" data-wd="px" min="0" max="100" value="${c.px}"></div>
<div class="ch"><div>অবস্থান ↕</div><input type="range" data-wd="py" min="0" max="100" value="${c.py}"></div>
<div class="ch"><div>ডিম (গাঢ় করা)</div><input type="range" data-wd="dim" min="0" max="80" step="5" value="${c.dim}"></div>
<div class="ch"><div>লেখা স্পষ্ট করতে উপর-নিচে ছায়া</div><button class="btn ${c.grad?'p':''}" data-wp="grad">${c.grad?'চালু':'বন্ধ'}</button></div>
<div style="display:flex;gap:8px;padding:14px 0 6px"><button class="btn p" style="flex:1;padding:14px" data-wp="apply">✓ প্রয়োগ করুন</button><button class="btn d" data-wp="rm">সরান</button></div>
${rec.length?`<div class="sh">সাম্প্রতিক ওয়ালপেপার</div><div class="wpt">${rec.map((r,i)=>`<img src="${r.thumb}" data-wp="rec:${i}" alt="">`).join('')}</div>`:''}
<div class="ch"><div>গ্রেডিয়েন্ট রং ও সময়ভিত্তিক ওয়ালপেপার</div><button class="btn" data-go="wallold">খুলুন</button></div><div style="color:var(--mut);font-size:12px;line-height:1.7;padding:10px 0">এই ওয়ালপেপার শুধু এই লঞ্চারের হোমে দেখায় (ফোনের সিস্টেম ওয়ালপেপার বদলায় না)। অ্যাপ/ফোন রিস্টার্টের পরও থাকে। লাইভ/ভিডিও ওয়ালপেপার — Not Implemented।</div></div>`;wpPrev()}
function pickImg(cb){const i=document.createElement('input');i.type='file';i.accept='image/*';i.style.display='none';document.body.appendChild(i);
 i.onchange=()=>{const f=i.files&&i.files[0];i.remove();if(!f)return;const u=URL.createObjectURL(f),im=new Image();im.onload=()=>{const sc=(m)=>{const k=Math.min(1,m/Math.max(im.naturalWidth,im.naturalHeight)),c=document.createElement('canvas');c.width=Math.round(im.naturalWidth*k);c.height=Math.round(im.naturalHeight*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);return c.toDataURL('image/jpeg',m>300?.86:.7)};const a=sc(1280),b=sc(140);URL.revokeObjectURL(u);cb(a,b)};im.onerror=()=>{URL.revokeObjectURL(u);toast('ছবিটি পড়া যায়নি')};im.src=u};
 i.click()}
window.__setWallpaper=(img,thumb)=>{WDR=WDR||{...WP.cur};WDR.img=img;WDR._t=thumb||img;WDR.zoom=100;WDR.px=50;WDR.py=50;drawWP()};
document.addEventListener('click',e=>{const b=e.target.closest('#wp [data-wp]');if(!b)return;const a=b.dataset.wp;
 if(a==='pick')return pickImg((img,th)=>{WDR.img=img;WDR._t=th;WDR.zoom=100;WDR.px=50;WDR.py=50;drawWP();toast('প্রিভিউ দেখুন, তারপর “প্রয়োগ করুন”')});
 if(a==='def'){WDR={...WDEF};return drawWP()}
 if(a.startsWith('fit:')){WDR.fit=a.slice(4);return drawWP()}
 if(a==='grad'){WDR.grad=!WDR.grad;return drawWP()}
 if(a.startsWith('rec:')){const r=WP.rec[+a.slice(4)];if(r){WDR.img=r.img;WDR._t=r.thumb;WDR.zoom=100;WDR.px=50;WDR.py=50;drawWP()}return}
 if(a==='rm'){WP.cur={...WDEF};WDR={...WDEF};const ok=wpSave();applyWall();toast('ওয়ালপেপার সরানো হয়েছে');return drawWP()}
 if(a==='apply'){const c={...WDR};delete c._t;if(c.img){const th=WDR._t||c.img.slice(0,0);if(th){WP.rec=[{img:c.img,thumb:th.length>60000?c.img:th},...WP.rec.filter(r=>r.img.length!==c.img.length||r.img.slice(-40)!==c.img.slice(-40))].slice(0,4)}}
  WP.cur=c;const ok=wpSave();applyWall();showHome();toast(ok?'ওয়ালপেপার প্রয়োগ হয়েছে ✓':'প্রয়োগ হয়েছে, কিন্তু জায়গার অভাবে রিস্টার্টে নাও থাকতে পারে')}},true);
document.addEventListener('input',e=>{const t=e.target;if(t.dataset&&t.dataset.wd&&WDR){WDR[t.dataset.wd]=+t.value;wpPrev()}},true);


// ---------- all-edge gestures
function recents(){if(!A2)return toast('রিসেন্টস শুধু Android-এ');if(!accOn())return dlg('Accessibility সার্ভিস দরকার','রিসেন্ট অ্যাপস দেখাতে Accessibility সার্ভিস চালু করতে হবে (স্ক্রিনের কিছু পড়ে না)। Android সাধারণ অ্যাপকে অন্য উপায় দেয় না।',accBtns());a2('global',3)}
function goHome(){if(panelOn()||sideOpen()||NAV.length){showHome();return}if(CUR>0){CUR=0;$('#pages').scrollTo({left:0,behavior:'smooth'})}else if(DOPEN)closeDrawer()}
function edgeAct(a){const set=L.set;if(a==='miui')return goHome();
 if(a==='smart')return (panelOn()||NAV.length)?window.__back():openSide();
 if(a==='back')return window.__back();if(a==='home'){showHome();CUR=0;$('#pages').scrollTo({left:0,behavior:'smooth'});return}
 if(a==='hd'){if(panelOn()||sideOpen()||NAV.length){showHome();return}return go('apps',1)}
 if(a==='side')return openSide();if(a==='drawer'){showHome();return go('apps',1)}if(a==='quick')return go('qp',1);
 if(a==='settings'){showHome();return openSettings('root')}
 if(a==='recents')return recents();if(a==='notif'){const g=4;if(!A2)return toast('শুধু Android-এ');if(!accOn())return dlg('Accessibility সার্ভিস দরকার','এই জেসচারের জন্য Accessibility সার্ভিস চালু করতে হবে (স্ক্রিনের কিছু পড়ে না)।',accBtns());return void a2('global',g)}}
const EA={miui:'MIUI-স্টাইল: উপরে টানলে হোম, উপরে টেনে ধরে রাখলে রিসেন্টস',smart:'স্মার্ট (পেজে থাকলে পেছনে, হোমে সাইড মেনু)',back:'পেছনে (Back)',home:'হোমে যান',hd:'হোমে যান / হোমে থাকলে অ্যাপস',side:'সাইড মেনু',drawer:'অ্যাপস',quick:'কুইক অ্যাকশন',settings:'সেটিংস',notif:'নোটিফিকেশন প্যানেল (Accessibility)',recents:'রিসেন্ট অ্যাপস (Accessibility)',none:'কিছু না'};
const EDIR={R:['eR',x=>x<-60],B:['eB',(x,y)=>y<-50],T:['eT',(x,y)=>y>50]};
Object.entries(EG).forEach(([k,d])=>{let s=null;d.addEventListener('touchstart',e=>{const t=e.touches[0];s={x:t.clientX,y:t.clientY,lx:t.clientX,ly:t.clientY,lt:Date.now()}},{passive:true});d.addEventListener('touchmove',e=>{if(!s)return;const t=e.touches[0];if(Math.hypot(t.clientX-s.lx,t.clientY-s.ly)>8){s.lx=t.clientX;s.ly=t.clientY;s.lt=Date.now()}},{passive:true});d.addEventListener('touchend',e=>{if(!s)return;const t=e.changedTouches[0],dx=t.clientX-s.x,dy=t.clientY-s.y,hold=Date.now()-s.lt>=350;s=null;const[key,ok]=EDIR[k];if(!(ok(dx,dy)&&(k==='R'?Math.abs(dx)>Math.abs(dy)*1.3:true)))return;if(k==='B'&&L.set.eB==='miui'){return hold?recents():goHome()}edgeAct(L.set[key])},{passive:true})});
const nbar=document.createElement('div');nbar.id='nbar';nbar.innerHTML=`<button data-nb=rec aria-label="রিসেন্টস">${SVG('M5 5h14v14H5z',20)}</button><button data-nb=home aria-label="হোম">${SVG('M12 4a8 8 0 100 16 8 8 0 000-16z',20)}</button><button data-nb=back aria-label="পেছনে">${SVG('M15 5l-7 7 7 7',22)}</button>`;document.body.appendChild(nbar);
nbar.addEventListener('click',e=>{const b=e.target.closest('[data-nb]');if(!b)return;const k=b.dataset.nb;if(k==='back')window.__back();else if(k==='home')goHome();else recents()});
function applyNavMode(){const on=L.set.navMode==='btn'||L.set.navMode==='both';document.body.classList.toggle('nbar',on);nbar.style.display=on?'flex':'none';[edge,EG.R,EG.B,EG.T].forEach(d=>d.style.display=L.set.sideEdge&&(L.set.navMode!=='btn')?'block':'none')}
const _aw6=applyWall;applyWall=function(){_aw6();applyNavMode()};applyNavMode();


// ---------- in-app option picker (native <select> popups bring the system nav bar back)
let PKS=null;
document.addEventListener('mousedown',e=>{if(e.target.closest&&e.target.tagName==='SELECT'&&e.target.closest('#set')){e.preventDefault()}},true);
document.addEventListener('click',e=>{const s=e.target;if(s.tagName==='SELECT'&&s.closest('#set')){e.preventDefault();e.stopPropagation();PKS=s;const lab=s.closest('.ch')?s.closest('.ch').firstElementChild.textContent.trim():'';showSheet(`<h4>${esc(lab)}</h4>`+[...s.options].map((o,i)=>`<button data-pk="${i}">${i===s.selectedIndex?'✓ ':'　'}${esc(o.textContent)}</button>`).join(''));return}
 const b=e.target.closest('#sheet [data-pk]');if(b&&PKS){e.stopPropagation();const s=PKS;PKS=null;s.selectedIndex=+b.dataset.pk;hideSheet();s.dispatchEvent(new Event('change',{bubbles:true}))}},true);

// refresh hooks
const _rh6=renderHome;renderHome=function(){_rh6();applyWall()};
applyWall();
openQuick=function(){go('qp',1)};
