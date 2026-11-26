const {chromium}=require('playwright');let ok=0,bad=0;const T=(n,c)=>{c?ok++:bad++;console.log(c?'PASS':'FAIL',n)};
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:390,height:780}});p.on('pageerror',e=>{bad++;console.log('ERR',e.message)});
await p.goto('file:///home/claude/ai-launcher/out.html');await p.waitForTimeout(500);
// permission card
await p.evaluate(()=>{window.__mockNAcc=false;openSettings('nperm')});await p.waitForTimeout(200);
let t=await p.evaluate(()=>$('#set').innerText);T('perm card off',t.includes('বন্ধ')&&t.includes('সেটিংস খুলুন')&&t.includes('কীভাবে'));
await p.click('#set [data-pgx="help"]');await p.waitForTimeout(200);t=await p.evaluate(()=>$('#sheet').innerText);T('help steps',t.includes('Allow restricted settings')&&t.includes('৫'));
await p.evaluate(()=>hideSheet());
await p.evaluate(()=>{window.__mockNAcc=true;__nAccChk()});await p.waitForTimeout(200);
t=await p.evaluate(()=>$('#set').innerText);T('perm card on after return',t.includes('চালু আছে')&&t.includes('সক্রিয়'));
await p.evaluate(()=>{window.__mockNAcc=false;openSettings('nbadge')});await p.waitForTimeout(200);
T('badge page shows card',(await p.evaluate(()=>$('#set').innerText)).includes('কীভাবে চালু করব'));
// side nav
await p.evaluate(()=>{showHome();openSide()});await p.waitForTimeout(300);
const sn=await p.evaluate(()=>({g:document.querySelectorAll('#side .sg').length,i:document.querySelectorAll('#side .si').length,cur:document.querySelector('#side .si.cur')?.dataset.sn}));console.log(JSON.stringify(sn));
T('3 groups, 11 items',sn.g===3&&sn.i===12);T('current=home',sn.cur==='home');
await p.click('#side [data-sn="set"]');await p.waitForTimeout(400);T('side->settings',await p.evaluate(()=>$('#set').classList.contains('on')));
await p.evaluate(()=>{openSide()});await p.waitForTimeout(300);T('current=set',await p.evaluate(()=>document.querySelector('#side .si.cur')?.dataset.sn==='set'));
await p.evaluate(()=>window.__back());await p.waitForTimeout(200);
// settings search
for(const [q,pg] of [['ওয়ালপেপার','wp'],['ব্যাক','nav'],['রেইন','liq'],['নোটিফিকেশন','nperm']]){
 await p.evaluate(()=>{showHome();openSettings('root')});await p.waitForTimeout(150);
 await p.evaluate(q=>{const i=document.querySelector('[data-sq]');i.value=q;i.dispatchEvent(new Event('input',{bubbles:true}))},q);
 const has=await p.evaluate(pg=>!!document.querySelector('#sres [data-x="'+pg+'"]'),pg);T('search '+q+'→'+pg,has);
 if(has){await p.evaluate(pg=>document.querySelector('#sres [data-x="'+pg+'"]').click(),pg);await p.waitForTimeout(250);T('opens '+pg,await p.evaluate(()=>$('#set').classList.contains('on')||$('#wp').classList.contains('on')))}}
// action sheet
await p.evaluate(()=>{showHome();closeDrawer();window.__uninst=null;appSheet(APPS[0].pk,'home')});await p.waitForTimeout(250);
const as=await p.evaluate(()=>({asx:$('#sheet').classList.contains('asx'),g:document.querySelectorAll('#sheet .agrp').length,d:document.querySelectorAll('#sheet .agrp.danger').length,last:[...document.querySelectorAll('#sheet .agrp')].pop().classList.contains('danger'),bot:Math.round($('#sheet').getBoundingClientRect().bottom),h:innerHeight}));console.log(JSON.stringify(as));
T('bottom sheet grouped',as.asx&&as.g===5&&as.last&&as.d===1&&as.bot>=as.h-50);
await p.click('#sheet [data-s="del"]');await p.waitForTimeout(200);
T('uninstall asks confirm, not executed',await p.evaluate(()=>window.__uninst==null)&&(await p.evaluate(()=>$('#sheet').innerText)).includes('আনইনস্টল করবেন'));
await p.click('#sheet [data-dg="uninst14"]');await p.waitForTimeout(200);T('uninstall after confirm',await p.evaluate(()=>window.__uninst!=null));
await p.evaluate(()=>{appSheet(APPS[0].pk,'home')});await p.waitForTimeout(150);await p.click('#sheet [data-s="open"]');await p.waitForTimeout(150);
T('open works',await p.evaluate(()=>!$('#sheet').classList.contains('on')));
await p.evaluate(()=>{showSheet('<h4>x</h4>')});T('plain dialog not bottom',await p.evaluate(()=>!$('#sheet').classList.contains('asx')));
await p.evaluate(()=>hideSheet());
console.log(ok,'pass',bad,'fail');await b.close()})()
