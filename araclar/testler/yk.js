const{chromium}=require('playwright');const fs=require('fs');const D='/tmp/claude-0/s/687444794038/scratchpad/';const DIR=process.argv[2];
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--enable-unsafe-swiftshader']});const p=await(await b.newContext({viewport:{width:745,height:395},hasTouch:true,isMobile:true})).newPage();
await p.route('**/three.min.js',r=>r.fulfill({contentType:'text/javascript',body:fs.readFileSync(D+'npm/package/build/three.min.js')}));await p.route('**/fonts.g*/**',r=>r.abort());p.on('pageerror',e=>console.log('ERR',e.stack.slice(0,500)));
await p.addInitScript(()=>{window.__lockQ=1;localStorage.setItem('ko4-rv','3');window.requestAnimationFrame=()=>1;localStorage.setItem('ko4-rot','0')});
await p.goto('file://'+DIR+'/index.html');await p.waitForSelector('#start');
const out=await p.evaluate(()=>{const o={};const K=__ko;const go=v=>{document.querySelector("[data-a=p]").click();const q=v&&document.querySelector(`[data-p="${v}"]`);if(v&&!q)return null;if(q)q.click();document.querySelector('#start').click();const m=K.G.p.map(p=>p.m);return m};
if(document.querySelector('[data-p]')){o.varsayilan=go();}else go();
K.newGame('demir',1,7);const G=K.G;G.ai=[null,null,null,null];K.setL(2);for(const e of G.e.slice())if(e.k=='ev')e.dead=1;const n=['tan','oz','rok','er','cip'];for(let i=0;i<60;i++){K.addU(0,n[i%5],30+(i%10)*.95,34+(i/10|0)*.95).hp*=4;K.addU(1,n[(i+1)%5],30+(i%10)*.95,28-(i/10|0)*.95).hp*=4}
K.cam.x=35;K.cam.y=31;K.cam.z=14;const r=K.R3.render;let t=0,mx=0,sum=0,c=0,tri=0;const T=[];K.R3.render=()=>{};for(let i=0;i<420;i++){K.step(1/30);if(i%3==0)K.fog();const a=performance.now();K.step3(1/30);T.push(performance.now()-a);mx=Math.max(mx,PS.length);sum+=PS.length}K.R3.render=r;T.sort((a,b)=>a-b);
o.parcacik=[Math.round(sum/420),mx];o.ortaMs=+T[210].toFixed(2);o.p95=+T[399].toFixed(2);return o});console.log(DIR.slice(-6),JSON.stringify(out));
if(!DIR.includes('bak'))console.log(await p.evaluate(()=>{const f=v=>{document.querySelector("[data-a=p]").click();document.querySelector(`[data-p="${v}"]`).click()};menu();f(5000);document.querySelector('#start').click();const s1=G.p.map(p=>p.m);menu();f(1e6);document.querySelector('#start').click();return JSON.stringify({s1,s2:G.p.map(p=>p.m),f:G.p.map(p=>p.f)})}).catch(e=>e.message));
await b.close()})()
