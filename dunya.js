/* Son Karargâh: ülkeler ve harita çeşitleri. sim.js'ten önce yüklenir. */
/* c renk, m model ailesi, u: başka aileden gelen araçlar, cam kamuflaj, pal boya (h açık, d koyu, w duvar), bp bina boyası, z ülke farkı, ad birlik adları */
const ULK={
 cin:{n:'Çin',c:'#ff3b24',d:'#9c1408',t:'Ucuz ve kalabalık ordu',sw:'Dongfeng füzeleri',m:'demir',u:{oz:'atlas',ek:'turk',jet:'atlas',cip:'turk',hel:'turk'},cam:3,ek:1,pal:{h:'#6d7a52',d:'#3b4630',w:'#8a8270'},bp:{h:'#8a5148',d:'#4a3a34',w:'#a09684'},z:{all:{c:.86},inf:{t:.8}},
  ad:{er:'Piyade',rok:'Kızıl Ok',cip:'Dongfeng',tan:'Tip 99',obu:'PLZ-05',hel:'Z-10',jet:'J-20',oz:'LW-30',ek:'W. Loong',kes:'Kar Leoparı',zpt:'ZBD-04',hsv:'HQ-17',emp:'Karga',onr:'Tip 84',kmk:'Sunflower',haf:'Tip 15',agr:'Tip 100',avc:'Şimşek',bal:'DF-15'}},
 alman:{n:'Almanya',c:'#ffd21c',d:'#8a6a00',t:'En iyi tanklar',sw:'Taurus füzeleri',m:'atlas',u:{oz:'turk',cip:'demir',jet:'turk'},cam:3,ek:2,pal:{h:'#66705a',d:'#33392d',w:'#87857a'},bp:{h:'#5e6668',d:'#33383a',w:'#a3a196'},z:{tnk:{hp:1.16,dm:1.08}},
  ad:{er:'Jäger',rok:'PzF 3',cip:'Boxer',tan:'Leopard 2',obu:'PzH 2000',hel:'Tiger',jet:'Eurofighter',oz:'Skyranger',ek:'MARS II',kes:'KSK',zpt:'Puma',hsv:'IRIS-T',emp:'Hummel',onr:'Büffel',kmk:'Hero',haf:'Wiesel',agr:'Panther',avc:'Jaguar',bal:'Komet'}},
 ingiliz:{n:'İngiltere',c:'#3f6bff',d:'#1c2f8c',t:'Uzağı gören topçu',sw:'Trident yağmuru',m:'atlas',u:{hel:'atlas',jet:'turk'},cam:5,ek:3,pal:{h:'#7a7350',d:'#3c3b2a',w:'#8c8778'},bp:{h:'#7d5a4a',d:'#46403a',w:'#a89a86'},z:{art:{r:1.14},all:{see:1}},
  ad:{er:'Piyade',rok:'NLAW',cip:'Jackal',tan:'Challenger',obu:'AS-90',hel:'Lynx',jet:'Typhoon',oz:'DragonFire',ek:'M270',kes:'SAS',zpt:'Ajax',hsv:'Sky Sabre',emp:'Falcon',onr:'CRARRV',kmk:'Brimstone',haf:'Scimitar',agr:'Black Night',avc:'Archer',bal:'Storm'}},
 fransiz:{n:'Fransa',c:'#6f9bff',d:'#24408c',t:'Çok hızlı birlikler',sw:'SCALP füzeleri',m:'atlas',u:{oz:'turk',cip:'turk',obu:'turk'},cam:4,ek:4,pal:{h:'#7e7a5c',d:'#4a4a38',w:'#918c7c'},bp:{h:'#6f7f92',d:'#3f4852',w:'#b3aa98'},z:{all:{v:1.14}},
  ad:{er:'Lejyoner',rok:'Akeron',cip:'Griffon',tan:'Leclerc',obu:'Caesar',hel:'Gazelle',jet:'Rafale',oz:'RapidFire',ek:'LRU',kes:'GIGN',zpt:'VBCI',hsv:'Mistral',emp:'Bromure',onr:'DNG',kmk:'Colibri',haf:'EBRC',agr:'EMBT',avc:'Mephisto',bal:'Hades'}},
 azer:{n:'Azerbaycan',c:'#18b6d8',d:'#0a5f74',t:'Dron ustası',sw:'LORA füzeleri',m:'turk',u:{tan:'demir',oz:'demir',jet:'demir',hel:'demir'},cam:5,ek:1,pal:{h:'#7b7650',d:'#434527',w:'#8f8770'},bp:{h:'#6d7f80',d:'#414a4a',w:'#b0a184'},z:{air:{c:.82,hp:1.12}},
  ad:{er:'Əsgər',rok:'Spike',cip:'Tufan',tan:'Aslan',obu:'Dana',hel:'Mi-35',jet:'MiG-29',oz:'BMPT',ek:'Bayraktar',kes:'YARASA',zpt:'BTR-82',hsv:'Barak',emp:'Koral',onr:'Qurtaran',kmk:'Harop',haf:'Gurza',agr:'T-90S',avc:'Cobra',bal:'Extra'}},
 pakistan:{n:'Pakistan',c:'#1f9a52',d:'#0c4a26',t:'Güçlü roketler',sw:'Şahin füzeleri',m:'demir',u:{jet:'turk',ek:'turk',cip:'turk',obu:'turk'},cam:2,ek:2,pal:{h:'#94835a',d:'#514a30',w:'#97886a'},bp:{h:'#5f7a62',d:'#3c4a3e',w:'#b8a987'},z:{rok:{dm:1.18}},
  ad:{er:'Gazi',rok:'Baktar',cip:'Hamza',tan:'Al-Khalid',obu:'SH-15',hel:'Z-10ME',jet:'JF-17',oz:'Haider',ek:'Burraq',kes:'SSG',zpt:'Talha',hsv:'LY-80',emp:'Zarba',onr:'Al-Hadeed',kmk:'Şahpar',haf:'Sakb',agr:'Al-Zarrar',avc:'Maaz',bal:'Gaznevi'}},
 kore:{n:'Güney Kore',c:'#ff5fa0',d:'#8c1f50',t:'Seri ateşli obüsler',sw:'Hyunmoo füzeleri',m:'atlas',u:{oz:'turk',jet:'turk',cip:'demir'},cam:3,ek:4,pal:{h:'#62705a',d:'#343e36',w:'#868a80'},bp:{h:'#74808a',d:'#3d454c',w:'#a9aca6'},z:{art:{ra:1.28}},
  ad:{er:'Piyade',rok:'Raybolt',cip:'K808',tan:'Kara Panter',obu:'K9',hel:'LAH',jet:'KF-21',oz:'Biho',ek:'Chunmoo',kes:'707. Birlik',zpt:'Redback',hsv:'Chunho',emp:'Sonata',onr:'K1 ARV',kmk:'Devil Killer',haf:'K21-105',agr:'K3',avc:'Poniard',bal:'KTSSM'}}};
