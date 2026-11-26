const {chromium}=require('playwright');let ok=0,bad=0;const T=(n,c)=>{c?ok++:bad++;console.log(c?'PASS':'FAIL',n)};
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:390,height:780}});p.on('pageerror',e=>{bad++;console.log('ERR',e.message)});
await p.goto('file:///home/claude/ai-launcher/out.html');await p.waitForTimeout(500);
await p.evaluate(()=>openSettings('srch'));await p.waitForTimeout(200);T('sms row',(await p.evaluate(()=>$('#set').innerText)).includes('এসএমএস'));
await p.click('#set [data-sfs]');T('sms on',await p.evaluate(()=>L.set.srchS===true));
await p.evaluate(()=>{window.__mockSms=1;L.set.lqOn=false;showHome();openDrawer(false);$('#dq').value='ক্যাশ';$('#dq').dispatchEvent(new Event('input'))});await p.waitForTimeout(300);
T('sms result shown',(await p.evaluate(()=>($('#dxx')||{innerText:''}).innerText)).includes('bKash'));
console.log(ok,'pass',bad,'fail');await b.close()})()
