// ===== v1.4: Shizuku command centre (copy-ready shell commands, risk-labelled, per-app builder, script builder) =====
const SHZ_PKG='moe.shizuku.privileged.api';
const SHZ=[
['🚀','শুরু করার ধাপ',[
 {t:'Shizuku চালু করা (Wireless debugging)',d:'১) সেটিংস › ডেভেলপার অপশন › Wireless debugging চালু (Wi-Fi লাগবে)। ২) Shizuku অ্যাপ › “Start via Wireless debugging” › Pairing। ৩) Running দেখালে তৈরি। ফোন রিস্টার্ট দিলে আবার চালু করতে হয়।',info:1},
 {t:'টার্মিনালে Shizuku ব্যবহার (rish)',d:'Shizuku অ্যাপ › “Use Shizuku in terminal apps” › ফাইল এক্সপোর্ট করে Termux-এ রাখুন। তারপর কমান্ড চালান: rish -c \'কমান্ড\'। নিচের “কপি (rish)” বোতাম এই রূপটিই দেয়।',info:1},
 {t:'লঞ্চারকে WRITE_SECURE_SETTINGS দিন',d:'এটি একবার দিলে লঞ্চার নিজেই Accessibility/Notification access চালু করতে ও অ্যানিমেশন গতি বদলাতে পারে।',c:'pm grant bd.ailauncher.home android.permission.WRITE_SECURE_SETTINGS',r:0},
 {t:'লঞ্চারকে Usage access দিন',d:'অ্যাপ ব্যবহার-সময়ের তথ্যের জন্য (ঐচ্ছিক)।',c:'appops set bd.ailauncher.home GET_USAGE_STATS allow',r:0}]],
['🌐','নেটওয়ার্ক ও রেডিও',[
 {t:'Wi-Fi চালু',c:'svc wifi enable',r:0},{t:'Wi-Fi বন্ধ',c:'svc wifi disable',r:0},
 {t:'মোবাইল ডেটা চালু',c:'svc data enable',r:0},{t:'মোবাইল ডেটা বন্ধ',c:'svc data disable',r:0},
 {t:'ব্লুটুথ চালু',c:'svc bluetooth enable',r:0},{t:'ব্লুটুথ বন্ধ',c:'svc bluetooth disable',r:0},
 {t:'NFC চালু',c:'svc nfc enable',r:0},{t:'NFC বন্ধ',c:'svc nfc disable',r:0},
 {t:'ফ্লাইট মোড চালু',d:'Android ১১+',c:'cmd connectivity airplane-mode enable',r:1},{t:'ফ্লাইট মোড বন্ধ',d:'Android ১১+',c:'cmd connectivity airplane-mode disable',r:0}]],
['🖥️','ডিসপ্লে ও আওয়াজ',[
 {t:'ব্রাইটনেস সেট',d:'০–২৫৫',c:'settings put system screen_brightness {V}',v:['মান (০–২৫৫)','128'],r:0},
 {t:'অটো-ব্রাইটনেস বন্ধ',c:'settings put system screen_brightness_mode 0',r:0},
 {t:'অটো-রোটেট চালু/বন্ধ',d:'১ = চালু, ০ = বন্ধ',c:'settings put system accelerometer_rotation {V}',v:['১ বা ০','0'],r:0},
 {t:'স্ক্রিন টাইমআউট (মিলিসেকেন্ড)',c:'settings put system screen_off_timeout {V}',v:['মিলিসেকেন্ড','60000'],r:0},
 {t:'ডার্ক মোড (yes/no/auto)',c:'cmd uimode night {V}',v:['yes / no / auto','yes'],r:0},
 {t:'ফন্ট স্কেল',c:'settings put system font_scale {V}',v:['যেমন 1.0','1.0'],r:0},
 {t:'অ্যানিমেশন গতি',d:'০ = বন্ধ, ০.৫ = দ্রুত, ১ = স্বাভাবিক',c:'settings put global window_animation_scale {V}; settings put global transition_animation_scale {V}; settings put global animator_duration_scale {V}',v:['স্কেল','0.5'],r:0},
 {t:'স্ক্রিন ঘনত্ব (DPI) বদল',d:'ভুল মান দিলে UI ছোট/বড় হয়ে যেতে পারে',c:'wm density {V}',v:['DPI (যেমন 400)','400'],r:1},
 {t:'স্ক্রিন ঘনত্ব রিসেট',c:'wm density reset',r:0},{t:'স্ক্রিন সাইজ রিসেট',c:'wm size reset',r:0},
 {t:'টাচ দেখান চালু/বন্ধ',c:'settings put system show_touches {V}',v:['১ বা ০','1'],r:0},
 {t:'মিডিয়া ভলিউম সেট',c:'media volume --stream 3 --set {V}',v:['০–১৫','8'],r:0}]],
['📦','অ্যাপ নিয়ন্ত্রণ (অ্যাপ বাছাই)',[
 {t:'অ্যাপ ডিসেবল (ইউজার ০)',d:'আইকন লুকায়, ব্যাকগ্রাউন্ড বন্ধ',c:'pm disable-user --user 0 {PKG}',app:1,r:1},
 {t:'অ্যাপ এনাবল',c:'pm enable {PKG}',app:1,r:0},
 {t:'জোর করে বন্ধ (force-stop)',c:'am force-stop {PKG}',app:1,r:0},
 {t:'অ্যাপ সাসপেন্ড',c:'pm suspend {PKG}',app:1,r:1},{t:'সাসপেন্ড তোলা',c:'pm unsuspend {PKG}',app:1,r:0},
 {t:'ক্যাশ ছাড়া শুধু অ্যাপ ডেটা মোছা',d:'⚠️ সব ডেটা/লগইন চলে যায়',c:'pm clear {PKG}',app:1,r:2},
 {t:'ইউজার ০ থেকে আনইনস্টল',d:'⚠️ সিস্টেম অ্যাপ সরালে ফোন অস্থির হতে পারে। ফেরাতে: cmd package install-existing',c:'pm uninstall -k --user 0 {PKG}',app:1,r:2},
 {t:'আনইনস্টল করা অ্যাপ ফেরানো',c:'cmd package install-existing {PKG}',app:1,r:0},
 {t:'ব্যাকগ্রাউন্ড চলা বন্ধ (appops)',c:'cmd appops set {PKG} RUN_IN_BACKGROUND ignore',app:1,r:1},
 {t:'ব্যাকগ্রাউন্ড চলা আবার অনুমতি',c:'cmd appops set {PKG} RUN_IN_BACKGROUND allow',app:1,r:0},
 {t:'স্ট্যান্ডবাই বাকেট: rare',d:'ব্যাটারি বাঁচায়, নোটিফিকেশন দেরি হতে পারে',c:'am set-standby-bucket {PKG} rare',app:1,r:1},
 {t:'ব্যাটারি অপ্টিমাইজেশন ছাড় (হোয়াইটলিস্ট)',c:'dumpsys deviceidle whitelist +{PKG}',app:1,r:0},
 {t:'ব্যাটারি অপ্টিমাইজেশন ছাড় তোলা',c:'dumpsys deviceidle whitelist -{PKG}',app:1,r:0},
 {t:'পারমিশন দেওয়া',c:'pm grant {PKG} {V}',app:1,v:['পারমিশন (android.permission.…)','android.permission.CAMERA'],r:1},
 {t:'পারমিশন সরানো',c:'pm revoke {PKG} {V}',app:1,v:['পারমিশন (android.permission.…)','android.permission.CAMERA'],r:0},
 {t:'AppOps সেট (allow/deny/ignore)',c:'cmd appops set {PKG} {V}',app:1,v:['OP মোড (যেমন CAMERA deny)','CAMERA deny'],r:1},
 {t:'অ্যাপের তথ্য (dumpsys)',c:'dumpsys package {PKG}',app:1,r:0}]],
['⚙️','সিস্টেম',[
 {t:'স্ক্রিনশট (/sdcard/ail.png)',c:'screencap -p /sdcard/ail.png',r:0},
 {t:'স্ক্রিন লক',c:'input keyevent 26',r:0},{t:'হোম',c:'input keyevent 3',r:0},{t:'ব্যাক',c:'input keyevent 4',r:0},{t:'রিসেন্টস',c:'input keyevent 187',r:0},
 {t:'নোটিফিকেশন প্যানেল খোলা',c:'cmd statusbar expand-notifications',r:0},{t:'কুইক সেটিংস খোলা',c:'cmd statusbar expand-settings',r:0},{t:'প্যানেল বন্ধ',c:'cmd statusbar collapse',r:0},
 {t:'সব অ্যাপের ক্যাশ পরিষ্কার',c:'pm trim-caches 999G',r:0},
 {t:'ব্যাটারি সেভার চালু/বন্ধ',c:'settings put global low_power {V}',v:['১ বা ০','1'],r:0},
 {t:'স্ক্রিন সবসময় জাগানো (চার্জে)',c:'svc power stayon {V}',v:['true / false / usb / ac','usb'],r:0},
 {t:'ডিভাইস রিবুট',d:'⚠️ ফোন এখনই রিস্টার্ট হবে',c:'reboot',r:2},
 {t:'সিস্টেম প্রপার্টি দেখা',c:'getprop {V}',v:['প্রপার্টি (যেমন ro.build.version.release)','ro.build.version.release'],r:0}]],
['🔎','তথ্য ও ডিবাগ (শুধু পড়ে)',[
 {t:'ব্যাটারি স্ট্যাটাস',c:'dumpsys battery',r:0},{t:'মেমরি (RAM) অবস্থা',c:'dumpsys meminfo',r:0},{t:'সবচেয়ে বেশি চলা প্রসেস',c:'top -n 1 -b | head -20',r:0},
 {t:'ইনস্টল করা সব প্যাকেজ',c:'pm list packages',r:0},{t:'ডিসেবল করা প্যাকেজ',c:'pm list packages -d',r:0},{t:'থার্ড-পার্টি প্যাকেজ',c:'pm list packages -3',r:0},
 {t:'ফোরগ্রাউন্ড অ্যাপ কোনটি',c:'dumpsys activity activities | grep ResumedActivity',r:0},{t:'স্টোরেজ ব্যবহার',c:'df -h /data',r:0},
 {t:'Wi-Fi তথ্য',c:'dumpsys wifi | head -40',r:0}]]];
