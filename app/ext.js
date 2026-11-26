// ===== Phase 2-4 extension: edit mode, icon style, categories/smart folders, themes, wallpaper, fonts, gestures, backup, control centre =====
Object.assign(L.set,{rows:L.set.rows||0,gap:L.set.gap??6,dockN:L.set.dockN||5,strip:L.set.strip||'none',blur:L.set.blur||0,ptr:L.set.ptr||'slide',showProf:L.set.showProf!==false,pname:L.set.pname??'Abdullah Al-Mamun',bannerOff:!!L.set.bannerOff,shape:L.set.shape||'squircle',iconOp:L.set.iconOp??100,shadow:L.set.shadow??0,border:L.set.border??0,labSize:L.set.labSize||11,labColor:L.set.labColor||'',font:L.set.font||'sys',
 showClock:L.set.showClock!==false,clockSize:L.set.clockSize||54,clockAlign:L.set.clockAlign||'left',showSearch:L.set.showSearch!==false,dockOn:L.set.dockOn!==false,
 dcols:L.set.dcols||0,dalpha:L.set.dalpha??100,anim:L.set.anim||'smooth',wdim:L.set.wdim??0,gUp:L.set.gUp||'drawer',gDown:L.set.gDown||'search',gDbl:L.set.gDbl||'none',gLong:L.set.gLong||'menu',theme:L.set.theme||null,wallImg:L.set.wallImg||''});
L.themes=L.themes||{};L.icons=L.icons||{};
const THEMES={dark:{n:'গাঢ় (ডিফল্ট)',bg:'#0f1720',fg:'#f2f5f8',mut:'#9aa7b4',card:'#1b2632',sheet:'#17212b',acc:'#4cc38a',w1:'#0f1720',w2:'#16283a'},
 light:{n:'হালকা',bg:'#eef2f6',fg:'#10202e',mut:'#5c6b78',card:'#ffffff',sheet:'#ffffff',acc:'#0a8f5b',w1:'#eef2f6',w2:'#d9e6f2'},
 amoled:{n:'AMOLED কালো',bg:'#000000',fg:'#f2f2f2',mut:'#8a8a8a',card:'#121212',sheet:'#0d0d0d',acc:'#6ee7b7',w1:'#000000',w2:'#000000'},
 islamic:{n:'ইসলামিক সবুজ',bg:'#0b2a1f',fg:'#f3f1e4',mut:'#a7c4b5',card:'#14392b',sheet:'#10311f',acc:'#e0b84c',w1:'#0b2a1f',w2:'#1a5a3f'},
 night:{n:'নীল রাত',bg:'#0a1128',fg:'#e8edff',mut:'#9aa8d6',card:'#16214a',sheet:'#111a3d',acc:'#7aa2ff',w1:'#0a1128',w2:'#2a1f5c'}};
if(!L.set.theme)L.set.theme=THEMES[L.set.light?'light':'dark'];
const SHAPES={circle:'50%',rounded:'22%',squircle:'34%',square:'6%'},SHN={circle:'গোল',rounded:'গোলাকার বর্গ',squircle:'স্কুইর্কল',square:'বর্গ'};
const FONTS={sys:['সিস্টেম','system-ui,"Noto Sans Bengali",sans-serif'],serif:['সেরিফ','Georgia,"Noto Serif Bengali",serif'],mono:['মনোস্পেস','ui-monospace,Menlo,monospace'],cur:['হাতের লেখা-ধাঁচ','"Comic Sans MS",cursive'],cond:['সরু','"Arial Narrow",sans-serif']};
const SPD={off:'0s',fast:'.12s',smooth:'.25s',slow:'.45s'};
const hex2rgb=h=>{h=h.replace('#','');return[0,2,4].map(i=>parseInt(h.substr(i,2),16))};
const st=document.createElement('style');st.textContent=`
body{background:var(--wall,var(--bg))!important}#home{background:transparent}
.ic{border-radius:var(--ir,34%);opacity:var(--iop,1);box-shadow:var(--ish,none);border:var(--ibd,0)}.fi.ic{border-radius:var(--ir,34%)}
.ap span{font-size:var(--lsz,11px);color:var(--lcol,inherit)}
@keyframes up{from{transform:translateY(40px);opacity:0}to{transform:none;opacity:1}}
#drawer.on,#set.on{animation:up var(--spd,.25s) ease}#sheet.on{animation:up var(--spd,.25s) ease}
#editbar{position:fixed;top:0;left:0;right:0;z-index:7;display:none;align-items:center;gap:8px;padding:calc(8px + env(safe-area-inset-top)) 12px 8px;background:var(--acc);color:#fff;font-size:13px}#editbar span{flex:1}
body.edit .pg .ap{touch-action:none;animation:wob .35s infinite alternate}@keyframes wob{from{transform:rotate(-1.2deg)}to{transform:rotate(1.2deg)}}
#ghost{position:fixed;z-index:30;pointer-events:none;opacity:.85;transform:scale(1.12)}
textarea{width:100%;height:120px;background:var(--card);color:var(--fg);border:0;border-radius:10px;padding:8px;font-size:11px;user-select:text}
.ch{display:flex;justify-content:space-between;align-items:center;padding:14px 4px;border-bottom:1px solid #8884}.sh{font-size:11px;color:var(--mut);padding:10px 2px 2px;font-weight:600}
input[type=range]{width:46%}input[type=color]{width:42px;height:30px;border:0;background:none;padding:0}.swatch{display:inline-block;width:18px;height:18px;border-radius:50%;margin-right:6px;vertical-align:middle;border:1px solid #8886}`;
document.head.appendChild(st);
const eb=document.createElement('div');eb.id='editbar';eb.innerHTML='<span>✋ সাজানো মোড — আইকন টেনে সরান · চাপলে মেনু</span><button class="btn" id="edone" style="background:#fff3;color:#fff">✓ সম্পন্ন</button>';document.body.appendChild(eb);
// ---------- style application
function applyStyleBase(){const s=L.set,t=s.theme,r=document.documentElement.style,sp=(k,v)=>r.setProperty(k,v);
 ['bg','fg','mut','card','sheet','acc'].forEach(k=>sp('--'+k,t[k]));
 sp('--ir',SHAPES[s.shape]||'34%');sp('--iop',s.iconOp/100);sp('--ish',s.shadow?`0 ${2+s.shadow}px ${4+s.shadow*2}px rgba(0,0,0,.${Math.min(6,3+s.shadow)})`:'none');sp('--ibd',s.border?`${s.border}px solid ${t.acc}`:'0');
 sp('--lsz',s.labSize+'px');sp('--lcol',s.labColor||'');sp('--spd',SPD[s.anim]||'.25s');
 const WN=wallNow(),w=`linear-gradient(160deg,${WN.w1},${WN.w2})`,dim=s.wdim?`linear-gradient(rgba(0,0,0,${s.wdim/100}),rgba(0,0,0,${s.wdim/100})),`:'';
 sp('--wall',WN.img?`${dim}url(${WN.img}) center/cover fixed`:`${dim}${w} fixed`);
 document.body.style.fontFamily=FONTS[s.font]?FONTS[s.font][1]:FONTS.sys[1];
 const [R,G,B]=hex2rgb(t.bg);$('#drawer').style.background=`rgba(${R},${G},${B},${s.dalpha/100})`;
 $('#clk').style.fontSize=s.clockSize+'px';$('#top').style.textAlign=s.clockAlign;$('#top').style.display=s.showClock?'':'none';$('#sb').style.display=s.showSearch?'':'none';$('#dock').style.display=s.dockOn?'':'none';
}
// ---------- icons with custom image + categories
const _ic0=icHTML;
function icHTML(pk,sz){const c=L.icons[pk],u=c||ICONS[pk];return`<div class="ic" data-ic="${c?'':esc(pk)}" style="width:${sz}px;height:${sz}px;font-size:${sz*.42}px;${u?`background-image:url(${u})`:`background:${col(pk)}`}">${u?'':esc(lab(pk).trim().charAt(0).toUpperCase())}</div>`}
const CATS=[['ai','🤖 AI',/chatgpt|gemini|claude|copilot|perplexity|\bai\b|deepseek/i],['islamic','🕌 ইসলামিক',/quran|qur.an|muslim|prayer|salah|salat|hadith|islam|dua|azan|adhan|namaz|tafsir|কুরআন|নামাজ/i],
 ['bank','🏦 ব্যাংকিং',/bkash|nagad|rocket|bank|upay|wallet|pay\b|বিকাশ|নগদ/i],['comm','💬 যোগাযোগ',/whatsapp|telegram|messenger|facebook|instagram|imo|viber|signal|gmail|mail|dialer|phone|contact|sms|message|snapchat|twitter|\bx\b/i],
 ['web','🌐 ইন্টারনেট',/chrome|browser|firefox|opera|edge|brave/i],['media','🎞️ ছবি ও ভিডিও',/camera|gallery|photo|youtube|video|player|music|vlc|tiktok/i],
 ['office','📄 অফিস ও ফাইল',/office|docs|sheets|excel|word|pdf|drive|file|note|keep|slides|onedrive|dropbox/i],['tools','🧰 টুলস',/calculator|clock|calendar|setting|compass|flashlight|torch|weather|map|translate/i]];
