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
 {id:'col',n:'Çöl',tp:3,kaya:.7},
 {id:'cay',n:'Çayır',gr:1,dz:1,sek:'cit',kaya:.5},
 {id:'nehir',n:'Nehir vadisi',gr:1,su:'nehir',T:[1.08,1.18,1]},
 {id:'gol',n:'Göller',gr:1,dz:1,su:'gol',agac:1.3},
 {id:'kar',n:'Karlı ova',gr:1,S:.86,D:.7,F:[1.1,1.15,1.05],K:[.9,.97,1.08],sis:['#9fb0bd',45,140],gun:['#ffe9cc',2.5],gok:['#cfe0f6',1.0],sek:'menderes',sv:2,kaya:.5},
 {id:'kardag',n:'Kar dağları',gr:1,S:1,D:.6,F:[.85,1,.95],K:[.75,.85,1],agac:1.4,sis:['#a9bccb',40,120],gun:['#fff0dc',2.5],gok:['#cfe2ff',1.0],sek:'omurga'},
 {id:'buz',n:'Donmuş göller',gr:1,S:.93,D:.5,F:[1.2,1.2,1.2],K:[.8,.92,1.1],su:'gol',sv:2,sis:['#a6bccb',40,125],gun:['#ffdcb4',2.4],gok:['#bcd8ff',1.05]},
 {id:'son',n:'Sonbahar ormanı',gr:1,dz:1,T:[1.28,.98,.68],F:[2.2,.95,.45],agac:2.2,gun:['#ffe0b0',3.1],sek:'kusak',kaya:.4},
 {id:'orman',n:'Sık orman',gr:1,T:[.77,.93,.68],F:[.64,.93,.62],agac:3.4,sis:['#4d6660',38,120],sek:'orman'},
 {id:'volkan',n:'Volkan',T:[.37,.33,.34],D:.35,K:[.3,.27,.29],F:[.5,.42,.35],su:'gol',sv:1,kaya:1.7,agac:.45,sis:['#4a2a22',30,115],gun:['#ffb890',2.5],gok:['#b08a8a',.85]},
 {id:'kizil',n:'Kızıl kanyon',T:[1.24,.71,.5],K:[1.36,.76,.54],agac:.6,sis:['#a8603c',42,135],gun:['#ffe0bc',3.2],sek:'kanyon',kaya:.3},
 {id:'tuz',n:'Tuz çölü',T:[1.9,2.1,2.5],D:.35,K:[1.2,1.25,1.3],kaya:.6,agac:.25,sis:['#c9c6bb',45,140],gun:['#fff6e6',2.35]},
 {id:'savan',n:'Savan',gr:1,T:[1.62,1.28,.8],F:[1.7,1.25,.6],agac:1.5,sis:['#a59468',45,140],gun:['#ffeac2',3.2],sek:'obek',kaya:.1},
 {id:'vaha',n:'Vaha',agac:2.4,T:[1.08,1,.86],F:[.85,1.15,.8],sek:'vaha',kaya:.5},
 {id:'gece',n:'Gece baskını',gr:1,dz:1,T:[.9,1,1.05],K:[.66,.74,.88],sis:['#141c2a',34,115],gun:['#9dbbff',1.95],gok:['#6484c4',1],sek:'sinir',kaya:.5},
 {id:'gunbat',n:'Gün batımı',T:[1.06,.92,.82],sis:['#a85c3a',40,130],gun:['#ff9d58',3.0],gok:['#c79ab8',.8],sek:'mesa',kaya:.2},
 {id:'sis',n:'Sisli tepeler',gr:1,K:[.7,.76,.8],D:.7,agac:1.4,sis:['#8e9a9c',12,52],gun:['#e9eef0',2.0],gok:['#d6e2e8',1.15],sek:'halka',kaya:.4},
 {id:'bat',n:'Bataklık',gr:1,T:[.9,.96,.56],D:.85,F:[.75,.8,.45],su:'bat',agac:1.9,kaya:.5,sis:['#55604a',28,105],gun:['#f4ecc0',2.5]},
 {id:'ada',n:'Takımada',gr:1,dz:1,su:'ada',T:[1.1,1.05,.8],F:[.95,1.2,.8],agac:1.2,kaya:.7},
 {id:'yik',n:'Yıkık şehir',T:[.62,.66,.72],D:.4,K:[.7,.72,.75],F:[.7,.7,.6],yik:1,agac:3.4,kaya:.5,sis:['#6d6b66',32,115],gun:['#f3e2c8',2.5],gok:['#b9c0c8',.95]},
 /* sek: arazinin kendi düzeni olan haritalar (sekil işlevi); pc ağaç ve yıkıntı payı, pl palmiye oranı, Fo çimen rengi */
 {id:'bogaz',n:'Boğaz',gr:1,dz:1,sek:'bogaz',T:[1.05,1.12,.85],F:[.9,1.15,.8],kaya:.35,agac:1.1,pl:.1,gun:['#fff3d6',3.3]},
 {id:'hendek',n:'Su kalesi',gr:1,sek:'hendek',T:[1.02,1.14,.92],kaya:.25,agac:1.2,sis:['#6b7f86',42,135],gun:['#f4ecdc',2.9]},
 {id:'labirent',n:'Kaya labirenti',sek:'labirent',T:[1.32,1.02,.68],K:[1.42,1.08,.72],kaya:0,agac:.35,sis:['#b58a4e',45,140],gun:['#ffe6b4',3.3]},
 {id:'krater',n:'Kraterler',sek:'krater',T:[.62,.66,.74],D:.22,K:[.5,.57,.72],F:[.7,.7,.62],kaya:.12,agac:.12,pl:0,sis:['#6f7680',42,135],gun:['#f2f4ff',2.7],gok:['#b7c2d6',.85]},
 {id:'pirinc',n:'Pirinç tarlaları',gr:1,sek:'pirinc',sv:4,T:[.84,1.1,.66],F:[.82,1.22,.64],kaya:.15,agac:.7,pl:.6,sis:['#8fae9a',38,125],gun:['#fff2cc',3.0]},
 {id:'kiraz',n:'Kiraz bahçeleri',gr:1,dz:1,sek:'kiraz',T:[.95,1.1,.8],F:[6.4,1.75,11],Fo:[1,1.1,.95],kaya:.2,agac:.3,pc:2.6,pl:0,sis:['#c9aeb6',42,135],gun:['#ffe9e0',3.1],gok:['#f0d6e2',1]},
 {id:'fiyort',n:'Fiyortlar',gr:1,dz:1,sek:'fiyort',S:.55,T:[.8,.92,.88],D:.7,F:[.7,.95,.85],K:[.7,.78,.88],kaya:.9,agac:1.3,pl:0,sis:['#8fa3b2',38,125],gun:['#ffe9d0',2.5],gok:['#c4d8f2',1]},
 {id:'lavn',n:'Lav nehirleri',sek:'lavn',sv:1,T:[.44,.33,.3],D:.45,K:[.36,.28,.27],F:[.6,.4,.3],kaya:.5,agac:.25,pl:0,sis:['#5a2618',30,115],gun:['#ffa878',2.4],gok:['#b88078',.85]},
 {id:'zehir',n:'Zehirli bölge',gr:1,sek:'zehir',sv:3,T:[.99,1.09,.6],D:.6,F:[1.1,1,.45],K:[.7,.78,.6],kaya:.3,agac:.4,pc:1.6,pl:0,sis:['#6f7f3c',28,108],gun:['#eef2b0',2.4],gok:['#b6c490',.95]},
 {id:'antik',n:'Antik kent',sek:'antik',T:[1.25,1.12,.9],K:[1.25,1.18,1.02],F:[1,1.05,.8],kaya:.3,agac:.35,pc:2.6,pl:.6,sis:['#c2a878',45,140],gun:['#ffe4b0',3.2]},
 /* sekiz üs, sekiz tepe: her tepeye tek rampa, kalanı uçurum, asfalt yok; ty: yükseklik, y8: üs yerleri kendine göre */
 {id:'canak',n:'Sekiz tepe',sek:'canak',y8:1,ty:4.8,T:[1.12,1.04,.88],K:[1.2,1.08,.88],F:[1,1,.8],D:.84,kaya:0,agac:.25,sis:['#c0a67c',45,145],gun:['#ffe8bc',3.25]}];