/* tür: tnk tank, art topçu, rok roketli, sonra inf / veh / air */
const TUR={tnk:['ckt','kkt','tan','agr','haf','avc','alt'],art:['nkt','nk6','obu','hvn','bal'],rok:['krt','grd','fzk','rok','ek','hsv','kmk']};

/* harita çeşitleri. gr çimenli zemin, T zemin rengi, D renk doygunluğu, S kar, K kaya rengi, F yaprak rengi, sis [renk, yakın, uzak], gun [renk, güç], gok [renk, güç],
   su: nehir, gol, ada, bat; sv 0 su, 1 lav, 2 buz; kaya ve agac yoğunluk çarpanı, yik yıkıntı, dz kıyısı deniz */
const HAR=[
 {id:'col',n:'Çöl'},
 {id:'cay',n:'Çayır',gr:1,dz:1},
 {id:'nehir',n:'Nehir vadisi',gr:1,su:'nehir',T:[.95,1.08,.9]},
 {id:'gol',n:'Göller',gr:1,dz:1,su:'gol',agac:1.3},
 {id:'kar',n:'Karlı ova',gr:1,S:.86,D:.7,F:[1.1,1.15,1.05],K:[.9,.97,1.08],sis:['#9fb0bd',45,140],gun:['#ffe9cc',2.5],gok:['#cfe0f6',1.0]},
 {id:'kardag',n:'Kar dağları',gr:1,S:1,D:.6,F:[.85,1,.95],K:[.75,.85,1],kaya:2.1,agac:1.4,sis:['#a9bccb',40,120],gun:['#fff0dc',2.5],gok:['#cfe2ff',1.0]},
 {id:'buz',n:'Donmuş göller',gr:1,S:.93,D:.5,F:[1.2,1.2,1.2],K:[.8,.92,1.1],su:'gol',sv:2,sis:['#a6bccb',40,125],gun:['#ffdcb4',2.4],gok:['#bcd8ff',1.05]},
 {id:'son',n:'Sonbahar ormanı',gr:1,dz:1,T:[1.45,.98,.62],F:[2.5,.95,.4],agac:2.2,gun:['#ffe0b0',3.1]},
 {id:'orman',n:'Sık orman',gr:1,T:[.7,.95,.62],F:[.62,.95,.6],agac:3.4,kaya:.8,sis:['#4d6660',38,120]},
 {id:'volkan',n:'Volkan',T:[.27,.24,.25],D:.35,K:[.3,.27,.29],F:[.5,.42,.35],su:'gol',sv:1,kaya:1.7,agac:.45,sis:['#4a2a22',30,115],gun:['#ffb890',2.5],gok:['#b08a8a',.85]},
 {id:'kizil',n:'Kızıl kanyon',T:[1.42,.66,.42],K:[1.6,.72,.46],kaya:2.6,agac:.6,sis:['#a8603c',42,135],gun:['#ffe0bc',3.2]},
 {id:'tuz',n:'Tuz çölü',T:[1.9,2.1,2.5],D:.35,K:[1.2,1.25,1.3],kaya:.6,agac:.25,sis:['#c9c6bb',45,140],gun:['#fff6e6',2.35]},
 {id:'savan',n:'Savan',gr:1,T:[1.9,1.36,.72],F:[1.7,1.25,.6],agac:1.5,kaya:.6,sis:['#a59468',45,140],gun:['#ffeac2',3.2]},
 {id:'vaha',n:'Vaha',su:'gol',agac:2.4,T:[1.08,1,.86],F:[.85,1.15,.8]},
 {id:'gece',n:'Gece baskını',gr:1,dz:1,T:[.9,1,1.05],sis:['#141c2a',34,115],gun:['#9dbbff',1.5],gok:['#6484c4',.72]},
 {id:'gunbat',n:'Gün batımı',T:[1.15,.92,.78],sis:['#a85c3a',40,130],gun:['#ff9d58',3.0],gok:['#c79ab8',.8]},
 {id:'sis',n:'Sisli tepeler',gr:1,D:.7,kaya:1.6,agac:1.4,sis:['#8e9a9c',12,52],gun:['#e9eef0',2.0],gok:['#d6e2e8',1.15]},
 {id:'bat',n:'Bataklık',gr:1,T:[.72,.78,.42],D:.85,F:[.75,.8,.45],su:'bat',agac:1.9,kaya:.5,sis:['#55604a',28,105],gun:['#f4ecc0',2.5]},
 {id:'ada',n:'Takımada',gr:1,dz:1,su:'ada',T:[1.1,1.05,.8],F:[.95,1.2,.8],agac:1.2,kaya:.7},
 {id:'yik',n:'Yıkık şehir',T:[.62,.66,.72],D:.4,K:[.7,.72,.75],F:[.7,.7,.6],yik:1,agac:3.4,kaya:.5,sis:['#6d6b66',32,115],gun:['#f3e2c8',2.5],gok:['#b9c0c8',.95]}];