function catOf(a){const k=a.pk+' '+a.label;for(const c of CATS)if(c[2].test(k))return c[0];return a.sys?'system':'other'}
const CATN={...Object.fromEntries(CATS.map(c=>[c[0],c[1]])),system:'⚙️ সিস্টেম',other:'📦 অন্যান্য'};
function smartAppsBase(k){let a=APPS.filter(x=>!L.hidden.includes(x.pk));if(k==='most')return a.filter(x=>L.use[x.pk]).sort((x,y)=>L.use[y.pk]-L.use[x.pk]).slice(0,8).map(x=>x.pk);if(k==='recent')return L.recent.filter(p=>AM.has(p)).slice(0,8);
 return a.filter(x=>catOf(x)===k).sort((x,y)=>lab(x.pk).localeCompare(lab(y.pk),'bn')).map(x=>x.pk)}
const folderApps=f=>f.smart?smartApps(f.smart):f.apps.filter(p=>AM.has(p));
function foldHTML(id,sz){const f=L.folders[id];if(!f)return'';return`<div class="ap" data-f="${id}"><div class="fi ic" style="width:${sz}px;height:${sz}px">${folderApps(f).slice(0,4).map(p=>(L.icons[p]||ICONS[p])?`<i style="background:url(${L.icons[p]||ICONS[p]}) center/cover"></i>`:`<i></i>`).join('')}</div><span>${esc((f.smart?'🧠 ':'')+f.name)}</span></div>`}
function openFolderBase(id){const f=L.folders[id];if(!f)return;$('#fold').classList.add('on');const a=folderApps(f);
 $('#fbox').innerHTML=`<div class="row"><b style="font-size:17px">📁 ${esc(f.name)}</b><button class="btn" data-fa="ren">✏️</button><button class="btn d" data-fa="del">🗑️</button></div>${f.smart?'<div style="font-size:11px;color:var(--mut);padding:4px">স্মার্ট ফোল্ডার — নিজে নিজে ভরে</div>':''}<div style="display:grid;grid-template-columns:repeat(3,1fr);margin-top:8px">${a.map(p=>appHTML(p,56)).join('')||'<div style="grid-column:1/-1;color:var(--mut);padding:18px;text-align:center">ফোল্ডার খালি</div>'}</div>`;$('#fbox').dataset.id=id;loadIcons($('#fbox'))}
function smartSheet(){showSheet(`<h4>স্মার্ট ফোল্ডার (নিজে নিজে ভরে)</h4>${CATS.map(c=>`<button data-r="${c[0]}">${c[1]}</button>`).join('')}<button data-r="most">⭐ বেশি ব্যবহৃত</button><button data-r="recent">🕘 সাম্প্রতিক</button><button data-r="unused">🗑️ ৩০ দিনে ব্যবহার হয়নি (Usage Access লাগে)</button><div style="font-size:11px;color:var(--mut);padding:6px 16px">“ব্যবহৃত” শুধু এই লঞ্চার দিয়ে খোলা অ্যাপ গোনে। “ব্যবহৃত” শুধু এই লঞ্চার দিয়ে খোলা অ্যাপ গোনে। “৩০ দিনে অব্যবহৃত” Android-এর Usage Access পারমিশন দিলে কাজ করে (সেটিংসে নিজে অনুমতি দিতে হবে)।</div>`);
 $('#sheet').onclick=e=>{const r=e.target.dataset.r;if(!r)return;hideSheet();const id='f'+Date.now(),nm=r==='most'?'বেশি ব্যবহৃত':r==='recent'?'সাম্প্রতিক':r==='unused'?'৩০ দিনে অব্যবহৃত':CATN[r].replace(/^\S+\s/,'');L.folders[id]={name:nm,apps:[],smart:r};L.pages[CUR].push({t:'f',id});save();renderHome();toast('স্মার্ট ফোল্ডার তৈরি')}}