/* üs dizilişleri: beş nokta 0-1 arası (y 1 altta), öbür beşi karşı aynası. İki üslü haritada ilk nokta, dört üslüde ilk ikisi kullanılır */
const DZL={
 kose:[[0,1],[1,1],[0,.5],[.333,1],[.667,1]],
 cember:[[0,.5],[.35,.98],[.1,.8],[.65,.98],[.9,.8]],
 cephe:[[0,.25],[0,.85],[.27,.55],[.3,0],[.32,1]],
 zigzag:[[.05,1],[.73,.75],[.95,1],[.27,.75],[.5,1]],
 icice:[[.02,.72],[.6,1],[.33,.62],[.15,1],[.15,.15]],
 kamp:[[0,1],[.66,.86],[0,.62],[.38,1],[.3,.67]],
 serit:[[.22,.52],[.66,.97],[0,.28],[.44,.75],[0,1]],
 ucgen:[[.5,.8],[0,1],[1,.95],[.2,.62],[.72,1]],
 dagin:[[0,.1],[.4,.95],[.36,.28],[0,.45],[.05,.85]],
 kare:[[.26,.74],[.74,.74],[0,1],[1,1],[0,.48]]},
/* harita: [diziliş, dönüş]; dönüş 1 sağ-sol ayna, 2 eksen değişimi, 3 ikisi */
DZN={col:['kose',0],cay:['cephe',0],nehir:['zigzag',0],gol:['icice',0],kar:['cephe',2],kardag:['kamp',1],buz:['dagin',2],son:['ucgen',0],orman:['kare',0],volkan:['cember',0],kizil:['serit',1],tuz:['zigzag',2],savan:['dagin',0],vaha:['cember',2],gece:['cephe',3],gunbat:['serit',0],sis:['icice',2],bat:['ucgen',2],ada:['kose',2],yik:['icice',1],
 bogaz:['kamp',0],hendek:['kose',1],labirent:['ucgen',1],krater:['dagin',3],pirinc:['zigzag',1],kiraz:['icice',3],fiyort:['kare',2],lavn:['ucgen',3],zehir:['cephe',1],antik:['dagin',1]};
function usYer(n,k,th){const[ad,d]=DZN[th],s=n-17,F=v=>8.5+Math.round(s*clamp(v,0,1)),O=[];for(let[x,y]of DZL[ad]){if(d&2)[x,y]=[1-y,1-x];if(d&1)x=1-x;const X=F(x),Y=F(y),sx=X<n/2?1:-1,sy=Y>n/2?1:-1;O.push([X,Y,sx,sy],[n-X,n-Y,-sx,-sy])}if(k>4)return O;/* yalnız iki üs varsa aralarında yer kalsın */if(k!=4){const u=i=>hyp(n-2*O[i][0],n-2*O[i][1]);let b=0;for(let i=0;i<10;i+=2){if(u(b)>=n*.68)break;if(u(i)>u(b))b=i}return O.slice(b,b+2)}return O.slice(0,4)}
/* yerleşim: her haritanın kasaba biçimi [düzenler, ev türü, kasaba yoğunluğu, para ve kuyu çapı]. Ev türü: '' kerpiç, a kırmızı çatılı, k ahşap ve karlı, s beton, o saz çatılı */
const YT={col:['meydan cadde','',.8,1],cay:['ciftlik kavsak','a',1.1,1],nehir:['kiyi ciftlik','a',1,1.1],gol:['kiyi meydan','o',.9,.95],kar:['ciftlik cadde','k',1,1],kardag:['ciftlik','k',.7,1.15],buz:['kiyi','k',.7,.9],son:['kavsak ciftlik','a',1,1.1],orman:['ciftlik meydan','o',.8,.9],volkan:['cadde','s',.6,1.1],kizil:['cadde kavsak','',.7,1.15],tuz:['cadde','s',.6,1.2],savan:['meydan ciftlik','o',1.1,1],vaha:['meydan','',1.2,.85],gece:['izgara kavsak','s',1.2,1],gunbat:['izgara cadde','',1.1,1.1],sis:['kavsak meydan','k',.9,.9],bat:['kiyi ciftlik','o',.8,1],ada:['kiyi meydan','o',1.2,1.1],yik:['izgara','s',2.2,1],
 bogaz:['izgara kiyi','a',1.2,1],hendek:['kavsak meydan','a',1,1],labirent:['ciftlik cadde','',.7,1],krater:['cadde','s',.6,1.1],pirinc:['kiyi ciftlik','o',1.2,.9],kiraz:['meydan kavsak','a',1,1],fiyort:['kiyi ciftlik','k',.9,1],lavn:['cadde ciftlik','s',.6,1],zehir:['izgara cadde','s',1.3,1.1],antik:['meydan izgara','',1,1]};