const HARI=Object.fromEntries(HAR.map(h=>[h.id,h])),HR=()=>HARI[G&&G.th]||HARI.col;
/* nehrin orta çizgisi; harita ortasına göre simetrik */
const NEH=(x,n)=>{const c=(n-1)/2;return c+n*.19+Math.sin((x-c)/n*TAU*1.1+.6)*n*.075};
/* yol çizimi. Y: {a: asfalt, t: toprak}, her yol [x,y,x,y...] nokta dizisi; köşeler yumuşatılır */
function cizY(g,P){g.moveTo(P[0],P[1]);let i=2;for(;i<P.length-2;i+=2)g.quadraticCurveTo(P[i],P[i+1],i<P.length-4?(P[i]+P[i+2])/2:P[i+2],i<P.length-4?(P[i+1]+P[i+3])/2:P[i+3]);if(P.length<6)g.lineTo(P[2],P[3])}
function yolC(g,Y){for(const P of Y.a)cizY(g,P)}
function izC(g,Y){for(const P of Y.t)cizY(g,P)}
/* yol ağı: arazi bittikten sonra kurulur, kayanın, suyun ve tepelerin çevresinden dolaşır. Ortadaki kasabadan başlar, her seferinde ağa en yakın hedefi bağlar; karşı taraf aynadaki görüntü.
   m arazi, tp tepeler [x,y,ayak x,ayak y], hz tepe çevresi (yol giremez), sil: yolun üstündeki ağaç ve taş kalkar mı */