// ---------- home render with indices
function renderHome(){const s=L.set,sz=s.size;applyStyle();const P=$('#pages');
 P.innerHTML=L.pages.map((pg,i)=>`<div class="pg" data-pg="${i}" style="grid-template-columns:repeat(${s.cols},1fr)">${pg.map((it,k)=>itemHTML(it,sz).replace(/class="ap(?: wd)?"/,m=>m+` data-i="${k}"`)).join('')}</div>`).join('');
 $('#dots').innerHTML=L.pages.map((_,i)=>`<i class="${i===CUR?'on':''}"></i>`).join('');
 $('#dock').innerHTML=L.dock.filter(p=>AM.has(p)).map(p=>appHTML(p,sz)).join('')||`<div style="grid-column:1/-1;text-align:center;color:var(--mut);font-size:12px">অ্যাপে দীর্ঘক্ষণ চেপে “ডকে যোগ” করুন</div>`;
 P.scrollLeft=CUR*P.clientWidth;loadIcons($('#home'))}
function _rd2(){const s=L.set,D=$('#dlist'),a=drawerList(),cols=s.dcols||s.cols,list=s.mode==='list';D.className=list?'list':'grid';D.style.gridTemplateColumns=list?'1fr':`repeat(${cols},1fr)`;
 const cell=x=>appHTML(x.pk,list?44:s.size);
 if(s.sort==='cat'&&!$('#dq').value.trim()){const g={};a.forEach(x=>(g[catOf(x)]=g[catOf(x)]||[]).push(x));const ord=[...CATS.map(c=>c[0]),'system','other'];
  D.className='';D.style.display='block';D.innerHTML=ord.filter(k=>g[k]).map(k=>`<div class="sh">${CATN[k]} (${bn(g[k].length)})</div><div style="display:grid;grid-template-columns:${list?'1fr':`repeat(${cols},1fr)`}" class="${list?'list':''}">${g[k].map(cell).join('')}</div>`).join('')}
 else{D.style.display='';D.innerHTML=a.map(cell).join('')||'<div style="padding:30px;text-align:center;color:var(--mut)">কিছু পাওয়া যায়নি</div>'}
 $('#dtool').innerHTML=`<span style="flex:1;color:var(--mut);font-size:12px">${bn(a.length)}টি অ্যাপ</span><button data-a="mode">${list?'▦ গ্রিড':'☰ তালিকা'}</button><button data-a="sort">${{az:'অ-ঔ',recent:'সাম্প্রতিক',most:'বেশি ব্যবহৃত',cat:'ক্যাটাগরি'}[s.sort]}</button><button data-a="close">✕</button>`;loadIcons(D)}
$('#dtool').onclick=null;
$('#dtool').addEventListener('click',e=>{if(e.target.dataset.a==='sort'){e.stopImmediatePropagation();L.set.sort={az:'recent',recent:'most',most:'cat',cat:'az'}[L.set.sort]||'az';save();renderDrawer()}},true);
// ---------- app sheet (extended)
function readImg(max,cb){const i=document.createElement('input');i.type='file';i.accept='image/*';i.onchange=()=>{const f=i.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const k=Math.min(1,max/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);cb(c.toDataURL(max<=160?'image/png':'image/jpeg',.72))};im.src=r.result};r.readAsDataURL(f)};i.click()}
function appSheetBase(pk,where){const hm=allHome().has(pk),dk=L.dock.includes(pk);
 showSheet(`<h4>${esc(lab(pk))}</h4><button data-s="open">▶ খুলুন</button><button data-s="home">${hm&&where==='home'?'➖ হোম থেকে সরান':'➕ হোমে যোগ করুন'}</button><button data-s="dock">${dk?'⬇️ ডক থেকে সরান':'📌 ডকে যোগ করুন'}</button><button data-s="folder">📁 ফোল্ডারে রাখুন</button><button data-s="rename">✏️ নাম বদলান</button><button data-s="icon">🖼️ আইকন বদলান (গ্যালারি)</button>${L.icons[pk]?'<button data-s="iconr">↩️ আসল আইকন ফেরান</button>':''}<button data-s="hide">🙈 লুকান (শুধু লঞ্চার থেকে)</button><button data-s="info">ℹ️ অ্যাপ তথ্য (Android)</button><button data-s="del">🗑️ আনইনস্টল…</button>`);
 $('#sheet').onclick=e=>{const a=e.target.dataset.s;if(!a)return;hideSheet();({
 open:()=>{closeDrawer();openApp(pk)},home:()=>{if(hm&&where==='home')removeHome(pk);else addHome(pk)},
 dock:()=>{if(dk)L.dock=L.dock.filter(p=>p!==pk);else if(L.dock.length>=(L.set.dockN||5))return toast('ডক ভরে গেছে');else L.dock.push(pk);save();renderHome()},
 folder:()=>folderPick(pk),
 rename:()=>{const n=prompt('নতুন নাম (খালি = আসল নাম)',lab(pk));if(n===null)return;if(n.trim())L.labels[pk]=n.trim();else delete L.labels[pk];save();renderHome();renderDrawer()},
 icon:()=>readImg(128,u=>{L.icons[pk]=u;save();renderHome();if(DOPEN)renderDrawer();toast('আইকন বদলেছে')}),iconr:()=>{delete L.icons[pk];save();renderHome();if(DOPEN)renderDrawer()},
 hide:()=>{if(!L.hidden.includes(pk))L.hidden.push(pk);save();renderHome();renderDrawer();toast('লুকানো হয়েছে — সেটিংস থেকে ফেরানো যাবে')},
 info:()=>N.info(pk),del:()=>{if(confirm('"'+lab(pk)+'" আনইনস্টল করবেন? Android নিজে আবার নিশ্চিত করতে বলবে।'))N.uninst(pk)}}[a])()}}
