// ===== v1.2: advanced abilities (WRITE_SECURE_SETTINGS via one-time ADB grant), more quick actions/gestures, font import =====
const SECP='android.permission.WRITE_SECURE_SETTINGS',ADBC='adb shell pm grant bd.ailauncher.home android.permission.WRITE_SECURE_SETTINGS';
const secureOk=()=>A2?!!a2('hasPerm',SECP):false;
function accBtns(){return secureOk()?[['autoacc','✅ স্বয়ংক্রিয় চালু করুন'],['acc','Accessibility সেটিংস খুলুন'],['x','এখন নয়']]:[['acc','Accessibility সেটিংস খুলুন'],['x','এখন নয়']]}
function autoAcc(){if(!secureOk())return dlg('ADB অনুমতি দরকার',`স্বয়ংক্রিয় চালু করতে একবার কম্পিউটার/ADB থেকে এই কমান্ড চালাতে হবে:<br><code style="word-break:break-all">${ADBC}</code><br>(সেটিংস › অ্যাডভান্সড › অ্যাডভান্সড সুবিধা পেজে কপি বোতাম আছে)`,[['x','ঠিক আছে']]);toast(a2('enableAcc')?'Accessibility চালু করা হয়েছে — ২-৩ সেকেন্ড পর চেষ্টা করুন':'চালু করা যায়নি')}
function autoNotif(){if(!secureOk())return autoAcc();toast(a2('enableNotif')?'Notification access চালু হয়েছে':'চালু করা যায়নি')}
function accGlobal(g,name){if(!A2)return toast('শুধু Android-এ');if(!accOn())return dlg('Accessibility সার্ভিস দরকার',`“${name}” করতে Accessibility সার্ভিস চালু করতে হবে (স্ক্রিনের কিছু পড়ে না)।`,accBtns());if(!a2('global',g))toast('কাজটি হয়নি (Android Limited)')}
const AGM={lock:[8,'স্ক্রিন লক'],shot:[9,'স্ক্রিনশট'],notif:[4,'নোটিফিকেশন প্যানেল'],recents:[3,'রিসেন্টস']};
// gestures: add lock/screenshot/notification/recents
Object.assign(GA,{lock:'স্ক্রিন লক (Accessibility)',shot:'স্ক্রিনশট (Accessibility)',notif:'নোটিফিকেশন প্যানেল (Accessibility)',recents:'রিসেন্ট অ্যাপস (Accessibility)'});
const _ga9=gAct;gAct=function(k){const a=L.set[k];if(AGM[a])return accGlobal(AGM[a][0],AGM[a][1]);_ga9(k)};
Object.assign(EA,{lock:'স্ক্রিন লক (Accessibility)',shot:'স্ক্রিনশট (Accessibility)'});
const _ea9=edgeAct;edgeAct=function(a){if(a==='lock'||a==='shot')return accGlobal(AGM[a][0],AGM[a][1]);_ea9(a)};
// extra quick actions
QT.push({id:'tmo',i:'⏱️',n:'স্ক্রিন টাইমআউট',k:'cyc'},{id:'rng',i:'🔔',n:'রিংগার মোড',k:'cyc'},{id:'ans',i:'🎞️',n:'অ্যানিমেশন গতি',k:'cyc'},{id:'fsc',i:'🔠',n:'সিস্টেম ফন্ট সাইজ',k:'cyc'});
const TMO=[15000,30000,60000,120000,300000,600000],ANS=[1,.5,0,1.5],FSC=[.85,1,1.15,1.3],RNG={2:'নরমাল',1:'ভাইব্রেট',0:'সাইলেন্ট'};
const tmoL=v=>v>=60000?(v/60000)+' মিনিট':(v/1000)+' সেকেন্ড';
const _qs9=qState;qState=function(q){if(q.k!=='cyc')return _qs9(q);if(!A2)return['শুধু Android-এ',''];
 if(q.id==='tmo')return[canW()?tmoL(a2('getTimeout')):'অনুমতি দরকার',''];if(q.id==='fsc')return[canW()?'×'+(+a2('getFontScale')).toFixed(2):'অনুমতি দরকার',''];
 if(q.id==='rng'){const r=a2('ringer',-1);return[RNG[r]||'—','']}
 if(q.id==='ans')return[secureOk()?'×'+(+a2('getAnimScale')):'ADB অনুমতি দরকার','']};
