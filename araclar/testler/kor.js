const{chromium}=require('playwright');const fs=require('fs');const D='/tmp/claude-0/s/687444794038/scratchpad/';
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--enable-unsafe-swiftshader']});const c=await b.newContext({viewport:{width:500,height:270},hasTouch:true,isMobile:true});
await c.route('**/three.min.js',r=>r.fulfill({contentType:'text/javascript',body:fs.readFileSync(D+'npm/package/build/three.min.js')}));await c.route('**/fonts.g*/**',r=>r.abort());await c.addInitScript(()=>{window.requestAnimationFrame=()=>1});
const p=await c.newPage();p.on('pageerror',e=>console.log('ERR',e.message));const st=()=>p.evaluate(()=>[pq,dus,lvl,localStorage.getItem('ko5-q'),localStorage.getItem('ko5-ac'),!!load()]);
const U='http://localhost:8123/index.html';await p.goto(U);await p.waitForSelector('#start');console.log('ilk',await st());
await p.goto(U);await p.waitForSelector('#start');console.log('normal yenileme',await st());
await p.evaluate(()=>{newGame('turk',1,7,48,1);live=true});
await Promise.all([p.waitForNavigation({timeout:30000}),p.evaluate(()=>{R3.getContext().getExtension('WEBGL_lose_context').loseContext()})]);await p.waitForSelector('#start');console.log('bellek dustu',await st());
await p.evaluate(()=>{pq='yuk';localStorage.setItem('ko5-q','yuk');localStorage.setItem('ko5-ac','1');yenile=1});await p.goto(U);await p.waitForSelector('#start');console.log('acilista coktu',await st());
await b.close()})()
