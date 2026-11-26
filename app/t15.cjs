const {chromium}=require('playwright');let ok=0,bad=0;const T=(n,c)=>{c?ok++:bad++;console.log(c?'PASS':'FAIL',n)};
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:390,height:780}});p.on('pageerror',e=>{bad++;console.log('ERR',e.message)});
await p.goto('file:///home/claude/ai-launcher/out.html');await p.waitForTimeout(600);
for(const sort of ['az','cat']){
await p.evaluate(s=>{L.set.sort=s;closeDrawer();openDrawer(false)},sort);await p.waitForTimeout(800);
const m=await p.evaluate(()=>{const d=$('#drawer').getBoundingClientRect(),w=$('#lqw').getBoundingClientRect(),l=$('#dlist').getBoundingClientRect(),dx=$('#dx');return{dB:d.bottom,wB:w.bottom,wT:w.top,dT:$('#dq').getBoundingClientRect().bottom,vh:__Q.VH,listDisp:getComputedStyle($('#dlist')).display,dxDisp:dx?getComputedStyle(dx).display:'none',bg:getComputedStyle($('#drawer')).backgroundColor,dup:document.querySelectorAll('#drawer [data-pk]').length}});console.log(sort,JSON.stringify(m));
T(sort+': liquid reaches bottom',Math.abs(m.wB-m.dB)<4);T(sort+': starts under search',m.wT<=m.dT+80&&m.wT>=m.dT-2);T(sort+': old list hidden',m.listDisp==='none'&&m.dxDisp==='none');T(sort+': no duplicates',m.dup===0);T(sort+': solid bg',!/rgba\(.*,\s*0\.\d+\)/.test(m.bg));console.log('vh',m.vh,m.wB-m.wT);T(sort+': VH full',Math.abs(m.vh-(m.wB-m.wT))<=2)}
await p.waitForTimeout(10000);
const f=await p.evaluate(()=>{const a=[...__Q.bodies.values()];return{maxy:Math.max(...a.map(b=>b.y+__Q.r)),H:__Q.H,VH:__Q.VH,cam:__Q.cam,maxva:Math.max(...a.map(b=>Math.abs(b.va)))}});console.log(JSON.stringify(f));
T('icons reach floor',f.maxy>=f.H-2);T('slow spin',f.maxva<=.71);
// rotate
await p.setViewportSize({width:780,height:390});await p.waitForTimeout(600);
const r=await p.evaluate(()=>({w:$('#lqw').getBoundingClientRect(),W:__Q.W,VH:__Q.VH,out:[...__Q.bodies.values()].filter(b=>b.x>__Q.W-__Q.r+1||b.y>__Q.H).length}));console.log(JSON.stringify({W:r.W,VH:r.VH,wh:r.w.height,out:r.out}));
T('rotate: width updated',r.W>=700);T('rotate: height follows',Math.abs(r.VH-r.w.height)<3);T('rotate: bodies in bounds',r.out===0);
console.log(ok,'pass',bad,'fail');await b.close()})()
