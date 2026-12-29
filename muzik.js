/* Kızıl Ova 3B: ülke marşları. Kayıt yok: her parça bir kez çevrimdışı üretilir, sonra döngüyle çalar, oyun sırasında işlemciyi yormaz. */
const MUS=(()=>{
const NT={C:0,'C#':1,Db:1,D:2,Eb:3,E:4,F:5,'F#':6,G:7,'G#':8,Ab:8,A:9,Bb:10,B:11},midi=n=>{const m=/^([A-G][#b]?)(\d)$/.exec(n);return NT[m[1]]+12*(+m[2]+1)},hz=m=>440*2**((m-69)/12);
/* ezgiler: nota ve süre (sekizlik); her ölçü 8 birim. Hepsi bu oyun için yazıldı. */
const SONG={
 /* mehter havası: hicaz makamı, düm tek tek düm tek */
 turk:{bpm:92,P:{
  A:'A4 3 G4 1 A4 2 Bb4 1 A4 1 G4 2 F#4 1 Eb4 1 D4 4 F#4 2 G4 1 A4 1 Bb4 2 A4 1 G4 1 F#4 1 G4 1 F#4 1 Eb4 1 D4 4',
  B:'D5 3 C5 1 Bb4 2 A4 2 Bb4 1 C5 1 Bb4 1 A4 1 G4 4 A4 2 Bb4 1 A4 1 G4 1 F#4 1 G4 2 F#4 1 G4 1 F#4 1 Eb4 1 D4 4',
  C:'D4 2 D4 1 D4 1 A4 4 Bb4 1 A4 1 G4 1 A4 1 F#4 4 G4 2 A4 1 G4 1 F#4 2 Eb4 2 D4 2 Eb4 1 F#4 1 D4 4'},F:'- - A A B B C A'},
 /* bando marşı: si bemol majör */
 atlas:{bpm:116,P:{
  A:'Bb4 2 D5 1 F5 1 Bb5 3 F5 1 G5 2 F5 1 D5 1 F5 4 Eb5 2 D5 1 C5 1 D5 2 Bb4 2 C5 1 D5 1 Eb5 1 C5 1 F5 4',
  D:'Bb4 2 D5 1 F5 1 Bb5 3 F5 1 G5 2 F5 1 D5 1 F5 4 Eb5 2 D5 1 C5 1 D5 2 Bb4 2 C5 2 D5 1 C5 1 Bb4 4',
  B:'D5 4 F5 4 Eb5 3 D5 1 C5 4 C5 4 Eb5 4 D5 3 C5 1 Bb4 4'},
  H:{A:'Bb Bb Eb Bb F Bb F F',D:'Bb Bb Eb Bb F Bb F Bb',B:'Bb Bb Eb F F F F Bb'},F:'- - A D B B A D'},
 /* ağır marş: la minör, erkek korosu */
 demir:{bpm:90,P:{
  A:'A3 4 C4 2 E4 2 D4 3 C4 1 B3 4 C4 2 D4 2 E4 2 F4 2 E4 6 E4 2',
  D:'A4 4 G4 2 F4 2 E4 3 F4 1 G4 4 F4 2 E4 2 D4 2 B3 2 A3 8',
  B:'E4 2 E4 2 A4 4 G4 3 F4 1 E4 4 F4 2 A4 2 G4 2 F4 2 E4 4 G#4 4'},
  H:{A:'Am Am Dm E C Dm E E',D:'F F C G Dm E Am Am',B:'Am Am C C Dm G E E'},F:'- A D B D A D'}};
/* yeni ülkeler. st çalgı düzeni, tr perde, z zurna ya da gayda eklenir */
const DZ={atlas:'- - A A D B B A D',demir:'- A D B D A D',turk:'- - A A B B C A'};
Object.assign(SONG,{
 cin:{st:'atlas',bpm:118,P:{A:'Bb4 2 C5 1 D5 1 F5 3 G5 1 F5 2 D5 2 C5 4 D5 2 F5 1 G5 1 Bb5 3 G5 1 F5 2 D5 2 F5 4',D:'Bb4 2 C5 1 D5 1 F5 3 G5 1 F5 2 D5 2 C5 4 D5 2 C5 2 Bb4 2 G4 2 Bb4 8',B:'G5 4 F5 2 D5 2 F5 3 D5 1 C5 4 D5 2 D5 1 F5 1 G5 4 F5 2 D5 2 C5 4'},H:{A:'Bb Bb Gm F Bb Gm Bb F',D:'Bb Bb Gm F Bb Eb Bb Bb',B:'Gm Bb Bb F Gm Eb Bb F'}},
 kore:{st:'demir',bpm:98,P:{A:'A3 3 C4 1 D4 4 E4 3 D4 1 C4 4 D4 2 E4 2 G4 3 E4 1 D4 8',D:'A4 3 G4 1 E4 4 G4 3 E4 1 D4 4 E4 2 D4 2 C4 2 D4 2 A3 8',B:'C5 4 A4 4 G4 3 A4 1 E4 4 G4 2 A4 2 G4 2 E4 2 D4 4 E4 4'},H:{A:'Am Dm Em Am Dm C Dm Dm',D:'Am Em C Dm Em Dm Am Am',B:'F Am C Am C G Dm E'}},
 alman:{st:'atlas',tr:-3,bpm:112,P:{A:'F4 2 Bb4 2 D5 2 Bb4 2 F5 3 Eb5 1 D5 4 C5 2 D5 1 Eb5 1 F5 2 Eb5 2 D5 2 C5 2 F4 4',D:'F4 2 Bb4 2 D5 2 Bb4 2 F5 3 Eb5 1 D5 4 C5 2 Eb5 2 A4 2 C5 2 Bb4 8',B:'G5 3 F5 1 Eb5 4 F5 3 Eb5 1 D5 4 C5 2 D5 2 Eb5 2 C5 2 F5 8'},H:{A:'Bb Bb F Bb F F Bb F',D:'Bb Bb F Bb F F Bb Bb',B:'Eb Eb Bb Bb F F F F'}},
 ingiliz:{st:'atlas',tr:2,z:1,bpm:106,P:{A:'Bb4 3 C5 1 D5 2 F5 2 G5 1 F5 1 D5 2 F5 4 G5 3 F5 1 D5 2 C5 2 Bb4 2 D5 2 C5 4',D:'Bb4 3 C5 1 D5 2 F5 2 G5 1 F5 1 D5 2 F5 4 G5 2 F5 1 D5 1 C5 2 D5 2 Bb4 8',B:'F5 2 Bb5 2 Bb5 3 G5 1 F5 2 D5 2 F5 4 F5 2 G5 2 Bb5 2 G5 2 F5 2 D5 2 C5 4'},H:{A:'Bb Bb Bb Bb Eb Bb Bb F',D:'Bb Bb Bb Bb Eb F Bb Bb',B:'Bb Eb Bb Bb Bb Eb Bb F'}},
 fransiz:{st:'atlas',tr:3,bpm:122,P:{A:'F4 1 F4 1 Bb4 2 D5 2 F5 2 Eb5 1 D5 1 C5 2 D5 4 G5 2 F5 1 Eb5 1 D5 2 Eb5 1 D5 1 C5 4 F4 4',D:'F4 1 F4 1 Bb4 2 D5 2 F5 2 Eb5 1 D5 1 C5 2 D5 4 C5 1 D5 1 Eb5 2 D5 2 C5 2 Bb4 8',B:'Bb4 4 Db5 4 C5 3 Bb4 1 F4 4 Eb5 4 Db5 2 C5 2 F5 8'},H:{A:'Bb Bb F Bb Eb Bb F F',D:'Bb Bb F Bb F F Bb Bb',B:'Bbm Bbm F F Ebm Bbm F F'}},
 pakistan:{st:'atlas',z:1,bpm:102,P:{A:'Bb4 2 D5 2 F5 3 G5 1 Ab5 2 G5 1 F5 1 D5 4 Eb5 2 F5 1 Eb5 1 D5 2 C5 2 D5 4 Bb4 4',D:'Bb4 2 D5 2 F5 3 G5 1 Ab5 2 G5 1 F5 1 D5 4 C5 2 D5 1 C5 1 Ab4 2 C5 2 Bb4 8',B:'F5 4 G5 2 Ab5 2 Bb5 4 Ab5 2 G5 2 F5 3 G5 1 F5 2 Eb5 2 D5 4 F5 4'},H:{A:'Bb Bb Ab Bb Eb F Bb Bb',D:'Bb Bb Ab Bb F Ab Bb Bb',B:'Bb Eb Bb Eb Bb Eb Bb Bb'}},
 azer:{st:'turk',bpm:106,P:{A:'D5 2 C5 1 Bb4 1 A4 2 Bb4 1 A4 1 G4 2 A4 1 G4 1 F4 4 G4 2 A4 1 Bb4 1 A4 1 G4 1 F4 2 Eb4 1 F4 1 G4 1 Eb4 1 D4 4',B:'A4 3 Bb4 1 C5 2 D5 2 C5 1 Bb4 1 A4 1 Bb4 1 A4 4 G4 2 A4 1 G4 1 F4 2 G4 2 F4 1 G4 1 F4 1 Eb4 1 D4 4',C:'D4 2 F4 1 G4 1 A4 4 C5 1 Bb4 1 A4 1 G4 1 A4 4 Bb4 2 A4 1 G4 1 F4 2 G4 2 F4 2 Eb4 2 D4 4'}}});
for(const k in SONG)SONG[k].F=SONG[k].F||DZ[SONG[k].st];
const CH=c=>{const m=c.endsWith('m'),r=NT[m?c.slice(0,-1):c]+48;return[r,r+(m?3:4),r+7]};
async function render(id){const S=SONG[id],bar=240/S.bpm,F=S.F.split(' ');let out=null,sr=0,at=0,bars=0;for(const p of F)bars+=p=='-'?1:4;const L=bars*bar,seen={},mem={};
 /* bölüm bölüm üretilir: kısa parçalar çok daha çabuk biter, aynı bölüm ikinci kez üretilmez */
 for(let i=0;i<F.length;i++){const p=F[i];seen[p]=(seen[p]||0)+1;const key=p+Math.min(2,seen[p]),b=mem[key]||(mem[key]=await piece(id,p,seen[p]));if(!out){sr=b.sampleRate;out=new Float32Array(Math.round(L*sr))}const d=b.getChannelData(0),o=Math.round(at*sr);for(let j=0;j<d.length;j++)out[(o+j)%out.length]+=d[j];at+=(p=='-'?1:4)*bar}
 let pk=0;for(const v of out)pk=Math.max(pk,Math.abs(v));for(let i=0;i<out.length;i++)out[i]*=.9/pk;const b=new AudioBuffer({length:out.length,numberOfChannels:1,sampleRate:sr});b.copyToChannel(out,0);return{b,L:out.length/sr}}
async function piece(id0,p0,rep){const S=SONG[id0],id=S.st||id0,TR=S.tr||0,u=30/S.bpm,bar=8*u,sec=[p0],L=(p0=='-'?1:4)*bar,tail=1.4;
 const OC=window.OfflineAudioContext||window.webkitOfflineAudioContext;let c;for(const r of[22050,44100])try{c=new OC(1,Math.ceil((L+tail)*r),r);break}catch{}
 const G_=(v,to)=>{const g=c.createGain();g.gain.value=v;g.connect(to);return g},FL_=(t,f,q,to)=>{const b=c.createBiquadFilter();b.type=t;b.frequency.value=f;b.Q.value=q;b.connect(to);return b};
 const cp=c.createDynamicsCompressor();cp.threshold.value=-16;cp.ratio.value=5;cp.connect(c.destination);const out=G_(.8,cp);
 /* salon yankısı */
 const ir=c.createBuffer(1,c.sampleRate*1.3|0,c.sampleRate),q=ir.getChannelData(0);let sd=7;const rn=()=>{sd=sd*16807%2147483647;return sd/1073741823.5-1};for(let i=0;i<q.length;i++)q[i]=rn()*Math.exp(-i/q.length*6);const cv=c.createConvolver();cv.buffer=ir;const wet=G_(1,cv);cv.connect(G_(.3,out));
 const bus=(v,w)=>{const g=G_(v,out);g.connect(G_(w,wet));return g};
 const nz=c.createBuffer(1,c.sampleRate,c.sampleRate),nd=nz.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=rn();
 const env=(to,t,d,v,a,r)=>{const g=c.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.setValueAtTime(v,Math.max(t+a,t+d-r));g.gain.linearRampToValueAtTime(0,t+d+.02);g.connect(to);return g};
 const osc=(ty,f,to,t,d,dt=0,vib=0,from)=>{const o=c.createOscillator();o.type=ty;if(from){o.frequency.setValueAtTime(from,t);o.frequency.exponentialRampToValueAtTime(f,t+.05)}else o.frequency.setValueAtTime(f,t);o.detune.value=dt;if(vib){const l=c.createOscillator(),g=c.createGain();l.frequency.value=5.7;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vib,t+Math.min(d,.35));l.connect(g).connect(o.detune);l.start(t);l.stop(t+d+.03)}o.connect(to);o.start(t);o.stop(t+d+.03)};
 const noise=(to,t,d,v,ty,f,Q=.8)=>{const s=c.createBufferSource(),b=c.createBiquadFilter(),g=c.createGain();s.buffer=nz;b.type=ty;b.frequency.value=f;b.Q.value=Q;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(b).connect(g).connect(to);s.start(t,(t*7.3)%.5);s.stop(t+d)};
 const drum=(to,t,f,d,v)=>{const o=c.createOscillator(),g=c.createGain();o.frequency.setValueAtTime(f*2.1,t);o.frequency.exponentialRampToValueAtTime(f,t+.06);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(to);o.start(t);o.stop(t+d);noise(to,t,.04,v*.35,'lowpass',900)};
 const dr=bus(.9,.35);
 /* çalgılar */
 const zF=FL_('peaking',1500,1.6,FL_('lowpass',5200,.7,bus(.2,.5)));zF.gain.value=11;const zH=FL_('highpass',420,.7,zF);
 const zurna=(m,t,d,pv,v=1)=>{const g=env(zH,t,d,.42*v,.018,.03),o=hz(m);osc('sawtooth',o,g,t,d,0,d>.5?26:0,pv);osc('square',o,g,t,d,7,d>.5?26:0,pv)};
 const bF=FL_('lowpass',2300,.8,bus(.2,.5)),brass=(m,t,d,v=1)=>{const g=env(bF,t,d*.92,.5*v,.03,.05);for(const x of[-6,6])osc('sawtooth',hz(m),g,t,d,x,d>.6?9:0)};
 const tF=FL_('lowpass',520,.8,bus(.42,.2)),tuba=(m,t,d,v=1)=>{const g=env(tF,t,d,.7*v,.02,.06);osc('sawtooth',hz(m),g,t,d);osc('triangle',hz(m),g,t,d)};
 const kO=bus(.62,.9),kI=c.createGain();for(const[f,Q,v]of[[420,3.2,1],[820,4.5,.75],[2500,6,.16]])kI.connect(FL_('bandpass',f,Q,G_(v,kO)));const koro=(m,t,d,v=1)=>{const g=env(kI,t,d,.34*v,.07,.09);for(const x of[-13,-4,5,12])osc('sawtooth',hz(m),g,t,d,x,13)};
 const pic=(m,t,d)=>{const g=env(bus(.055,.5),t,d*.8,1,.02,.03);osc('triangle',hz(m),g,t,d,0,12)};
 /* parça */
 let b=rep-1;for(const p of sec){const n=p=='-'?1:4,t0=0;
  for(let k=0;k<n;k++){const t=t0+k*bar,U=i=>t+i*u;
   if(id=='turk'){drum(dr,U(0),52,.55,1);drum(dr,U(4),58,.42,.8);if(k==n-1)drum(dr,U(7),58,.3,.55);for(const[i,v]of[[2,.5],[3,.42],[6,.55],[7,.3]])drum(dr,U(i),210,.12,v);for(const i of[2.5,6.5])drum(dr,U(i),235,.08,.22);for(const i of[0,4])noise(dr,U(i),.8,.13,'highpass',5200);noise(dr,U(6),.16,.08,'highpass',6500);
    tuba(38,U(0),bar*.97,.42);tuba(45,U(0),bar*.97,.25)}
   else if(id=='atlas'){for(const i of[0,2,4,6])drum(dr,U(i),62,.24,i%4?.55:.85);for(const i of[1,3,5,7])noise(dr,U(i),.1,.24,'bandpass',2600);for(const i of[1.5,3.5,5.5])noise(dr,U(i),.06,.12,'bandpass',2600);const roll=p=='-'||k==n-1;if(roll)for(let i=6;i<8;i+=.25)noise(dr,U(i),.07,.12+(i-6)*.09,'bandpass',2800);if(!k)noise(dr,U(0),1.1,.22,'highpass',5000)}
   else{drum(dr,U(0),48,.8,1);drum(dr,U(4),48,.6,.8);for(const i of[2,6])noise(dr,U(i),.16,.2,'bandpass',1700);for(const i of[3,3.5,7,7.33,7.66])noise(dr,U(i),.08,.1,'bandpass',1900);if(!k)noise(dr,U(0),1.5,.24,'highpass',4200);if(p=='-')for(let i=0;i<8;i++)drum(dr,U(i),64,.3,.25+i*.08)}
  }
  if(p=='-'){if(id=='turk'&&b==1)for(const[m,i,d]of[[62,0,2],[62,2,1],[62,3,1],[69,4,4]])brass(m,t0+i*u,d*u,.8);if(id=='atlas'&&b==1)for(const[m,i,d]of[[65,0,1],[65,1,1],[70,2,2],[74,4,1],[70,5,1],[77,6,2]])brass(m+TR,t0+i*u,d*u,.8);b++;continue}
  const h=S.H&&S.H[p].split(' ');if(h)h.forEach((x,i)=>{const t=t0+i*4*u,C=CH(x).map(v=>v+TR),r=C[0]-12;if(S.z)zurna(58+TR-12,t,u*3.95,0,.22);if(id=='atlas'){tuba(r,t,u*1.4);tuba(r+7-(r+7>45?12:0),t+2*u,u*1.4,.8);for(const j of[1,3])for(const m of C)brass(m+12,t+j*u,u*.55,.2)}else{tuba(r-(r>40?12:0),t,u*3.9,.9);for(const m of C)koro(m,t,u*3.95,.42);tuba(r,t+2*u,u*1.4,.5)}});
  const N=S.P[p].split(' ');let t=t0,pv=0;for(let i=0;i<N.length;i+=2){const m=midi(N[i])+TR,d=N[i+1]*u;
   if(id=='turk'){if(p=='C'){koro(m-12,t,d,1.25);brass(m,t,d,.42);zurna(m+12,t,d,pv,.4)}else{if(d>=3*u){zurna(m+13,t,.07,0,.7);zurna(m+12,t+.07,d-.07,0)}else zurna(m+12,t,d*.97,pv);zurna(m,t,d*.97,pv,.55);if(rep>1)koro(m-12,t,d,.8)}pv=N[i+1]<2?hz(m+(p=='C'?12:12)):0}
   else if(id=='atlas'){if(S.z)zurna(m,t,d*.98,0,.75);brass(m,t,d,S.z?.6:1);brass(m-12,t,d,.45);if(rep>1&&p!='B')pic(m+12,t,d);if(p=='B')brass(m-(rep>1?4:12),t,d,.3)}
   else{koro(m,t,d*.98,1.35);koro(m-12,t,d*.98,1);if(rep>1||p=='B')brass(m,t,d*.95,.5)}
   t+=d}
  b+=4}
 return new Promise((ok,no)=>{c.oncomplete=e=>ok(e.renderedBuffer);const p=c.startRendering();if(p&&p.then)p.then(ok,no)})}
let on=true,cx=null,src=null,gn=null,cur='',want='',buf={},busy='';try{on=localStorage.getItem('ko4-mz')!='0'}catch{}
/* oyuncunun kendi seçtiği marşlar: yalnız bu cihazda durur (IndexedDB), hiçbir yere gönderilmez */
const ken={},el=new Audio();el.loop=true;el.volume=.5;let kal=true;
const db=(m,f)=>new Promise((ok,no)=>{const q=indexedDB.open('ko-mars',1);q.onupgradeneeded=()=>q.result.createObjectStore('m');q.onerror=()=>no(q.error);q.onsuccess=()=>{const d=q.result,t=d.transaction('m',m),v=f(t.objectStore('m'));t.oncomplete=()=>{d.close();ok(v)};t.onabort=t.onerror=()=>{d.close();no(t.error)}}});
let hzr=(async()=>{try{await db('readonly',s=>{s.openCursor().onsuccess=e=>{const c=e.target.result;if(c){ken[c.key]=c.value;c.continue()}}})}catch{}hzr=null})();
const adr=k=>k.u||(k.u=URL.createObjectURL(new Blob([k.b],{type:k.t||'audio/mpeg'})));
/* dosya sınaması: oynatıcı açamazsa çözücü denenir */
const sina=k=>new Promise(ok=>{const a=new Audio(),s=setTimeout(()=>bit(0),8000),bit=v=>{clearTimeout(s);a.oncanplay=a.onerror=null;a.removeAttribute('src');ok(v)};a.oncanplay=()=>bit(1);a.onerror=()=>bit(0);a.src=adr(k)});
const coz=async k=>k.cz||(k.cz=await cx.decodeAudioData(k.b.slice(0)));
async function sec(id,f){const k={n:f.name,t:f.type,b:await f.arrayBuffer()};if(!await sina(k)){try{ac0();await coz(k)}catch{return 0}k.d=1}if(ken[id]?.u)URL.revokeObjectURL(ken[id].u);ken[id]=k;kal=true;try{await db('readwrite',s=>s.put({n:k.n,t:k.t,b:k.b,d:k.d},id))}catch{kal=false}halt();if(!on)toggle(id);else play(id);return kal?2:1}
async function sil(id){const k=ken[id];delete ken[id];halt();if(k?.u)URL.revokeObjectURL(k.u);play(id);try{await db('readwrite',s=>s.delete(id))}catch{}}
const ac0=()=>{if(!cx)cx=new(window.AudioContext||window.webkitAudioContext)()};
function bagla(b,son,v){src=cx.createBufferSource();gn=cx.createGain();src.buffer=b;src.loop=true;src.loopStart=0;src.loopEnd=son;gn.gain.setValueAtTime(0,cx.currentTime);gn.gain.linearRampToValueAtTime(v,cx.currentTime+.6);src.connect(gn).connect(cx.destination);src.start()}
function halt(){el.pause();if(src){const s=src,g=gn,t=cx.currentTime;g.gain.setTargetAtTime(0,t,.12);s.stop(t+.7);src=null}cur=''}
async function play(id){if(hzr){want='';await hzr}const k=ken[id];if(k){const c='*'+id;want=c;if(!on||cur==c&&(k.d||!el.paused))return;halt();cur=c;if(k.d){try{ac0();cx.resume().catch(()=>{});const b=await coz(k);if(want==c&&on&&!src)bagla(b,b.duration,.5)}catch{}return}if(el.src!=adr(k))el.src=adr(k);el.currentTime=0;el.play().catch(()=>{if(cur==c)cur=''});return}
 if(id=='bozkir'||id=='golge')id='turk';want=id;if(!on||!SONG[id])return;if(!cx)try{cx=new(window.AudioContext||window.webkitAudioContext)()}catch{return}if(cx.state!='running')cx.resume().catch(()=>{});if(cur==id||busy==id)return;
 if(!buf[id]){busy=id;try{const q=await render(id);buf={[id]:q}}catch(e){console.warn('müzik',e)}if(busy==id)busy='';if(!buf[id])return}
 if(want!=id||!on)return;halt();bagla(buf[id].b,buf[id].L,.3);cur=id}
addEventListener('visibilitychange',()=>{if(cx)document.hidden?cx.suspend():on&&cx.resume();if(cur[0]=='*'&&!ken[cur.slice(1)]?.d)document.hidden?el.pause():on&&el.play().catch(()=>{})});
function toggle(id){on=!on;try{localStorage.setItem('ko4-mz',on?'1':'0')}catch{}on?play(id):halt()}
return{play,render,sec,sil,ad:id=>ken[id]?.n,get on(){return on},get cur(){return cur},toggle}})();
