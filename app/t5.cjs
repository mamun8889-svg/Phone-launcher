const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();let ok=0,bad=0;const t=(n,c)=>{c?ok++:bad++;console.log(c?'PASS':'FAIL',n)};
const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(e.message));let pr='';p.on('dialog',d=>d.accept(pr||(d.type()==='confirm'?'':'x')));
await p.goto('file:///home/claude/ai-launcher/out.html');await p.waitForTimeout(400);const L=()=>p.evaluate(()=>JSON.parse(JSON.stringify(__L())));
// quick actions
await p.evaluate(()=>openQuick());t('quick panel opens',await p.evaluate(()=>document.querySelector('#qp').classList.contains('on')&&document.querySelectorAll('#qp .qt').length)>=12);
await p.click('#qp [data-q=bt]');t('Bluetooth intent requested',await p.evaluate(()=>window.__opened)==='android.settings.BLUETOOTH_SETTINGS');await p.evaluate(()=>showHome());
await p.evaluate(()=>{L.set.gUp='quick';save()});await p.mouse.move(200,500);await p.mouse.down();await p.mouse.move(200,300,{steps:8});await p.mouse.up();t('gesture → quick',await p.evaluate(()=>document.querySelector('#qp').classList.contains('on')));await p.evaluate(()=>{hideSheet();L.set.gUp='drawer';save()});await p.evaluate(()=>showHome());
// workspaces
await p.evaluate(()=>{L.pages=[[{t:'a',pk:'com.mock.chrome'}]];L.dock=['com.mock.camera'];save();renderHome()});
await p.evaluate(()=>wsSwitch('কাজ'));let l=await L();t('new workspace is empty',l.pages[0].length===0&&l.dock.length===0&&l.wsCur==='কাজ');
await p.evaluate(()=>{L.pages[0].push({t:'a',pk:'com.mock.gmail'});L.set.theme={...THEMES.islamic};save();renderHome()});
await p.evaluate(()=>wsSwitch('ব্যক্তিগত'));l=await L();t('personal restored (apps+dock+theme)',l.pages[0][0].pk==='com.mock.chrome'&&l.dock[0]==='com.mock.camera'&&l.set.theme.bg!=='#0b2a1f');
await p.evaluate(()=>wsSwitch('কাজ'));l=await L();t('work restored',l.pages[0][0].pk==='com.mock.gmail'&&l.set.theme.bg==='#0b2a1f');
t('ws chip shown',(await p.textContent('#wsb')).includes('কাজ'));
await p.click('#wsb');t('ws sheet',await p.evaluate(()=>document.querySelector('#sheet').innerText.includes('পড়াশোনা')));await p.click('#sheet [data-w="ব্যক্তিগত"]');t('switch via sheet',(await L()).wsCur==='ব্যক্তিগত');
await p.evaluate(()=>openSettings('ws'));t('ws settings page',(await p.textContent('#set')).includes('ইসলামিক'));await p.evaluate(()=>$('#set').classList.remove('on'));
// auto-pagination
await p.evaluate(()=>{L.set.cols=4;L.set.rows=2;L.pages=[[...APPS.slice(0,11).map(a=>({t:'a',pk:a.pk}))]];save();renderHome()});l=await L();t('overflow moved to next page',l.pages.length===2&&l.pages[0].length===8&&l.pages[1].length===3);
await p.evaluate(()=>{L.set.rows=0;L.pages=[[]];L.set.cols=4;save();renderHome()});
// smart folder unused → permission prompt (no native in browser)
await p.evaluate(()=>{CUR=0;smartSheet()});await p.click('#sheet button[data-r=unused]');await p.evaluate(()=>{const id=Object.keys(__L().folders).find(k=>__L().folders[k].smart==='unused');openFolder(id)});
t('unused folder asks for Usage Access',(await p.textContent('#sheet')).includes('Usage Access'));await p.click('#sheet button[data-s=g]');t('usage settings intent',await p.evaluate(()=>window.__opened)==='android.settings.USAGE_ACCESS_SETTINGS');
// advanced + app detail
await p.evaluate(()=>openSettings('adv'));t('advanced page honest',(await p.textContent('#set')).includes('Not Implemented'));
await p.evaluate(()=>{$('#set').classList.remove('on');appDetail('com.mock.chrome')});t('app detail',(await p.textContent('#sheet')).includes('com.mock.chrome'));await p.evaluate(()=>hideSheet());
// vector icons
await p.evaluate(()=>openSettings());await p.waitForTimeout(150);t('svg icons in control centre',(await p.evaluate(()=>document.querySelectorAll('#set .ci,#set .ec').length))>=8);
await p.screenshot({path:'/tmp/s_set.png'});
t('mic button in assistant',await p.evaluate(()=>{openAI();return !!document.querySelector('#amic')}));
t('no js errors',errs.length===0);if(errs.length)console.log(errs);console.log('RESULT',ok,bad);await b.close()})();