function yolAg(m,L,n,k,tp,hz,sil){const M=n-1,q=n*n,ag=new Uint8Array(q),yk=new Uint8Array(q),Y={a:[],t:[]},I=(x,y)=>(y|0)*n+(x|0),ay=c=>q-1-c,C=new Float32Array(q),en=(c)=>m[c]==1||m[c]==4;
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){const c=y*n+x;if(en(c)||m[c]>4||hz&&hz[c]){C[c]=1e9;continue}let e=0;for(let b=-2;b<3;b++)for(let a=-2;a<3;a++){const p=x+a,r=y+b;if(p<0||r<0||p>M||r>M)e+=.25;else if(en(r*n+p))e+=Math.abs(a)<2&&Math.abs(b)<2?1:.3}C[c]=1+e*1.1+vn(x*.21+3,y*.21+7)*1.3+(m[c]?.5:0)}
 const D=new Float32Array(q),G_=new Int32Array(q),H=[],it=(c,d)=>{let i=H.length;H.push([d,c]);while(i){const u=i-1>>1;if(H[u][0]<=d)break;H[i]=H[u];i=u}H[i]=[d,c]},cek=()=>{const r=H[0],l=H.pop();if(H.length){let i=0;for(;;){let j=2*i+1;if(j>=H.length)break;if(j+1<H.length&&H[j+1][0]<H[j][0])j++;if(H[j][0]>=l[0])break;H[i]=H[j];i=j}H[i]=l}return r};
 const ara=(S,T,ek)=>{D.fill(1e9);H.length=0;for(const c of S){D[c]=0;G_[c]=-1;it(c,0)}while(H.length){const[d,c]=cek();if(d>D[c])continue;if(T.has(c)){const P=[];for(let u=c;u>=0;u=G_[u])P.push(u);return P.reverse()}const x=c%n,y=c/n|0;for(let b=-1;b<2;b++)for(let a=-1;a<2;a++){if(!a&&!b)continue;const p=x+a,r=y+b;if(p<0||r<0||p>M||r>M)continue;const o=r*n+p;let w=C[o];if(w>1e8)continue;if(a&&b&&(C[c+a]>1e8||C[c+b*n]>1e8))continue;w=ag[o]?ek?.35:1:w+(yk[o]?2.2:0);const v=Math.fround(d+w*(a&&b?1.414:1));if(v<D[o]-1e-4){D[o]=v;G_[o]=c;it(o,v)}}}return null};
 const HP=[[n/2,n/2]];/* çizilen bütün noktalar: yeni yol eskisinin tam üstünden başlasın */
 const tak=p=>{let b=null,bs=2.6;for(const o of HP){const d=Math.hypot(o[0]-p[0],o[1]-p[1]);if(d<bs){bs=d;b=o}}return b||p};
 const cek2=(K,w,uc,ss)=>{let P=K.map(c=>[c%n+.5,(c/n|0)+.5]);if(HP.length){P[0]=tak(P[0]);if(ss)P[P.length-1]=tak(P[P.length-1])}if(uc)P.push(...uc);for(let t=0;t<5;t++)P=P.map((p,i)=>{if(!i||i==P.length-1)return p;let x=0,y=0,s=0;for(let j=-2;j<3;j++){const u=P[Math.max(0,Math.min(P.length-1,i+j))],g=3-Math.abs(j);x+=u[0]*g;y+=u[1]*g;s+=g}return[x/s,y/s]});
  const O=[];for(const z of[0,1]){const R=P.map(p=>z?[n-p[0],n-p[1]]:p),F=[];R.forEach((p,i)=>{if(i%2==0||i==R.length-1)F.push(Math.round(p[0]*20)/20,Math.round(p[1]*20)/20);const o=R[i+1]||p;for(let u=0;u<3;u++){const x=p[0]+(o[0]-p[0])*u/3,y=p[1]+(o[1]-p[1])*u/3;if(x<0||y<0||x>=n||y>=n)continue;ag[I(x,y)]=1;for(let b=-3;b<4;b++)for(let a=-3;a<4;a++){const X=(x|0)+a,Z=(y|0)+b;if(X<0||Z<0||X>M||Z>M)continue;const c=Z*n+X;yk[c]=1;if(sil&&(m[c]&&m[c]<5)&&!(hz&&hz[c])&&Math.hypot(X+.5-x,Z+.5-y)<(m[c]==1?1.5:1.15))m[c]=0}}O.push(p)});if(F.length<6)F.push(...F.slice(-2));Y[w].push(F)}HP.push(...O)};
 const bs=BAS(n,k||1).slice(0,k>4?10:k?4:2).map(b=>[b[0],b[1]]),iki=A=>A.flatMap(([x,y])=>[I(x,y),ay(I(x,y))]),or=I(L.c,L.c);ag[or]=ag[ay(or)]=1;
 const bagla_=(w,A,uc)=>{if(uc)for(const c of A)if(ag[c]&&!uc.get(c).c9){uc.get(c).c9=1;if(uc.get(ay(c)))uc.get(ay(c)).c9=1;cek2([c],w,uc.get(c))}/* ayağı zaten yolun üstünde */const T=new Set(A.filter(c=>!ag[c]));for(let g=0;T.size&&g<200;g++){const S=[];for(let i=0;i<q;i++)if(ag[i])S.push(i);const C0=[];for(const c of T)if(C[c]>1e8){C0.push([c,C[c]]);C[c]=2}const P=ara(S,T,0);for(const[c,v]of C0)C[c]=v;if(!P)break;const c=P[P.length-1];cek2(P,w,uc&&uc.get(c));T.delete(c);T.delete(ay(c))}};
 bagla_('a',bs.map(p=>I(...p)).concat(iki(L.yk||[])));
 /* tepe yolları: rampanın ayağından üstteki düzlüğe */
 const uc=new Map;for(const[x,y,u,v]of tp||[])for(const z of[0,1]){const f=(a,b)=>z?[n-a,n-b]:[a,b],R=[];for(let i=1;i<7;i++)R.push(f(u+(x-u)*i/6,v+(y-v)*i/6));uc.set(I(...f(u,v)),R)}
 bagla_('t',iki(L.piles.concat(L.oil)));bagla_('t',[...uc.keys()],uc);
 /* üsler arası çevre yolu: yalnız ağda olmayan parçaları çizilir */
 const s=HAL(k||1).filter(i=>i<bs.length),gr=new Set;if(bs.length>2)s.forEach((i,j)=>{const a=I(...bs[i]),b=I(...bs[s[(j+1)%s.length]]);if(gr.has(a+'_'+b)||gr.has(b+'_'+a))return;gr.add(a+'_'+b);gr.add(ay(a)+'_'+ay(b));const P=ara([a],new Set([b]),1);if(!P)return;let R=[];const bit=()=>{if(R.length>9)cek2(R,'t',null,1);R=[]};const A0=P.map(c=>ag[c]);P.forEach((c,i)=>{if(!A0[i]){if(!R.length&&i)R.push(P[i-1]);R.push(c)}else if(R.length){R.push(c);bit()}});bit()});
 return Y}
