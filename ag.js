/* Son Karargâh: arkadaşınla oyna. Savaşı kuran cihaz (ev sahibi) yürütür; misafir aynı savaşı kendi gözünden oynar:
   kendisi 0 numaradır, birlikleri akıcı yürüsün diye benzetimi de çalıştırır, ama can, para, ölüm, üretim ve yerler ev sahibinden gelir. */
/* oda sunucusunun adresi (sunucu/): boşsa yalnız aynı ağda oynanır */
const SUNUCU='https://3b-generals.bozok8284.workers.dev';
const AGB=(()=>{
const NAT=()=>window.agN?(o,v)=>agN(o,v||''):window.AGN?(o,v)=>AGN.ag(o,v||''):null,yer=(o,v)=>{const f=NAT();if(f)f(o,v)},/* kan: konuşulan yol, 'yer' aynı ağ ya da 'net' oda sunucusu */nat=(o,v)=>{if(o=='yaz'||o=='kes')return kan=='net'?net(o,v):yer(o,v);if(o=='kapat')net(o);yer(o,v)},CIH=()=>window.AGN?'Telefon':'Bilgisayar';
const yaz_=m=>nat('yaz',JSON.stringify(m)),sw=o=>o===0?1:o===1?0:o,say=(v,a=-1e6,b=1e6)=>typeof v=='number'&&isFinite(v)?clamp(v,a,b):0;
/* lob: savaş kurma ekranı açık; bag: karşı taraf hazır; rol: 'ev' ya da 'mis' */
let lob=0,rol='',bag=false,adr='',ark='',yed=null,bul=[],durum='',ekrn='',araT=0,sonG=0;
/* ---------- internet: e-postayla oturum ---------- */
/* cihaz numarası: yasaklanan oyuncu başka adresle dönmesin diye sunucuya gider. Telefonda ve PC'de uygulama verir, tarayıcıda rastgele üretilip saklanır */
let CI='';const cih=()=>{if(CI)return CI;try{CI=window.AGN&&AGN.kimlik?AGN.kimlik():window.__cih||''}catch{}if(CI)return CI;try{CI=localStorage.getItem('ko9-c')||(/(?:^|; )ko9c=([\w-]+)/.exec(document.cookie)||[])[1]||''}catch{}if(!/^[\w-]{16,80}$/.test(CI))CI=[...crypto.getRandomValues(new Uint8Array(24))].map(b=>(b%36).toString(36)).join('');try{localStorage.setItem('ko9-c',CI);document.cookie='ko9c='+CI+';max-age=31536000;path=/;samesite=strict'}catch{}return CI};
let OT=null;try{OT=JSON.parse(localStorage.getItem('ko9-ot'))}catch{}
const otYaz=o=>{OT=o;try{o?localStorage.setItem('ko9-ot',JSON.stringify(o)):localStorage.removeItem('ko9-ot')}catch{}},
 sor=async(y,q)=>{const c=new AbortController(),z=setTimeout(()=>c.abort(),15e3);try{q={...q,c:cih()};return await(await fetch(SUN().replace(/\/+$/,'')+y,{method:'POST',body:JSON.stringify(q),signal:c.signal})).json()}catch{return{hata:'İnternete ulaşılamadı, bağlantını kontrol et'}}finally{clearTimeout(z)}};
/* süresi dolan oturum açılışta düşer */try{if(OT&&JSON.parse(atob(OT.t.split('.')[0].replace(/-/g,'+').replace(/_/g,'/'))).s<Date.now())otYaz(null)}catch{otYaz(null)}
/* son: oturum açılınca gidilecek ekran, yan: aynı ağda oturumsuz devam, ilk: oyun açılışı */
let BK=null,bkT=0;try{BK=JSON.parse(localStorage.getItem('ko9-bk'))}catch{}
const bkYaz=o=>{BK=o;try{o?localStorage.setItem('ko9-bk',JSON.stringify(o)):localStorage.removeItem('ko9-bk')}catch{}};
/* oyunun sahibi onaylayana dek beklenir, onay gelince kendiliğinden açılır */
/* Üssüm modu oturumu kendi ekranından açar: geri denince oraya dönülür */let GER=null;const geriG=()=>{const f=GER;GER=null;f?f():ekran()};
function onayBek(son,ilk,yan){ekrn='onay';const no=++otN,e=BK.e,bak=async el=>{clearTimeout(bkT);if(no!=otN||ekrn!='onay')return;if(el)hata('Bakılıyor');const c=await sor('/durum',{b:BK.b});if(no!=otN||ekrn!='onay')return;if(c.t){bkYaz(null);otYaz({e,t:c.t});return son()}if(c.son){bkYaz(null);return oturum(son,c.son,yan,ilk)}if(el)hata(c.hata||'Henüz onaylanmadı');bkT=setTimeout(bak,15e3)};
 kutu_('Onay bekleniyor',`<p>${esc(e)} kaydedildi. Oyunun sahibi onaylayınca burası kendiliğinden açılır, bu arada tek başına oynayabilirsin.</p><button class="big" id="ot4">Şimdi bak</button>${yan?'<button id="ot2">Aynı Wi-Fi\'dayız, oturumsuz devam et</button>':''}<button id="ot5">Başka e-posta yaz</button><button id="ot3">${ilk?'Tek başıma oyna':'Geri'}</button>`);
 bas('ot4',()=>bak(1));bas('ot5',()=>{otN++;bkYaz(null);oturum(son,'',yan,ilk)});bas('ot2',()=>{otN++;clearTimeout(bkT);yan()});bas('ot3',()=>{otN++;clearTimeout(bkT);if(ilk){ekrn='';menu()}else geriG()});bak()}
function oturum(son,uy,yan,ilk){if(BK&&!uy)return onayBek(son,ilk,yan);ekrn='oturum';let e='',ist=0;const git=async(y,q,f)=>{if(ist)return;ist=1;const no=++otN;hata('Bekle');const c=await sor(y,q);ist=0;if(no!=otN||ekrn!='oturum')return;c.hata?hata(c.hata):f(c)},
 bir=()=>{kutu_('Oturum aç',`<p>${ilk?'Hoş geldin komutan. Oynamak için kayıt ol: e-postanı yaz':GER?'Üssünü hesabına kaydetmek için e-postanı yaz':'İnternetten oynamak için e-postanı yaz'}, sana 6 haneli giriş kodu gelsin.</p><label for="ote">E-posta</label><div class="iki"><input id="ote" type="email" inputmode="email" autocomplete="email" autocapitalize="none" maxlength="120"><button id="ot1">Kod gönder</button></div>${yan?'<button id="ot2">Aynı Wi-Fi\'dayız, oturumsuz devam et</button>':''}${ilk?'':'<button id="ag0">Geri</button>'}`);$('ote').value=e;$('ote').onkeydown=q=>{if(q.key=='Enter')$('ot1').click()};bas('ot1',()=>{e=$('ote').value.trim();git('/giris',{e},iki)});bas('ot2',()=>{otN++;yan()});bas('ag0',()=>{otN++;geriG()})},
 iki=()=>{kutu_('Kodu yaz',`<p>${esc(e)} adresine kod gönderildi. Birkaç dakikada gelmezse istenmeyen posta klasörüne bak.</p><label for="otk">6 haneli kod</label><div class="iki"><input id="otk" inputmode="numeric" autocomplete="one-time-code" maxlength="7"><button id="ot1">Oturum aç</button></div><button id="ag0">Geri</button>`);$('otk').onkeydown=q=>{if(q.key=='Enter')$('ot1').click()};bas('ot1',()=>git('/dogrula',{e,k:$('otk').value.replace(/\s/g,'')},c=>{if(c.t){otYaz({e,t:c.t});son()}else{bkYaz({e,b:c.b});onayBek(son,ilk,yan)}}));bas('ag0',()=>{otN++;bir()})};
 bir();if(uy)hata(uy)}
let otN=0;
/* ---------- internet: oda kodu ---------- */
let kan='',W=null,nQ=0,kod='',nR='',nT='',nD=0,nZ=0;const SUN=()=>window.__sunucu||SUNUCU;
function net(o,v){if(o=='yaz'){if(W&&W.readyState==1)W.send(v)}else if(o=='kes'){if(nR=='ev'){if(W&&W.readyState==1)W.send('!kes')}else netKapa()}else netKapa()}
function netKapa(){clearTimeout(nZ);nD=0;nR='';kod='';const w=W;W=null;if(w)try{w.close()}catch{}}
/* bağlantı kopunca 40 saniye boyunca kendiliğinden yeniden dener */
/* aynı odaya dönen aynı anahtarı kullanır, eski bağlantısı düşmemiş olsa da yerine geçer */
let nS={};function netAc(r,k){netKapa();if(!OT)return;nR=r;kod=k;nT=nS[r+k]||(nS[r+k]=[...crypto.getRandomValues(new Uint8Array(12))].map(b=>(b%36).toString(36)).join(''));netBag()}
/* sessizce ölen bağlantıyı tazele */
function netTaze(){const w=W;if(!w)return;w.onmessage=w.onclose=null;try{w.close()}catch{}nD=nD||performance.now();netBag()}
function netBag(){const r=nR;let w;try{w=new WebSocket(SUN().replace(/^http/,'ws').replace(/\/+$/,'')+'/oda?k='+kod+'&r='+r+'&t='+nT,['sk',OT.t,cih()])}catch{return netYok()}W=w;let red=0;const bek=setTimeout(()=>{if(w.readyState==0)w.close()},9000);
 w.onmessage=e=>{if(W!=w)return;const m=e.data;if(m[0]!='!')return gel('net','mesaj',m);nD=0;if(m=='!hazir'){if(lob)savas()}else if(m=='!bagli')gel('net','bagli','');else if(m=='!koptu')gel('net','koptu','');else{red=1;if(m=='!oturum'){otYaz(null);netKapa();if(r=='mis'){rol='';kan='';return oturum(katil,'Oturumun kapanmış, yeniden aç')}if(lob)savas();return}if(m=='!dolu'&&r=='ev')return netAc('ev',yeniKod());netKapa();gel('net',m=='!atildi'?'koptu':'hata',m=='!dolu'?'Bu odada başka bir oyuncu var':'Bu kodla açık oda yok, kodu kontrol et')}};
 w.onclose=()=>{clearTimeout(bek);if(W!=w||red)return;if(!nD)nD=performance.now();if(performance.now()-nD>4e4)return netYok();nZ=setTimeout(netBag,1500)}}
function netYok(){const r=nR,b=kan=='net'&&bag;netKapa();if(r=='mis')gel('net',b||oyunda()?'koptu':'hata','İnternetten bağlanılamadı');else{if(b)gel('net','koptu','');if(lob)savas()}}
const yeniKod=()=>String(1e5+crypto.getRandomValues(new Uint32Array(1))[0]%9e5);
/* ---------- ortak ---------- */
/* eşitlenen alanlar; dizi ve nesne olanlar yazı olarak karşılaştırılır */
const AL_=['k','o','hp','ord','tg','kl','car','dl','pi','am','ld','hb','sl','gd','tn','yc','job','jl','hold','gn','pr','q','qp','rx','ry','rep','g','cs'],NS=new Set(['ord','gd','yc','jl','q','g']),y2=v=>Math.round(v*100)/100;
const deg=(e,f)=>{const v=e[f];if(f=='hp')return Math.ceil(v);if(f=='pr')return v==null?null:v>=1?1:Math.floor(v*50)/50;if(f=='qp'||f=='rx'||f=='ry')return v==null?null:Math.round(v*20)/20;
 if(NS.has(f)){if(!v||Array.isArray(v)&&!v.length&&f!='q'&&f!='g')return null;if(f=='ord')return JSON.stringify([v.id||0,y2(v.x||0),y2(v.y||0),v.fx==null?null:y2(v.fx),v.fy==null?null:y2(v.fy),v.m||0,v.en||0,v.bin||0,v.gz||0,v.z||0,v.at||0,v.kv?v.kv.k:0,v.kv?v.kv.l:0]);if(f=='gd')return JSON.stringify(v.map(y2));if(f=='g')return JSON.stringify(v.map(q=>q.k));return JSON.stringify(v)}return v===undefined?null:v};
const temiz=e=>{const q={};for(const k in e)if(k[0]!='_'&&k!='seen')q[k]=e[k];return q};
const OF=['inc','rt','rk','xp','pts','sc','up','kill','lost','lb','out'],oyn=p=>{const q={pw:p.pw};for(const f of OF)if(p[f]!=null)q[f]=p[f];return q};
/* ---------- ev sahibi ---------- */
let kay=new Map,sq=0,ack=0,son_=0,bnd='',mad=[],vur=new WeakSet,sus=0;
function tam(){kay=new Map;sq=ack=0;vur=new WeakSet;mad=G.piles.map(p=>p.a);bnd='';for(const e of G.e)kaydet(e);for(const s of G.strikes)vur.add(s);
 yaz_({c:'basla',n:N,G:{v:G.v,yer:G.yer,n:N,th:G.th,seed:G.seed,lv:G.lv,t:G.t,hz:G.hz,om:G.om,ys:G.ys,mp:1,map:G.map,yl:G.yl,p:G.p,piles:G.piles,dz:G.dz||[],crates:G.crates||[],e:G.e.filter(e=>!e.dead).map(temiz)}})}
const kaydet=e=>{const r={e,v:AL_.map(f=>deg(e,f)),x:0,y:0,a:0,n:0};kay.set(e.id,r);return r};
function gonder(){const t=performance.now();if(t-son_<95||sq-ack>15)return;son_=t;sq++;const P=[],Y=[],D=[],E={},m={c:'d',n:sq,t:y2(G.t)};
 for(const e of G.e){if(e.dead)continue;let r=kay.get(e.id);if(!r){kaydet(e);Y.push(temiz(e));continue}
  if(!isB(e)){const x=Math.round(e.x*100),y=Math.round(e.y*100),a=Math.round(e.a*50);if(x!=r.x||y!=r.y||a!=r.a){r.x=x;r.y=y;r.a=a;r.n=6}else if((e.id+sq)%40==0)r.n=1;if(r.n>0){r.n--;P.push(e.id,x,y,a)}}
  if((e.id^sq)&1)continue;const hep=(e.id>>1)%30==(sq>>1)%30;let L=null;for(let i=0;i<AL_.length;i++){const v=deg(e,AL_[i]);if(v!==r.v[i]||hep&&v!=null&&i>1){r.v[i]=v;(L=L||[]).push(i,v)}}if(L)E[e.id]=L}
 for(const[id,r]of kay)if(I.get(id)!=r.e||r.e.dead){kay.delete(id);D.push([id,r.e.hp<=0?1:0,r.e.gnl||0])}
 if(P.length)m.p=P;if(Y.length)m.y=Y;if(D.length)m.d=D;for(const k in E){m.e=E;break}
 const M=[];G.piles.forEach((p,i)=>{if(p.a!=mad[i])M.push(i,mad[i]=p.a)});if(M.length)m.m=M;
 const S=G.strikes.filter(s=>!vur.has(s));if(S.length){for(const s of S)vur.add(s);m.s=S}
 const c=JSON.stringify((G.crates||[]).map(c=>[y2(c.x),y2(c.y),c.a]));if(c!=bnd){bnd=c;m.r=c}
 m.b=Math.floor(G.p[1].m);if(sq%8==1||sq%2&&G.p[1].pts)m.o=G.p.map(oyn);yaz_(m)}
/* misafirin emirleri; k: kendi birlikleri, b: kendi binası */
const KOM={
 git:(k,x,y,t,f)=>emir(1,k,x,y,I.get(t),f),kur:(k,t,x,y)=>B[t]&&place(1,t,Math.round(say(x)*4)/4,Math.round(say(y)*4)/4),sur:(k,L)=>Array.isArray(L)&&surKur(1,L.slice(0,SURMAX).filter(q=>Array.isArray(q)&&(q[2]=='sur'||q[2]=='kap')).map(q=>[say(q[0])|0,say(q[1])|0,q[2]])),
 kapi:(k,i)=>{const e=bn(i);if(e&&e.k=='sur')kapiYap(e)},uret:(k,t,i)=>UD[G.p[1].f][t]&&train(1,t,bn(i)),aras:(k,t,i)=>UP[t]&&bn(i)?.k==UP[t].from&&bn(i).pr>=1&&research(1,t,bn(i)),vaz:(k,i)=>bn(i)&&abort(bn(i)),iptal:(k,i)=>cancel(1,bn(i)),sat:(k,i)=>bn(i)&&bn(i).k!='ev'&&sat(1,bn(i)),
 bosalt:(k,i)=>{const e=bn(i);if(e&&e.k=='ev')evict(e)},in:(k,i)=>{const v=I.get(i);if(v&&v.o==1&&!isB(v)){inis(v);v.ord=null}},bin:(k,L)=>Array.isArray(L)&&binE(k,L.map(i=>I.get(i)).filter(v=>v&&v.o==1&&!isB(v)&&ud(v).yer)),
 guc:(k,t,x,y)=>(t=='sw'||PW[t])&&usePw(1,t,say(x,0,N),say(y,0,N)),gucAc:(k,t)=>PW[t]&&gucAc(1,t),topla:(k,i,x,y)=>{const e=bn(i);if(e){e.rx=say(x,0,N-.01);e.ry=say(y,0,N-.01)}},
 grup:(k,n)=>{n=say(n,0,9)|0;for(const e of G.e)if(e.o==1&&e.gn==n)e.gn=0;for(const u of k)u.gn=n},mevzi:k=>mevzi(k),yer:(k,x,y)=>yerEmir(k,say(x,0,N-.01),say(y,0,N-.01)),dagil:k=>dagil(k),dur:k=>dur(k),birak:k=>{for(const u of k){u.ord=null;u.tg=0}},bolge:(k,x,y)=>bolge(k.filter(u=>!SV[u.k]&&u.k!='kmk'),say(x,0,N),say(y,0,N))};
const bn=i=>{const e=I.get(i);return e&&isB(e)&&e.o==1&&!e.dead?e:null};
function yap(m){if(!Object.hasOwn(KOM,m.k)||!Array.isArray(m.a)||!Array.isArray(m.s)||G.over||G.p[1].out)return;KS=m.s.filter(i=>{const e=I.get(i);return e&&e.o==1&&!e.dead});if(m.k=='git'){m.a[0]=say(m.a[0],0,N-.01);m.a[1]=say(m.a[1],0,N-.01)}
 const us=KS.map(i=>I.get(i)).filter(e=>!isB(e));try{if(us.length||!/^(git|yer|mevzi|dagil|dur|birak|bolge|grup|bin)$/.test(m.k))KOM[m.k](us,...m.a)}catch(x){console.error(x)}KS=[]}
/* misafir gidince ordusunu bilgisayar sürdürür, dönerse geri alır */
function bota(v){if(!oyunda()||rol!='ev'||G.over||G.p[1].out||!!G.ai[1]==v)return;if(v){G.ai[1]={n:1,atk:G.t+90,hit:null};G.p[1].z=1;tell('Arkadaşın yok, ordusunu bilgisayar yönetiyor',1)}else{G.ai[1]=null;delete G.p[1].z;tell('Arkadaşın geri döndü')}}
const oyunda=()=>live&&G&&!!G.mp;
/* ---------- misafir ---------- */
const gec_=e=>e&&typeof e=='object'&&typeof e.id=='number'&&(B[e.k]||e.k=='oil'||UD[G.p[sw(e.o)]?.f]?.[e.k])&&(e.o==NU||G.p[e.o]);
function ekle(e){e={...(e.b?BNK:BRK),...e};e.o=sw(e.o);if(e.cs!=null)e.cs=sw(e.cs);for(const f of['x','y','hp'])e[f]=say(e[f]);G.e.push(e);I.set(e.id,e);return e}
function girdi(m){const q=m.G;if(!q||!Array.isArray(q.p)||!Array.isArray(q.e)||!HARI[q.th]||!(q.n>=48&&q.n<=400)||q.map.length!=q.n*q.n||!/^[0-9a-v]+$/.test(q.map)||q.p.some(p=>!F[p.f]||!/^#[0-9a-f]{3,8}$/i.test(p.c)))return hata('Savaş açılamadı');const oyunda_=!!MIS&&live&&G.mp&&G.seed==q.seed&&!G.over;
 [q.p[0],q.p[1]]=[q.p[1],q.p[0]];for(const p of q.p)delete p.lv;const L=q.e;setN(q.n);vis.fill(0);G={...q,id:1,e:[],sh:[],strikes:[],ai:[],over:0,mp:1,ex:new Uint8Array(q.n*q.n)};MIS=1;I.clear();for(const e of L)if(gec_(e))ekle(e);
 const ayni=live&&oyunda_;fx=[];sel=[];mode=null;boxM=false;star=false;paused=false;kapa();init();if(!ayni){$('home').click();cam.z=vw&&vw<vh?17:14.4}live=true;ekrn='';sonG=performance.now();$('veil').hidden=true;$('box').className='';if(!ac&&!mute)sndClick();MUS.play(G.p[0].f);panel(1);if(!ayni)tell('Üssünü kur komutan')}
/* bir alanı uygula; kendi benzetimimiz zaten aynı yerdeyse dokunma */
function uyg(e,i,v){const f=AL_[i];if(!f)return 0;if(f=='o'||f=='cs')v=sw(v);
 if(f=='pr'){const o=e.pr;if(v>=1){if(o<1){finishB(e);if(!e.o&&e.k=='sup')tell('Süper silah kuruldu')}e.pr=1}else if(v!=null&&(o>=1||Math.abs(v-o)>.05))e.pr=v;return e.k=='kap'}
 if(f=='qp'){if(v!=null&&Math.abs(v-e.qp)>.09)e.qp=v;return 0}
 if(deg(e,f)===v)return 0;
 if(f=='ord'){if(!v){e.ord=null;return 0}const q=JSON.parse(v),o={x:q[1],y:q[2],bt:0};['id',0,0,'fx','fy','m','en','bin','gz','z','at'].forEach((k,j)=>{if(k&&q[j])o[k]=q[j]});if(o.id){delete o.x;delete o.y}if(q[11])o.kv={k:q[11],l:q[12]};e.ord=o;e.st=0;return 0}
 if(f=='g'){e.g=JSON.parse(v||'[]').map(k=>({k,cd:0}));return 0}
 if(f=='k'){if(!B[v]&&!UD[G.p[e.o]?.f]?.[v])return 0;e.k=v;return 1}
 if(f=='o'&&v!=NU&&!G.p[v])return 0;
 if(f=='cs'){if(!v&&e.cs)tell('Petrol kuyusu senin, düzenli gelir geliyor');else if(e.cs===0)tell('Rakip petrol kuyusunu aldı');e.cap=0}
 e[f]=NS.has(f)?JSON.parse(v||(f=='q'?'[]':'null')):v;if(e[f]===null&&f!='gd')delete e[f];return 0}
function degis(m){sonG=performance.now();let rb=0;const dt=m.t-G.t;G.t=Math.abs(dt)>.4?m.t:G.t+dt*.1;
 for(const e of m.y||[])if(gec_(e)&&!I.has(e.id)){ekle(e);if(isB(e))rb=1;}
 for(const id in m.e||{}){const e=I.get(+id),L=m.e[id];if(e)for(let i=0;i<L.length;i+=2)if(uyg(e,L[i],L[i+1]))rb=1}
 const P=m.p||[];for(let i=0;i<P.length;i+=4){const e=I.get(P[i]);if(!e||isB(e))continue;const x=P[i+1]/100,y=P[i+2]/100,a=P[i+3]/50,d=hyp(x-e.x,y-e.y),h=turn(0,a-e.a,9);if(d>1.3){e.x=e._qx=x;e.y=e._qy=y;e.a=a}else{const k=d>.5?.5:.35;e.x+=(x-e.x)*k;e.y+=(y-e.y)*k;e.a+=h*(Math.abs(h)>.8?.8:.35)}}
 for(const[id,ol,g]of m.d||[]){const e=I.get(id);if(!e)continue;if(ol){oldu(e);if(g&&!al(0,e.o)&&vis[ix(clamp(e.x,0,N-1),clamp(e.y,0,N-1))])fx.push({k:'tx',x:e.x,y:e.y,s:'+'+g,t:0,d:1})}e.dead=1;if(isB(e))reblockSoon=true}
 const M=m.m||[];for(let i=0;i<M.length;i+=2)if(G.piles[M[i]]){G.piles[M[i]].a=M[i+1];if(M[i+1]<=0)rb=1}
 for(const s of m.s||[]){s.o=sw(s.o);if(!G.p[s.o]||!Array.isArray(s.h))continue;G.strikes.push(s);if(s.k=='sw'){if(s.o)tell(al(0,s.o)?'Müttefikin süper silahını ateşledi':'Rakip süper silahını ateşledi',!al(0,s.o));sfx('siren');sfx('dus',{x:s.x,y:s.y},1.4)}else sfx('ucak')}
 if(m.r)G.crates=JSON.parse(m.r).map(([x,y,a])=>({x,y,a}));if(m.b!=null)G.p[0].m=m.b;
 if(m.o)m.o.forEach((q,i)=>{const o=sw(i),p=G.p[o];if(!p)return;if(!o){if(q.rk>p.rk)tell('Rütbe aldın, ★ düğmesinden yeni güç aç');for(const k in q.up||{})if(!p.up[k]&&UP[k]){tell(UP[k].n+' tamamlandı');sfx('ok')}}if(q.out&&!p.out)tell(!o?'Üssün düştü, savaş sürüyor':al(0,o)?'Takım arkadaşın yenildi':F[p.f].n+' yenildi',1);for(const f of OF)if(q[f]!=null&&(f!='sc'||Math.abs(q.sc-p.sc)>1.5))p[f]=q[f];for(const k in q.pw||{})if(PW[k]&&(p.pw[k]==null||Math.abs(p.pw[k]-q.pw[k])>1.5||!q.pw[k]))p.pw[k]=q.pw[k]});
 if(rb)reblock();yaz_({c:'a',n:m.n})}
/* ---------- iletiler ---------- */
const uyari=t=>{if(ekrn)hata(t);else if(lob)uyar(t);else tell(t,1)};
function mesaj(s){let m;try{m=JSON.parse(s)}catch{return}if(!m||typeof m!='object')return;
 if(rol=='ev'){sus=performance.now();if(m.c=='katil'){if(m.v!==SURUM){yaz_({c:'red',t:'İki cihazda da aynı sürüm olmalı. Kuran cihazda '+SURUM+' var'});setTimeout(()=>{nat('kes');if(!bag)kan=''},400);return}bag=true;ark=m.ad=='Telefon'?'Telefon':'Bilgisayar';if(oyunda()&&!G.over){tam();bota(false);return}ulke(m.f);sfx('ok');if(lob)savas();return}
  if(!bag)return;if(m.c=='f'){ulke(m.f);if(lob)savas()}else if(m.c=='a'){ack=Math.max(ack,say(m.n));bota(false)}else if(m.c=='k'&&oyunda())yap(m);return}
 if(rol!='mis')return;if(m.c=='bitti'){netKapa();return gel(kan,'koptu','')}if(m.c=='red'){nat('kapat');kan='';rol='';bag=false;ekran();return hata(String(m.t).slice(0,90))}if(m.c=='lob'){lbl=m;if(ekrn=='bagli')bagliEkr();return}if(m.c=='basla')return girdi(m);if(!MIS)return;
 if(m.c=='d'){if(!G.over)degis(m)}else if(m.c=='mes'){tell(String(m.t).slice(0,90));if(m.s=='para')sfx('para')}else if(m.c=='son'){G.over=m.w==1?1:2;finish()}}
const ulke=f=>{if(OYN.includes(f)&&kad[1].ins)kad[1].f=f};let lbl=null;
window.agGel=(t,v)=>gel('yer',t,v);
function gel(y,t,v){if(t=='mesaj')return y==kan?mesaj(v):0;
 if(rol=='ev'){if(t=='bagli'){if(kan&&kan!=y){const f=y=='net'?net:yer;return f('kes')}kan=y}else if(t=='koptu'){if(kan!=y)return;kan=''}else if(t=='hata'&&y=='yer'&&SUN()){adr='-';if(lob)savas();return}}else if(rol=='mis'&&y!=kan&&t!='bulundu'&&t!='arandi')return;
 if(t=='hazir'){adr=v.split(',').filter(a=>/^[\d.]+$/.test(a)).slice(0,2).join(' ya da ')||'bulunamadı, Wi-Fi açık mı?';if(lob)savas()}
 else if(t=='bulundu'){const[h,a]=v.split('|');if(/^[\d.]+$/.test(h)&&!bul.some(q=>q[0]==h)&&ekrn=='ara'){bul.push([h,a=='Telefon'?a:'Bilgisayar']);araEkr()}}
 else if(t=='arandi'){if(ekrn=='ara'){clearTimeout(araT);araT=setTimeout(()=>ekrn=='ara'&&yer('ara'),1500)}}
 else if(t=='bagli'){if(rol=='mis'){bag=true;sonG=performance.now();yaz_({c:'katil',v:SURUM,ad:CIH(),f:pf});if(!oyunda()){lbl=null;bagliEkr()}}}
 else if(t=='koptu'){/* internette misafir hemen vazgeçmez: karşı taraf geri gelebilir */if(y=='net'&&rol=='mis'&&W&&oyunda())return;const o=bag;bag=false;if(rol=='ev'){if(!o)return;if(oyunda())bota(true);else if(lob){kad[1].f='rast';savas();uyar('Arkadaşın ayrıldı')}}
  else if(rol=='mis'){const y=live&&MIS;rol='';kan='';if(y&&!G.over){birak();ekran();hata('Bağlantı koptu. Savaş sürüyorsa yeniden katılabilirsin')}else if(!y){ekran();hata('Arkadaşın savaşı kapattı')}}}
 else if(t=='hata'){if(lob){ayril();ekran()}else if(ekrn){rol='';katil()}uyari(v)}}
/* ---------- ekranlar ---------- */
const kutu_=(h,b)=>{ekr=()=>{};$('veil').hidden=false;$('box').className='cok';$('box').innerHTML=`<h2>${h}</h2>${b}<p class="uy" hidden></p>`},hata=t=>{const p=$('box').querySelector('.uy');if(p){p.textContent=t;p.hidden=false}else tell(t,1)},bas=(id,f)=>{const b=$(id);if(b)b.onclick=()=>{sfx('tik');f()}};
function birak(){live=false;MIS=0;G.mp=0;sel=[];mode=null}
function ekran(){GER=null;ekrn='ana';if(!NAT()){kutu_('Arkadaşınla oyna','<p>Bu özellik telefon uygulamasında ve bilgisayar oyununda var, tarayıcıda çalışmaz.</p><button class="big" id="ag0">Geri</button>');return bas('ag0',cik)}
 kutu_('Arkadaşınla oyna',`<p>${SUN()?'Biriniz savaşı kurar, öbürü katılır. Aynı Wi-Fi\'da kendiliğinden bulunur, farklı yerdeyseniz oda kodu yeter.':'İki cihaz aynı Wi-Fi ağında olmalı. Birinde savaşı kur, öbüründe katıl.'} Bilgisayar varsa savaşı onda kurmak daha akıcı olur.</p><button class="big" id="ag1">Savaş kur</button><button class="big" id="ag2">Savaşa katıl</button>${SUN()&&OT?`<button id="ag4">Oturumu kapat (${esc(OT.e)})</button>`:''}<button id="ag0">Geri</button>`);bas('ag4',()=>{otYaz(null);AGB.ilk()});bas('ag1',()=>SUN()&&!OT?oturum(kur,'',kur):kur());bas('ag2',katil);bas('ag0',cik)}
const cik=()=>{ekrn='';menu()};
function kur(){ekrn='';rol='ev';bag=false;adr='';yed=JSON.stringify(kad);kad=kad.map((q,i)=>!i?{...q,m:1,p:-1}:i==1?{z:1,f:'rast',c:-1,m:2,p:-1,ins:1}:{...q,z:-1,p:-1,m:3});akt=0;lob=1;kan='';yer('kur',CIH());if(SUN())netAc('ev',yeniKod());savas()}
function kapa(){lob=0;if(yed){kad=JSON.parse(yed);yed=null}}
function ayril(){if(rol=='ev'&&bag&&kan=='net')yaz_({c:'bitti'});if(oyunda())birak();kapa();nat('kapat');kan='';rol='';bag=false;ekrn='';ekran()}
function katil(){ekrn='ara';rol='';bag=false;bul=[];araEkr();yer('ara')}
function araEkr(){const e=$('agi'),v=e?e.value:'',o=document.activeElement==e;kutu_('Savaşa katıl',`<p>${bul.length?'Katılacağın cihaza dokun':SUN()?'Aynı Wi-Fi\'daki savaş burada kendiliğinden çıkar':'Savaş aranıyor. Öbür cihazda Savaş kur düğmesine basın'}</p>${bul.map((q,i)=>`<button class="big" data-ag="${i}">${q[1]} (${q[0]})</button>`).join('')}<label for="agi">${SUN()?'Farklı yerdeyseniz 6 haneli oda kodunu yaz':'Listede çıkmıyorsa adresini yaz'}</label><div class="iki"><input id="agi" inputmode="decimal" autocomplete="off" placeholder="${SUN()?'Oda kodu':'192.168.1.20'}" maxlength="15"><button id="ag3">Bağlan</button></div><button id="ag0">Geri</button>`);
 const i=$('agi');i.value=v;if(o)i.focus();for(const b of $('box').querySelectorAll('[data-ag]'))b.onclick=()=>gir(bul[+b.dataset.ag][0]);bas('ag3',()=>gir($('agi').value.replace(/,/g,'.')));bas('ag0',()=>{nat('kapat');ekran()})}
function gir(a){a=a.replace(/\s/g,'');const o=/^\d{6}$/.test(a);if(o&&!SUN())return hata('Adres 192.168.1.20 gibi olmalı');if(o&&!OT)return oturum(()=>gir(a));clearTimeout(araT);sfx('tik');rol='mis';kan=o?'net':'yer';ekrn='gir';kutu_('Bağlanıyor',`<p>${o?esc(a)+' kodlu odaya':esc(a)+' adresine'} bağlanılıyor</p><button id="ag0">Vazgeç</button>`);bas('ag0',ayril);if(o)netAc('mis',a);else yer('gir',a)}
function bagliEkr(){ekrn='bagli';const l=lbl||{};kutu_('Bağlandın',`<p>${l.h?`Harita: ${esc(String(l.h).slice(0,60))}. ${l.t?'Arkadaşınla aynı takımdasın':'Arkadaşına karşı oynuyorsun'}${l.r>0?', '+(l.r|0)+' bilgisayar ordusu var':''}. `:''}Arkadaşın savaşı başlatınca oyun açılır. Ülkeni seç:</p><div class="ulk">${OYN.map(f=>`<button data-u="${f}" class="${f==pf?'on':''}" aria-pressed="${f==pf}"><img class="flg" src="${FLG[f]}" alt=""><span>${F[f].n}</span></button>`).join('')}</div><button id="ag0">Ayrıl</button>`);
 for(const b of $('box').querySelectorAll('[data-u]'))b.onclick=()=>{sfx('tik');pf=kad[0].f=b.dataset.u;kadYaz();yaz_({c:'f',f:pf});MUS.play(pf);bagliEkr()};bas('ag0',ayril)}
return{/* iki oyuncu eşit başlar, değiştirilemez */PARA:50000,sor,get cih(){return cih()},get ot(){return OT},get bek(){return BK},cikar(){otYaz(null)},hesap(son,geri){GER=geri;oturum(()=>{GER=null;ekrn='';son()},'',null,0)},get lob(){return lob},get bagli(){return bag},ekran,ayril,
 /* oyun açılınca, oturum yoksa: kayıt olmadan menüye geçilmez */ilk(){if(NAT()&&SUN()&&!OT)oturum(()=>{ekrn='';menu();tell('Oturum açıldı')},'',null,1)},
 /* kurma ekranının üst satırı ve misafire giden özet */
 ust:()=>`<h2>Arkadaşınla savaş</h2><span>${bag?`<b>${ark} bağlandı</b>, savaşı başlatabilirsin`:adr||W&&W.readyState==1?`${W&&W.readyState==1?`Oda kodu <b class="kod">${kod}</b>`:'Arkadaşın bekleniyor'}${/^\d/.test(adr)?`. Aynı Wi-Fi'daysanız kendiliğinden bulunur (${adr})`:''}`:'Bağlantı hazırlanıyor'}</span>`,
 lobi(){if(lob&&bag)yaz_({c:'lob',h:(HARI[theme]?HARI[theme].n:'Rastgele')+', '+BOY.find(b=>b[0]==msz)?.[1],t:kad[0].m&&kad[0].m==kad[1].m?1:0,r:acik().length-2})},
 basla(){if(!lob)return;kapa();sus=performance.now();tam()},
 /* misafirin emri ev sahibine gider */
 emr(k,...a){if(MIS&&rol=='mis')yaz_({c:'k',k,a,s:sel});return true},
 mes(o,t,s){if(o==1&&oyunda()&&rol=='ev'&&bag)yaz_({c:'mes',t,s})},
 tik(){if(rol!='ev'||!oyunda()||G.over)return;if(bag&&performance.now()-sus>45e3)bota(true);if(bag)gonder()},
 bekle:()=>!!MIS&&!G.over&&performance.now()-sonG>1500,
 /* kazanan: ayakta kalanların hepsi aynı takımdaysa onlar; iki oyuncu da düştüyse savaş biter */
 bitis(){const L=ALLP().filter(o=>!G.p[o].out);if(L.length&&L.every(o=>al(o,L[0])))G.over=al(0,L[0])?1:2;else if(G.p[0].out&&G.p[1].out||!L.length)G.over=2;else return false;if(bag)yaz_({c:'son',w:L.length&&al(1,L[0])&&L.every(o=>al(o,L[0]))?1:2});finish();return true},
 son(){const p=G.p[0],w=G.over==1,g=G;setTimeout(()=>{if(G!=g||!live)return;const t=`<p>${Math.floor(G.t/60)} dakika ${Math.floor(G.t%60)} saniye sürdü. ${p.kill} hedef yok ettin, ${p.lost} kayıp verdin.</p>`,m=rol=='mis';kutu_(w?'Ova senin':'Üssün düştü',t+(m&&bag?'<p>Arkadaşın yeni savaş başlatırsa kendiliğinden katılırsın.</p>':'')+(m?'':'<button class="big" id="ag1">Yeni savaş</button>')+'<button id="ag0">Ayrıl</button>');ekrn=m?'son':'';bas('ag0',ayril);bas('ag1',()=>{birak();if(!rol)return kur();const b=bag,a=adr,f=G.p[1].f;yed=JSON.stringify(kad);kad=kad.map((q,i)=>!i?{...q,m:1,p:-1}:i==1?{z:1,f:b?f:'rast',c:-1,m:2,p:-1,ins:1}:{...q,z:-1,p:-1,m:3});akt=0;lob=1;savas()})},1600)},
 menu(){const e=rol=='ev';kutu_('Savaş sürüyor',`<p>Arkadaşınla oynarken savaş durmaz.${e?' Sen ayrılırsan savaş biter.':' Ayrılırsan ordunu bilgisayar yönetir, geri dönebilirsin.'}</p><button class="big" id="ag1">Oyuna dön</button><button class="ac" data-a="a" aria-haspopup="true" aria-expanded="false"><span>Ses, ekran</span><b class="ok">▾</b></button><button id="ag0">Savaştan ayrıl</button>`);ekr=()=>AGB.menu();kutuBag();bas('ag1',()=>{$('veil').hidden=true;$('box').className=''});bas('ag0',ayril)},
 /* pencere arkada kalınca tarayıcı çizimi durdurur; savaş misafir için sürsün */
 arka(){if(kan=='net'&&oyunda()&&!G.over){const s=rol=='mis'?AGB.bekle():bag&&performance.now()-sus>5e3;nQ=s?nQ+1:0;if(nQ%100==80&&nQ<600&&W&&W.readyState==1)netTaze();if(nQ>650&&rol=='mis'){nQ=0;netKapa();return gel('net','koptu','')}}if(rol!='ev'||!oyunda()||G.over)return;const n=performance.now(),d=Math.min(.6,(n-Math.max(lt,arkT))/1000);if(n-lt<300)return;arkT=n;for(let i=Math.round(d*30*(G.hz||1));i-->0;)step(1/30);AGB.tik()}}})();
let arkT=0;setInterval(()=>AGB.arka(),100);