const RK=['🟢 নিরাপদ','🟡 সতর্কতা','🔴 ঝুঁকিপূর্ণ'];
let SCRP=[];try{SCRP=JSON.parse(localStorage.getItem('ail.scr')||'[]')}catch(e){}
const scrSave=()=>{try{localStorage.setItem('ail.scr',JSON.stringify(SCRP))}catch(e){}};
let SHS=null;
const shCmd=()=>{const s=SHS;let c=s.it.c;c=c.replace(/\{PKG\}/g,s.pkg||'<প্যাকেজ>').replace(/\{V\}/g,(s.val||'').replace(/[`$\\"]/g,''));return c};
const shQ=c=>"rish -c '"+c.replace(/'/g,"'\\''")+"'";
function shOpen(it){if(it.info)return dlg(it.t,esc(it.d),[['x','ঠিক আছে']]);SHS={it,pkg:'',val:it.v?it.v[1]:''};shDraw()}
function shDraw(){const s=SHS,it=s.it;
 showSheet(`<h4>${esc(it.t)}</h4><div style="padding:0 16px 4px;font-size:12.5px;line-height:1.6;color:var(--mut)">${RK[it.r]}${it.d?' · '+esc(it.d):''}</div>`+
 (it.app?`<div style="padding:4px 16px"><input class="t" id="shq" placeholder="🔍 অ্যাপ খুঁজুন" style="width:100%"><div id="shl" style="max-height:140px;overflow:auto;margin-top:4px">${shAppList('')}</div><div style="font-size:12px;margin-top:4px">বাছাই: <b id="shp">${esc(s.pkg||'—')}</b></div></div>`:'')+
 (it.v?`<div style="padding:4px 16px"><input class="t" id="shv" value="${esc(s.val)}" placeholder="${esc(it.v[0])}" style="width:100%"><div style="font-size:11px;color:var(--mut)">${esc(it.v[0])}</div></div>`:'')+
 `<div style="margin:6px 16px;padding:10px;border-radius:12px;background:#0003;font-family:monospace;font-size:12px;word-break:break-all;user-select:text" id="shc">${esc(shCmd())}</div>`+
 `<button data-sh="cp">📋 কপি (${it.r===2?'বুঝেছি, ':''}শেল)</button><button data-sh="cr">📋 কপি (rish -c)</button><button data-sh="add">➕ স্ক্রিপ্টে যোগ</button><button data-sh="x">বন্ধ</button>`)}
function shAppList(q){return N.apps().filter(a=>!q||(lab(a.pk)+a.pk).toLowerCase().includes(q.toLowerCase())).slice(0,30).map(a=>`<div class="ch" data-shapp="${esc(a.pk)}" style="padding:8px 10px;margin:2px 0"><div style="font-size:13px">${esc(lab(a.pk))}<div style="font-size:10.5px;color:var(--mut)">${esc(a.pk)}</div></div></div>`).join('')}
function shReady(){const s=SHS;if(s.it.app&&!s.pkg){toast('আগে অ্যাপ বাছুন');return false}if(s.it.v&&!String(s.val).trim()){toast('মান দিন');return false}return true}
document.addEventListener('input',e=>{if(!SHS)return;if(e.target.id==='shq'){$('#shl').innerHTML=shAppList(e.target.value)}else if(e.target.id==='shv'){SHS.val=e.target.value;$('#shc').textContent=shCmd()}},true);
document.addEventListener('click',e=>{
 const a=e.target.closest('#sheet [data-shapp]');if(a&&SHS){e.stopPropagation();SHS.pkg=a.dataset.shapp;$('#shp').textContent=SHS.pkg;$('#shc').textContent=shCmd();return}
 const b=e.target.closest('#sheet [data-sh]');if(b&&SHS){e.stopPropagation();const k=b.dataset.sh;if(k==='x'){SHS=null;return hideSheet()}if(!shReady())return;const c=shCmd();
  if(k==='cp')copyTxt(c);else if(k==='cr')copyTxt(shQ(c));else if(k==='add'){SCRP.push(c);scrSave();toast('স্ক্রিপ্টে যোগ হয়েছে ('+SCRP.length+'টি)')}return}
 const r=e.target.closest('#set [data-shz]');if(r){e.stopPropagation();const k=r.dataset.shz;
  if(k==='open'){if(!N.launch(SHZ_PKG))toast('Shizuku ইনস্টল নেই');return}
  if(k==='scp')return copyTxt(SCRP.join('\n'));if(k==='scr')return copyTxt(SCRP.map(shQ).join('\n'));
  if(k==='scl'){SCRP=[];scrSave();return renderSet('shz')}
  const [g,i]=k.split('.').map(Number);return shOpen(SHZ[g][2][i])}},true);
CAT6.adv[3][1][1].unshift(['🧰','Shizuku কমান্ড সেন্টার','shz']);
const _rs11=renderSet;renderSet=function(p){if(p!=='shz')return _rs11(p);SP=p;
 const inst=N.apps().some(a=>a.pk===SHZ_PKG);
 $('#set').innerHTML=sHead('🧰 Shizuku কমান্ড সেন্টার')+`<div class="ch"><div>Shizuku অ্যাপ<div style="font-size:12px;color:var(--mut)">${inst?'✅ ইনস্টল আছে':'❌ ইনস্টল নেই'}</div></div><button class="btn p" data-shz="open">খুলুন</button></div>`+
 `<div style="color:var(--mut);font-size:12px;line-height:1.7;padding:4px 4px 8px">প্রতিটি কমান্ড কপি করে Shizuku-র টার্মিনালে (rish) বা ADB-তে চালান। লঞ্চার কিছু নিজে থেকে চালায় না। 🟢 নিরাপদ · 🟡 সতর্কতা · 🔴 ঝুঁকিপূর্ণ।</div>`+
 `<div class="ch"><div>📜 স্ক্রিপ্ট (${SCRP.length}টি কমান্ড)</div><div>${SCRP.length?`<button class="btn" data-shz="scp">কপি</button> <button class="btn" data-shz="scr">rish</button> <button class="btn d" data-shz="scl">মুছুন</button>`:'<span style="opacity:.6;font-size:12px">খালি</span>'}</div></div>`+
 SHZ.map((g,gi)=>`<details class="grp" ${gi===0?'open':''}><summary>${g[0]} ${g[1]}<span>${g[2].length}</span></summary>${g[2].map((it,i)=>`<div class="ch" data-shz="${gi}.${i}"><div>${esc(it.t)}${it.info?'':`<div style="font-size:11px;color:var(--mut)">${RK[it.r]}</div>`}</div><div>›</div></div>`).join('')}</details>`).join('')+'</div>'};