/* çıkılabilen tepeler: düz tepe, çevresi kaya, bir yanında rampa. Hücre değeri 5 (yer) ile 30 (tepe) arası yükseklik */
function tepeler(m,n,r,cl,A,hz){const M=n-1,tp=[],k=Math.min(4,Math.max(1,Math.round(.5*Math.sqrt(A)))),ARA=n*.17,RL=5.2;for(let i=0;i<k;i++)for(let z=0;z<(n<60?500:60);z++){const R=2.1+r()*1.7,x=(r()*n|0)+.5,y=(r()*n|0)+.5,a=(r()*16|0)/16*TAU,c=Math.cos(a),s=Math.sin(a),u=x+c*(R+RL+.6),v=y+s*(R+RL+.6),K=[];if(Math.hypot(n-2*x,n-2*y)<(R+RL+3)*2||u<4||v<4||u>n-4||v>n-4)continue;/* tepeler seyrek durur */if(tp.some(p=>Math.hypot(p[0]-x,p[1]-y)<ARA))continue;let ok=1;const W=Math.ceil(R+RL+4);
  for(let q=-W;q<=W&&ok;q++)for(let p=-W;p<=W;p++){const d=Math.hypot(p,q),o=p*c+q*s,w=Math.abs(q*c-p*s),X=(x|0)+p,Z=(y|0)+q,ic=d<=R+3||o>0&&o<R+RL+3.4&&w<4;if(!ic)continue;const j=Z*n+X;if(X<1||Z<1||X>M-1||Z>M-1||m[j]||hz[j]||cl(X,Z,1.6)){ok=0;break}const t=(o-R)/RL;let e=0;if(d<=R)e=30;else if(o>0&&w<=1.3&&t<1)e=5+Math.max(1,Math.round(25*(1-Math.max(0,t))));else if(d<=R+1.55||o>0&&w<=2.5&&t<.66)e=1;/* 1 girilmez, 2 kaya konmaz */K.push([j,e,d<=R+2.1||o>0&&o<R+RL-.4&&w<3.4?1:2])}
  if(!ok)continue;for(const[j,e,h]of K)for(const o of[j,n*n-1-j]){m[o]=e;hz[o]=h}tp.push([x,y,u,v]);break}return tp}