// ---------- edit mode + drag & drop
let EDIT=false,DR=null,DRAGGED=false;
function setEdit(on){EDIT=on;document.body.classList.toggle('edit',on);$('#editbar').style.display=on?'flex':'none';if(!on)renderHome()}
$('#edone').onclick=()=>setEdit(false);
window.addEventListener('pointerdown',e=>{if(!EDIT)return;const el=e.target.closest('#pages .ap');if(!el||el.dataset.i===undefined)return;e.stopPropagation();DR={el,i:+el.dataset.i,pg:+el.closest('.pg').dataset.pg,sx:e.clientX,sy:e.clientY,on:false,edge:0}},true);
window.addEventListener('pointermove',e=>{if(!EDIT||!DR)return;e.stopPropagation();const d=Math.hypot(e.clientX-DR.sx,e.clientY-DR.sy);
 if(!DR.on&&d>8){DR.on=true;DRAGGED=true;const g=DR.el.cloneNode(true);g.id='ghost';g.style.width=DR.el.offsetWidth+'px';document.body.appendChild(g);DR.g=g;DR.el.style.opacity=.25}
 if(DR.on){DR.g.style.left=(e.clientX-DR.el.offsetWidth/2)+'px';DR.g.style.top=(e.clientY-DR.el.offsetHeight/2)+'px';const P=$('#pages'),now=Date.now();
  if((e.clientX<28||e.clientX>innerWidth-28)&&now-DR.edge>600){DR.edge=now;const n=CUR+(e.clientX<28?-1:1);if(n>=0&&n<L.pages.length){CUR=n;P.scrollTo({left:n*P.clientWidth,behavior:'smooth'})}}}},true);
window.addEventListener('pointerup',e=>{if(!EDIT||!DR)return;const d=DR;DR=null;if(!d.on)return;e.stopPropagation();d.g.remove();
 const it=L.pages[d.pg][d.i];if(!it)return renderHome();const under=document.elementFromPoint(e.clientX,e.clientY);
 if(under&&under.closest('#dock')&&it.t==='a'){if(!L.dock.includes(it.pk)){if(L.dock.length>=(L.set.dockN||5))toast('ডক ভরে গেছে');else{L.dock.push(it.pk);L.pages[d.pg].splice(d.i,1)}}save();return renderHome()}
 const tg=under&&under.closest('#pages .ap'),pgEl=under&&under.closest('.pg');
 if(tg&&tg.dataset.f&&it.t==='a'&&!L.folders[tg.dataset.f].smart){const F=L.folders[tg.dataset.f];if(!F.apps.includes(it.pk))F.apps.push(it.pk);L.pages[d.pg].splice(d.i,1);toast('ফোল্ডারে রাখা হয়েছে')}
 else if(pgEl){const pi=+pgEl.dataset.pg;let ti=tg&&tg.dataset.i!==undefined?+tg.dataset.i:L.pages[pi].length;L.pages[d.pg].splice(d.i,1);if(pi===d.pg&&ti>d.i)ti--;L.pages[pi].splice(Math.min(ti,L.pages[pi].length),0,it);CUR=pi}
 save();renderHome()},true);
window.addEventListener('click',e=>{if(!EDIT)return;const t=e.target.closest('#pages .ap');if(!t)return;e.stopPropagation();e.preventDefault();if(DRAGGED){DRAGGED=false;return}if(t.dataset.pk)appSheet(t.dataset.pk,'home');else if(t.dataset.f)folderSheet(t.dataset.f);else if(t.dataset.w)widgetSheet(t.dataset.w,+t.closest('.pg').dataset.pg,+t.dataset.i)},true);
// ---------- gestures
const GA={shelf:'স্মার্ট শেলফ',ai:'AI সহকারী',none:'কিছু না',drawer:'অ্যাপ ড্রয়ার',search:'অ্যাপ খোঁজা',settings:'সেটিংস',edit:'সাজানো মোড',menu:'হোম মেনু',page:'পরের পেজ'};
function gActBase(k){const a=L.set[k];({shelf:()=>openShelf(),ai:()=>openAI(),drawer:()=>openDrawer(false),search:()=>openDrawer(true),settings:()=>openSettings(),edit:()=>setEdit(true),menu:()=>homeMenu(),page:()=>{const P=$('#pages');CUR=(CUR+1)%L.pages.length;P.scrollTo({left:CUR*P.clientWidth,behavior:'smooth'})}}[a]||(()=>{}))()}
let GS=null,LASTTAP=0;
function gStart(x,y,tg){GS=!EDIT&&!DOPEN&&tg.closest&&tg.closest('#home')?[x,y,Date.now()]:null}
function gEnd(x,y,tg){if(!GS||EDIT)return;const[sx,sy,t0]=GS;GS=null;if(window.__lp||DOPEN||['#sheet','#set','#fold'].some(q=>$(q).classList.contains('on')))return;const dx=x-sx,dy=y-sy,pg=tg.closest&&tg.closest('.pg');
 if(Math.abs(dy)>80&&Math.abs(dy)>Math.abs(dx)*1.5){if(pg&&pg.scrollHeight>pg.clientHeight+4)return;gAct(dy<0?'gUp':'gDown');return}
 if(Math.hypot(dx,dy)<10&&Date.now()-t0<300&&!(tg.closest&&(tg.closest('.ap')||tg.closest('#sb')))){const n=Date.now();if(n-LASTTAP<350){LASTTAP=0;gAct('gDbl')}else LASTTAP=n}}
