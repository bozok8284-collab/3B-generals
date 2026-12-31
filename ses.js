/* Son Karargâh: ses. Silah, patlama, yıkım ve ateş gerçek kayıtlardan gelir (ses-kayit.js); kalan birkaç ses hesaplanır. Motor ve egzoz sesi yoktur. */
const SES=(()=>{
/* üretici: arka planda (Worker) da çalışabilsin diye kendi kendine yeter */
const MK=()=>{const SR=32000,R=Math.random,E=Math.exp,P2=Math.PI*2;
const buf=d=>new Float32Array(Math.ceil(d*SR)+2);
/* süzülmüş gürültü: tür l alçak, b bant, h yüksek geçiren; frekans fa'dan fb'ye iner */
function nz(o,t0,d,amp,dec,ty,fa,fb=fa,tau=.1,Q=.7,atk=.0006,mod){const s=t0*SR|0,n=Math.min(o.length-s,d*SR|0);let a=0,b=0,g=0,k=1/Q,c1=0,c2=0;for(let i=0;i<n;i++){const t=i/SR;if(!(i&15)){g=Math.tan(Math.PI*Math.min(.45,(fb+(fa-fb)*E(-t/tau))/SR));c1=1/(1+g*(g+k));c2=g*c1}const x=R()*2-1,v3=x-b,v1=c1*a+c2*v3,v2=b+c2*a+g*c2*v3;a=2*v1-a;b=2*v2-b;const y=ty=='l'?v2:ty=='b'?v1*k:x-k*v1-v2;o[s+i]+=y*amp*Math.min(1,t/atk)*E(-t/dec)*(mod?mod(t):1)}return o}
/* basınç dalgası: alçalan sinüs */
function sn(o,t0,d,amp,dec,fa,fb=fa,tau=.05,atk=.0015){const s=t0*SR|0,n=Math.min(o.length-s,d*SR|0);let p=0;for(let i=0;i<n;i++){const t=i/SR;p+=(fb+(fa-fb)*E(-t/tau))/SR;o[s+i]+=Math.sin(p*P2)*amp*Math.min(1,t/atk)*E(-t/dec)}return o}
/* savrulan taş ve metal parçaları */
function deb(o,t0,d,n,amp,lo,hi){for(let i=0;i<n;i++){const u=R()**1.6;nz(o,t0+u*d,.05,amp*(1-u*.7)*(.3+R()*.7),.006+R()*.014,'b',lo+R()*(hi-lo),undefined,1,3+R()*5)}return o}
const ring=(o,t0,F,amp,dec)=>{for(const f of F)sn(o,t0,dec*6,amp*(.5+R()*.5),dec*(.6+R()*.6),f*(1+R()*.02),undefined,1,.0008);return o};
/* açık arazi yankısı: uzaktan dönen, tizi kaybolmuş kopyalar */
function ech(o,L){const c=o.slice();for(const[t,g,f]of L){const s=t*SR|0,k=1-E(-P2*f/SR);let y=0;for(let i=s;i<o.length;i++){y+=(c[i-s]-y)*k;o[i]+=y*g}}return o}
/* telefon hoparlörü 250 Hz altını çalamaz: pes seslerin üst tınıları üretilir, orta sesler dengelenir */
function hp(o,f){const g=Math.tan(Math.PI*f/SR),k=1.414,c1=1/(1+g*(g+k)),c2=g*c1,r=new Float32Array(o.length);let a=0,b=0;for(let i=0;i<o.length;i++){const x=o[i],v3=x-b,v1=c1*a+c2*v3,v2=b+c2*a+g*c2*v3;a=2*v1-a;b=2*v2-b;r[i]=x-k*v1-v2}return r}
function tel(o,mx=.5){const n=o.length;let pk=0,a=0,b=0;for(const v of o)pk=Math.max(pk,Math.abs(v));if(!pk)return o;const w=o.map(v=>v+Math.tanh(v/pk*6)*pk*.35),H=hp(hp(w,300),300);for(let i=0;i<n;i++){a+=o[i]*o[i];b+=H[i]*H[i]}const g=Math.min(4,Math.sqrt(a*(1-mx)/(b+1e-9)));if(g<.75)return o;for(let i=0;i<n;i++)o[i]=o[i]*Math.sqrt(mx)+H[i]*g;return o}
/* doygunluk ve seviye */
function fin(o,dr=1.5,pk=.95){tel(o);let m=0,y=0;for(let i=0;i<o.length;i++){y+=(o[i]-y)*.0025;o[i]=Math.tanh((o[i]-y)*dr);m=Math.max(m,Math.abs(o[i]))}const f=Math.min(o.length,.04*SR|0);for(let i=0;i<o.length;i++)o[i]*=pk/m*Math.min(1,(o.length-i)/f);return o}
const shot=(o,t,a,w=1)=>{nz(o,t,.012,1.1*a,.0016,'h',1800);nz(o,t,.12,1.5*a,.013*w,'l',5200/w,700/w,.012);sn(o,t,.16,.9*a,.028*w,210/w,75/w,.018);nz(o,t+.012,.3,.3*a,.075*w,'l',1500/w,450/w,.05)};
const patla=(o,k)=>{/* k ölçek */nz(o,0,.03,1.3,.004,'h',1500);nz(o,0,.5*k,2.2,.07*k,'l',4200,260,.035*k);sn(o,0,.9*k,1.7,.2*k,115/k**.6,30/k**.3,.07*k);nz(o,.03,2.6*k,1.5,.42*k,'l',900,85,.22*k,.8,.02,t=>.72+.28*Math.sin(t*47+3*Math.sin(t*19)));nz(o,.06,1.6*k,.3,.34*k,'b',1500,380,.3*k,.6,.03)};
/* cırcır dişi, çelik kilit ve bozmadan seviye verme */
const cit=(o,t,a,f)=>{nz(o,t,.02,a*1.6,.0022,'b',f,undefined,1,2.2);nz(o,t+.004,.03,a*.5,.005,'b',f*1.7,undefined,1,3)},
kilit=(o,t,a)=>{nz(o,t,.012,a*1.2,.0018,'h',2200);nz(o,t,.09,a*1.5,.014,'b',780,420,.02,1.1);nz(o,t+.002,.12,a*.8,.018,'b',1850,undefined,1,4);nz(o,t+.003,.12,a*.5,.024,'b',3350,undefined,1,6)},
yum=(o,pk)=>{const H=hp(o,170);let m=0;for(const v of H)m=Math.max(m,Math.abs(v));const f=.03*SR|0;for(let i=0;i<o.length;i++)o[i]=H[i]*pk/m*Math.min(1,(o.length-i)/f);return o};
const RCP={
 tuf:[3,()=>{const o=buf(.75);let t=0;for(let i=0;i<3;i++){shot(o,t,.85+R()*.3,.9);t+=.088+R()*.01}ech(o,[[.09,.2,1500],[.17,.13,900],[.29,.08,600]]);return fin(o,1.4)}],
 mgv:[3,()=>{const o=buf(.95);let t=0;for(let i=0;i<4;i++){shot(o,t,.9+R()*.2,1.55);ring(o,t+.03,[2300,3400],.03,.02);t+=.105+R()*.008}ech(o,[[.11,.24,1200],[.23,.16,700],[.37,.09,450]]);return fin(o,1.8)}],
 snp:[2,()=>{const o=buf(1.4);shot(o,0,1.2,1.9);ech(o,[[.16,.25,1100],[.34,.16,700]]);return fin(o,1.7)}],
 hav:[2,()=>{const o=buf(.8);nz(o,0,.2,1.6,.03,'l',1500,250,.02);sn(o,0,.3,1.6,.06,160,60,.03);return fin(o,1.5)}],
 alv:[2,()=>{const o=buf(1);nz(o,0,1,1.4,.6,'l',1700,500,.4,.7,.09);nz(o,.05,.9,.5,.5,'b',900,500,.4,.6,.1);return fin(o,1.1,.7)}],
 flak:[2,()=>{const o=buf(1.1);let t=0;for(let i=0;i<3;i++){shot(o,t,1,2.3);sn(o,t,.2,.8,.05,130,48,.03);t+=.12}ech(o,[[.13,.25,1000],[.27,.17,600],[.44,.1,400]]);return fin(o,2)}],
 tank:[3,()=>{const o=buf(2.1);nz(o,0,.02,2,.0022,'h',1400);nz(o,0,.35,2.8,.045,'l',6200,420,.02);sn(o,0,.7,2.3,.13,135,36,.045);nz(o,.02,1.9,.9,.3,'l',800,110,.16,.8,.01);ring(o,.55+R()*.1,[1850,2790,4130],.035,.05);return fin(ech(o,[[.16,.22,900],[.33,.17,520],[.58,.11,320]]),2.4)}],
 obus:[2,()=>{const o=buf(2.9);nz(o,0,.02,1.6,.003,'h',1100);nz(o,0,.6,2.8,.075,'l',4200,240,.03);sn(o,0,1.1,2.6,.22,98,27,.07);nz(o,.02,2.7,1.2,.5,'l',600,75,.25,.8,.015);return fin(ech(o,[[.21,.28,700],[.46,.22,400],[.82,.14,260]]),2.4)}],
 rok:[3,()=>{const o=buf(1.9);nz(o,0,.1,1.6,.016,'l',4200,500,.02);sn(o,0,.2,.9,.04,170,60,.03);nz(o,.02,1.8,1.5,.42,'b',2600,520,.55,.55,.05,t=>.75+.5*(R()-.5));nz(o,.02,1.8,1.1,.5,'l',1100,240,.5,.7,.04);return fin(o,1.6)}],
 las:[2,()=>{const o=buf(.5);let p=0,q=0;for(let i=0;i<o.length;i++){const t=i/SR;p+=(118+900*E(-t/.012))/SR;q+=(2350-900*t)/SR;const sw=((p%1)*2-1),e=Math.min(1,t/.002)*E(-t/.13);o[i]=(sw*.5*Math.sin(q*P2)+sw*.35+(R()*2-1)*.3*(Math.sin(p*P2*2)>.2?1:.15))*e}nz(o,0,.05,1.2,.006,'h',2500);return fin(o,1.4,.8)}],
 pk:[3,()=>{const o=buf(1.2);patla(o,.5);ring(o,.004,[620+R()*200,1480,2270],.07,.045);deb(o,.06,.6,16,.7,1200,4500);return fin(ech(o,[[.14,.16,800],[.3,.1,500]]),1.8)}],
 po:[3,()=>{const o=buf(2.6);patla(o,1);deb(o,.15,1.3,34,.55,900,4200);ring(o,.35+R()*.3,[780,1330,2120],.05,.08);return fin(ech(o,[[.2,.24,700],[.43,.17,420],[.75,.11,280]]),2.2)}],
 pb:[2,()=>{const o=buf(4.2);patla(o,1.75);nz(o,.12,2,1.2,.3,'l',1600,120,.2,.8,.03);deb(o,.3,2.6,80,.6,500,3200);return fin(ech(o,[[.27,.3,520],[.6,.22,330],[1.05,.14,220]]),2.4)}],
 yik:[1,()=>{const o=buf(4);nz(o,0,3.9,1.6,1.1,'l',420,120,1.4,.8,.25,t=>.55+.45*Math.abs(Math.sin(t*9+2*Math.sin(t*5.3))));nz(o,.1,3.6,.35,1,'b',1500,600,1.2,.5,.3,t=>.4+.6*R());deb(o,.05,3,150,.8,300,2600);ring(o,.5,[340,560,910],.12,.22);ring(o,1.1,[270,450,730],.12,.26);return fin(o,1.7)}],
 nuk:[1,()=>{const o=buf(6.5);nz(o,0,.05,1.6,.006,'h',1000);nz(o,0,2,3,.22,'l',3600,130,.09);sn(o,0,4,3,1.1,70,19,.3);nz(o,.05,6.3,2.4,1.6,'l',420,48,.9,.8,.05,t=>.65+.35*Math.sin(t*23+4*Math.sin(t*7)));deb(o,.8,4,60,.3,300,1800);return fin(ech(o,[[.45,.35,300],[1,.25,200]]),2.6)}],
 sek:[4,()=>{const o=buf(.42),f=2600+R()*1700;sn(o,0,.4,.8,.085,f,f*.45,.16,.001);nz(o,0,.03,1,.004,'b',3800,undefined,1,1.5);nz(o,0,.35,.16,.09,'b',f,f*.5,.16,7);return fin(o,1,.7)}],
 dus:[2,()=>{const o=buf(1.5);let p=0;for(let i=0;i<o.length;i++){const t=i/SR;p+=(1500-820*t)/SR;o[i]=Math.sin(p*P2)*.4*Math.min(1,t/.5)*Math.min(1,(1.5-t)/.05)}nz(o,0,1.5,.8,9,'b',1900,900,1,4,.5);return fin(o,1,.7)}],
 siren:[1,()=>{const o=buf(5.5);let p=0,q=0;for(let i=0;i<o.length;i++){const t=i/SR,f=190+290*(t<2.2?1-E(-t/.7):E(-(t-2.2)/1.5));p+=f/SR;q+=f*1.335/SR;const s=x=>Math.tanh(2.2*Math.sin(x*P2));o[i]=(s(p)+s(q)*.6)*.3*Math.min(1,t/.3)*Math.min(1,(5.5-t)/1.2)}return fin(ech(o,[[.24,.35,1400],[.55,.25,900]]),1.1,.75)}],
 ucak:[1,()=>{const o=buf(4);const g=t=>E(-(((t-1.7)/.62)**2))+.12*E(-(((t-2.3)/1)**2));nz(o,0,4,2.2,99,'l',2600,300,1.5,.7,.01,g);nz(o,0,4,1.2,99,'b',3300,700,1.7,1.2,.01,g);return fin(o,1.5,.9)}],
 /* inşaat başı ve sonu: ezgisiz, uğultusuz, kısa ve kuru metal sesleri */
 insa:[2,()=>{const o=buf(.62);let t=0;for(let i=0;i<5;i++){cit(o,t,.42+i*.05,2700+i*90+R()*150);t+=.052+R()*.006}kilit(o,t+.05,.95);return yum(o,.75)}],
 bitti:[2,()=>{const o=buf(.6);kilit(o,0,.6);kilit(o,.125+R()*.01,1.1);nz(o,.17,.3,.16,.075,'h',2600,undefined,1,.7,.02);return yum(o,.75)}],
 para:[1,()=>{const o=buf(.6);for(const t of[0,.07,.16])ring(o,t,[3150,4720,6890],.3,.05);return fin(o,1,.5)}],
 tik:[2,()=>{const o=buf(.09);nz(o,0,.03,1,.0025,'b',2600,undefined,1,1.2);nz(o,.035,.03,.6,.003,'b',1500,undefined,1,1.2);return fin(o,1,.5)}],
 ok:[1,()=>{const o=buf(.5);nz(o,0,.05,.8,.01,'l',1200,200,.01);ring(o,.02,[523,1046],.3,.07);ring(o,.13,[784,1568],.3,.09);return fin(o,1,.55)}],
 tel:[2,()=>{const o=buf(.2);nz(o,0,.17,1,.2,'b',1900,undefined,1,1.1,.002,t=>t<.03?1:t<.13?.35:1);return fin(o,1.3,.45)}]};
/* dikişsiz döngüler */
const loop=(d,f)=>{const x=.3,o=buf(d+x);f(o,d+x);tel(o,.55);const n=d*SR|0,m=x*SR|0,r=o.slice(0,n);for(let i=0;i<m;i++){const u=i/m;r[i]=o[i]*Math.sqrt(u)+o[n+i]*Math.sqrt(1-u)}let k=0;for(const v of r)k=Math.max(k,Math.abs(v));for(let i=0;i<n;i++)r[i]*=.9/k;return r};
const LPS={
 ates:()=>loop(3.4,(o,d)=>{nz(o,0,d,.8,99,'l',330,undefined,1,.7,.01,t=>.6+.4*Math.sin(t*7+3*Math.sin(t*3.1)));nz(o,0,d,.12,99,'b',1200);for(let i=0;i<70;i++)nz(o,R()*(d-.05),.03,.5+R()*1.1,.0018+R()*.003,'b',1500+R()*3500,undefined,1,2)})};
return{SR,RCP,LPS,hp}};const{SR,RCP,LPS,hp}=MK(),R=Math.random,E=Math.exp;
/* çalma: kaç ses üst üste binebilir, en kısa ara, ana ses düzeyi */
/* sırasıyla: en çok kaç ses, en kısa ara, düzey, kalabalıkta kaç saniyede sönmeye başlar, aynı birlik en az kaç saniyede bir çalar (kayıt birkaç mermilik seridir) */
const CFG={tuf:[4,.12,.55,.42,.5],mgv:[4,.14,.6,.65,.75],flak:[3,.18,.6,.45,.6],snp:[2,.2,.6,.5],hav:[2,.18,.5,.25],alv:[2,.3,.2,.6,.75],tank:[3,.13,1.05,.4],obus:[2,.18,1.3,.5],rok:[2,.45,.4,.3],las:[2,.12,.3,.3],pk:[3,.15,.6,.3],po:[3,.17,1.6,.5],pb:[2,.3,1.63,1.5],yik:[2,.3,0.80],nuk:[1,1,1.93],sek:[2,.18,.2],dus:[2,.35,.3],siren:[1,3,.4],ucak:[1,1,.7],insa:[2,.1,.6],bitti:[2,.1,.65],para:[1,.15,.2],tik:[2,.05,.25],ok:[1,.12,.3],tel:[1,.3,.16]};
/* kalabalıkta her vuruşun gövdesi kaç saniye tam duyulur; sonra kuyruğu hızla söner ki sonraki vuruş ayrı duyulsun */
const GOV={tank:.07,obus:.1,po:.13,pb:.3,pk:.055,flak:.2,tuf:.24,mgv:.42,rok:.1,hav:.08},/* vuruşun ucuna eklenen keskin çatırtı: [miktar, süre] */CAT={tank:[.55,.0035],obus:[.5,.005],po:[.6,.006],pb:[.55,.009],pk:[.5,.003]};
const KUC={tuf:1,mgv:1,flak:1,snp:1,hav:1,alv:1,las:1,sek:1,pk:1},BUY={po:.14,pb:.45,nuk:1.4,yik:.3};let ac=null,out=null,sav=null,kuc=null,duT=0,kon=0,B={},A={},live=0;const V={},last={},bir=new Map;
const toB=a=>{const b=ac.createBuffer(1,a.length,SR);b.copyToChannel(a,0);return b},RAW={};
/* sesler sayfa açılınca hesaplanır; önce sık duyulanlar. Worker yasaksa ana iş parçacığında küçük parçalarla */
const KY=typeof KAY=='undefined'?{}:KAY,DC={};
const J=[];for(const k of['tik','ok','tuf','tank','pk','po','mgv','rok','insa','bitti','pb','tel','sek','las','flak','obus','yik','para','ucak','dus','siren','nuk'])if(!KY[k])for(let i=0;i<RCP[k][0];i++)J.push(k+i);for(const k in LPS)if(!KY['~'+k])J.push('~'+k);
const mk=q=>q[0]=='~'?LPS[q.slice(1)]():RCP[q.slice(0,-1)][1]();
/* kayıtlar: mp3 çözülür, baştaki boşluk kırpılır; çözülemezse hesaplanan ses devreye girer */
function rec(k){if(DC[k])return DC[k].forEach(b=>use(k,b));DC[k]=[];KY[k].forEach((t,i)=>{const C=ac,bad=()=>{const q=k[0]=='~'?k:k+i;got(q,mk(q))};try{C.decodeAudioData(Uint8Array.from(atob(t),c=>c.charCodeAt(0)).buffer,b=>{const x=b.getChannelData(0);let n=0;if(k[0]!='~')while(n<x.length&&Math.abs(x[n])<.03)n++;n=Math.max(0,n-24);const y=C.createBuffer(1,x.length-n,b.sampleRate);y.copyToChannel(x.subarray(n),0);const Ct=CAT[k];if(Ct){const w=y.getChannelData(0),sr=b.sampleRate;let p=0;for(let i=0;i<Ct[1]*8*sr&&i+n<x.length;i++){const q=R()*2-1,z=q-p*.75;p=q;w[i]=Math.tanh((w[i]+z*Ct[0]*E(-i/sr/Ct[1]))*1.25)}}DC[k].push(y);if(ac==C)use(k,y)},bad)}catch{bad()}})}
function put(q){const a=RAW[q];if(ac&&a)use(q[0]=='~'?q:q.slice(0,-1),toB(a))}
function use(q,b){if(!ac)return;if(q[0]=='~'){const s=ac.createBufferSource(),g=ac.createGain();s.buffer=b;s.loop=true;g.gain.value=0;/* yangının çıtırtısı 3 saniyede bir aynı tıs tıs diye tekrarlıyordu: yalnız derin uğultusu kalır */if(q=='~ates'){let e=s;for(let i=0;i<3;i++){const f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=320;f.Q.value=.6;e.connect(f);e=f}e.connect(g).connect(out)}else s.connect(g).connect(out);s.start();A[q.slice(1)]={g,s}}else(B[q]=B[q]||[]).push(b)}
const got=(q,a)=>{if(!RAW[q]){RAW[q]=a;put(q)}};let slow=0;const byHand=()=>{if(slow)return;slow=1;const go=()=>{const q=J.find(q=>!RAW[q]);if(!q)return;got(q,mk(q));setTimeout(go,40)};setTimeout(go,300)};
function warm(){try{const u=URL.createObjectURL(new Blob(['const M=('+MK+')();onmessage=e=>{for(const q of e.data){const a=q[0]=="~"?M.LPS[q.slice(1)]():M.RCP[q.slice(0,-1)][1]();postMessage([q,a],[a.buffer])}close()}'],{type:'text/javascript'})),w=new Worker(u);w.onmessage=e=>got(e.data[0],e.data[1]);w.onerror=e=>{e.preventDefault&&e.preventDefault();byHand()};w.postMessage(J);setTimeout(()=>{if(!RAW[J[0]])byHand()},4000)}catch{byHand()}}
if(typeof window!='undefined')warm();
function start(c){ac=c;live=0;for(const k in V)delete V[k];B={};A={};const cp=ac.createDynamicsCompressor();cp.threshold.value=-10;cp.knee.value=10;cp.ratio.value=4;cp.attack.value=.01;cp.release.value=.09;out=ac.createGain();out.gain.value=.5;out.connect(cp).connect(ac.destination);/* savaş sesleri ayrı kanalda: büyük patlamada küçük silahlar, konuşmada hepsi kısılır */sav=ac.createGain();sav.connect(out);kuc=ac.createGain();kuc.connect(sav);duT=0;kon=0;bir.clear();
 for(const q of J)put(q);for(const k in KY)rec(k)}
/* uzaklık ve yön: ekranın ortasından ve kameranın yüksekliğinden */
function hear(x,y){const dx=x-cam.x,dy=y-cam.y,d=Math.hypot(dx,dy,cam.z*.45),v=1/(1+(d/11)**2),p=(dx*Math.cos(cam.yaw)-dy*Math.sin(cam.yaw))/(cam.z*.75+3);/* ekranda görünmeyen yerin sesi iyice kısılır: nereden geldiği belli olmayan ses kalmasın */const dg=Math.hypot(dx,dy)-(cam.z*.85+3);return[dg>0?v*Math.max(.12,.5-dg*.03):v,clamp(p,-1,1)*.75,d]}
function play(k,at,vol=1,rate=1){if(!ac||!B[k])return;const C=CFG[k],n=ac.currentTime;let v=C[2]*vol,pan=0,d=0;if(at){if(!inn(at.x,at.y)||!vis[ix(at.x,at.y)])return;[v,pan,d]=hear(at.x,at.y);v*=C[2]*vol*1.35}if(v<.012)return;/* yalnız henüz duyulan sesler yer kaplar; sönmekte olan kuyruk yenisini engellemez */let dolu=0;for(const q in V)for(const z of V[q])if(n-z.t<(CFG[q][3]||.8))dolu++;if(n-(last[k]||-9)<C[1]*(1+dolu/16))return;let bk=0;/* küçük silahlar toplamda en çok 6 ses: tek tek duyulsun */if(KUC[k]&&(V[k]?.length||0)<C[0]){let m=0;for(const q in KUC)for(const z of V[q]||[])if(n-z.t<.5)m++;if(m>=8)return}if(C[4]&&at&&at.id){bk=k+at.id;if(n-(bir.get(bk)??-9)<C[4])return}
 const L=V[k]||(V[k]=[]);/* yer yoksa daha sessiz ya da bitmek üzere olanın yerini alır, yoksa çalmaz */if(L.length>=C[0]){let z=null,zv=1e9;for(const q of L){const w=q.v*(n-q.t>(C[3]||1)?.4:1);if(w<zv){zv=w;z=q}}if(zv>v)return;kes(z,n)}else if(dolu>=(C[2]>.9||!at?18:14)||live>30)return;last[k]=n;if(bk){bir.set(bk,n);if(bir.size>400)bir.clear()}
 const s=ac.createBufferSource(),g=ac.createGain();s.buffer=B[k][R()*B[k].length|0];s.playbackRate.value=rate*(.94+R()*.12);g.gain.value=v*(.88+R()*.24);let e=s;if(d>7){const f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=Math.max(2200,17000*E(-(d-7)/13));e.connect(f);e=f}e.connect(g);if(at&&ac.createStereoPanner){const p=ac.createStereoPanner();p.pan.value=pan;g.connect(p).connect(KUC[k]||k=='rok'?kuc:sav)}else g.connect(at?KUC[k]||k=='rok'?kuc:sav:out);
 const t0=n+Math.min(.22,Math.max(0,d-6)*.012),q={k,s,g,v,t:n};L.push(q);live++;/* kalabalıkta uzun yankı kuyrukları üst üste yığılmasın *//* roketin uzun hışırtısı üst üste binince deniz dalgası gibi duyuluyordu: çıkış vuruşu kalır, hışırtı hemen söner */const sn=k=='rok'?.09:C[3]&&dolu>2?.07:C[3]&&live>4?.16:0,gv=GOV[k]&&(k=='rok'||dolu>2)?GOV[k]/rate:0;if(gv)g.gain.setTargetAtTime(g.gain.value*(dolu>6?.16:.28),t0+gv,.035);if(sn)g.gain.setTargetAtTime(0,t0+C[3],sn);
 if(BUY[k]&&v>.3&&t0+BUY[k]>duT){duT=t0+BUY[k];kuc.gain.cancelScheduledValues(t0);kuc.gain.setTargetAtTime(.62,t0,.015);kuc.gain.setTargetAtTime(1,duT,.08)}
 s.onended=()=>bit(q);s.start(t0);if(sn)s.stop(t0+C[3]+sn*4)}
function bit(q){if(q.c9)return;q.c9=1;const L=V[q.k];if(L){const i=L.indexOf(q);if(i>=0)L.splice(i,1);live=Math.max(0,live-1)}q.g.disconnect()}
/* yerini yeni sese bırakan ses çıt demeden söner */
function kes(q,n){const L=V[q.k],i=L.indexOf(q);if(i>=0)L.splice(i,1);live=Math.max(0,live-1);q.c9=1;q.g.gain.cancelScheduledValues(n);q.g.gain.setTargetAtTime(0,n,.025);try{q.s.stop(n+.15)}catch{}q.s.onended=()=>q.g.disconnect()}
/* komutan konuşurken savaş geriye çekilir */
function konus(a){if(!ac||!sav||kon==a)return;kon=a;sav.gain.setTargetAtTime(a?.5:1,ac.currentTime,a?.05:.25)}
/* sürekli ses: yalnız yangın */
function amb(on){if(!ac)return;const S={ates:0};if(on){for(const w of WR)if(w.t<9&&vz(w.x,w.y))S.ates+=hear(w.x,w.y)[0];for(const f of GF)if(vz(f.x,f.y))S.ates+=hear(f.x,f.y)[0]*(1-f.t/f.d)}
 const M={ates:.1};for(const k in A)A[k].g.gain.setTargetAtTime(M[k]*Math.min(1.5,Math.sqrt(S[k])),ac.currentTime,.18)}
addEventListener('visibilitychange',()=>{if(ac&&ac.state!='closed')document.hidden?ac.suspend():ac.resume()});addEventListener('pointerdown',()=>{if(ac&&ac.state!='running'&&ac.state!='closed'&&!document.hidden)ac.resume()});
return{hp,konus,start,stop(){ac=null;A={};B={}},play,amb,RCP,LPS,SR,get n(){return Object.keys(B).length+Object.keys(A).length},get live(){return live}}})();
const sfx=SES.play;