/* düzenler: evin sol üst köşesi kasaba ortasına göre; orta boş kalır, yol oradan geçer */
const KOY={cadde:[[-7,-4],[-4,-4],[-1,-4],[2,-4],[5,-4],[-6,2],[-3,2],[0,2],[4,2]],meydan:[[-1,-6],[3,-5],[4,-1],[3,3],[-1,4],[-5,3],[-6,-1],[-5,-5]],izgara:[[-7,-6],[-4,-6],[2,-6],[5,-6],[-7,-3],[-4,-3],[2,-3],[5,-3],[-7,2],[-4,2],[2,2],[5,2]],ciftlik:[[-5,-3],[-2,-5],[3,2],[4,-3]],kavsak:[[-6,-4],[-3,-4],[-3,-7],[2,-4],[2,-7],[2,2],[5,2],[-3,2]],kiyi:[[-9,-1],[-6,-3],[-3,-4],[0,-4],[3,-3],[6,-1]]},KOYR={cadde:7.4,meydan:6.6,izgara:8,ciftlik:6,kavsak:7,kiyi:8.4};
const suRk=h=>h.sv==1?'#ff6a1c':h.sv==2?'#bfe0f0':h.sv==3?'#7fae1c':h.sv==4?'#5f8a6a':h.id=='gece'?'#14304a':'#2c6f8c';
const HARI=Object.fromEntries(HAR.map(h=>[h.id,h])),HR=()=>HARI[G&&G.th]||HARI.col;
/* nehrin orta çizgisi; harita ortasına göre simetrik */
const NEH=(x,n)=>{const c=(n-1)/2;return c+n*.19+Math.sin((x-c)/n*TAU*1.1+.6)*n*.075};
/* yol çizimi. Y: {a: asfalt, t: toprak}, her yol [x,y,x,y...] nokta dizisi; köşeler yumuşatılır */
function cizY(g,P){g.moveTo(P[0],P[1]);let i=2;for(;i<P.length-2;i+=2)g.quadraticCurveTo(P[i],P[i+1],i<P.length-4?(P[i]+P[i+2])/2:P[i+2],i<P.length-4?(P[i+1]+P[i+3])/2:P[i+3]);if(P.length<6)g.lineTo(P[2],P[3])}
function yolC(g,Y){for(const P of Y.a)cizY(g,P)}
function izC(g,Y){for(const P of Y.t)cizY(g,P)}
/* yol ağı: arazi bittikten sonra kurulur, kayanın, suyun ve tepelerin çevresinden dolaşır. Ortadaki kasabadan başlar, her seferinde ağa en yakın hedefi bağlar; karşı taraf aynadaki görüntü.
   m arazi, tp tepeler [x,y,ayak x,ayak y], hz tepe çevresi (yol giremez), sil: yolun üstündeki ağaç ve taş kalkar mı */
