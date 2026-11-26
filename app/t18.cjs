const {chromium}=require('playwright');let ok=0,bad=0;const T=(n,c)=>{c?ok++:bad++;console.log(c?'PASS':'FAIL',n)};
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:390,height:780}});p.on('pageerror',e=>{bad++;console.log('ERR',e.message)});
await p.goto('file:///home/claude/ai-launcher/out.html');await p.waitForTimeout(500);
// folder badge
await p.evaluate(()=>{const a=APPS.slice(0,3).map(x=>x.pk);L.folders.f1={name:'ফ',apps:a};L.pages[0].push({t:'f',id:'f1'});window.__mockNotifs=[a[0],a[0],a[1]];renderHome();__nPoll()});await p.waitForTimeout(300);
const css=await p.evaluate(()=>document.getElementById('nbfold').textContent);T('folder badge = 3',css.includes('content:"3"'));
const vis=await p.evaluate(()=>{const e=document.querySelector('.ap[data-f="f1"]');return e?getComputedStyle(e,'::after').content:''});T('badge rendered on folder',vis==='"3"');
// biometric
await p.evaluate(()=>{L.set.lk={on:true,hash:'x',salt:'s',apps:[APPS[0].pk],settings:false,fails:0,until:0};L.set.lkbio=true;window.__launched=[];window.__mockBio=()=>window.__bio(1)});
await p.evaluate(()=>{unl=0;openApp(APPS[0].pk)});await p.waitForTimeout(200);
T('PIN dialog with device-lock button',await p.evaluate(()=>!!document.querySelector('#sheet [data-bio]')));
await p.click('#sheet [data-bio]');await p.waitForTimeout(300);
T('sheet closed after bio',await p.evaluate(()=>!$('#sheet').classList.contains('on')));
await p.evaluate(()=>{L.set.lkbio=false;unl=0;openApp(APPS[0].pk)});await p.waitForTimeout(150);T('no bio button when off',await p.evaluate(()=>!document.querySelector('#sheet [data-bio]')));
await p.evaluate(()=>{hideSheet();openSettings('applock')});await p.waitForTimeout(200);T('applock page has toggle',(await p.evaluate(()=>$('#set').innerText)).includes('ফিঙ্গারপ্রিন্ট'));
console.log(ok,'pass',bad,'fail');await b.close()})()