window.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')gStart(e.clientX,e.clientY,e.target)},true);
window.addEventListener('pointerup',e=>{if(e.pointerType==='mouse')gEnd(e.clientX,e.clientY,e.target)},true);
window.addEventListener('touchstart',e=>{const t=e.touches[0];gStart(t.clientX,t.clientY,e.target)},{capture:true,passive:true});
window.addEventListener('touchend',e=>{const t=e.changedTouches[0];gEnd(t.clientX,t.clientY,e.target)},{capture:true,passive:true});
const _hm=homeMenu;
// ---------- settings (control centre)
let SP='root';
const sel=(k,l,o,cur)=>`<div class="ch"><div>${l}</div><select data-k="${k}">${Object.entries(o).map(([v,n])=>`<option value="${v}" ${String(cur)===String(v)?'selected':''}>${n}</option>`).join('')}</select></div>`;
const rng=(k,l,mn,mx,stp,cur)=>`<div class="ch"><div>${l}</div><input type="range" data-k="${k}" min="${mn}" max="${mx}" step="${stp}" value="${cur}"></div>`;
const tgl=(k,l,cur)=>`<div class="ch"><div>${l}</div><select data-k="${k}" data-b="1"><option value="1" ${cur?'selected':''}>হ্যাঁ</option><option value="0" ${!cur?'selected':''}>না</option></select></div>`;
const colr=(k,l,cur)=>`<div class="ch"><div>${l}</div><input type="color" data-k="${k}" value="${cur||'#ffffff'}"></div>`;
const num=o=>Object.fromEntries(o.map(n=>[n,bn(n)]));
const FEAT=[['ডিফল্ট হোম, পেজ, ডক, ড্রয়ার, ফোল্ডার, লুকানো','কাজ করছে','L1'],['টেনে সাজানো (পেজের ভেতরে/পেজ বদল/ফোল্ডারে/ডকে)','কাজ করছে','L1'],['আইকন: আকৃতি, মাপ, ছায়া, বর্ডার, স্বচ্ছতা, গ্যালারি থেকে কাস্টম আইকন, কাস্টম নাম','কাজ করছে','L1'],['থিম: ৫টি প্রিসেট, নিজের থিম সেভ/ডুপ্লিকেট/এক্সপোর্ট/ইমপোর্ট','কাজ করছে','L1'],['ওয়ালপেপার: গ্রেডিয়েন্ট, গ্যালারির ছবি, ডিম, সময়ভিত্তিক রং','কাজ করছে','L1'],['অ্যানিমেশন: গতি বদল','আংশিক (ড্রয়ার/মেনু)','L1'],['জেসচার: উপরে/নিচে সোয়াইপ, ডাবল ট্যাপ','কাজ করছে — স্ক্রিন লক নেই','L1'],['ব্যাকআপ/রিস্টোর (টেক্সট .launcherbackup)','কাজ করছে (ফাইল সেভ নয়, কপি/পেস্ট)','L1'],['আইকন প্যাক, ফন্ট ইমপোর্ট','তৈরি হয়নি (শুধু ফোনে থাকা ফন্ট)','L1'],['অ্যাপে রঙের ট্যাগ, প্রতি-অ্যাপ জেসচার','তৈরি হয়নি','L1'],['নিজস্ব উইজেট: ঘড়ি, ক্যালেন্ডার, নামাজের সময়, সূরা, ব্যাটারি/RAM, স্টোরেজ, নোট, করণীয়, সাম্প্রতিক অ্যাপ','কাজ করছে','L1'],['আবহাওয়া উইজেট','তৈরি হয়নি — ইন্টারনেট লাগবে','L1'],['অন্য অ্যাপের Android উইজেট','তৈরি হয়নি','L1'],['সার্চ: অ্যাপ, লঞ্চার সেটিংস, “X খোল” কমান্ড','কাজ করছে','L1'],['সার্চ: ফাইল, কন্টাক্ট, নোটিফিকেশন, ইভেন্ট','তৈরি হয়নি — Permission Required','L2'],['“৩০ দিনে অব্যবহৃত” স্মার্ট ফোল্ডার','Permission Required (Usage Access)','L2'],['নোটিফিকেশন ইন্টারফেস','তৈরি হয়নি — Permission Required','L2'],['স্ক্রিন লক জেসচার','Android Limited — Accessibility লাগবে','L2'],['Shizuku/ADB ব্রিজ','তৈরি হয়নি — Advanced Mode Required','L3'],['AI সহকারী (বাংলা কমান্ড → প্রিভিউ → প্রয়োগ; নিয়মভিত্তিক, বড় ভাষা-মডেল নয়)','কাজ করছে','L1'],['স্মার্ট শেলফ: পরামর্শ, প্রিয়, সাম্প্রতিক, ক্লিপবোর্ড, নোট','কাজ করছে','L1'],['সিস্টেম ড্যাশবোর্ড (ব্যাটারি, RAM, স্টোরেজ), পারমিশন ড্যাশবোর্ড','আংশিক — নেটওয়ার্ক/ব্লুটুথ/স্ক্রিন-টাইম Android Limited','L1'],['অফলাইন AI মডেল (TFLite) ও ভয়েস কমান্ড','তৈরি হয়নি','L1'],['কুইক অ্যাকশন (Wi-Fi, টর্চ…)','তৈরি হয়নি — Android Limited','L2'],['কনটেক্সট সাজেশন (PDF খুললে নোট…)','তৈরি হয়নি — Accessibility লাগবে','L2'],['PIN/বায়োমেট্রিক লক, ওয়ার্কস্পেস','তৈরি হয়নি']];
const TK=['shape','iconOp','shadow','border','labSize','labColor','font','cols','size','labels','theme','wallImg','wdim','clockSize','clockAlign','dalpha'];
function _os(p){if(typeof p==='string')SP=p;else SP='root';const s=L.set,S=$('#set'),t=s.theme;S.classList.add('on');
 const back=SP==='root'?'':`<button class="btn" data-x="root">‹ পেছনে</button>`,
 head=T=>`<div class="row" style="padding:14px 16px">${back}<b style="font-size:18px;flex:1;margin-left:6px">${T}</b><button class="btn" data-x="close">✕</button></div><div class="in">`;let h='';
 if(SP==='root'){h=head('⚙️ ফোন কাস্টমাইজেশন সেন্টার')+`<input class="t" data-sq placeholder="🔍 সেটিংস খুঁজুন (যেমন: আইকন বড় করতে চাই)" style="width:100%;margin-bottom:8px"><div id="sres"></div><div class="ch"><div>ডিফল্ট হোম অ্যাপ<div style="font-size:12px;color:var(--mut)">${N.isHome()?'✅ এটিই এখন ডিফল্ট হোম':'এটি এখনো ডিফল্ট নয়'}</div></div><button class="btn p" data-x="home">বদলান</button></div>`+[['#','হোম ও অ্যাপ'],['hs','🏠 হোম স্ক্রিন ও গ্রিড'],['drawer','🗂️ অ্যাপ ড্রয়ার'],['folders','📁 ফোল্ডার ও অ্যাপ সংগঠন'],['#','রূপ ও সাজ'],['icons','🎨 আইকন'],['themes','🎭 থিম'],['wall','🖼️ ওয়ালপেপার'],['fonts','🔤 ফন্ট ও লেখা'],['anim','✨ অ্যানিমেশন'],['#','ব্যবহার'],['gest','👆 জেসচার'],['prof','👤 প্রোফাইল'],['#','সিস্টেম ও নিরাপত্তা'],['qa','⚡ কুইক অ্যাকশন'],['ws','🗂️ ওয়ার্কস্পেস'],['dash','📊 সিস্টেম ড্যাশবোর্ড'],['perm','🛡️ পারমিশন ড্যাশবোর্ড'],['adv','🔧 অ্যাডভান্সড (Shizuku/ADB)'],['sec','🔒 সিকিউরিটি'],['bak','💾 ব্যাকআপ ও রিস্টোর'],['#','সাহায্য'],['help','📚 সাহায্য ও ডকুমেন্টেশন'],['stat','ℹ️ ফিচারের অবস্থা'],['reset','♻️ রিসেট']].map(x=>x[0]==='#'?`<div class="sh">${x[1]}</div>`:`<div class="ch" data-x="${x[0]}"><div>${x[1]}</div><div>›</div></div>`).join('')}
 else if(SP==='hs')h=head('🏠 হোম স্ক্রিন')+sel('cols','কলাম',num([3,4,5,6]),s.cols)+`<div class="ch"><div>গ্রিড প্রিসেট</div><div>${[[4,5],[5,5],[5,6],[6,6],[4,6],[6,7]].map(g=>`<button class="btn ${s.cols==g[0]&&s.rows==g[1]?'p':''}" data-gp="${g}">${bn(g[0])}×${bn(g[1])}</button>`).join(' ')}</div></div>`+sel('rows','সারি',{0:'স্বয়ংক্রিয়',...num([4,5,6,7,8])},s.rows)+sel('size','আইকনের মাপ',num([36,40,44,50,56,64,72]),s.size)+rng('gap','আইকনের ফাঁক',0,16,2,s.gap)+sel('dockN','ডকে আইকন',num([3,4,5,6]),s.dockN)+sel('strip','হোমে দ্রুত সারি',{none:'বন্ধ',fav:'প্রিয় অ্যাপ',recent:'সাম্প্রতিক',suggest:'পরামর্শ'},s.strip)+rng('blur','ব্লার (ডক/উইজেট)',0,24,2,s.blur)+sel('ptr','পেজ বদলের ধরন',{slide:'স্লাইড',fade:'ফেড',zoom:'জুম'},s.ptr)+tgl('showProf','প্রোফাইল ছবি ও স্বাগতম',s.showProf)+tgl('labels','অ্যাপের নাম দেখানো',s.labels)+tgl('showClock','ঘড়ি দেখানো',s.showClock)+rng('clockSize','ঘড়ির মাপ',30,90,2,s.clockSize)+sel('clockAlign','ঘড়ির অবস্থান',{left:'বামে',center:'মাঝে',right:'ডানে'},s.clockAlign)+tgl('showSearch','খোঁজার বার',s.showSearch)+tgl('dockOn','ডক',s.dockOn)+`<div class="ch"><div>সাজানো মোড</div><button class="btn p" data-x="edit">শুরু</button></div>`;
 else if(SP==='drawer')h=head('🗂️ অ্যাপ ড্রয়ার')+sel('mode','ধরন',{grid:'গ্রিড',list:'তালিকা'},s.mode)+sel('sort','সাজানো',{az:'অ-ঔ',recent:'সাম্প্রতিক',most:'বেশি ব্যবহৃত',cat:'ক্যাটাগরি'},s.sort)+sel('dcols','কলাম',{0:'হোমের মতো',...num([3,4,5,6])},s.dcols)+rng('dalpha','ব্যাকগ্রাউন্ডের স্বচ্ছতা (কম = স্বচ্ছ)',20,100,5,s.dalpha)+`<div class="ch"><div>লুকানো অ্যাপ: ${bn(L.hidden.length)}টি</div>${L.hidden.length?'<button class="btn" data-x="unhide">সব ফেরান</button>':''}</div>`;
 else if(SP==='icons')h=head('🎨 আইকন')+sel('shape','আকৃতি',SHN,s.shape)+rng('size','মাপ',40,80,2,s.size)+rng('iconOp','স্বচ্ছতা',40,100,5,s.iconOp)+rng('shadow','ছায়া',0,4,1,s.shadow)+rng('border','বর্ডার',0,4,1,s.border)+rng('labSize','নামের মাপ',9,16,1,s.labSize)+colr('labColor','নামের রং',s.labColor)+`<div class="ch"><div>নামের রং ডিফল্ট</div><button class="btn" data-x="labdef">ডিফল্ট</button></div><div style="color:var(--mut);font-size:12px;padding:8px">প্রতি অ্যাপের আলাদা আইকন/নাম: অ্যাপে দীর্ঘক্ষণ চাপুন।</div>`;
 else if(SP==='folders'){const g={};APPS.filter(a=>!a.sys&&!L.hidden.includes(a.pk)).forEach(a=>(g[catOf(a)]=g[catOf(a)]||[]).push(a));
  h=head('📁 ফোল্ডার ও অ্যাপ সংগঠন')+`<div style="color:var(--mut);font-size:12px;padding:6px">অ্যাপের নাম/প্যাকেজ দেখে কীওয়ার্ড-নিয়মে ভাগ — এটি AI মডেল নয়, তাই ভুল হতে পারে। আগে প্রিভিউ, আপনি “প্রয়োগ” না চাপলে কিছু বদলাবে না।</div>`+Object.entries(g).filter(([k,v])=>v.length>=2).map(([k,v])=>`<div class="sh">${CATN[k]} → ফোল্ডার (${bn(v.length)})</div><div style="font-size:12px">${v.map(a=>esc(lab(a.pk))).join('، ')}</div>`).join('')+`<div class="ch"><button class="btn p" data-x="org">✅ প্রয়োগ করুন</button><button class="btn" data-x="smartnew">🧠 স্মার্ট ফোল্ডার যোগ</button></div>`}
 else if(SP==='themes')h=head('🎭 থিম')+Object.entries(THEMES).map(([k,v])=>`<div class="ch" data-th="${k}"><div><span class="swatch" style="background:${v.acc}"></span>${v.n}</div><button class="btn p" data-th="${k}">প্রয়োগ</button></div>`).join('')+`<div class="sh">আমার থিম</div>`+(Object.keys(L.themes).map(n=>`<div class="ch"><div>${esc(n)}</div><div><button class="btn" data-my="${esc(n)}">প্রয়োগ</button> <button class="btn" data-dup="${esc(n)}">কপি</button> <button class="btn" data-exp="${esc(n)}">এক্সপোর্ট</button> <button class="btn d" data-del="${esc(n)}">✕</button></div></div>`).join('')||'<div style="color:var(--mut);font-size:12px;padding:6px">এখনো নেই</div>')+`<div class="ch"><button class="btn p" data-x="thsave">💾 বর্তমান সাজ থিম হিসেবে সেভ</button><button class="btn" data-x="thimp">📥 ইমপোর্ট</button></div>`+colr('theme.acc','অ্যাকসেন্ট রং',t.acc)+colr('theme.bg','ব্যাকগ্রাউন্ড',t.bg)+colr('theme.card','কার্ডের রং',t.card)+colr('theme.fg','লেখার রং',t.fg);
 else if(SP==='wall')h=head('🖼️ ওয়ালপেপার')+colr('theme.w1','গ্রেডিয়েন্ট – ১',t.w1)+colr('theme.w2','গ্রেডিয়েন্ট – ২',t.w2)+rng('wdim','ডিম',0,80,5,s.wdim)+tgl('tw.on','⏰ সময়ভিত্তিক ওয়ালপেপার (সকাল/দুপুর-বিকাল/রাত)',s.tw.on)+[['m','🌅 সকাল (৫–১২)'],['d','☀️ দুপুর-বিকাল (১২–৬)'],['n','🌙 রাত (৬–৫)']].map(x=>colr('tw.s.'+x[0]+'.w1',x[1]+' — রং ১',s.tw.s[x[0]].w1)+colr('tw.s.'+x[0]+'.w2','রং ২',s.tw.s[x[0]].w2)).join('')+`<div class="ch"><button class="btn p" data-x="wimg">🖼️ গ্যালারি থেকে ছবি</button>${s.wallImg?'<button class="btn" data-x="wclr">ছবি সরান</button>':''}</div><div style="color:var(--mut);font-size:12px;padding:8px">লাইভ/ভিডিও ওয়ালপেপার, সময়ভিত্তিক বদল, AI ওয়ালপেপার — এখনো তৈরি হয়নি।</div>`;
 else if(SP==='fonts')h=head('🔤 ফন্ট ও লেখা')+sel('font','ফন্ট',Object.fromEntries(Object.entries(FONTS).map(([k,v])=>[k,v[0]])),s.font)+rng('labSize','নামের মাপ',9,16,1,s.labSize)+`<div style="color:var(--mut);font-size:12px;padding:8px">শুধু ফোনে ইনস্টল করা ফন্ট পাওয়া যাবে। নিজের ফন্ট ফাইল (ইংরেজি/আরবি/উর্দু) ইমপোর্ট এখনো তৈরি হয়নি।</div>`;
 else if(SP==='anim')h=head('✨ অ্যানিমেশন')+sel('anim','গতি',{off:'বন্ধ',fast:'দ্রুত',smooth:'মসৃণ',slow:'ধীর'},s.anim)+`<div style="color:var(--mut);font-size:12px;padding:8px">এখন ড্রয়ার, মেনু ও সেটিংসে কাজ করে। পেজ/ফোল্ডার/অ্যাপ খোলার আলাদা অ্যানিমেশন এখনো নেই।</div>`;
 else if(SP==='gest')h=head('👆 জেসচার')+['gUp:উপরে সোয়াইপ','gDown:নিচে সোয়াইপ','gDbl:ডাবল ট্যাপ (খালি জায়গা)'].map(x=>{const[k,n]=x.split(':');return sel(k,n,GA,s[k])}).join('')+`<div style="color:var(--mut);font-size:12px;padding:8px">খালি জায়গায় দীর্ঘক্ষণ চাপ = হোম মেনু (স্থির)। ডাবল-ট্যাপে স্ক্রিন লক, টু-ফিঙ্গার, পিঞ্চ: Android Limited — Accessibility সার্ভিস লাগবে, এখনো নেই।</div>`;
 else if(SP==='sec')h=head('🔒 সিকিউরিটি')+`<div style="padding:10px;line-height:1.6">PIN / প্যাটার্ন / বায়োমেট্রিক দিয়ে লঞ্চার-সেটিংস লক এবং লুকানো অ্যাপের সুরক্ষা — <b>এখনো তৈরি হয়নি (Not Implemented)</b>। এই মুহূর্তে “লুকানো” অ্যাপ কেবল লঞ্চার থেকে সরে; যে কেউ সেটিংসে ঢুকে ফেরাতে পারে।<br><br>Permission Dashboard ও Accessibility মডিউল পরের ফেজে।</div>`;
 else if(SP==='bak')h=head('💾 ব্যাকআপ ও রিস্টোর')+`<div class="ch"><button class="btn p" data-x="bexp">📤 ব্যাকআপ তৈরি (.launcherbackup)</button><button class="btn" data-x="bimp">📥 রিস্টোর</button></div><textarea id="bta" placeholder="এখানে ব্যাকআপ লেখা আসবে / রিস্টোরের জন্য পেস্ট করুন"></textarea><div class="ch"><button class="btn" data-x="bcopy">📋 কপি</button></div><div style="color:var(--mut);font-size:12px;padding:8px">ব্যাকআপে আছে: হোম লেআউট, ফোল্ডার, ডক, নাম, কাস্টম আইকন, থিম ও সেটিংস। ফাইল হিসেবে সেভ এখনো নেই — টেক্সট কপি করে নিজের কাছে রাখুন (যেমন নোটে)।</div>`;
 else if(SP==='stat')h=head('ℹ️ ফিচারের অবস্থা')+FEAT.map(f=>`<div class="ch"><div>${esc(f[0])}<div style="font-size:12px;color:var(--mut)">${esc(f[1])}</div></div>${f[2]?`<span class="tag">${{L1:'Level 1',L2:'Level 2',L3:'Level 3'}[f[2]]}</span>`:''}</div>`).join('')+`<div style="color:var(--mut);font-size:12px;margin-top:10px">Level 1 = সাধারণ Android API · Level 2 = বিশেষ পারমিশন/Accessibility · Level 3 = Shizuku/ADB</div>`;
 else if(SP==='reset')h=head('♻️ রিসেট')+[['rhome','হোম লেআউট রিসেট'],['ricon','আইকন ও নাম রিসেট'],['rtheme','থিম রিসেট'],['rall','সব রিসেট']].map(x=>`<div class="ch"><div>${x[1]}</div><button class="btn d" data-x="${x[0]}">রিসেট</button></div>`).join('')+`<div style="color:var(--mut);font-size:12px;padding:8px">শুধু লঞ্চারের সাজ মুছবে — ফোন বা অ্যাপে প্রভাব নেই।</div>`;
 S.innerHTML=h+'</div>'}