function yolAg(m,L,n,k,tp,hz,sil){const M=n-1,q=n*n,ag=new Uint8Array(q),yk=new Uint8Array(q),Y={a:[],t:[]},I=(x,y)=>(y|0)*n+(x|0),ay=c=>q-1-c,C=new Float32Array(q),en=(c)=>m[c]==1||m[c]==4||m[c]==31;
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){const c=y*n+x;if(en(c)||!L.yz&&(m[c]>4||hz&&hz[c])){C[c]=1e9;continue}let e=0;for(let b=-2;b<3;b++)for(let a=-2;a<3;a++){const p=x+a,r=y+b;if(p<0||r<0||p>M||r>M)e+=.25;else if(en(r*n+p))e+=Math.abs(a)<2&&Math.abs(b)<2?1:.3}C[c]=1+(m[c]>5&&m[c]<30?.7:0)+e*1.1+vn(x*.21+3,y*.21+7)*1.3+(m[c]?.5:0)}
 /* yol evlerin içinden geçmez */if(L.yr)for(const[X,Y_]of L.ev)for(let b=-1;b<3;b++)for(let a=-1;a<3;a++){const x=X+a,y=Y_+b;if(x<0||y<0||x>M||y>M)continue;const ic=a>=0&&a<2&&b>=0&&b<2;for(const c of[y*n+x,q-1-(y*n+x)])if(C[c]<1e8)C[c]=ic?1e9:C[c]+3}
 const D=new Float32Array(q),G_=new Int32Array(q),H=[],it=(c,d)=>{let i=H.length;H.push([d,c]);while(i){const u=i-1>>1;if(H[u][0]<=d)break;H[i]=H[u];i=u}H[i]=[d,c]},cek=()=>{const r=H[0],l=H.pop();if(H.length){let i=0;for(;;){let j=2*i+1;if(j>=H.length)break;if(j+1<H.length&&H[j+1][0]<H[j][0])j++;if(H[j][0]>=l[0])break;H[i]=H[j];i=j}H[i]=l}return r};
 const ara=(S,T,ek)=>{D.fill(1e9);H.length=0;for(const c of S){D[c]=0;G_[c]=-1;it(c,0)}while(H.length){const[d,c]=cek();if(d>D[c])continue;if(T.has(c)){const P=[];for(let u=c;u>=0;u=G_[u])P.push(u);return P.reverse()}const x=c%n,y=c/n|0;for(let b=-1;b<2;b++)for(let a=-1;a<2;a++){if(!a&&!b)continue;const p=x+a,r=y+b;if(p<0||r<0||p>M||r>M)continue;const o=r*n+p;let w=C[o];if(w>1e8)continue;if(a&&b&&(C[c+a]>1e8||C[c+b*n]>1e8))continue;w=ag[o]?ek?.35:1:w+(yk[o]?2.2:0);const v=Math.fround(d+w*(a&&b?1.414:1));if(v<D[o]-1e-4){D[o]=v;G_[o]=c;it(o,v)}}}return null};
 const HP=[[n/2,n/2]];/* çizilen bütün noktalar: yeni yol eskisinin tam üstünden başlasın */
 const tak=p=>{let b=null,bs=2.6;for(const o of HP){const d=Math.hypot(o[0]-p[0],o[1]-p[1]);if(d<bs){bs=d;b=o}}return b||p};
 const cek2=(K,w,uc,ss)=>{let P=K.map(c=>[c%n+.5,(c/n|0)+.5]);if(HP.length){P[0]=tak(P[0]);if(ss)P[P.length-1]=tak(P[P.length-1])}if(uc)P.push(...uc);for(let t=0;t<5;t++)P=P.map((p,i)=>{if(!i||i==P.length-1)return p;let x=0,y=0,s=0;for(let j=-2;j<3;j++){const u=P[Math.max(0,Math.min(P.length-1,i+j))],g=3-Math.abs(j);x+=u[0]*g;y+=u[1]*g;s+=g}return[x/s,y/s]});
  const O=[];for(const z of[0,1]){const R=P.map(p=>z?[n-p[0],n-p[1]]:p),F=[];R.forEach((p,i)=>{if(i%2==0||i==R.length-1)F.push(Math.round(p[0]*20)/20,Math.round(p[1]*20)/20);const o=R[i+1]||p;for(let u=0;u<3;u++){const x=p[0]+(o[0]-p[0])*u/3,y=p[1]+(o[1]-p[1])*u/3;if(x<0||y<0||x>=n||y>=n)continue;ag[I(x,y)]=1;for(let b=-3;b<4;b++)for(let a=-3;a<4;a++){const X=(x|0)+a,Z=(y|0)+b;if(X<0||Z<0||X>M||Z>M)continue;const c=Z*n+X;yk[c]=1;if(sil&&(m[c]&&m[c]<5)&&!(hz&&hz[c])&&Math.hypot(X+.5-x,Z+.5-y)<(m[c]==1?1.5:1.15))m[c]=0}}O.push(p)});if(F.length<6)F.push(...F.slice(-2));Y[w].push(F)}HP.push(...O)};
 const bs=L.bs.slice(0,k==8?8:k>4?10:k?4:2).map(b=>[b[0],b[1]]),iki=A=>A.flatMap(([x,y])=>[I(x,y),ay(I(x,y))]),or=I(L.c,L.c);ag[or]=ag[ay(or)]=1;
 const bagla_=(w,A,uc)=>{if(uc)for(const c of A)if(ag[c]&&!uc.get(c).c9){uc.get(c).c9=1;if(uc.get(ay(c)))uc.get(ay(c)).c9=1;cek2([c],w,uc.get(c))}/* ayağı zaten yolun üstünde */const T=new Set(A.filter(c=>!ag[c]));for(let g=0;T.size&&g<200;g++){const S=[];for(let i=0;i<q;i++)if(ag[i])S.push(i);const C0=[];for(const c of T)if(C[c]>1e8){C0.push([c,C[c]]);C[c]=2}const P=ara(S,T,0);for(const[c,v]of C0)C[c]=v;if(!P)break;const c=P[P.length-1];cek2(P,w,uc&&uc.get(c));T.delete(c);T.delete(ay(c))}};
 bagla_('a',bs.map(p=>I(...p)).concat(iki(L.yk||[])));
 /* tepe yolları: rampanın ayağından üstteki düzlüğe */
 const uc=new Map;for(const[x,y,u,v]of tp||[])for(const z of[0,1]){const f=(a,b)=>z?[n-a,n-b]:[a,b],R=[];for(let i=1;i<7;i++)R.push(f(u+(x-u)*i/6,v+(y-v)*i/6));uc.set(I(...f(u,v)),R)}
 bagla_('t',iki(L.piles.concat(L.oil)));bagla_('t',[...uc.keys()],uc);
 /* üsler arası çevre yolu: yalnız ağda olmayan parçaları çizilir */
 const s=L.hal.filter(i=>i<bs.length),gr=new Set;if(bs.length>2)s.forEach((i,j)=>{const a=I(...bs[i]),b=I(...bs[s[(j+1)%s.length]]);if(gr.has(a+'_'+b)||gr.has(b+'_'+a))return;gr.add(a+'_'+b);gr.add(ay(a)+'_'+ay(b));const P=ara([a],new Set([b]),1);if(!P)return;let R=[];const bit=()=>{if(R.length>9)cek2(R,'t',null,1);R=[]};const A0=P.map(c=>ag[c]);P.forEach((c,i)=>{if(!A0[i]){if(!R.length&&i)R.push(P[i-1]);R.push(c)}else if(R.length){R.push(c);bit()}});bit()});
 return Y}
/* tepeler: üstü düz, her yanı yumuşak eğimli tümsek; kayası yok, her yönden çıkılır. Hücre değeri 5 (yer) ile 30 (üst) arası yükseklik */
let HARI_TP=1;function tepeler(m,n,r,cl,A,hz){const M=n-1,tp=[],k=(n<300?1:2)*(HARI_TP||1),ARA=n*.17;for(let i=0;i<k;i++)for(let z=0;z<2400;z++){const kc=(n<60?.72:1)*(z>1500?.5:z>800?.62:z>150?.75:1),S=(6+r()*1.6)*kc,R=(2.5+r()*1.4)*kc,f1=r()*TAU,f2=r()*TAU,x=(r()*n|0)+.5,y=(r()*n|0)+.5,a=(r()*16|0)/16*TAU,c=Math.cos(a),s=Math.sin(a),E=R+S*1.12,u=x+c*(E+.6),v=y+s*(E+.6),K=[];if(Math.hypot(n-2*x,n-2*y)<(E+2)*2||u<3||v<3||u>n-3||v>n-3)continue;/* tepeler seyrek durur */if(tp.some(p=>Math.hypot(p[0]-x,p[1]-y)<ARA))continue;let ok=1;const W=Math.ceil(E+3);
  for(let q=-W;q<=W&&ok;q++)for(let p=-W;p<=W;p++){const d=Math.hypot(p,q),X=(x|0)+p,Z=(y|0)+q;if(d>E+1.5)continue;const j=Z*n+X;if(X<1||Z<1||X>M-1||Z>M-1||m[j]||hz[j]||cl(X,Z,.4)){ok=0;break}/* çevresi tam yuvarlak değil */const g=Math.atan2(q,p),L=S*(1+.08*Math.sin(g*2+f1)+.04*Math.sin(g*3+f2));let t=Math.min(1,Math.max(0,(d-R)/L));t=t*t*(3-2*t);const h=Math.round(25*(1-t)*Math.min(1,kc*1.6));K.push([j,h?5+h:0,h?1:2])}
  if(!ok)continue;for(const[j,e,h]of K)for(const o of[j,n*n-1-j]){m[o]=e;hz[o]=h}tp.push([x,y,u,v]);break}return tp}