/* su hücreleri; cl: üs, maden ve kasaba çevresi */
function suCiz(m,h,L,N,r,cl){const M=N-1,c=M/2,k=(p,q)=>{if(p<0||q<0||p>=N||q>=N||cl(p,q,.9))return;m[q*N+p]=m[(M-q)*N+M-p]=4},A=(N/48)**2;
 const kol=dik=>{for(let q=0;q<N;q++)for(let p=0;p<N;p++){const u=dik?q:p,v=dik?p:q,f=Math.abs(u-c)/N;if([.24,.4].some(z=>Math.abs(f-z)*N<1.7))continue;/* geçitler */if(Math.abs(v-NEH(u,N))<2.3+N*.006+.5*Math.cos((u-c)*.55))k(p,q)}};
 const bl=(R0,R1,n)=>{for(let i=0;i<n;i++){const x=3+r()*(N-6),y=3+r()*(N-6),R=R0+r()*(R1-R0),a=r()*TAU,s=.6+r()*.4;for(let q=-R-2|0;q<=R+2;q++)for(let p=-R-2|0;p<=R+2;p++){const u=p*Math.cos(a)+q*Math.sin(a),v=(q*Math.cos(a)-p*Math.sin(a))/s,w=Math.atan2(v,u);if(Math.hypot(u,v)<R*(.86+.16*Math.sin(w*3+i)))k((x|0)+p,(y|0)+q)}}};
 if(h.su=='nehir')kol(0);if(h.su=='ada'){kol(0);kol(1)}if(h.su=='gol')bl(3.4,6.6,Math.round(3.6*A));if(h.su=='bat')bl(1.3,2.8,Math.round(10*A));
 /* tek hücrelik kırıntıları sil */for(let q=0;q<N;q++)for(let p=0;p<N;p++)if(m[q*N+p]==4){let n=0;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const x=p+a,y=q+b;n+=x<0||y<0||x>=N||y>=N||m[y*N+x]==4}if(n<2)m[q*N+p]=0}}
