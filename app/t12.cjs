const {chromium}=require('playwright');const crypto=require('crypto');(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:393,height:851}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route('https://api.open-meteo.com/**',r=>r.fulfill({contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:JSON.stringify({current:{temperature_2m:29.4,relative_humidity_2m:70,weather_code:2,wind_speed_10m:9},daily:{time:['2026-11-23','2026-11-24','2026-11-25'],temperature_2m_max:[30,31,29],temperature_2m_min:[20,21,19],precipitation_probability_max:[10,20,60]}})}));
await p.goto('file:///home/claude/ai-launcher/out.html');await p.waitForTimeout(600);let ok=0,bad=0;const t=(n,c)=>{c?ok++:bad++;console.log(c?'PASS':'FAIL',n)};
for(const s of ['abc','আমার ফোন:1234']){t('sha256 '+s,(await p.evaluate(s=>sha256(s),s))===crypto.createHash('sha256').update(s).digest('hex'))}
// weather
await p.evaluate(()=>{L.pages[0].push({t:'w',k:'weather',st:{}});save();renderHome()});await p.waitForTimeout(300);
t('weather asks opt-in',(await p.textContent('#pages')).includes('চালু করুন'));
await p.evaluate(()=>{const w=[...document.querySelectorAll('[data-wx=on]')][0];w.click()});await p.waitForTimeout(900);
t('weather renders',(await p.textContent('#pages')).includes('২৯°')||(await p.textContent('#pages')).includes('Open-Meteo'));
// pin lock
const mk=async pin=>{for(const d of pin)await p.click(`#sheet [data-kp="${d}"]`)};
await p.evaluate(()=>{showHome();openSettings('applock')});await p.click('#set [data-lk=set]');await mk('1234');await mk('1234');await p.waitForTimeout(200);
t('pin set',await p.evaluate(()=>!!L.set.lk.hash&&L.set.lk.on));
const pk=await p.evaluate(()=>N.apps()[0].pk);await p.evaluate(pk=>{L.set.lk.apps=[pk];window.__launched=null;L.set.lk.settings=false;save()},pk);
await p.evaluate(()=>{unl=0});await p.evaluate(pk=>openApp(pk),pk);await p.waitForTimeout(150);t('locked app asks pin',await p.evaluate(()=>!!document.querySelector('#sheet [data-kp]')));
await mk('0000');await p.waitForTimeout(100);t('wrong pin blocked',(await p.evaluate(()=>window.__launched))===null);
await mk('1234');await p.waitForTimeout(300);t('right pin launches',(await p.evaluate(()=>window.__launched))===pk);
await p.evaluate(()=>{unl=0;L.set.lk.settings=true;showHome()});await p.evaluate(()=>openSettings('root'));await p.waitForTimeout(150);t('settings asks pin',await p.evaluate(()=>!!document.querySelector('#sheet [data-kp]')));
console.log(ok,'pass',bad,'fail',errs);await b.close()})()
