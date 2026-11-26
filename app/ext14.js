// ===== v1.7: UX/design pass — permission guide, side-nav groups, bottom action sheet, polish =====
const ux=document.createElement('style');ux.id='ux14';ux.textContent=`
.pg{grid-auto-rows:max-content}.wd{height:auto!important;overflow:visible!important;flex-shrink:0}
#clk{font-weight:200;letter-spacing:-1px;font-size:60px}#dt{letter-spacing:.2px;font-size:14px}
#prof,#top #prof{gap:10px}
.btn,#dtool button,.tb button,#bmenu2,.cat,.ch,#side .si{min-height:44px}
#dtool button,.tb button{min-width:44px;border-radius:14px}
#set .cat{box-shadow:0 6px 18px rgba(0,0,0,.28),inset 0 1px 0 rgba(255,255,255,.04)}
#set .ch{border-radius:14px}
h4,#set h3{letter-spacing:.2px}
#side .sg{font-size:11.5px;letter-spacing:.8px;color:var(--mut);padding:14px 16px 4px;text-transform:uppercase}
#side .sh1{border-bottom:1px solid rgba(255,255,255,.06);margin-bottom:6px}
#side .si{position:relative}#side .si.cur{background:color-mix(in srgb,var(--acc) 14%,transparent)}#side .si.cur::before{content:"";position:absolute;left:0;top:10px;bottom:10px;width:3px;border-radius:3px;background:var(--acc)}#side .si.cur span{font-weight:700}#side .si.cur svg{color:var(--acc)}
#side .si:not(.cur) svg{opacity:.8}
#sheet.asx{top:auto!important;left:0!important;right:0!important;bottom:0!important;transform:none!important;width:auto!important;border-radius:26px 26px 0 0!important;max-height:86%!important;padding:10px 12px calc(14px + env(safe-area-inset-bottom))!important;animation:asup .22s cubic-bezier(.2,.8,.2,1)!important}
body.nbar #sheet.asx{bottom:46px!important}
@keyframes asup{from{transform:translateY(40px)!important;opacity:.4}to{transform:none;opacity:1}}
#sheet.asx::before{content:"";display:block;width:38px;height:4px;border-radius:3px;background:rgba(255,255,255,.22);margin:0 auto 8px}
.ahd{display:flex;align-items:center;gap:12px;padding:6px 8px 12px}.ahd b{font-size:17px;display:block}.ahd small{color:var(--mut);font-size:11.5px;word-break:break-all}
.agrp{background:var(--card);border-radius:18px;margin:0 0 10px;overflow:hidden}.agrp button{border-radius:0!important;min-height:42px!important;padding-top:7px!important;padding-bottom:7px!important}.agrp button+button{border-top:1px solid rgba(255,255,255,.05)}
.agrp.danger button{color:#ff6b6b!important}.agrp.danger{background:rgba(229,57,53,.1)}
.ptag{font-size:10.5px;color:var(--mut);padding:2px 10px 4px;letter-spacing:.6px}
.pcard{border-radius:20px;padding:16px;margin:6px 0 12px;background:var(--card)}.pcard .st{font-weight:700;margin:6px 0}.pcard .row2{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}.pcard.ok{border:1px solid color-mix(in srgb,var(--acc) 50%,transparent)}.pcard.no{border:1px solid rgba(229,57,53,.4)}
.pstep{display:flex;gap:10px;padding:7px 0;align-items:flex-start}.pstep i{flex:0 0 26px;height:26px;border-radius:50%;background:var(--acc);color:#04201a;font-style:normal;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:13px}
`;document.head.appendChild(ux);

