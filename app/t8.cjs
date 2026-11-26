const {chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:393,height:851}});const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto('file:///home/claude/ai-launcher/out.html');await p.waitForTimeout(600);let ok=0,bad=0;const t=(n,c)=>{c?ok++:bad++;console.log(c?'PASS':'FAIL',n)};
await p.evaluate(()=>openSettings('nav'));await p.waitForTimeout(200);
await p.click('#set select[data-k=navMode]');await p.waitForTimeout(200);t('picker sheet opens',await p.evaluate(()=>document.querySelector('#sheet').classList.contains('on')&&document.querySelectorAll('#sheet [data-pk]').length===3));
await p.click('#sheet [data-pk="1"]');await p.waitForTimeout(200);t('value applied',(await p.evaluate(()=>L.set.navMode))==='btn');
t('nav bar shown',await p.evaluate(()=>getComputedStyle(document.querySelector('#nbar')).display==='flex'));
console.log(ok,'pass',bad,'fail',errs);await b.close()})()
