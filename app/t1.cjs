const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();let ok=0,bad=0;const t=(n,c)=>{c?ok++:bad++;console.log(c?'PASS':'FAIL',n)};
const p=await b.newPage({viewport:{width:390,height:844},hasTouch:false});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept(d.message().includes('নাম')||d.message().includes('ফোল্ডার')?'পরীক্ষা':''));
await p.goto('file:///home/claude/ai-launcher/out.html');await p.waitForTimeout(300);
t('clock shows',(await p.textContent('#clk')).length>=4);
t('seeded home',await p.evaluate(()=>__L().dock.length>0&&__L().pages[0].length>0));
await p.click('#sb');t('drawer opens',await p.evaluate(()=>document.querySelector('#drawer').classList.contains('on')));
t('drawer liquid (no old list)',await p.evaluate(()=>document.querySelectorAll('#dlist .ap').length===0&&__Q.bodies.size>=20));await p.evaluate(()=>{L.set.lqOn=false;closeDrawer();openDrawer(false)});await p.waitForTimeout(200);t('drawer classic lists all',await p.evaluate(()=>document.querySelectorAll('#dlist .ap').length)>=20);
await p.fill('#dq','calc');t('search filters',await p.evaluate(()=>document.querySelectorAll('#dlist .ap').length)===1);
await p.click('#dlist .ap');t('tap launches',await p.evaluate(()=>window.__launched)==='com.mock.calculator');
await p.evaluate(()=>{});t('drawer closed after launch',!(await p.evaluate(()=>document.querySelector('#drawer').classList.contains('on'))));
// long-press → sheet
await p.click('#sb');await p.fill('#dq','chrome');const bb=await p.locator('#dlist .ap').boundingBox();await p.mouse.move(bb.x+20,bb.y+20);await p.mouse.down();await p.waitForTimeout(700);await p.mouse.up();
t('long-press sheet',await p.evaluate(()=>document.querySelector('#sheet').classList.contains('on')));
await p.click('#sheet button[data-s=hide]');t('hide removes from drawer',await p.evaluate(()=>document.querySelectorAll('#dlist .ap').length)===0);
await p.fill('#dq','whats');const w=await p.locator('#dlist .ap').boundingBox();await p.mouse.move(w.x+20,w.y+20);await p.mouse.down();await p.waitForTimeout(700);await p.mouse.up();
await p.click('#sheet button[data-s=rename]');t('rename',await p.evaluate(()=>Object.values(__L().labels).includes('পরীক্ষা')));
await p.fill('#dq','');await p.fill('#dq','telegram');const g=await p.locator('#dlist .ap').boundingBox();await p.mouse.move(g.x+20,g.y+20);await p.mouse.down();await p.waitForTimeout(700);await p.mouse.up();
await p.click('#sheet button[data-s=folder]');await p.click('#sheet button[data-id=new]');
t('folder created with app',await p.evaluate(()=>{const f=Object.values(__L().folders)[0];return f&&f.apps.includes('com.mock.telegram')}));
await p.evaluate(()=>window.__back());await p.waitForTimeout(100);
t('folder on home',await p.evaluate(()=>!!document.querySelector('#pages [data-f]')));
await p.click('#pages [data-f]');t('folder opens',await p.evaluate(()=>document.querySelector('#fold').classList.contains('on')));
await p.click('#fold .ap[data-pk]');t('launch from folder',await p.evaluate(()=>window.__launched)==='com.mock.telegram');
await p.evaluate(()=>__back());
// uninstall confirm
await p.click('#sb');await p.fill('#dq','gmail');const u=await p.locator('#dlist .ap').boundingBox();await p.mouse.move(u.x+20,u.y+20);await p.mouse.down();await p.waitForTimeout(700);await p.mouse.up();await p.click('#sheet button[data-s=del]');await p.waitForTimeout(150);await p.click('#sheet [data-dg=uninst14]');
t('uninstall asks Android',await p.evaluate(()=>window.__uninst)==='com.mock.gmail');
await p.evaluate(()=>__back());await p.evaluate(()=>__back());
// swipe up opens drawer
await p.mouse.move(200,500);await p.mouse.down();await p.mouse.move(200,300,{steps:8});await p.mouse.up();
t('swipe up opens drawer',await p.evaluate(()=>document.querySelector('#drawer').classList.contains('on')));
await p.evaluate(()=>__back());
// settings + persistence
await p.mouse.move(200,600);await p.mouse.down();await p.waitForTimeout(800);await p.mouse.up();
t('home menu',await p.evaluate(()=>document.querySelector('#sheet').classList.contains('on')));
await p.click('#sheet button[data-s=page]');t('new page',await p.evaluate(()=>__L().pages.length)===2);
await p.reload();await p.waitForTimeout(200);t('persist after restart',await p.evaluate(()=>__L().pages.length===2&&Object.keys(__L().folders).length===1));
t('no js errors',errs.length===0);if(errs.length)console.log(errs);console.log('RESULT',ok,bad);await b.close()})();