// ---- permission guide card (official flow only; no bypass)
const OWN='bd.ailauncher.home';
const nAccOn=()=>A2?!!Android.ai_notifAccess():(window.__mockNAcc??false);
function permCard(){const on=nAccOn(),sdk=+(a2('sdk')||0);
 return on?`<div class="pcard ok"><b>🔔 নোটিফিকেশন অ্যাক্সেস</b><div class="st" style="color:var(--acc)">🟢 নোটিফিকেশন অ্যাক্সেস চালু আছে</div><div class="row2"><button class="btn p" disabled>✓ সক্রিয়</button></div></div>`
 :`<div class="pcard no"><b>🔔 নোটিফিকেশন অ্যাক্সেস</b><div class="st" style="color:#ff8a80">🔴 বন্ধ</div><div style="font-size:13px;color:var(--mut);line-height:1.6">এই ফিচার (অ্যাপ আইকনে ব্যাজ) ব্যবহার করতে Android Settings থেকে অনুমতি দিতে হবে।${sdk>=33?`<br>Android ${bn(sdk>=34?'১৪':'১৩')}+ এ প্রথমে “Restricted setting” অনুমোদন লাগতে পারে।`:''}</div><div class="row2"><button class="btn p" data-pgx="open">⚙ সেটিংস খুলুন</button><button class="btn" data-pgx="help">❓ কীভাবে চালু করব?</button></div></div>`}
function permHelp(){dlg('🔔 নোটিফিকেশন অ্যাক্সেস চালু করার ধাপ',`<div style="color:var(--mut);font-size:12.5px;margin-bottom:6px">Android যদি “Restricted setting — নিরাপত্তার জন্য এই সেটিং বর্তমানে অনুপলব্ধ” দেখায়, সেটি Android-এর নিজস্ব নিরাপত্তা সুরক্ষা। এটি জোর করে এড়ানো হয় না; নিচের অফিসিয়াল ধাপ অনুসরণ করুন।</div>
 ${['“অ্যাপ তথ্য খুলুন” চাপুন','উপরের ডানদিকের ⋮ (তিন ডট) মেনু চাপুন','“Allow restricted settings / সীমাবদ্ধ সেটিং অনুমোদন” চাপুন (ফোনের পিন/ফিঙ্গারপ্রিন্ট লাগতে পারে)','আবার এখানে ফিরে এসে “সেটিংস খুলুন” চাপুন','তালিকা থেকে এই লঞ্চার চালু করুন'].map((t,i)=>`<div class="pstep"><i>${bn(i+1)}</i><div>${t}</div></div>`).join('')}
 <div style="color:var(--mut);font-size:12px;margin-top:6px">মেনুটি না দেখালে বুঝবেন আপনার ফোনে এই বাধা নেই; সরাসরি ধাপ ৪-এ যান। (ফোনভেদে শব্দ একটু আলাদা হতে পারে।)</div>`,[['pginfo','ℹ️ অ্যাপ তথ্য খুলুন'],['pgopen','⚙ নোটিফিকেশন অ্যাক্সেস খুলুন'],['x','বন্ধ']])}
document.addEventListener('click',e=>{const b=e.target.closest("[data-pgx]");if(b){e.stopPropagation();const k=b.dataset.pgx;if(k==='open'){if(A2)Android.ai_openNotifAccess();else toast('শুধু Android-এ');}else if(k==='help')permHelp();return}
 const d=e.target.closest('#sheet [data-dg]');if(d&&/^pg/.test(d.dataset.dg)){e.stopPropagation();const k=d.dataset.dg;if(k==='pginfo'){N.info(OWN)}else if(k==='pgopen'){if(A2)Android.ai_openNotifAccess();else toast('শুধু Android-এ')}return}},true);
// refresh status when returning from Android Settings
let _nPrev=nAccOn();const nAccChk=()=>{const n=nAccOn();if(n!==_nPrev){_nPrev=n;if(n){toast('🟢 নোটিফিকেশন অ্যাক্সেস চালু হয়েছে');if(window.__nPoll)__nPoll()}if($('#set').classList.contains('on')&&['nbadge','nperm'].includes(SP))renderSet(SP)}};
window.addEventListener('focus',nAccChk);document.addEventListener('visibilitychange',()=>{if(!document.hidden)nAccChk()});window.__nAccChk=nAccChk;
// put the card at the top of the badge page + its own page
const _rs14=renderSet;renderSet=function(p){if(p==='nperm'){SP=p;$('#set').innerHTML=sHead('🔔 নোটিফিকেশন অ্যাক্সেস')+permCard();return}
 _rs14(p);if(p==='nbadge'){const S=$('#set'),h=S.firstElementChild;const w=document.createElement('div');w.innerHTML=permCard();h.after(w.firstElementChild)}};
CAT6.sec[3][0][1].unshift(['🔔','নোটিফিকেশন অ্যাক্সেস গাইড','nperm']);