function cyc(list,cur,eq){let i=list.findIndex(x=>eq(x,cur));return list[(i+1)%list.length]}
const _qr9=qRun;qRun=function(id){const q=QT.find(x=>x.id===id);if(!q||q.k!=='cyc')return _qr9(id);window.__qalog.push(id);if(!A2)return toast('এটি শুধু Android ডিভাইসে কাজ করে');
 const needW=()=>dlg('অনুমতি দরকার','“Modify system settings” অনুমতি লাগে। পরের পেজে এই অ্যাপের জন্য অন করুন।',[['perm','অনুমতি দিন'],['x','এখন নয়']]);
 if(id==='tmo'){if(!canW())return needW();const n=cyc(TMO,+a2('getTimeout'),(x,c)=>x===c);a2('timeout',n);toast('টাইমআউট: '+tmoL(n))}
 else if(id==='fsc'){if(!canW())return needW();const n=cyc(FSC,+a2('getFontScale'),(x,c)=>Math.abs(x-c)<.02);a2('fontScale',n);toast('ফন্ট সাইজ ×'+n)}
 else if(id==='rng'){const c=a2('ringer',-1),n=c===2?1:c===1?0:2;const r=a2('ringer',n);toast(r===n?'রিংগার: '+RNG[r]:'সাইলেন্ট মোডের জন্য “Do Not Disturb access” লাগে — ভাইব্রেট/নরমাল কাজ করে')}
 else if(id==='ans'){if(!secureOk())return dlg('ADB অনুমতি দরকার',`সিস্টেম অ্যানিমেশন গতি বদলাতে একবার ADB থেকে এই কমান্ড চালাতে হবে:<br><code style="word-break:break-all">${ADBC}</code>`,[['x','ঠিক আছে']]);const n=cyc(ANS,+a2('getAnimScale'),(x,c)=>Math.abs(x-c)<.01);a2('animScale',n);toast('অ্যানিমেশন গতি ×'+n)}
 renderQP()};
// advanced page
CAT6.adv[3][1][1].unshift(['🛠️','অ্যাডভান্সড সুবিধা (ADB/Shizuku)','advx']);
function copyTxt(t){try{navigator.clipboard.writeText(t).then(()=>toast('কপি হয়েছে'),()=>fb())}catch(e){fb()}function fb(){const a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();try{document.execCommand('copy');toast('কপি হয়েছে')}catch(e){toast('কপি করা যায়নি')}a.remove()}}
const _rs9=renderSet;renderSet=function(p){
 if(p==='advx'){SP=p;const st=(ok,t)=>`<div class="ch"><div>${t}</div><div>${ok?'✅':'❌'}</div></div>`;const ni=A2&&!!Android.ai_notifAccess();
  $('#set').innerHTML=sHead('🛠️ অ্যাডভান্সড সুবিধা')+st(secureOk(),'WRITE_SECURE_SETTINGS (ADB অনুমতি)')+st(accOn(),'Accessibility সার্ভিস')+st(ni,'Notification access')+st(canW(),'Modify system settings')+st(A2&&!!a2('hasUsage'),'Usage access')+
  `<div class="sh">একবারের সেটআপ (কম্পিউটার/ADB)</div><div style="padding:6px 4px;font-size:12.5px;line-height:1.7;color:var(--mut)">ফোনে ডেভেলপার অপশন › USB/Wireless ডিবাগিং চালু করে এই কমান্ড একবার চালান:</div><div class="ch"><code style="word-break:break-all;font-size:12px">${ADBC}</code></div><div class="ch"><div>কমান্ড কপি</div><button class="btn p" data-ax="copy">কপি</button></div>`+
  `<div class="sh">এর পর যা সরাসরি হয়</div><div class="ch"><div>Accessibility স্বয়ংক্রিয় চালু<div style="font-size:12px;color:var(--mut)">স্ক্রিন লক, স্ক্রিনশট, রিসেন্টস, নোটিফিকেশন প্যানেল</div></div><button class="btn p" data-ax="acc">চালু করুন</button></div><div class="ch"><div>Notification access স্বয়ংক্রিয় চালু<div style="font-size:12px;color:var(--mut)">অ্যাপ আইকনে ব্যাজ</div></div><button class="btn p" data-ax="notif">চালু করুন</button></div><div class="ch"><div>সিস্টেম অ্যানিমেশন গতি<div style="font-size:12px;color:var(--mut)">কুইক অ্যাকশনে “অ্যানিমেশন গতি”</div></div><button class="btn" data-ax="go-qp">কুইক অ্যাকশন</button></div>`+
  `<div style="color:var(--mut);font-size:12px;line-height:1.7;padding:12px 4px"><b>Shizuku সম্পর্কে (সৎ অবস্থা):</b> লঞ্চার নিজে Shizuku-র বাইন্ডারে সরাসরি সংযোগ করে না (Not Implemented — যাচাই ছাড়া লেখা ঝুঁকিপূর্ণ)। বদলে “Shizuku কমান্ড সেন্টার” থেকে প্রস্তুত শেল-কমান্ড কপি করে Shizuku-র টার্মিনাল (rish) বা ADB-তে চালাতে হয়। ডিফল্টে কিছুই ফোনে বদলানো হয় না — প্রতিটি কাজ আপনি চালালে তবেই হয়।</div></div>`;return}
 _rs9(p);
 if(p==='fonts'){const c=$('#set .in')||$('#set');const d=document.createElement('div');d.innerHTML=`<div class="sh">নিজের ফন্ট</div><div class="ch"><div>ফন্ট ফাইল ইমপোর্ট (.ttf/.otf)<div style="font-size:12px;color:var(--mut)">${localStorage.getItem('ail.font')?'✅ ইমপোর্ট করা আছে':'কিছু নেই'} · সর্বোচ্চ ~২ MB</div></div><div><button class="btn p" data-fi="pick">বাছুন</button> ${localStorage.getItem('ail.font')?'<button class="btn d" data-fi="rm">সরান</button>':''}</div></div>`;c.appendChild(d)}};
