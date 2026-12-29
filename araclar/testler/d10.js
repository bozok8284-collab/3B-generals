// uçan hava birlikleri, oyun içi: node d10.js ulke cikti z
const{chromium}=require('playwright');const fs=require('fs');const[,,f,out,z]=process.argv;
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--enable-unsafe-swiftshader']});const p=await(await b.newContext({viewport:{width:1000,height:530},deviceScaleFactor:1})).newPage();
await p.route('**/three.min.js',r=>r.fulfill({contentType:'text/javascript',body:fs.readFileSync('/home/user/3b-generals/android/ek/three.min.js')}));await p.route('**/fonts.g*/**',r=>r.abort());p.on('pageerror',e=>console.log('ERR',e.stack.slice(0,600)));
await p.addInitScript(()=>{window.__lockQ=1;window.requestAnimationFrame=f=>setTimeout(()=>f(performance.now()),window.__dur?1e8:window.__doku==1?1e3:400)});
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.__doku==1&&typeof newGame!='undefined',null,{timeout:50000,polling:250});
console.log(f,JSON.stringify(await p.evaluate(([f,z])=>{window.__dur=1;setL(2);newGame(f,1,1234,72,1);live=true;document.querySelector('#veil').hidden=true;const h=G.e.find(e=>e.k=='hq'&&!e.o);const x=h.x+7,y=h.y-3;
for(let i=0;i<3;i++){addU(0,'hel',x-2.6+i*2.6,y+4.6-i*.5);const H_=G.e[G.e.length-1];H_.a=H_.ta=.35+i*.5}for(let i=0;i<3;i++){const J=addU(0,'jet',x-3.6+i*2.7,y+2-i*.6)||G.e[G.e.length-1];J.ld=0;J.alt=1;J.a=J.ta=.5}
cam.x=x;cam.y=y-1;cam.z=+z;for(let i=0;i<6;i++){for(const e of G.e)if(e.k=='jet'){e.alt=1;e.ld=0;e.x+=.12;e.y+=.06;e.a=e.ta=.5}G.t+=.05;fog();draw(.05)}
let t=performance.now();for(let i=0;i<5;i++)draw(.016);return{ms:(performance.now()-t)/5|0,tri:R3.info.render.triangles,calls:R3.info.render.calls}},[f,z||11])));await p.evaluate(()=>{vis.fill(1);fogA.fill(255);fogV.fill(255);fogTx.needsUpdate=true;draw(.016)});await p.screenshot({path:out});await b.close()})()