// ---- side nav: groups + current page
const SNG=[['প্রধান',['home','apps','qp']],['কাস্টমাইজ',['wp','appear','custom','widgets','short','shelf']],['সিস্টেম',['set','ai','about']]];
function snCur(){if($('#wp').classList.contains('on'))return'wp';if($('#qp').classList.contains('on'))return'qp';if($('#ai').classList.contains('on'))return'ai';if($('#shelf').classList.contains('on'))return'shelf';if($('#set').classList.contains('on'))return'set';if(DOPEN)return'apps';return'home'}
renderSide=function(){const cur=snCur(),m=Object.fromEntries(SN.map(s=>[s[0],s]));
 side.innerHTML=`<div class="sh1"><img src="${AVATAR}" alt=""><div><b>${esc(L.set.pname||'আমার ফোন')}</b><small>${N.isHome()?'✅ ডিফল্ট লঞ্চার':'⚠️ ডিফল্ট নয়'}</small></div></div><div class="sl">${SNG.map(g=>`<div class="sg">${g[0]}</div>`+g[1].map(k=>{const s=m[k];return s?`<div class="si${s[0]===cur?' cur':''}" data-sn="${s[0]}">${IS(s[1])}<span>${s[2]}</span><small>${s[3]}</small></div>`:''}).join('')).join('')}</div>`};

// ---- app action sheet -> grouped bottom sheet, safe uninstall
const _ss14=showSheet;showSheet=function(h){$('#sheet').classList.remove('asx');_ss14(h)};
const _as14=appSheet;appSheet=function(pk,where){_as14(pk,where);const sh=$('#sheet'),m={};sh.querySelectorAll('button[data-s]').forEach(b=>m[b.dataset.s]=b);if(!m.open)return;
 const G=[['open'],['home','dock','folder','fav'],['rename','icon','iconr'],['det','info','hide'],['del']];
 sh.innerHTML='';sh.insertAdjacentHTML('beforeend',`<div class="ahd">${icHTML(pk,46)}<div><b>${esc(lab(pk))}</b><small>${esc(pk)}</small></div></div>`);
 G.forEach((g,gi)=>{const bs=g.map(k=>m[k]).filter(Boolean);if(!bs.length)return;const d=document.createElement('div');d.className='agrp'+(gi===4?' danger':'');bs.forEach(b=>d.appendChild(b));sh.appendChild(d)});
 sh.classList.add('asx');loadIcons(sh)};
document.addEventListener('click',e=>{const b=e.target.closest('#sheet.asx [data-s="del"]');if(!b)return;const pk=(()=>{const s=$('#sheet small');return s?s.textContent:''})();e.stopPropagation();e.preventDefault();
 dlg('🗑️ আনইনস্টল করবেন?',`<b>${esc(lab(pk))}</b> আনইনস্টল করতে Android-এর নিজস্ব নিশ্চিতকরণ পর্দা খুলবে। সেখানে আপনি নিশ্চিত না করলে কিছু মুছবে না।`,[['uninst14','হ্যাঁ, Android-এ চালিয়ে যান'],['x','বাতিল']]);window.__unPk=pk},true);
document.addEventListener('click',e=>{const d=e.target.closest('#sheet [data-dg="uninst14"]');if(!d)return;e.stopPropagation();hideSheet();N.uninst(window.__unPk)},true);

// ---- settings search: more intents
SIDX.unshift([/ওয়ালপেপার|wallpaper|ব্যাকগ্রাউন্ড/i,'wp','🖼️ ওয়ালপেপার'],[/ব্যাক|back|নেভিগেশন|navigation|সোয়াইপ|জেসচার/i,'nav','🧭 নেভিগেশন ও Back'],[/রেইন|rain|লিকুইড|liquid|টিল্ট|tilt|গ্র্যাভিটি|বাউন্স/i,'liq','💧 লিকুইড অ্যাপ ড্রয়ার'],[/নোটিফিকেশন|notification|ব্যাজ|badge/i,'nperm','🔔 নোটিফিকেশন অ্যাক্সেস'],[/আইকন প্যাক|icon pack|nova|adw/i,'ipk','📦 আইকন প্যাক']);