// font import
function loadUserFont(){try{const u=localStorage.getItem('ail.font');if(!u)return;const ff=new FontFace('AIL User',`url(${u})`);ff.load().then(f=>{document.fonts.add(f);FONTS.user=['আমার ফন্ট (ইমপোর্ট)',"'AIL User',sans-serif"];applyStyle()}).catch(()=>{})}catch(e){}}
FONTS.user=['আমার ফন্ট (ইমপোর্ট)',"'AIL User',sans-serif"];loadUserFont();
document.addEventListener('click',e=>{
 const f=e.target.closest('[data-fi]');if(f){e.stopPropagation();if(f.dataset.fi==='rm'){try{localStorage.removeItem('ail.font')}catch(x){}if(L.set.font==='user')L.set.font='sys';save();applyStyle();return renderSet('fonts')}
  const i=document.createElement('input');i.type='file';i.accept='.ttf,.otf,.woff,.woff2,font/*';i.style.display='none';document.body.appendChild(i);i.onchange=()=>{const fl=i.files[0];i.remove();if(!fl)return;if(fl.size>2200000)return toast('ফন্ট ফাইল খুব বড় (২ MB-র বেশি)');const r=new FileReader();r.onload=()=>{try{localStorage.setItem('ail.font',r.result)}catch(x){return toast('জায়গার অভাব — ফন্ট সংরক্ষণ হয়নি')}const ff=new FontFace('AIL User',`url(${r.result})`);ff.load().then(g=>{document.fonts.add(g);L.set.font='user';save();applyStyle();renderSet('fonts');toast('ফন্ট প্রয়োগ হয়েছে ✓')}).catch(()=>{try{localStorage.removeItem('ail.font')}catch(x){}toast('ফন্ট ফাইলটি পড়া যায়নি')})};r.readAsDataURL(fl)};i.click();return}
 const a=e.target.closest('#set [data-ax]');if(a){e.stopPropagation();const k=a.dataset.ax;if(k==='copy')copyTxt(ADBC);else if(k==='acc')autoAcc();else if(k==='notif')autoNotif();else if(k==='go-qp')go('qp');if(k==='acc'||k==='notif')setTimeout(()=>renderSet('advx'),1500)}},true);
