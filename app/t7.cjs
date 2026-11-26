const {chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:393,height:851},hasTouch:true});const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto('file:///home/claude/ai-launcher/out.html');await p.waitForTimeout(600);let ok=0,bad=0;const t=(n,c)=>{c?ok++:bad++;console.log(c?'PASS':'FAIL',n)};
const on=q=>p.evaluate(q=>document.querySelector(q).classList.contains('on'),q);
const sw=(sel,dx,dy)=>p.evaluate(([s,dx,dy])=>{const el=document.querySelector(s),r=el.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;const mk=(ty,X,Y)=>{const tt=new Touch({identifier:1,target:el,clientX:X,clientY:Y});el.dispatchEvent(new TouchEvent(ty,{touches:ty==='touchend'?[]:[tt],changedTouches:[tt],bubbles:true}))};mk('touchstart',x,y);mk('touchmove',x+dx/2,y+dy/2);mk('touchmove',x+dx,y+dy);mk('touchend',x+dx,y+dy)},[sel,dx,dy]);
await sw('#edge',120,0);await p.waitForTimeout(400);t('left swipe at home → no side (back-only now)',!(await on('#side')));
await p.evaluate(()=>closeSide());await p.evaluate(()=>openSettings('root'));await p.waitForTimeout(200);
await sw('#edge',120,0);await p.waitForTimeout(300);t('left swipe in page → back home',!(await on('#set')));
await p.evaluate(()=>{openSettings('root');openSettings('hs')});await sw('#edgeR',-120,0);await p.waitForTimeout(300);t('right swipe → back one',(await p.evaluate(()=>__NAV.join()))==='set:root');
await sw('#edgeB',0,-100);await p.waitForTimeout(300);t('bottom swipe → home',!(await on('#set')));
await sw('#edgeB',0,-100);await p.waitForTimeout(300);t('bottom swipe at home → stays home',!(await on('#drawer')));
await p.evaluate(()=>go('apps',1));await p.click('[data-nb=home]');await p.waitForTimeout(300);t('nav bar home closes apps',!(await on('#drawer')));await p.evaluate(()=>openSettings('root'));await p.click('[data-nb=back]');await p.waitForTimeout(300);t('nav bar back',!(await on('#set')));t('nav bar visible',await p.evaluate(()=>getComputedStyle(document.querySelector('#nbar')).display==='flex'));
console.log(ok,'pass',bad,'fail',errs);await b.close()})()
