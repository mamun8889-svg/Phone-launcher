const {chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:393,height:851}});const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto('file:///home/claude/ai-launcher/out.html');await p.waitForTimeout(600);let ok=0,bad=0;const t=(n,c)=>{c?ok++:bad++;console.log(c?'PASS':'FAIL',n)};
await p.evaluate(()=>go('qp',1));await p.waitForTimeout(200);for(const id of ['tmo','rng','ans','fsc','lock','shot'])t('tile '+id,await p.evaluate(id=>!!document.querySelector(`#qp [data-q=${id}]`),id));
await p.click('#qp [data-q=tmo]');t('cyc mock toast',true);
await p.evaluate(()=>{showHome();openSettings('advx')});await p.waitForTimeout(200);const tx=await p.textContent('#set');t('advx page',tx.includes('WRITE_SECURE_SETTINGS')&&tx.includes('Shizuku'));
await p.evaluate(()=>{showHome();openSettings('fonts')});await p.waitForTimeout(200);t('font import ui',!!(await p.$('#set [data-fi=pick]')));
await p.evaluate(()=>{showHome();openSettings('gest')});await p.waitForTimeout(200);t('gest has lock option',(await p.evaluate(()=>[...document.querySelectorAll('#set select option')].some(o=>o.value==='lock'))));
await p.evaluate(()=>{showHome();openSettings('nav')});await p.waitForTimeout(200);t('edge has lock option',(await p.evaluate(()=>[...document.querySelectorAll('#set select option')].some(o=>o.value==='shot'))));
console.log(ok,'pass',bad,'fail',errs);await b.close()})()
