const {chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:393,height:851}});const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto('file:///home/claude/ai-launcher/out.html');await p.waitForTimeout(600);let ok=0,bad=0;const t=(n,c)=>{c?ok++:bad++;console.log(c?'PASS':'FAIL',n)};
const pk=await p.evaluate(()=>document.querySelector('.ap[data-pk]').dataset.pk);
await p.evaluate(pk=>{window.__mockNotifs=[pk,pk,pk];__nPoll()},pk);await p.waitForTimeout(200);
t('badge css',await p.evaluate(()=>document.querySelector('#nbadge').textContent.includes('content:"3"')));
t('badge rendered',await p.evaluate(pk=>getComputedStyle(document.querySelector(`.ap[data-pk="${pk}"]`),'::after').content==='"3"',pk));
await p.evaluate(()=>{L.set.nbStyle='dot';__nPoll()});t('dot style',await p.evaluate(()=>document.querySelector('#nbadge').textContent.includes('content:""')));
await p.evaluate(()=>{L.set.nb=false;__nPoll()});t('off clears',(await p.evaluate(()=>document.querySelector('#nbadge').textContent))==='');
await p.evaluate(()=>openSettings('nbadge'));t('settings page',(await p.textContent('#set')).includes('নোটিফিকেশন ব্যাজ'));
console.log(ok,'pass',bad,'fail',errs);await b.close()})()
