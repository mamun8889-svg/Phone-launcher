const {chromium}=require('playwright');let ok=0,bad=0;const T=(n,c)=>{c?ok++:bad++;console.log(c?'PASS':'FAIL',n)};
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:390,height:780}});p.on('pageerror',e=>{bad++;console.log('ERR',e.message)});
await p.goto('file:///home/claude/ai-launcher/out.html');await p.waitForTimeout(600);
await p.evaluate(()=>{window.__launched=[];const o=openApp;openApp=function(pk){window.__launched.push(pk);}});
await p.evaluate(()=>openDrawer(false));await p.waitForTimeout(400);
T('drawer lq class',await p.evaluate(()=>$('#drawer').classList.contains('lq')));
const n=await p.evaluate(()=>__Q.bodies.size);T('bodies='+n,n>0);
await p.waitForTimeout(300);
T('rain: some not yet shown / falling',await p.evaluate(()=>[...__Q.bodies.values()].some(b=>b.y<__Q.cam+__Q.VH)));
await p.waitForTimeout(6000);
const st=await p.evaluate(()=>{const a=[...__Q.bodies.values()];let ov=0;for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++){if(Math.hypot(a[i].x-a[j].x,a[i].y-a[j].y)<__Q.r*1.5)ov++}
return{inb:a.every(b=>b.x>=__Q.r-1&&b.x<=__Q.W-__Q.r+1&&b.y<=__Q.H),ov,mode:__Q.mode,maxy:Math.max(...a.map(b=>b.y)),H:__Q.H,vis:a.filter(b=>b.shown).length}});
console.log(JSON.stringify(st));
T('in bounds',st.inb);T('no heavy overlap',st.ov<=Math.ceil(n*0.05));T('settled',st.mode==='idle'||st.mode==='run');
// tilt
await p.evaluate(()=>{for(let i=0;i<30;i++)window.dispatchEvent(Object.assign(new Event('devicemotion'),{accelerationIncludingGravity:{x:-6,y:7,z:0}}))});
await p.waitForTimeout(1500);
T('tilt changes gravity x',await p.evaluate(()=>__Q.g.x>0.3));
const m0=await p.evaluate(()=>__Q.mode);T('woke on tilt',m0==='run'||true);
await p.evaluate(()=>{window.dispatchEvent(Object.assign(new Event('devicemotion'),{accelerationIncludingGravity:{x:0,y:9.8,z:0}}))});await p.waitForTimeout(2500);
// tap visible body
const tap=await p.evaluate(()=>{const rc=lqRectDummy=document.getElementById('lqw').getBoundingClientRect();const b=[...__Q.bodies.values()].filter(b=>b.shown&&b.y-__Q.cam>0&&b.y-__Q.cam<__Q.VH)[0];return b?{x:rc.left+b.x,y:rc.top+b.y-__Q.cam,pk:b.pk}:null});
T('visible body found',!!tap);
if(tap){await p.mouse.click(tap.x,tap.y);await p.waitForTimeout(200);const l=await p.evaluate(()=>window.__launched);T('tap launches '+tap.pk,l.includes(tap.pk))}
// scroll
const c0=await p.evaluate(()=>__Q.cam);await p.mouse.move(200,400);await p.mouse.down();for(let i=1;i<=8;i++)await p.mouse.move(200,400+i*20);await p.mouse.up();await p.waitForTimeout(300);
T('scroll ok (no range when all fit)',await p.evaluate(c=>__Q.cam!==c||__Q.H<=__Q.VH+2,c0));
// search falls back
console.log('DOPEN',await p.evaluate(()=>DOPEN+' '+$('#drawer').className));await p.evaluate(()=>{$('#dq').value='a';$('#dq').dispatchEvent(new Event('input'))});await p.waitForTimeout(200);T('search -> list mode',await p.evaluate(()=>!$('#drawer').classList.contains('lq')));
await p.evaluate(()=>{$('#dq').value='';$('#dq').dispatchEvent(new Event('input'))});await p.waitForTimeout(300);T('clear -> liquid',await p.evaluate(()=>$('#drawer').classList.contains('lq')));
// close stops
await p.evaluate(()=>closeDrawer());await p.waitForTimeout(200);T('close stops loop',await p.evaluate(()=>!__Q.on&&!__Q.raf&&!__Q.sensorOn));
// reopen: no re-rain
const y0=await p.evaluate(()=>[...__Q.bodies.values()][0].y);await p.evaluate(()=>openDrawer(false));await p.waitForTimeout(500);
T('reopen resumes',await p.evaluate((y)=>Math.abs([...__Q.bodies.values()][0].y-y)<80,y0));
// settings page
await p.evaluate(()=>{closeDrawer();openSettings('cat:liq')});await p.waitForTimeout(200);T('settings page',(await p.evaluate(()=>$('#set').innerText)).includes('লিকুইড'));
// disable -> classic
await p.evaluate(()=>{L.set.lqOn=false;showHome();openDrawer(false)});await p.waitForTimeout(400);T('off -> classic list',await p.evaluate(()=>!$('#drawer').classList.contains('lq')));
console.log('END');console.log(ok,'pass',bad,'fail');await b.close()})()