/* menüdeki küçük harita resmi */
const HO={};function harRes(h){if(HO[h.id])return HO[h.id];const c=document.createElement('canvas'),W=112,H=62;c.width=W;c.height=H;const g=c.getContext('2d');let sd=h.id.charCodeAt(0)*91+h.id.length*37+h.id.charCodeAt(1);const r=()=>(sd=sd*16807%2147483647)/2147483647,s=v=>255*Math.pow(clamp(v,0,1),1/2.2),B0=h.gr?[.085,.12,.03]:[.33,.23,.12],T=h.T||[1,1,1],gn=(h.gun||['',3.15])[1]/3.15,mx=(q,k=1)=>{let v=q.map((x,i)=>x*T[i]);const l=v[0]*.3+v[1]*.59+v[2]*.11;v=v.map(x=>l+(x-l)*(h.D??1));if(h.S)v=v.map((x,i)=>x*(1-h.S*.85)+[.62,.68,.76][i]*h.S*.85);return`rgb(${v.map(x=>s(x*k*Math.max(.3,gn))|0)})`};
 g.fillStyle=mx(B0);g.fillRect(0,0,W,H);for(let i=0;i<70;i++){g.globalAlpha=.3;g.fillStyle=mx(B0,.6+r()*.9);g.beginPath();g.ellipse(r()*W,r()*H,4+r()*14,3+r()*7,r()*3,0,TAU);g.fill()}g.globalAlpha=1;
 g.strokeStyle='#7d7a73';g.lineWidth=3;g.beginPath();g.moveTo(8,H);g.bezierCurveTo(30,30,70,46,W,8);g.stroke();
 const su=h.sv==1?'#ff6a1c':h.sv==2?'#bfe0f0':h.id=='gece'?'#14304a':'#2c6f8c';g.fillStyle=g.strokeStyle=su;if(h.su=='nehir'||h.su=='ada'){g.lineWidth=8;g.beginPath();g.moveTo(-4,18);g.bezierCurveTo(34,52,74,6,W+4,44);g.stroke()}if(h.su=='ada'){g.beginPath();g.moveTo(44,-4);g.bezierCurveTo(74,20,34,40,66,H+4);g.stroke()}if(h.su=='gol'||h.su=='bat')for(let i=0;i<(h.su=='bat'?13:5);i++){const R=h.su=='bat'?3+r()*3:6+r()*6;g.beginPath();g.ellipse(r()*W,r()*H,R*1.4,R*.8,r()*2,0,TAU);g.fill()}
 for(let i=0;i<9*(h.kaya??1);i++){const x=r()*W,y=r()*H,R=3+r()*5,q=(h.K||[1,1,1]).map(v=>v*.2);g.fillStyle=`rgb(${q.map(v=>s(v*.45)|0)})`;g.beginPath();g.ellipse(x+1.5,y+1.5,R*1.2,R*.8,0,0,TAU);g.fill();g.fillStyle=h.S?'#dfe8ef':`rgb(${q.map(v=>s(v*1.3)|0)})`;g.beginPath();g.ellipse(x,y,R,R*.62,0,0,TAU);g.fill()}
 if(h.yik)for(let i=0;i<26;i++){g.fillStyle=i%2?'#4c4a47':'#8d8a83';g.fillRect(r()*W,r()*H,4+r()*7,3+r()*5)}
 for(let i=0;i<20*(h.agac??1);i++){const x=r()*W,y=r()*H,q=[.05,.085,.02].map((v,j)=>v*(h.F||[1,1,1])[j]*1.3);g.fillStyle='#0006';g.beginPath();g.arc(x+1,y+1,2.4,0,TAU);g.fill();g.fillStyle=`rgb(${q.map(v=>s(v)|0)})`;g.beginPath();g.arc(x,y,2.2,0,TAU);g.fill()}
 if(h.sis&&h.id!='kar'){g.globalAlpha=h.id=='sis'?.6:.16;g.fillStyle=h.sis[0];g.fillRect(0,0,W,H);g.globalAlpha=1}return HO[h.id]=c.toDataURL('image/jpeg',.85)}

/* haritada karışmasın diye rengi benzeyen ülkeler aynı savaşa girmez */
const BNZ=[['atlas','ingiliz','fransiz','azer'],['turk','cin'],['demir','alman','bozkir'],['golge','pakistan']],bnz=(a,b)=>a==b||BNZ.some(g=>g.includes(a)&&g.includes(b)),ayri=(L,f)=>{const o=[];for(const k of L)if(!bnz(k,f)&&!o.some(q=>bnz(q,k)))o.push(k);return o};
