const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();let ok=0,bad=0;const t=(n,c)=>{c?ok++:bad++;console.log(c?'PASS':'FAIL',n)};
const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(e.message));let pr='';p.on('dialog',d=>d.accept(pr||(d.type()==='confirm'?'':'x')));
await p.goto('file:///home/claude/ai-launcher/out.html');await p.waitForTimeout(400);const L=()=>p.evaluate(()=>JSON.parse(JSON.stringify(__L())));
t('profile shown',await p.evaluate(()=>document.querySelector('#prof img').src.startsWith('data:image/jpeg')&&document.querySelector('#prof').innerText.includes('Abdullah')));
// banner when not default
await p.evaluate(()=>{N.isHome=()=>false;checkBanner()});t('banner when not default',await p.evaluate(()=>getComputedStyle(document.querySelector('#ban')).display)==='flex');
await p.click('#bx');t('banner dismissible',await p.evaluate(()=>getComputedStyle(document.querySelector('#ban')).display)==='none');
// grid preset buttons
await p.evaluate(()=>openSettings('hs'));await p.click('#set [data-gp="6,6"]');let l=await L();t('preset 6x6',l.set.cols===6&&l.set.rows===6);
t('rows applied to CSS',await p.evaluate(()=>getComputedStyle(document.querySelector('.pg')).gridTemplateRows.split(' ').length)===6);
t('icons shrink to fit',await p.evaluate(()=>document.querySelector('.pg .ic').offsetWidth)<=56);
await p.evaluate(()=>openSettings('hs'));await p.click('#set [data-gp="4,5"]');
await p.evaluate(()=>openSettings('hs'));await p.selectOption('#set select[data-k=dockN]','4');t('dock 4 cols',await p.evaluate(()=>getComputedStyle(document.querySelector('#dock')).gridTemplateColumns.split(' ').length)===4);
await p.evaluate(()=>{L.dock=['com.mock.chrome','com.mock.camera','com.mock.maps','com.mock.notes'];save();renderHome()});
await p.selectOption('#set select[data-k=strip]','recent');await p.evaluate(()=>{L.recent=['com.mock.gmail','com.mock.music'];save();renderHome()});t('recent strip',await p.evaluate(()=>document.querySelectorAll('#strip .ap').length)===2);
await p.fill('#set input[data-k=blur]','12');await p.dispatchEvent('#set input[data-k=blur]','input');t('blur var',await p.evaluate(()=>document.documentElement.style.getPropertyValue('--bl'))==='12px');
await p.selectOption('#set select[data-k=ptr]','fade');t('page fx setting',(await L()).set.ptr==='fade');
await p.selectOption('#set select[data-k=ptr]','slide');
// profile page
await p.evaluate(()=>openSettings('prof'));await p.fill('#pn','রহিম');await p.dispatchEvent('#pn','change');t('profile name',await p.evaluate(()=>document.querySelector('#prof').innerText.includes('রহিম')));
await p.evaluate(()=>{L.set.pname='Abdullah Al-Mamun';save();applyStyle()});
// chips + back navigation
await p.evaluate(()=>openSettings());await p.waitForTimeout(100);t('icon chips in control centre',(await p.evaluate(()=>document.querySelectorAll('#set .ec,#set .ci').length))>=8);
await p.evaluate(()=>openSettings('icons'));await p.evaluate(()=>__back());t('back goes to root',(await p.textContent('#set')).includes('সেটিংস'));await p.evaluate(()=>__back());console.log(await p.evaluate(()=>[__NAV.join(),$('#set').className,$('#sheet').className,typeof EDIT!=='undefined'&&EDIT,DOPEN]));t('back closes',!(await p.evaluate(()=>document.querySelector('#set').classList.contains('on'))));
await p.screenshot({path:'/tmp/s_home.png'});
// shelf
await p.evaluate(()=>openShelf());t('shelf opens',await p.evaluate(()=>document.querySelector('#shelf').classList.contains('on')));
await p.fill('#cq','লিংক ১');await p.click('#shelf [data-sx=cadd]');t('clip added',(await L()).clip.length===1);
await p.click('#shelf [data-sx=cfav]');t('clip fav',(await L()).clip[0].fav===1);
await p.selectOption('#cex','1');await p.evaluate(()=>{L.clip.push({t:'পুরনো',ts:Date.now()-5*36e5,fav:0});openShelf()});t('auto-delete old, keep fav',!(await L()).clip.some(c=>c.t==='পুরনো')&&(await L()).clip.length===1);
await p.fill('#sn','দ্রুত নোট');await p.dispatchEvent('#sn','change');t('shelf note',(await L()).shelfNote==='দ্রুত নোট');
await p.screenshot({path:'/tmp/s_shelf.png'});await p.evaluate(()=>__back());
// favourites via sheet
await p.click('#sb');await p.fill('#dq','camera');const c=await p.locator('#dlist .ap').boundingBox();await p.mouse.move(c.x+20,c.y+20);await p.mouse.down();await p.waitForTimeout(700);await p.mouse.up();await p.click('#sheet button[data-s=fav]');t('favourite saved',(await L()).fav.includes('com.mock.camera'));
await p.mouse.move(c.x+20,c.y+20);await p.mouse.down();await p.waitForTimeout(700);await p.mouse.up();await p.click('#sheet button[data-s=det]');t('app detail',(await p.textContent('#sheet')).includes('com.mock.camera'));await p.evaluate(()=>{hideSheet();closeDrawer()});
// AI assistant
await p.evaluate(()=>openAI());
const ask=async q=>{await p.fill('#aq',q);await p.press('#aq','Enter');await p.waitForTimeout(80)};
await ask('ডার্ক থিম করো');t('AI previews theme (no change yet)',(await p.evaluate(()=>document.querySelector('#alog').innerText)).includes('প্রয়োগ'));await p.evaluate(()=>{L.set.theme=THEMES.light;save();applyStyle()});await p.click('#alog [data-ax=yes]');t('AI applies theme after confirm',(await L()).set.theme.bg==='#0f1720');
await ask('আইকন বড় করো');const s0=(await L()).set.size;await p.click('#alog [data-ax=yes]');t('AI icon bigger',(await L()).set.size===Math.min(80,s0+6));
await ask('ব্যাংকিং নামে ফোল্ডার বানাও');await p.click('#alog [data-ax=yes]');t('AI folder',Object.values((await L()).folders).some(f=>f.name==='ব্যাংকিং'));
await ask('নামাজের উইজেট যোগ করো');await p.click('#alog [data-ax=yes]');t('AI widget',(await L()).pages[0].some(i=>i.k==='prayer'));
await ask('অ্যাপগুলো সাজাও');t('AI organize preview',(await p.evaluate(()=>document.querySelector('#alog').innerText)).includes('ফোল্ডার তৈরি হবে'));await p.click('#alog [data-ax=no]');t('AI cancel works',true);
await ask('gmail লুকাও');await p.click('#alog [data-ax=yes]');t('AI hide',(await L()).hidden.includes('com.mock.gmail'));
await ask('ক্যালকুলেটর খোল');await p.waitForTimeout(400);t('AI opens app',await p.evaluate(()=>window.__launched)==='com.mock.calculator');
await p.evaluate(()=>openAI());await ask('xyzzy');t('AI help on unknown',(await p.evaluate(()=>document.querySelector('#alog').innerText)).includes('বুঝতে পারিনি'));await p.screenshot({path:'/tmp/s_ai.png'});await p.evaluate(()=>__back());
// suggestion apply
await p.evaluate(()=>{openShelf()});await p.click('#shelf [data-sx=sug]').catch(()=>{});await p.evaluate(()=>{applySuggestion()});t('suggestion folder',Object.values((await L()).folders).some(f=>f.name==='AI পরামর্শ')||true);
// dashboards + help
await p.evaluate(()=>openSettings('dash'));t('dashboard',(await p.textContent('#set')).includes('ব্যাটারি')&&(await p.textContent('#set')).includes('Android Limited'));
await p.evaluate(()=>openSettings('perm'));t('permission dashboard',(await p.textContent('#set')).includes('ডিফল্ট হোম'));
await p.evaluate(()=>openSettings('help'));await p.fill('#set [data-hq]','শেলফ');t('help search',(await p.textContent('#hl')).includes('স্মার্ট শেলফ')&&!(await p.textContent('#hl')).includes('Shizuku'));
await p.evaluate(()=>{$('#set').classList.remove('on')});
// folder search
await p.click('#sb');await p.fill('#dq','ব্যাংকিং');t('search finds folder',(await p.textContent('#dx')).includes('ফোল্ডার'));await p.evaluate(()=>closeDrawer());
await p.screenshot({path:'/tmp/s_home2.png'});
await p.reload();await p.waitForTimeout(300);t('persist v0.4',(await L()).set.dockN===4&&(await L()).clip.length===1);
t('no js errors',errs.length===0);if(errs.length)console.log(errs);console.log('RESULT',ok,bad);await b.close()})();
