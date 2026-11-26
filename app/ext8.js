// ===== v1.1: notification badges on app icons (needs Notification access) =====
L.set.nb=L.set.nb??true;L.set.nbStyle=L.set.nbStyle||'num';
const nbSt=document.createElement('style');nbSt.id='nbadge';document.head.appendChild(nbSt);
let NC={},NCs='';
const nAcc=()=>A2?!!Android.ai_notifAccess():true;
function nPoll(){let raw='';if(A2)raw=String(a2('notifs')||'');else raw=(window.__mockNotifs||[]).join('\n');
 const c={};raw.split('\n').filter(Boolean).forEach(p=>c[p]=(c[p]||0)+1);NC=c;nbApply()}
function nbApply(){const sig=JSON.stringify([NC,L.set.nb,L.set.nbStyle]);if(sig===NCs)return;NCs=sig;if(!L.set.nb){nbSt.textContent='';return}
 nbSt.textContent='.ap{position:relative}'+Object.entries(NC).map(([p,n])=>`.ap[data-pk="${p.replace(/"/g,'')}"]::after{content:"${L.set.nbStyle==='dot'?'':(n>99?'99+':n)}";position:absolute;top:0;left:calc(50% + 8px);min-width:${L.set.nbStyle==='dot'?10:18}px;height:${L.set.nbStyle==='dot'?10:18}px;padding:0 4px;box-sizing:border-box;border-radius:9px;background:#e53935;color:#fff;font-size:11px;line-height:18px;text-align:center;font-weight:700;box-shadow:0 1px 4px #0006;pointer-events:none;z-index:2}`).join('')}
setInterval(()=>{if(!document.hidden)nPoll()},4000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)nPoll()});window.addEventListener('focus',nPoll);nPoll();
window.__nPoll=nPoll;
CAT6.home[3][0][1].push(['🔴','নোটিফিকেশন ব্যাজ','nbadge']);
const _rs8=renderSet;renderSet=function(p){if(p!=='nbadge')return _rs8(p);SP=p;const s=L.set,acc=nAcc();
 $('#set').innerHTML=sHead('🔴 নোটিফিকেশন ব্যাজ')+tgl('nb','অ্যাপ আইকনে ব্যাজ দেখান',s.nb)+sel('nbStyle','ব্যাজের ধরন',{num:'সংখ্যা',dot:'শুধু ডট'},s.nbStyle)+`<div class="ch"><div>Notification access<div style="font-size:12px;color:var(--mut)">${acc?'✅ দেওয়া আছে':'❌ দেওয়া নেই — ব্যাজের জন্য দরকার'}</div></div>${acc?'':'<button class="btn p" data-nbopen="1">অনুমতি দিন</button>'}</div><div style="color:var(--mut);font-size:12px;line-height:1.7;padding:10px 4px">• অ্যাপ ধরে ধরে অপঠিত নোটিফিকেশনের সংখ্যা দেখায়; চলমান (ongoing) নোটিফিকেশন গোনা হয় না।<br>• নোটিফিকেশনের লেখা পড়া বা সংরক্ষণ করা হয় না — শুধু কোন অ্যাপের কয়টি আছে তা গোনা হয়।<br>• ফোল্ডারের ভেতরের অ্যাপের ব্যাজ ফোল্ডারে দেখায় না (Not Implemented)।<br>• নোটিফিকেশন সরালে ব্যাজ ৪ সেকেন্ডের মধ্যে আপডেট হয়।</div></div>`};
document.addEventListener('click',e=>{if(e.target.closest('[data-nbopen]')){e.stopPropagation();if(A2)Android.ai_openNotifAccess();else toast('শুধু Android-এ')}},true);
