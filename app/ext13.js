// ===== v1.6: Icon pack support (ADW/Nova/Apex appfilter.xml) =====
if(L.set.ipk===undefined)L.set.ipk='';
const ipc=(f,...x)=>window.__ipMock?window.__ipMock(f,...x):a2(f,...x);
const IPK={map:null,pack:'',packs:null,hit:0,total:0};
function ipLoad(){IPK.map=null;IPK.pack=L.set.ipk;if(!L.set.ipk)return;const t=ipc('packMap',L.set.ipk)||'',m={};String(t).split('\n').forEach(l=>{const a=l.split('\t');if(a[0]&&a[1]&&!m[a[0]])m[a[0]]=a[1]});IPK.map=m}
function ipList(){const t=ipc('packs');if(t===null||t===undefined)return null;return String(t).split('\n').filter(Boolean).map(l=>{const a=l.split('\t');return{pk:a[0],label:a[1]||a[0]}})}
const _ni13=N.icon;N.icon=function(pk){if(L.set.ipk){if(!IPK.map||IPK.pack!==L.set.ipk)ipLoad();const d=IPK.map&&IPK.map[pk];if(d){const u=ipc('packIcon',L.set.ipk,d);if(u){IPK.hit++;return String(u)}}}return _ni13.call(N,pk)};
function ipApply(){IPK.map=null;IPK.hit=0;for(const k in ICONS)delete ICONS[k];document.querySelectorAll('[data-tried]').forEach(e=>delete e.dataset.tried);if(window.__Q){__Q.bodies.forEach(b=>b.el.remove());__Q.bodies.clear();__Q.filled=false}save();renderHome();loadIcons(document.body)}
CAT6.app[3][1][1].forEach((r,i,a)=>{if(r[1]&&r[1].indexOf('আইকন প্যাক')===0)a[i]=['📦','আইকন প্যাক (Nova/ADW/Apex)','ipk']});
document.addEventListener('click',e=>{const b=e.target.closest('#set [data-ipk]');if(!b)return;e.stopPropagation();const v=b.dataset.ipk;
 if(v==='store'){if(!N.launch('com.android.vending'))toast('Play Store পাওয়া যায়নি');return}
 if(v==='rescan'){IPK.packs=null;return renderSet('ipk')}
 L.set.ipk=v==='-'?'':v;ipApply();toast(v==='-'?'ডিফল্ট আইকন ফিরেছে':'আইকন প্যাক প্রয়োগ হয়েছে');renderSet('ipk')},true);
const _rs13=renderSet;renderSet=function(p){if(p!=='ipk')return _rs13(p);SP=p;if(IPK.packs===null||IPK.packs===undefined)IPK.packs=ipList();const ps=IPK.packs,cur=L.set.ipk;
 let cov='';if(cur&&(!IPK.map||IPK.pack!==cur))ipLoad();if(cur&&IPK.map){const apps=APPS.length,m=APPS.filter(a=>IPK.map[a.pk]).length;cov=`<div style="font-size:12px;color:var(--mut);padding:2px 4px 8px">কভারেজ: ${bn(m)}/${bn(apps)}টি অ্যাপের জন্য প্যাকে আইকন আছে; বাকিগুলোর আসল আইকন থাকবে।</div>`}
 const row=(pk,l,sub)=>`<div class="ch" data-ipk="${esc(pk)}"><div>${esc(l)}<div style="font-size:11px;color:var(--mut)">${sub}</div></div><div>${(pk==='-'?!cur:cur===pk)?'<span style="color:var(--acc)">✓ সক্রিয়</span>':'›'}</div></div>`;
 $('#set').innerHTML=sHead('📦 আইকন প্যাক')+`<div style="color:var(--mut);font-size:12px;line-height:1.7;padding:4px 4px 8px">Nova/ADW/Apex ধরনের আইকন প্যাক (appfilter.xml) পড়ে অ্যাপের আইকন বদলায়। প্যাকে যে অ্যাপের আইকন নেই সেটির আসল আইকন থাকে। আপনি আলাদা করে অ্যাপে চেপে ধরে নিজের ছবি দিলে সেটিই আগে দেখাবে।</div>`+cov+
 (ps===null?`<div class="ch"><div>আইকন প্যাক খোঁজা শুধু আসল অ্যাপে (APK) কাজ করে</div></div>`:row('-','ডিফল্ট (সিস্টেম আইকন)','অ্যাপের নিজস্ব আইকন')+(ps.length?ps.map(x=>row(x.pk,x.label,esc(x.pk))).join(''):`<div class="ch"><div>কোনো আইকন প্যাক ইনস্টল নেই<div style="font-size:11px;color:var(--mut)">Play Store থেকে "icon pack" ইনস্টল করে আবার স্ক্যান করুন</div></div></div>`))+
 `<div class="ch" data-ipk="rescan"><div>🔄 আবার স্ক্যান করুন</div><div>›</div></div><div class="ch" data-ipk="store"><div>🛍️ Play Store খুলুন</div><div>›</div></div></div>`};