/* su hücreleri; cl: üs, maden ve kasaba çevresi */
function suCiz(m,h,L,N,r,cl,hz){const M=N-1,c=M/2,k=(p,q)=>{if(p<0||q<0||p>=N||q>=N||hz&&hz[q*N+p]||cl(p,q,.9))return;m[q*N+p]=m[(M-q)*N+M-p]=4},A=(N/48)**2;
 const kol=dik=>{for(let q=0;q<N;q++)for(let p=0;p<N;p++){const u=dik?q:p,v=dik?p:q,f=Math.abs(u-c)/N;if([.24,.4].some(z=>Math.abs(f-z)*N<1.7))continue;/* geçitler */if(Math.abs(v-NEH(u,N))<2.3+N*.006+.5*Math.cos((u-c)*.55))k(p,q)}};
 const bl=(R0,R1,n)=>{for(let i=0;i<n;i++){const x=3+r()*(N-6),y=3+r()*(N-6),R=R0+r()*(R1-R0),a=r()*TAU,s=.6+r()*.4;for(let q=-R-2|0;q<=R+2;q++)for(let p=-R-2|0;p<=R+2;p++){const u=p*Math.cos(a)+q*Math.sin(a),v=(q*Math.cos(a)-p*Math.sin(a))/s,w=Math.atan2(v,u);if(Math.hypot(u,v)<R*(.86+.16*Math.sin(w*3+i)))k((x|0)+p,(y|0)+q)}}};
 if(h.su=='nehir')kol(0);if(h.su=='ada'){kol(0);kol(1)}if(h.su=='gol')bl(3.4,6.6,Math.round(3.6*A));if(h.su=='bat')bl(1.3,2.8,Math.round(10*A));
 /* tek hücrelik kırıntıları sil */for(let q=0;q<N;q++)for(let p=0;p<N;p++)if(m[q*N+p]==4){let n=0;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const x=p+a,y=q+b;n+=x<0||y<0||x>=N||y>=N||m[y*N+x]==4}if(n<2)m[q*N+p]=0}}
