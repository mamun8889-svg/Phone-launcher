// ===== v1.0: contacts + media-file search in the app drawer (opt-in, permission based) =====
L.set.srchC=L.set.srchC??false;L.set.srchF=L.set.srchF??false;
const PC='android.permission.READ_CONTACTS';
const sdk7=()=>A2?(+a2('sdk')||0):0;
const PF=()=>sdk7()>=33?'android.permission.READ_MEDIA_IMAGES,android.permission.READ_MEDIA_VIDEO,android.permission.READ_MEDIA_AUDIO':'android.permission.READ_EXTERNAL_STORAGE';
const hasC=()=>A2?!!a2('hasPerm',PC):true;
const hasF=()=>A2?PF().split(',').every(p=>!!a2('hasPerm',p)):true;
const MC=[['রহিম উদ্দিন','01711223344'],['করিম মিয়া','01811000000'],['Rahim Store','01911555666']],MF=[['1','report-2026.jpg','image/jpeg'],['2','khutba.mp3','audio/mpeg']];
function qContacts(q){if(!A2)return MC.filter(c=>(c[0]+c[1]).toLowerCase().includes(q.toLowerCase()));return String(a2('contacts',q)||'').split('\n').filter(Boolean).map(l=>l.split('\t'))}
function qFiles(q){if(!A2)return MF.filter(c=>c[1].toLowerCase().includes(q.toLowerCase()));return String(a2('files',q)||'').split('\n').filter(Boolean).map(l=>l.split('\t'))}
function srchHTML(q){let h='';if(q.length<2)return'';
 if(L.set.srchC){h+='<div class="sh">👤 কন্টাক্ট</div>';if(!hasC())h+='<div class="ch" data-ask="c"><div>কন্টাক্ট পড়ার অনুমতি দরকার</div><button class="btn p" data-ask="c">অনুমতি দিন</button></div>';else{const r=qContacts(q);h+=r.length?r.map(c=>`<div class="ap" data-ct="${esc(c[1]||'')}" style="flex-direction:row;gap:10px;padding:10px 14px;justify-content:flex-start"><span style="font-size:18px;margin:0">📞</span><span style="font-size:14px;margin:0">${esc(c[0]||'')} <small style="opacity:.65">${esc(c[1]||'')}</small></span></div>`).join(''):'<div style="color:var(--mut);padding:6px 14px;font-size:13px">কিছু পাওয়া যায়নি</div>'}}
 if(L.set.srchF){h+='<div class="sh">🖼️ ছবি/ভিডিও/অডিও ফাইল</div>';if(!hasF())h+='<div class="ch"><div>মিডিয়া পড়ার অনুমতি দরকার</div><button class="btn p" data-ask="f">অনুমতি দিন</button></div>';else{const r=qFiles(q);h+=r.length?r.map(f=>`<div class="ap" data-fl="${esc(f[0])}" data-mt="${esc(f[2]||'*/*')}" style="flex-direction:row;gap:10px;padding:10px 14px;justify-content:flex-start"><span style="font-size:18px;margin:0">📄</span><span style="font-size:14px;margin:0;word-break:break-all">${esc(f[1]||'')}</span></div>`).join(''):'<div style="color:var(--mut);padding:6px 14px;font-size:13px">কিছু পাওয়া যায়নি</div>'}}
 return h}
function renderSrch(){const q=$('#dq').value.trim(),x=$('#dx');if(!x)return;let s=$('#dxx');if(!s){s=document.createElement('div');s.id='dxx';x.parentNode.insertBefore(s,x.nextSibling)}s.innerHTML=srchHTML(q)}
$('#dq').addEventListener('input',renderSrch);
document.addEventListener('click',e=>{
 const c=e.target.closest('#dxx [data-ct]');if(c){e.stopPropagation();const n=c.dataset.ct;if(A2)a2('dial',n);else window.__dialed=n;return}
 const f=e.target.closest('#dxx [data-fl]');if(f){e.stopPropagation();if(A2){if(!a2('openFile',f.dataset.fl,f.dataset.mt))toast('ফাইলটি খোলা যায়নি')}else window.__openedFile=f.dataset.fl;return}
 const a=e.target.closest('[data-ask]');if(a&&a.closest('#dxx,#set')){e.stopPropagation();if(!A2)return toast('শুধু Android-এ');a2('askPerm',a.dataset.ask==='c'?PC:PF());return}
 const t=e.target.closest('#set [data-sf]');if(t){e.stopPropagation();L.set[t.dataset.sf]=!L.set[t.dataset.sf];save();return renderSet('srch')}},true);
window.addEventListener('focus',()=>{if(DOPEN)renderSrch();if(SP==='srch'&&$('#set').classList.contains('on'))renderSet('srch')});
const _rs7=renderSet;renderSet=function(p){if(p!=='srch')return _rs7(p);SP=p;
 const row=(k,ic,t,has,note)=>`<div class="cat"><span class="ci">${ic}</span><div class="t"><b>${t}</b><small>${note}</small></div><button class="btn ${L.set[k]?'p':''}" data-sf="${k}">${L.set[k]?'চালু':'বন্ধ'}</button></div>${L.set[k]&&!has?`<div class="ch"><div>অনুমতি এখনো দেওয়া হয়নি</div><button class="btn p" data-ask="${k==='srchC'?'c':'f'}">অনুমতি দিন</button></div>`:''}`;
 $('#set').innerHTML=sHead('🔎 খোঁজার সেটিংস')+`<div style="color:var(--mut);font-size:12.5px;line-height:1.7;padding:2px 4px 8px">অ্যাপ ড্রয়ারে নাম লিখলে অ্যাপের সাথে এগুলোও খোঁজা হবে। ডিফল্টে বন্ধ — চালু করলে তবেই Android অনুমতি চাওয়া হয়। খোঁজার লেখা কোথাও জমা হয় না, কন্টাক্ট/ফাইলের তথ্য ফোনের বাইরে যায় না।</div>`+row('srchC','👤','কন্টাক্ট খুঁজুন',hasC(),'নাম বা নম্বর দিয়ে; ট্যাপ করলে ডায়ালার খোলে (কল নিজে হয় না)')+row('srchF','🖼️','ছবি/ভিডিও/অডিও খুঁজুন',hasF(),'ফাইলের নাম দিয়ে; ট্যাপ করলে সংশ্লিষ্ট অ্যাপে খোলে')+`<div style="color:var(--mut);font-size:12px;line-height:1.7;padding:10px 4px">• PDF/Word/ZIP-এর মতো ডকুমেন্ট ফাইল খোঁজা — Android Limited: Android ১১+ এ এর জন্য “সব ফাইলের অ্যাক্সেস” লাগে, যা এখনো যুক্ত হয়নি (Not Implemented)।<br>• ফোনে মেসেজ (SMS) খোঁজা — Not Implemented।</div></div>`};
