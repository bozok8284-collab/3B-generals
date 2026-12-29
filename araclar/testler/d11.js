// toplu uçak seçimi, boyut, iniş kalkış: node d11.js resim
const{chromium}=require('playwright');const fs=require('fs');const[,,out,W=745,H=395]=process.argv;
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--enable-unsafe-swiftshader']});const p=await(await b.newContext({viewport:{width:+W,height:+H}})).newPage();
await p.route('**/three.min.js',r=>r.fulfill({contentType:'text/javascript',body:fs.readFileSync('/home/user/3b-generals/android/ek/three.min.js')}));await p.route('**/fonts.g*/**',r=>r.abort());p.on('pageerror',e=>console.log('ERR',e.stack.slice(0,600)));
await p.addInitScript(()=>{window.__lockQ=1;window.requestAnimationFrame=f=>setTimeout(()=>f(performance.now()),window.__dur?1e8:window.__doku==1?1e3:400)});
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.__doku==1&&typeof newGame!='undefined',null,{timeout:45000,polling:250});
console.log(JSON.stringify(await p.evaluate(()=>{window.__dur=1;setL(2);newGame('turk',1,1234,72,1);live=true;document.querySelector('#veil').hidden=true;const h=G.e.find(e=>e.k=='hq'&&!e.o),R={},J=()=>G.e.filter(e=>e.k=='jet'&&!e.o&&!e.dead),say=()=>{const g={};for(const i of sel){const k=I.get(i).k;g[k]=(g[k]||0)+1}return g},B_=q=>document.querySelector('#'+q).click();
B_('hvb');R.bos=msgs.at(-1).s;
for(let i=0;i<2;i++){let q=null;for(let r=3;r<16&&!q;r++)for(let a=0;a<24&&!q;a++){const X=h.x+Math.cos(a/3.8)*r|0,Y=h.y+Math.sin(a/3.8)*r|0;if(okSpot(0,'hav',X,Y))q=[X,Y]}const b=addB(0,'hav',...q);b.pr=1;I.set(b.id,b);reblock()}for(const e of G.e)if(e.k=='hav')e.pr=1;const hb=G.e.filter(e=>e.k=='hav'&&!e.o);R.hav=hb.length;
for(let i=0;i<8;i++)addU(0,'jet',h.x+3,h.y);for(let i=0;i<3;i++)addU(0,'hel',h.x+3+i,h.y-3);
for(let i=0;i<30*40;i++)step(1/30);R.inen=J().filter(e=>e.ld).length;
B_('hvb');R.bir=say();B_('hvb');R.iki=say();B_('hvb');R.uc=say();B_('hvb');R.dort=say();B_('all');R.ordu=say();
const m=hb[0]||h;cam.x=m.x;cam.y=m.y;cam.z=14;setCam();draw(.02);vis.fill(1);
const kut=()=>J().map(e=>{const q=proj(e.x,e.y,hAt(e.x,e.y)+yuk(e)),t=pickAt(q[0],q[1],14);return t&&t.id==e.id?1:0});R.dokun=kut();
B_('hvb');if(say().hel)B_('hvb');if(say().hel)B_('hvb');order(m.x+9,m.y-6,null);let en=0;const yak=[];for(let i=0;i<30*3;i++)step(1/30);R.havada=J().filter(e=>!e.ld).length;R.dokunHava=kut();
const X=J().reduce((n,e)=>n+e.x,0)/J().length,Y=J().reduce((n,e)=>n+e.y,0)/J().length;cam.x=X;cam.y=Y;cam.z=16;for(let i=0;i<4;i++){step(1/30);fog();draw(.033)}R.yat=J().map(e=>+(e._yt||0).toFixed(2));refresh();panel(1);vis.fill(1);fogA.fill(255);fogV.fill(255);fogTx.needsUpdate=true;draw(.016);return R})));await p.screenshot({path:out});
console.log(JSON.stringify(await p.evaluate(()=>{const J=G.e.filter(e=>e.k=='jet'&&!e.o);for(let i=0;i<30*40;i++)step(1/30);const m=G.e.find(e=>e.k=='hav'&&!e.o);cam.x=m.x+1;cam.y=m.y;cam.z=9;setCam();for(let i=0;i<30;i++)step(1/30);vis.fill(1);fogA.fill(255);fogV.fill(255);fogTx.needsUpdate=true;draw(.016);return{donen:J.filter(e=>e.ld).length,kalan:J.filter(e=>!e.dead).length}})));await p.screenshot({path:out.replace('.','_yer.')});await b.close()})()