/* kendi düzeni olan haritalar. k(x,y,v) hücreyi ve aynasını yazar; üs, maden ve kasaba çevresi boş kalır. Geçitler en az üç hücre */
/* sekiz tepe ölçüsü: w yarı en, D kenardan derinlik, L rampa boyu */
const tepeO=n=>{const w=clamp(n*.104,9.5,17);return{w,D:Math.round(8.5+w),L:n<110?9:11}};
function arzS(m,h,L,N,r,cl,hz){const M=N-1,c=M/2,A=(N/48)**2,H=Math.hypot,k=(x,y,v,e=.9)=>{x=Math.round(x);y=Math.round(y);if(x<0||y<0||x>=N||y>=N||hz&&hz[y*N+x]||cl(x,y,e))return;m[y*N+x]=m[(M-y)*N+M-x]=v},f=r()*TAU,ns=(x,y,s)=>vn(x*s+f*9,y*s+f*5);
 const her=F=>{for(let y=0;y<=c;y++)for(let x=0;x<N;x++)if(y<c||x<=c)F(x,y)},disk=(x,y,R,v,e)=>{for(let b=-Math.ceil(R);b<=R+1;b++)for(let a=-Math.ceil(R);a<=R+1;a++)if(H(a,b)<=R)k(x+a,y+b,v,e)};
 /* aralıklı duvar: u boyunca g genişliğinde kapılar */
 const kapi=(u,ar,g=2.4)=>{const z=((u%ar)+ar)%ar;return Math.min(z,ar-z)<g},dn=a=>(x,y)=>{const p=x-c,q=y-c;return[p*Math.cos(a)+q*Math.sin(a),q*Math.cos(a)-p*Math.sin(a)]};
 const S={
  /* çayır: ağaçtan çitlerle ayrılmış tarlalar */
  cit(){const w=15,z=12;her((x,y)=>{const X=Math.floor(x/w),Y=Math.floor(y/z);if(x%w==0&&ns(X*w,Y*z,.7)>.42&&y%z>1&&y%z<z-2||y%z==0&&ns(X*w+40,Y*z,.7)>.42&&x%w>1&&x%w<w-3)if(ns(x,y,.9)>.25)k(x,y,2,1.2)})},
  /* karlı ova: ovayı boydan boya kıvrılarak geçen donmuş ırmak */
  menderes(){her((x,y)=>{const d=x-c-Math.sin((y-c)/N*9)*N*.2;if(Math.abs(d)>3+N*.012+(ns(x,y,.2)-.5)*2||kapi(y-c,N*.19,2.8))return;k(x,y,4)})},
  /* kar dağları: ortadan geçen sıradağ, üç geçitli; eteklerinde ağaç */
  omurga(){const R=dn(-Math.PI/4);her((x,y)=>{const[u,v]=R(x,y),d=Math.abs(v-Math.sin(u/N*8)*N*.05);if(Math.abs(u)<4||Math.abs(Math.abs(u)-N*.3)<3)return;const w=1.6+N*.022+(ns(x,y,.22)-.5)*4;if(d<w)k(x,y,1,.4);else if(d<w+3&&ns(x,y,.8)>.66)k(x,y,2,1)})},
  /* sonbahar: dalgalı ağaç kuşakları */
  kusak(){her((x,y)=>{const v=(y-c)+Math.sin((x-c)/N*7)*N*.08,s=N<90?16:22,b=Math.abs(((Math.abs(v)+s*.35)%s)-s*.5);if(b<1.7&&!kapi(x-c+Math.sign(v)*5,19,2.6)&&ns(x,y,.9)>.22)k(x,y,2,1.2)})},
  /* sık orman: açıklıklarla bölünmüş gür ağaç */
  orman(){her((x,y)=>{const v=ns(x,y,.075);if(v<.5||Math.abs(v-.62)<.028)return;if(ns(x,y,1.3)>.36)k(x,y,2,1.6)})},
  /* kızıl kanyon: yan yana uzun kaya duvarları, şaşırtmalı geçitler */
  kanyon(){const R=dn(.5),s=N<90?14:19;her((x,y)=>{const[u,v]=R(x,y),w=v+Math.sin(u/N*9)*3,i=Math.round((Math.abs(w)-s*.5)/s),d=Math.abs(Math.abs(w)-s*.5-i*s);if(d>1.1+(ns(x,y,.3)-.5)*1.6)return;if(kapi(u*Math.sign(w)+i*11,27,3.4))return;k(x,y,1,.4)})},
  /* savan: ovaya serpilmiş kaya öbekleri, dibinde ağaç */
  obek(){const s=17;for(let y=s/2;y<N;y+=s)for(let x=s/2;x<N;x+=s){if(r()<.42)continue;const X=x+(r()-.5)*8,Y=y+(r()-.5)*8,R=1.2+r()*1.5;disk(X,Y,R,1,.5);disk(X+R,Y+(r()-.5)*2,R*.6,1,.5);for(let i=0;i<3;i++)k(X+(r()-.5)*7,Y+(r()-.5)*7,2,1)}},
  /* vaha: iki büyük göl, çevresi ağaçlık */
  vaha(){const a=.9,R=N*.125,X=c+Math.cos(a)*N*.27,Y=c+Math.sin(a)*N*.27;for(let y=0;y<N;y++)for(let x=0;x<N;x++){const p=x-X,q=y-Y,d=H(p,q),t=Math.atan2(q,p),L_=R*(1+.16*Math.sin(t*2+1)+.1*Math.sin(t*3));if(d<L_)k(x,y,4,.9);else if(d<L_+5&&ns(x,y,.9)>.62)k(x,y,2,1)}},
  /* gece: haritayı bölen yıkık sınır duvarları */
  sinir(){for(const o of[N*.17,N*.36])for(let x=0;x<N;x++){if(kapi(x-c+o,N<90?15:21,2.6))continue;for(const j of[0,1])if(ns(x,o*9+j,.8)>.2)k(x,c+o+j,3,.8)}},
  /* gün batımı: iri düz kaya kütleleri */
  mesa(){const D=[],n=Math.max(2,Math.round(.95*A));for(let i=0,z=0;i<n&&z<600;z++){const R=2.8+r()*(N<90?2:4),x=r()*N,y=r()*N;if(D.some(d=>[[x,y],[M-x,M-y]].some(q=>H(d[0]-q[0],d[1]-q[1])<d[2]+R+6))||H(M-2*x,M-2*y)<2*R+8)continue;i++;D.push([x,y,R]);for(let b=-9;b<10;b++)for(let a=-9;a<10;a++){const t=Math.atan2(b,a);if(H(a,b*1.25)<R*(1+.2*Math.sin(t*3+i)))k(x+a,y+b,1,.5)}}},
  /* sisli tepeler: ortayı saran kaya halkası, altı kapılı */
  halka(){for(const[Z,g]of N<90?[[N*.27,4]]:[[N*.2,4],[N*.37,6]])her((x,y)=>{const p=x-c,q=y-c,d=H(p,q),t=TAU/g,z=((Math.atan2(q,p)-g)%t+t)%t;if(Math.abs(d-Z)<1.2+(ns(x,y,.3)-.5)*2&&Math.min(z,t-z)*d>3)k(x,y,1,.4)})},
  /* köşeden köşeye geniş su; ortada ve iki yanda kara köprüsü */
  bogaz(){const G=.2+r()*.05,G2=.4;her((x,y)=>{const p=x-c,q=y-c,u=(p+q)/1.414,d=(p-q)/1.414+Math.sin(u/N*7)*N*.07;if([G,G2].some(g=>Math.abs(Math.abs(u)/N-g)*N<2.6+N*.008)||Math.abs(u)<3.4)return;if(Math.abs(d)<2.6+N*.05+(ns(x,y,.16)-.5)*3)k(x,y,4)})},
  /* ortadaki kasabayı iç içe saran su halkaları, her birinde geçitler */
  hendek(){const R=N<72?[10.5]:N<150?[.17*N,.33*N]:[.13*N,.24*N,.36*N];R.forEach((Z,i)=>{const g=i+2,o=f+i*.7;her((x,y)=>{const p=x-c,q=y-c,d=H(p,q),a=Math.atan2(q,p);if(Math.abs(d-Z)>1.7+N*.009+(ns(x,y,.2)-.5)*1.2)return;const t=Math.PI/g,z=((a-o)%t+t)%t,s=Math.min(z,t-z)*d;if(s>2.3)k(x,y,4)})})},
  /* kareli kaya duvarları, her duvarda bir kapı */
  labirent(){const q=N<72?8:10,o=c%q;for(let y=o-q;y<N+q;y+=q)for(let x=o-q;x<N+q;x+=q)for(const z of[0,1]){if(r()>.56)continue;const g=r()<.55?1+r()*(q-5):99;for(let i=-.5;i<=q+.5;i+=.5){if(i>g&&i<g+3.6)continue;const w=(ns(x+i,y+z*50,.5)-.5)*.9;for(const j of[0,.9])z?k(x+w+j,y+i,1,.2):k(x+i,y+w+j,1,.2)}}},
  /* çember kaya setleri, içi boş alan */
  krater(){const D=[],n=Math.round(2.6*A);for(let i=0,z=0;i<n&&z<900;z++){const R=3.6+r()*r()*(N<72?4:7),x=r()*N,y=r()*N;if(D.some(d=>H(d[0]-x,d[1]-y)<d[2]+R+3.2||H(M-d[0]-x,M-d[1]-y)<d[2]+R+3.2)||H(M-2*x,M-2*y)<2*R+3)continue;i++;D.push([x,y,R]);const a0=r()*TAU,g=R>6?3:2;for(let a=0;a<TAU;a+=.35/R){const t=TAU/g,s=((a-a0)%t+t)%t;if(Math.min(s,t-s)*R<2)continue;const u=R+(vn(a*2+i*7,3)-.5)*.8;k(x+Math.cos(a)*u,y+Math.sin(a)*u,1,.2);k(x+Math.cos(a)*(u+.8),y+Math.sin(a)*(u+.8),1,.2)}if(R>7)k(x,y,1,.2)}},
  /* aralarında set olan dikdörtgen su tarlaları */
  pirinc(){const w=9,z=7;her((x,y)=>{const X=Math.floor(x/w),Y=Math.floor(y/z);if(ns(X*w,Y*z,.055)<.47)return;if(x%w<w-2&&y%z<z-2)k(x,y,4,1.4);else if(x%w==w-1&&y%(z*2)==z-1&&ns(x,y,.9)>.62)k(x,y,2,1.4)})},
  /* sıra sıra ağaç, arada yol; birkaç gölet */
  kiraz(){her((x,y)=>{const X=Math.floor(x/16),Y=Math.floor(y/12);if(ns(X*16,Y*12,.05)<.44)return;const d=(X+Y)%2,a=d?y:x,b=d?x:y;if(a%4==1&&b%(d?16:12)<(d?13:9))k(x,y,2,1.4)});for(let i=0;i<1.6*A;i++){const x=r()*N,y=r()*N,R=2+r()*1.6;for(let j=0;j<3;j++)disk(x+(r()-.5)*3,y+(r()-.5)*3,R*(.7+r()*.3),4,1.2)}},
  /* kenardan içeri giren, uca doğru daralan deniz kolları */
  fiyort(){const n=Math.max(2,Math.round(N/22));for(const s of[0,1])for(let i=0;i<n;i++){let x=(i+.25+r()*.5)*N/n,y=-1,a=Math.PI/2+(r()-.5)*.7;if(s)[x,y]=[y,x],a-=Math.PI/2;const B=N*(.17+r()*.17),W=2.7+r()*1.2+N*.006;for(let t=0;t<B;t+=.7){const w=W*(1-t/B*.72);disk(x,y,w,4,.9);if(t>4&&r()<.16)k(x+Math.cos(a+1.57)*(w+1.6),y+Math.sin(a+1.57)*(w+1.6),1,.4);a+=(r()-.5)*.36;x+=Math.cos(a)*.7;y+=Math.sin(a)*.7}}},
  /* çatallanan lav kolları; aralıklı geçitler */
  lavn(){const kol=(x,y,a,B,W,z)=>{let g=6+r()*5;for(let t=0;t<B;t+=.6){g-=.6;if(g<-3.4-W)g=11+r()*7;if(g>0)disk(x,y,W*(.8+.35*vn(t*.4+a*9,z*5)),4,.9);if(z&&t>8&&r()<.035){kol(x,y,a+(r()<.5?.9:-.9),B*.45,W*.75,z-1)}a+=(r()-.5)*.42;x+=Math.cos(a)*.6;y+=Math.sin(a)*.6}},n=Math.max(2,Math.round(N/26));for(let i=0;i<n;i++){const s=r()<.5,x=s?-1:r()*N,y=s?r()*N:-1;kol(x,y,Math.atan2(c-y,c-x)+(r()-.5)*1.1,Math.min(N,115)*(.45+r()*.3),1.5+r()*.7,2)}},
  /* sokaklı fabrika yıkıntıları, aralarında zehir gölcükleri */
  zehir(){her((x,y)=>{const X=Math.floor(x/9),Y=Math.floor(y/8);if(ns(X*9,Y*8,.07)<.52)return;const a=x%9,b=y%8;if(a<5&&b<4&&(a==0||a==4||b==0||b==3)&&ns(x,y,.8)>.3)k(x,y,3,1.2)});for(let i=0;i<6*A;i++){const x=r()*N,y=r()*N,R=1.3+r()*1.9;let t=0;for(let b=-3;b<4;b++)for(let a=-3;a<4;a++){const X=(x|0)+a,Y=(y|0)+b;if(X>=0&&Y>=0&&X<N&&Y<N&&m[Y*N+X]==3)t=1}if(!t){disk(x,y,R,4,1);disk(x+R*.8,y+(r()-.5)*2,R*.75,4,1)}}},
  /* iç içe tapınak avluları ve sütunlu caddeler */
  antik(){const n=Math.round(1.7*A),D=[];for(let i=0,z=0;i<n&&z<600;z++){const w=5+(r()*4|0),e=4+(r()*3|0),x=2+r()*(N-4)|0,y=2+r()*(N-4)|0;if(D.some(d=>[[x,y],[M-x,M-y]].some(q=>Math.abs(d[0]-q[0])<d[2]+w+3&&Math.abs(d[1]-q[1])<d[3]+e+3)))continue;i++;D.push([x,y,w,e]);for(let b=-e;b<=e;b++)for(let a=-w;a<=w;a++){const kn=Math.abs(a)==w||Math.abs(b)==e,ic=Math.abs(a)==w-3&&Math.abs(b)<=e-3||Math.abs(b)==e-3&&Math.abs(a)<=w-3;if(Math.abs(a)<2||Math.abs(b)<2)continue;if(kn&&(a+b)%2==0||ic&&r()<.7)k(x+a,y+b,3,1)}}
   for(const z of[0,1])for(let i=-N/2;i<N/2;i+=3)for(const j of[-3,3])if(Math.abs(i)>5)z?k(c+j,c+i,3,.8):k(c+i,c+j,3,.8)},
  /* her üs kendi tepesinde: bir yanda tek rampa, kalan çevresi uçurum (31, geçilmez) */
  canak(){const{w,D,L:Z}=tepeO(N),B=BAS(N,8).map(q=>[q[0]|0,q[1]|0]);her((x,y)=>{let v=0;for(const[X,Y]of B){const dk=Y<12||Y>M-12,a=dk?x-X:y-Y,b=dk?(Y<12?y:M-y):(X<12?x:M-x),A_=Math.abs(a);if(A_>w+5||b>D+Z)continue;if(A_<=3&&b>D-4){const t=clamp((b-D+1)/Z,0,1);v=b<D?29:5+Math.round(24*(1-t));break}if(b>=D&&A_<=4){if(b<D+Z-2){v=31;break}continue}const R=5,p=A_-w+R,q=b-D+R,d=H(Math.max(p,0),Math.max(q,0))+Math.min(Math.max(p,q),0)-R+(ns(x,y,.21)-.5)*2.6;if(d<=0){v=30;break}if(d<=1.9){v=31;break}}if(v)m[y*N+x]=m[(M-y)*N+M-x]=v});L.yh=m.map(v=>v>4?v:0);
   for(let i=0;i<17*A;i++){const x=r()*N,y=r()*N,v=i%7?i%4?2:1:3,q=v==3?1:v==1?5:1+(r()*3|0);for(let j=0;j<q;j++){const a=Math.round(x+(r()-.5)*3),b=Math.round(y+(r()-.5)*3),e=m[b*N+a];if(a>1&&b>1&&a<M-1&&b<M-1&&(e==30&&v!=1||!e))k(a,b,v,1)}}}};
 S[h.sek]();
 if(h.sek!='pirinc')for(let q=0;q<N;q++)for(let p=0;p<N;p++)if(m[q*N+p]==4){let n=0;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const x=p+a,y=q+b;n+=x<0||y<0||x>=N||y>=N||m[y*N+x]==4}if(n<2)m[q*N+p]=0}}