const keep=(o)=>JSON.parse(JSON.stringify(o));
function applyKey(k,v){const s=L.set;if(k.startsWith('theme.')){s.theme={...s.theme,[k.slice(6)]:v}}else if(k.includes('.')){const p=k.split('.');let o=s;for(let i=0;i<p.length-1;i++)o=o[p[i]];o[p[p.length-1]]=v}else s[k]=v}
function onSetChange(e){const k=e.target.dataset.k;if(!k)return;let v=e.target.value;if(e.target.dataset.b)v=v==='1';else if(e.target.type==='range'||(e.target.tagName==='SELECT'&&v!==''&&!isNaN(v)&&!['mode'].includes(k)))v=+v;applyKey(k,v);save();renderHome();if(DOPEN)renderDrawer()}
$('#set').addEventListener('change',onSetChange);$('#set').addEventListener('input',e=>{if(e.target.type==='range')onSetChange(e)});
function themeSnap(){const o={};TK.forEach(k=>o[k]=keep(L.set[k]));return o}
function backupText(){return'LAUNCHERBACKUP1\n'+JSON.stringify({pages:L.pages,dock:L.dock,labels:L.labels,hidden:L.hidden,folders:L.folders,icons:L.icons,themes:L.themes,set:L.set})}
$('#set').addEventListener('click',e=>{const d=e.target.closest('[data-x],[data-th],[data-my],[data-dup],[data-exp],[data-del]');if(!d)return;const D=d.dataset,x=D.x;
 if(x==='close')return $('#set').classList.remove('on');if(x==='home')return N.homeSettings();if(x==='edit'){$('#set').classList.remove('on');return setEdit(true)}
 if(x&&['root','qa','ws','adv','prof','dash','perm','help','hs','drawer','icons','folders','themes','wall','fonts','anim','gest','sec','bak','stat','reset'].includes(x))return openSettings(x);
 if(x==='unhide'){L.hidden=[];save();return openSettings('drawer')}
 if(x==='labdef'){L.set.labColor='';save();renderHome();return openSettings('icons')}
 if(x==='org'){const g={};APPS.filter(a=>!a.sys&&!L.hidden.includes(a.pk)).forEach(a=>(g[catOf(a)]=g[catOf(a)]||[]).push(a.pk));let n=0;
  for(const[k,v]of Object.entries(g)){if(v.length<2)continue;const ex=Object.entries(L.folders).find(([i,f])=>!f.smart&&f.name===CATN[k].replace(/^\S+\s/,''));const id=ex?ex[0]:'f'+Date.now()+k;if(!ex){L.folders[id]={name:CATN[k].replace(/^\S+\s/,''),apps:[]};L.pages[L.pages.length-1].push({t:'f',id})}
   v.forEach(p=>{if(!L.folders[id].apps.includes(p))L.folders[id].apps.push(p);L.pages.forEach((pg,i)=>L.pages[i]=pg.filter(it=>!(it.t==='a'&&it.pk===p)))});n++}
  save();renderHome();toast(bn(n)+'টি ফোল্ডার প্রয়োগ হয়েছে');return}
 if(x==='smartnew'){$('#set').classList.remove('on');return smartSheet()}
 if(x==='thsave'){const n=prompt('থিমের নাম');if(n&&n.trim()){L.themes[n.trim()]=themeSnap();save();openSettings('themes');toast('থিম সেভ হয়েছে')}return}
 if(x==='thimp'){const t=prompt('এক্সপোর্ট করা থিমের লেখা পেস্ট করুন');if(!t)return;try{const o=JSON.parse(t);if(!o.name||!o.data||!o.data.theme)throw 0;L.themes[o.name]=o.data;save();openSettings('themes');toast('থিম ইমপোর্ট হয়েছে')}catch(er){toast('লেখাটি সঠিক থিম নয়')}return}
 if(D.th){L.set.theme={...THEMES[D.th]};L.set.wallImg='';save();renderHome();return openSettings('themes')}
 if(D.my){Object.assign(L.set,keep(L.themes[D.my]));save();renderHome();return openSettings('themes')}
 if(D.dup){L.themes[D.dup+' (কপি)']=keep(L.themes[D.dup]);save();return openSettings('themes')}
 if(D.exp){prompt('এই লেখাটি কপি করে রাখুন/শেয়ার করুন:',JSON.stringify({name:D.exp,data:L.themes[D.exp]}));return}
 if(D.del&&x===undefined){if(confirm('থিমটি মুছবেন?')){delete L.themes[D.del];save();openSettings('themes')}return}
 if(x==='wimg')return readImg(720,u=>{L.set.wallImg=u;save();renderHome();openSettings('wall')});
 if(x==='wclr'){L.set.wallImg='';save();renderHome();return openSettings('wall')}
 if(x==='bexp'){$('#bta').value=backupText();return}
 if(x==='bcopy'){const a=$('#bta');a.select();let ok=false;try{ok=document.execCommand('copy')}catch(er){}toast(ok?'কপি হয়েছে':'লেখা নির্বাচিত — নিজে কপি করুন');return}
 if(x==='bimp'){const t=$('#bta').value.trim();try{if(!t.startsWith('LAUNCHERBACKUP1\n'))throw 0;const o=JSON.parse(t.slice(16));if(!Array.isArray(o.pages)||!o.set)throw 0;if(!confirm('বর্তমান সাজ বদলে ব্যাকআপ বসাবেন?'))return;Object.assign(L,{pages:o.pages,dock:o.dock||[],labels:o.labels||{},hidden:o.hidden||[],folders:o.folders||{},icons:o.icons||{},themes:o.themes||{},set:{...L.set,...o.set}});save();renderHome();toast('রিস্টোর হয়েছে')}catch(er){toast('ব্যাকআপের লেখা সঠিক নয়')}return}
 if(x==='rhome'&&confirm('হোম লেআউট রিসেট করবেন?')){L.pages=[[]];L.dock=[];L.folders={};L.set.seeded=false;seed();save();CUR=0;renderHome();return}
 if(x==='ricon'&&confirm('আইকন ও কাস্টম নাম রিসেট করবেন?')){L.icons={};L.labels={};L.set.shape='squircle';L.set.iconOp=100;L.set.shadow=0;L.set.border=0;L.set.labColor='';save();renderHome();return}
 if(x==='rtheme'&&confirm('থিম রিসেট করবেন?')){L.set.theme={...THEMES.dark};L.set.wallImg='';L.set.wdim=0;save();renderHome();return openSettings('reset')}
 if(x==='rall'&&confirm('সব লঞ্চার সেটিংস রিসেট করবেন?')){const th=L.themes;localStorage.removeItem(KEY);location.reload()}});
// boot override

