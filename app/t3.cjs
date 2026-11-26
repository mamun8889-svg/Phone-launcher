const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();let ok=0,bad=0;const t=(n,c)=>{c?ok++:bad++;console.log(c?'PASS':'FAIL',n)};
const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(e.message));let pr='';p.on('dialog',d=>d.accept(pr||(d.type()==='confirm'?'':'x')));
await p.goto('file:///home/claude/ai-launcher/out.html');await p.waitForTimeout(300);const L=()=>p.evaluate(()=>JSON.parse(JSON.stringify(__L())));
// add every widget via menu
for(const k of ['clock','cal','prayer','quran','batt','stor','note','todo','recent']){await p.evaluate(()=>{CUR=0;widgetPick()});await p.click(`#sheet button[data-w=${k}]`)}
t('9 widgets added',(await L()).pages[0].filter(i=>i.t==='w').length===9);
const txt=await p.evaluate(()=>document.querySelector('#pages').innerText);
t('prayer widget shows 5 names',['ফজর','যোহর','আসর','মাগরিব','এশা'].every(n=>txt.includes(n)));
t('quran widget arabic',await p.evaluate(()=>/[؀-ۿ]{3,}/.test(document.querySelector('.wd[data-w=quran]').innerText)));
t('battery 76%',txt.includes('৭৬%'));t('storage shown',txt.includes('স্টোরেজ')&&txt.includes('GB'));
t('calendar today highlighted',(await p.evaluate(()=>document.querySelectorAll('.cg i.td').length))===1);
// prayer order monotonic
const pt=await p.evaluate(()=>prayerList().map(x=>x[1]));t('prayer times ordered',pt.every((v,i)=>i===0||v>pt[i-1])&&pt[0]>3&&pt[5]<21);
// note
await p.fill('.wnote','হিসাব রাখতে হবে');await p.dispatchEvent('.wnote','change');t('note saved',JSON.stringify((await L()).pages[0]).includes('হিসাব রাখতে হবে'));
// todo
await p.fill('.wadd','দুধ আনা');await p.press('.wadd','Enter');t('todo added',await p.evaluate(()=>document.querySelector('.wd[data-w=todo]').innerText.includes('দুধ আনা')));
await p.click('.chk .cb');t('todo toggled',JSON.stringify((await L()).pages[0].find(i=>i.k==='todo').todo)==='[{"t":"দুধ আনা","d":1}]');
await p.click('.chk .tx');t('todo removed',(await L()).pages[0].find(i=>i.k==='todo').todo.length===0);
// widget long-press sheet + style
await p.locator('.wd[data-w=clock]').scrollIntoViewIfNeeded();const w=await p.locator('.wd[data-w=clock]').boundingBox();
await p.mouse.move(w.x+30,w.y+10);await p.mouse.down();await p.waitForTimeout(700);await p.mouse.up();t('widget sheet',await p.evaluate(()=>document.querySelector('#sheet').classList.contains('on')&&document.querySelector('#sheet').innerText.includes('ঘড়ি')));
await p.click('#sheet button[data-s=style]');await p.fill('#sheet input[data-ws=r]','40');await p.dispatchEvent('#sheet input[data-ws=r]','input');t('widget radius',(await p.evaluate(()=>document.querySelector('.wd[data-w=clock]').style.borderRadius))==='40px');
await p.evaluate(()=>hideSheet());
await p.evaluate(()=>{const i=__L().pages[0].findIndex(x=>x.k==='prayer');widgetSheet('prayer',0,i)});await p.click('#sheet button[data-s=city]');await p.selectOption('#wcity','ctg');t('city change',(await L()).set.city==='ctg');
await p.fill('#wpadj','3');await p.dispatchEvent('#wpadj','input');t('prayer adjust',(await L()).set.padj===3);await p.evaluate(()=>hideSheet());
// widget delete
await p.evaluate(()=>{const i=__L().pages[0].findIndex(x=>x.k==='stor');widgetSheet('stor',0,i)});await p.click('#sheet button[data-s=del]');t('widget deleted',!(await L()).pages[0].some(i=>i.k==='stor'));
// widget drag in edit mode
await p.evaluate(()=>setEdit(true));const a=await p.locator('#pages .wd[data-i="0"]').boundingBox();const c=await p.locator('#pages .wd[data-i="2"]').boundingBox();const first=(await L()).pages[0][0].k;
await p.mouse.move(a.x+40,a.y+12);await p.mouse.down();await p.mouse.move(c.x+40,c.y+12,{steps:10});await p.mouse.up();t('widget reordered',(await L()).pages[0][0].k!==first);await p.evaluate(()=>setEdit(false));
// time wallpaper
await p.evaluate(()=>openSettings('wallold'));await p.selectOption('#set select[data-k="tw.on"]','1');await p.evaluate(()=>{const s=document.querySelector('#set input[data-k="tw.s.m.w1"]');s.value='#ff0000';s.dispatchEvent(new Event('change',{bubbles:true}));const k=slotNow();L.set.tw.s[k].w1='#123456';save();applyStyle()});
t('time wallpaper on',(await L()).set.tw.on===true&&(await p.evaluate(()=>document.documentElement.style.getPropertyValue('--wall'))).includes('#123456'));
// settings search + universal search
await p.evaluate(()=>openSettings());await p.fill('#set input[data-sq]','icon বড় করতে চাই');t('settings search finds icons',(await p.textContent('#sres')).includes('আইকন'));
await p.evaluate(()=>$('#set').classList.remove('on'));
await p.click('#sb');await p.fill('#dq','dark mode');t('universal search → themes',(await p.textContent('#dx')).includes('থিম'));
await p.click('#dx [data-sp]');t('opens themes page',(await p.textContent('#set')).includes('আমার থিম'));await p.evaluate(()=>$('#set').classList.remove('on'));
await p.click('#sb');await p.fill('#dq','calculator খোল');await p.click('#dx [data-cmd]');t('command opens app',await p.evaluate(()=>window.__launched)==='com.mock.calculator');
// persistence
await p.reload();await p.waitForTimeout(250);t('widgets persist',(await L()).pages[0].some(i=>i.k==='note'&&i.txt));t('no js errors',errs.length===0);if(errs.length)console.log(errs);console.log('RESULT',ok,bad);await b.close()})();
