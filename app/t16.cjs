const {chromium}=require('playwright');let ok=0,bad=0;const T=(n,c)=>{c?ok++:bad++;console.log(c?'PASS':'FAIL',n)};
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:390,height:780}});p.on('pageerror',e=>{bad++;console.log('ERR',e.message)});
await p.goto('file:///home/claude/ai-launcher/out.html');await p.waitForTimeout(500);
await p.evaluate(()=>{window.__ipMock=(f,a,b)=>{if(f==='packs')return 'com.fake.pack\tFake Pack\n';if(f==='packMap')return a==='com.fake.pack'?APPS.slice(0,5).map(x=>x.pk+'\tic_'+x.pk.split('.').pop()).join('\n'):'';if(f==='packIcon')return 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';return null}});
await p.evaluate(()=>openSettings('ipk'));await p.waitForTimeout(200);
T('page lists pack',(await p.evaluate(()=>$('#set').innerText)).includes('Fake Pack'));
await p.click('#set [data-ipk="com.fake.pack"]');await p.waitForTimeout(300);
T('pack stored',await p.evaluate(()=>L.set.ipk==='com.fake.pack'));
T('shows active',(await p.evaluate(()=>$('#set').innerText)).includes('সক্রিয়'));
T('coverage 5',(await p.evaluate(()=>$('#set').innerText)).includes('৫/'));
await p.evaluate(()=>{showHome()});await p.waitForTimeout(600);
const r=await p.evaluate(()=>({h:IPK.hit,styled:[...document.querySelectorAll('#home [data-ic]')].filter(e=>e.style.backgroundImage.includes('data:image/png')).length}));console.log(JSON.stringify(r));
T('pack icons loaded',r.h>0);
await p.evaluate(()=>openSettings('ipk'));await p.click('#set [data-ipk="-"]');await p.waitForTimeout(200);
T('reset default',await p.evaluate(()=>L.set.ipk===''));
T('row targets ipk',(await p.evaluate(()=>JSON.stringify(CAT6.app))).includes('"ipk"'));
console.log(ok,'pass',bad,'fail');await b.close()})()
