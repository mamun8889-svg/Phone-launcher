const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();let ok=0,bad=0;const t=(n,c)=>{c?ok++:bad++;console.log(c?'PASS':'FAIL',n)};
const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(e.message));let pr='';p.on('dialog',d=>d.accept(pr||(d.type()==='confirm'?'':'x')));
await p.goto('file:///home/claude/ai-launcher/out.html');await p.waitForTimeout(300);
const L=()=>p.evaluate(()=>JSON.parse(JSON.stringify(__L())));
// settings navigation
await p.evaluate(()=>openSettings());t('control centre opens',(await p.textContent('#set')).includes('সেটিংস'));
await p.evaluate(()=>openSettings('icons'));await p.selectOption('#set select[data-k=shape]','circle');t('shape circle',(await p.evaluate(()=>getComputedStyle(document.querySelector('.ic')).borderRadius))==='50%');
await p.fill('#set input[data-k=size]','72');await p.dispatchEvent('#set input[data-k=size]','input');t('size applied',(await L()).set.size===72);
await p.evaluate(()=>openSettings('root'));await p.evaluate(()=>openSettings('themes'));await p.click('#set [data-th=amoled]');t('theme preset amoled',(await p.evaluate(()=>getComputedStyle(document.documentElement).getPropertyValue('--bg').trim()))==='#000000');
pr='মেরা থিম';await p.click('#set [data-x=thsave]');t('theme saved',Object.keys((await L()).themes).includes('মেরা থিম'));
await p.click('#set [data-th=light]');t('light theme',await p.evaluate(()=>document.documentElement.style.getPropertyValue('--bg'))==='#eef2f6');
await p.click('#set [data-my="মেরা থিম"]');t('my theme re-applied',(await L()).set.theme.bg==='#000000'&&(await L()).set.shape==='circle');
await p.click('#set [data-dup="মেরা থিম"]');t('theme duplicate',Object.keys((await L()).themes).length===2);
pr='{"name":"আমদানি","data":{"theme":{"bg":"#111111","fg":"#fff","mut":"#999","card":"#222","sheet":"#222","acc":"#f00","w1":"#111","w2":"#222"},"shape":"square"}}';await p.click('#set [data-x=thimp]');t('theme import',Object.keys((await L()).themes).includes('আমদানি'));
pr='';
// wallpaper / font / anim
await p.evaluate(()=>openSettings('root'));await p.evaluate(()=>openSettings('fonts'));await p.selectOption('#set select[data-k=font]','serif');t('font serif',await p.evaluate(()=>document.body.style.fontFamily.includes('Georgia')));
await p.evaluate(()=>openSettings('root'));await p.evaluate(()=>openSettings('wallold'));await p.fill('#set input[data-k=wdim]','40');await p.dispatchEvent('#set input[data-k=wdim]','input');t('wall dim',(await p.evaluate(()=>document.documentElement.style.getPropertyValue('--wall'))).includes('rgba(0,0,0,0.4)'));
await p.evaluate(()=>openSettings('root'));await p.evaluate(()=>openSettings('anim'));await p.selectOption('#set select[data-k=anim]','off');t('anim off',await p.evaluate(()=>document.documentElement.style.getPropertyValue('--spd'))==='0s');
// home page: hide clock, columns
await p.evaluate(()=>openSettings('root'));await p.evaluate(()=>openSettings('hs'));await p.selectOption('#set select[data-k=showClock]','0');t('clock hidden',await p.evaluate(()=>getComputedStyle(document.querySelector('#top')).display)==='none');
await p.selectOption('#set select[data-k=showClock]','1');await p.selectOption('#set select[data-k=cols]','5');t('5 columns',await p.evaluate(()=>getComputedStyle(document.querySelector('.pg')).gridTemplateColumns.split(' ').length)===5);
await p.selectOption('#set select[data-k=cols]','4');
// drawer category mode
await p.evaluate(()=>openSettings('root'));await p.evaluate(()=>openSettings('drawer'));await p.selectOption('#set select[data-k=sort]','cat');await p.evaluate(()=>{document.querySelector('#set').classList.remove('on');L.set.lqOn=false;openDrawer(false)});
t('drawer category sections',(await p.evaluate(()=>document.querySelectorAll('#dlist .sh').length))>=3);
t('whatsapp in যোগাযোগ',await p.evaluate(()=>[...document.querySelectorAll('#dlist .sh')].some(h=>h.textContent.includes('যোগাযোগ'))));
await p.evaluate(()=>closeDrawer());
// organise apps preview+apply
await p.evaluate(()=>openSettings('folders'));t('organize preview lists',(await p.textContent('#set')).includes('ফোল্ডার ('));
await p.click('#set [data-x=org]');const f=await L();t('folders created',Object.keys(f.folders).length>=1&&Object.values(f.folders).every(x=>x.apps.length>=2));
await p.evaluate(()=>{document.querySelector('#set').classList.remove('on')});
// smart folder
await p.evaluate(()=>{CUR=0;smartSheet()});await p.click('#sheet button[data-r=comm]');const f2=await L();t('smart folder',Object.values(f2.folders).some(x=>x.smart==='comm'));
await p.evaluate(()=>{const id=Object.keys(__L().folders).find(k=>__L().folders[k].smart);openFolder(id)});t('smart folder fills',(await p.evaluate(()=>document.querySelectorAll('#fbox .ap').length))>=2);await p.evaluate(()=>document.querySelector('#fold').classList.remove('on'));
// edit mode drag reorder
await p.evaluate(()=>{L.pages=[[{t:'a',pk:'com.mock.whatsapp'},{t:'a',pk:'com.mock.chrome'},{t:'a',pk:'com.mock.camera'}],[]];L.folders={};save();CUR=0;renderHome();setEdit(true)});
const a=await p.locator('#pages .ap[data-i="0"]').boundingBox(),c=await p.locator('#pages .ap[data-i="2"]').boundingBox();
await p.mouse.move(a.x+a.width/2,a.y+a.height/2);await p.mouse.down();await p.mouse.move(c.x+c.width/2,c.y+c.height/2,{steps:10});await p.mouse.up();
t('drag reorders',(await L()).pages[0].map(i=>i.pk.split('.').pop()).join()==='chrome,whatsapp,camera'||(await L()).pages[0][0].pk!=='com.mock.whatsapp');
// drag to dock
const d0=await p.locator('#pages .ap[data-i="0"]').boundingBox(),dk=await p.locator('#dock').boundingBox();
await p.mouse.move(d0.x+20,d0.y+20);await p.mouse.down();await p.mouse.move(dk.x+dk.width/2,dk.y+dk.height/2,{steps:10});await p.mouse.up();
t('drag to dock',(await L()).dock.length>=1);
await p.click('#edone');t('edit done',!(await p.evaluate(()=>document.body.classList.contains('edit'))));
// gestures: swipe down=search, dbl tap action
await p.evaluate(()=>{L.set.gDown='settings';L.set.gDbl='drawer';save()});
await p.mouse.move(200,300);await p.mouse.down();await p.mouse.move(200,480,{steps:8});await p.mouse.up();t('swipe down → settings',await p.evaluate(()=>document.querySelector('#set').classList.contains('on')));
await p.evaluate(()=>__back());await p.mouse.click(200,620);await p.waitForTimeout(80);await p.mouse.click(200,620);await p.waitForTimeout(150);t('double tap → drawer',await p.evaluate(()=>document.querySelector('#drawer').classList.contains('on')));await p.evaluate(()=>__back());
// backup / restore
await p.evaluate(()=>openSettings('bak'));await p.click('#set [data-x=bexp]');const bt=await p.inputValue('#bta');t('backup text',bt.startsWith('LAUNCHERBACKUP1\n'));
await p.evaluate(()=>{L.pages=[[]];L.dock=[];save();renderHome()});await p.fill('#bta',bt);await p.click('#set [data-x=bimp]');t('restore',(await L()).dock.length>=1);
await p.fill('#bta','junk');await p.click('#set [data-x=bimp]');t('bad backup rejected',(await L()).dock.length>=1);
// persistence
await p.reload();await p.waitForTimeout(200);t('persist theme+shape',await p.evaluate(()=>__L().set.shape==='circle'&&__L().themes['মেরা থিম']!==undefined));
t('no js errors',errs.length===0);if(errs.length)console.log(errs);console.log('RESULT',ok,bad);await b.close()})();