/* menüdeki küçük harita resmi */
const HO={};function harRes(h){if(HO[h.id])return HO[h.id];const c=document.createElement('canvas'),W=112,H=62;c.width=W;c.height=H;const g=c.getContext('2d');let sd=h.id.charCodeAt(0)*91+h.id.length*37+h.id.charCodeAt(1);const r=()=>(sd=sd*16807%2147483647)/2147483647,s=v=>255*Math.pow(clamp(v,0,1),1/2.2),B0=h.gr?[.085,.12,.03]:[.33,.23,.12],T=h.T||[1,1,1],gn=(h.gun||['',3.15])[1]/3.15,mx=(q,k=1)=>{let v=q.map((x,i)=>x*T[i]);const l=v[0]*.3+v[1]*.59+v[2]*.11;v=v.map(x=>l+(x-l)*(h.D??1));if(h.S)v=v.map((x,i)=>x*(1-h.S*.85)+[.62,.68,.76][i]*h.S*.85);return`rgb(${v.map(x=>s(x*k*Math.max(.3,gn))|0)})`};
 g.fillStyle=mx(B0);g.fillRect(0,0,W,H);for(let i=0;i<70;i++){g.globalAlpha=.3;g.fillStyle=mx(B0,.6+r()*.9);g.beginPath();g.ellipse(r()*W,r()*H,4+r()*14,3+r()*7,r()*3,0,TAU);g.fill()}g.globalAlpha=1;
 g.strokeStyle='#7d7a73';g.lineWidth=3;g.beginPath();g.moveTo(8,H);g.bezierCurveTo(30,30,70,46,W,8);g.stroke();
 const su=suRk(h);g.fillStyle=g.strokeStyle=su;if(h.su=='nehir'||h.su=='ada'){g.lineWidth=8;g.beginPath();g.moveTo(-4,18);g.bezierCurveTo(34,52,74,6,W+4,44);g.stroke()}if(h.su=='ada'){g.beginPath();g.moveTo(44,-4);g.bezierCurveTo(74,20,34,40,66,H+4);g.stroke()}if(h.su=='gol'||h.su=='bat')for(let i=0;i<(h.su=='bat'?13:5);i++){const R=h.su=='bat'?3+r()*3:6+r()*6;g.beginPath();g.ellipse(r()*W,r()*H,R*1.4,R*.8,r()*2,0,TAU);g.fill()}
 for(let i=0;i<9*(h.kaya??1);i++){const x=r()*W,y=r()*H,R=3+r()*5,q=(h.K||[1,1,1]).map(v=>v*.2);g.fillStyle=`rgb(${q.map(v=>s(v*.45)|0)})`;g.beginPath();g.ellipse(x+1.5,y+1.5,R*1.2,R*.8,0,0,TAU);g.fill();g.fillStyle=h.S?'#dfe8ef':`rgb(${q.map(v=>s(v*1.3)|0)})`;g.beginPath();g.ellipse(x,y,R,R*.62,0,0,TAU);g.fill()}
 if(h.yik)for(let i=0;i<26;i++){g.fillStyle=i%2?'#4c4a47':'#8d8a83';g.fillRect(r()*W,r()*H,4+r()*7,3+r()*5)}
 for(let i=0;i<20*(h.agac??1);i++){const x=r()*W,y=r()*H,q=[.05,.085,.02].map((v,j)=>v*(h.F||[1,1,1])[j]*1.3);g.fillStyle='#0006';g.beginPath();g.arc(x+1,y+1,2.4,0,TAU);g.fill();g.fillStyle=`rgb(${q.map(v=>s(v)|0)})`;g.beginPath();g.arc(x,y,2.2,0,TAU);g.fill()}
  /* kendi düzeni olan harita: gerçek arazinin ortası çizilir */
 if(h.sek){g.fillStyle=mx(B0);g.fillRect(0,0,W,H);const n=h.y8?96:72,A=harta(5,n,h.y8?8:4,h.id),q=W/n,o=(n-H/q)/2,yk=(h.K||[1,1,1]).map(v=>v*.2);g.save();g.scale(q,q);g.translate(0,-o);g.globalAlpha=.3;for(let i=0;i<60;i++){g.fillStyle=mx(B0,.6+r()*.9);g.beginPath();g.ellipse(r()*n,r()*n,3+r()*8,2+r()*4,r()*3,0,TAU);g.fill()}g.globalAlpha=1;g.strokeStyle='#8a867c';g.lineWidth=1.5;g.lineCap='round';g.beginPath();yolC(g,A.yl);g.stroke();for(let y=0;y<n;y++)for(let x=0;x<n;x++){const e=A.m[y*n+x];if(h.y8&&(!e||e>4)){g.fillStyle=e==31?'#4a3a28':`rgba(255,236,196,${e?Math.max(0,e-5)/25*.4:0})`;g.fillRect(x,y,1.05,1.05);continue}if(!e||e>4)continue;if(e==4){g.fillStyle=su;g.fillRect(x,y,1.06,1.06);continue}g.fillStyle='#0005';g.fillRect(x+.4,y+.4,1.1,1.1);g.fillStyle=e==1?`rgb(${yk.map(v=>s(v*(.8+r()*.7))|0)})`:e==3?(r()<.5?'#8d8a83':'#b0a48c'):`rgb(${[.05,.085,.02].map((v,j)=>s(v*(h.F||[1,1,1])[j]*(1.1+r()*.6))|0)})`;e==2?(g.beginPath(),g.arc(x+.5,y+.5,.85,0,TAU),g.fill()):g.fillRect(x,y,1.05,1.05)}g.restore()}
 if(h.sis&&h.id!='kar'){g.globalAlpha=h.id=='sis'?.6:.16;g.fillStyle=h.sis[0];g.fillRect(0,0,W,H);g.globalAlpha=1}return HO[h.id]=c.toDataURL('image/jpeg',.85)}

/* haritada karışmasın diye rengi benzeyen ülkeler aynı savaşa girmez */
const BNZ=[['atlas','ingiliz','fransiz','azer'],['turk','cin'],['demir','alman','bozkir'],['golge','pakistan']],bnz=(a,b)=>a==b||BNZ.some(g=>g.includes(a)&&g.includes(b)),ayri=(L,f)=>{const o=[];for(const k of L)if(!bnz(k,f)&&!o.some(q=>bnz(q,k)))o.push(k);return o};
