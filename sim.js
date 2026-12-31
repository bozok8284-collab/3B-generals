/* Son Karargâh: kurallar, ekonomi, savaş ve bilgisayar rakip. */
let N=48;
const $=i=>document.getElementById(i),TAU=Math.PI*2,hyp=Math.hypot,clamp=(v,a,b)=>v<a?a:v>b?b:v;
/* ---------- veri ---------- */
const F={
 turk:{n:'Türkiye',c:'#e30a17',d:'#8c0a12',t:'SİHA ve hızlı zırhlılar',sw:'Tayfun füzeleri'},
 atlas:{n:'ABD',c:'#1d6dff',d:'#1c479c',t:'Hava gücü, lazer silahı',sw:'Yörünge ışını'},
 demir:{n:'Rusya',c:'#ffb01f',d:'#9c6406',t:'Ağır zırh, alev roketi',sw:'İskender yağmuru'},
 /* yalnız bilgisayar oynar */
 golge:{n:'Gölge',c:'#22c43a',d:'#127a22',t:'Çöl milisleri',sw:'Kara fırtına',ai:1},
 bozkir:{n:'Bozkır',c:'#ff8a12',d:'#9c4f06',t:'Bilgisayarın yedek ordusu',sw:'Ateş yağmuru',ai:1}};
{const a={};for(const f in F)if(F[f].ai){a[f]=F[f];delete F[f]}Object.assign(F,ULK,a)}
/* model ailesi: MF genel, MU_ belirli araç */
const MF=f=>F[f]&&F[f].m||(f=='bozkir'?'demir':f),MK=(f,k)=>F[f].u&&F[f].u[k]||MF(f);
const OYN=Object.keys(F).filter(f=>!F[f].ai);
const B={
 hq:{n:'Karargâh',c:2000,t:20,hp:2600,s:3,p:4,see:8},
 san:{n:'Santral',c:500,hp:700,s:2,p:10,t:8},
 ikm:{n:'İkmal',c:1200,hp:1000,s:2,p:-2,t:12,req:['san']},
 kis:{n:'Kışla',c:500,hp:800,s:2,p:-1,t:8,req:['san']},
 fab:{n:'Fabrika',c:1000,hp:1200,s:3,p:-3,t:13,req:['ikm']},
 tar:{n:'Taret',c:600,hp:650,s:1,p:-2,t:8,req:['kis'],see:7,r:6,dm:26,ra:1.2,w:'tur',mh:.5,i:'Her hedefe karşı ucuz savunma'},
 tic:{n:'Ticaret merkezi',c:2000,hp:900,s:2,p:-2,t:15,req:['ikm'],i:'Maden istemeden her 5 saniyede 60 dolar kazandırır'},
 mak:{n:'Makineli yuvası',c:400,hp:520,s:1,p:0,t:6,req:['kis'],see:6,r:5.6,dm:9,ra:5,w:'mg',mh:.5,i:'Piyadeyi biçer, enerji istemez'},
 fuz:{n:'Füze bataryası',c:900,hp:600,s:1,p:-3,t:10,req:['fab'],see:9,r:8.5,dm:46,ra:.9,w:'rkt',mh:.62,i:'Uçak, helikopter ve tanklara karşı, uzun menzil'},
 top:{n:'Ağır top',c:1600,hp:1100,s:2,p:-4,t:15,req:['hav'],see:9,r:12,dm:95,ra:.26,w:'art',mh:.75,i:'Çok uzağa top atar, havayı vuramaz'},
 laz:{n:'Lazer kulesi',c:1800,hp:800,s:1,p:-5,t:14,req:['hav'],see:8,r:7,dm:34,ra:2,w:'las',mh:1.2,i:'Her hedefe anında, en güçlü yakın savunma'},
 tes:{n:'Elektrik kulesi',c:1400,hp:760,s:1,p:-5,t:13,req:['fab'],see:7,r:5.8,dm:46,ra:.8,w:'tes',mh:1.45,i:'Yıldırım çarpar, yanındaki iki düşmana da sıçrar'},
 rmp:{n:'Roket rampası',c:1700,hp:720,s:2,p:-4,t:15,req:['hav'],see:9,r:13,dm:48,ra:.1,w:'him',vol:5,mh:.95,i:'Çok uzağa beşli roket atar, havayı vuramaz'},
 hav:{n:'Hava üssü',c:1000,hp:1100,s:4,p:-3,t:13,req:['fab']},
 sup:{n:'Süper silah',c:3000,hp:1200,s:2,p:-6,t:28,req:['hav']},
 okk:{n:'Özel Kuvvetler',c:2500,hp:1400,s:3,p:-2,t:16,req:['kis'],ul:'turk',i:'Bordo bereli 17 kişilik timler çıkarır, iki zırhlı araçla gelirler'},
 poh:{n:'Özel Harekât',c:2200,hp:1400,s:3,p:-2,t:15,req:['kis'],ul:'turk',i:'Yeşil bereli 17 kişilik polis timleri çıkarır, iki zırhlı araçla gelirler'},
 sur:{n:'Çelik sur',c:75,hp:900,s:1,p:0,t:1.1,see:3,i:'Düşman geçemez, önce yıkması gerekir. Sürükleyip boyunu ve yönünü ayarla'},
 kap:{n:'Sur kapısı',c:300,hp:1100,s:1,p:0,t:3,see:3,i:'Yalnız sana ve müttefiklerine açılır. Surun üstüne de konur'},
 ev:{n:'Sivil bina',c:0,hp:950,s:2,civil:1,see:6}};
const U={
 er:{n:'Tüfekçi',c:100,t:2.6,hp:62,v:1.6,r:3.6,dm:6,ra:2,w:'mg',from:'kis',q:'inf',z:.26},
 rok:{n:'Roketçi',c:250,t:5,hp:62,v:1.4,r:5,dm:32,ra:.5,w:'rkt',from:'kis',q:'inf',z:.26},
 kam:{n:'Kamyon',c:500,t:7,hp:260,v:2.3,from:'ikm',q:'veh',z:.42},
 cip:{n:'Zırhlı cip',c:400,t:5,hp:160,v:3.3,r:4,dm:9,ra:3,w:'mg',from:'fab',q:'veh',z:.38},
 tan:{n:'Tank',c:750,t:9,hp:390,v:1.9,r:4.6,dm:38,ra:.6,w:'sh',from:'fab',q:'veh',z:.46},
 obu:{n:'Obüs',c:1000,t:12,hp:170,v:1.3,r:9,dm:75,ra:.24,w:'art',from:'fab',q:'veh',z:.46},
 hel:{n:'Helikopter',c:1100,t:12,hp:230,v:3.1,r:4.6,dm:27,ra:1.1,w:'rkt',from:'hav',q:'air',z:.5},
 jet:{n:'Savaş uçağı',c:1200,t:12,hp:190,v:7.5,r:5.2,dm:105,ra:3,w:'rkt',from:'hav',q:'air',z:.5},
 doz:{n:'Kepçe',c:600,t:7,hp:320,v:2.1,from:'hq',q:'veh',z:.46},
 oz:{n:'Özel',c:1400,t:15,hp:420,v:2,r:6,dm:60,ra:.8,w:'las',from:'fab',q:'veh',z:.52,req:['hav']}};
/* ek: ülkenin ikinci özel silahı */
Object.assign(U,{
 kes:{n:'Nişancı',c:450,t:7,hp:48,v:1.5,r:7.6,dm:88,ra:.36,w:'snp',from:'kis',q:'inf',z:.26,hid:1,i:'Gizlenir, çok uzaktan tek kurşunla piyade indirir'},
 hvn:{n:'Havancı',c:400,t:7,hp:58,v:1.25,r:7.2,dm:40,ra:.42,w:'hvn',from:'kis',q:'inf',z:.26,req:['fab'],i:'Duvarın arkasına mermi düşürür, bina ve kalabalığa karşı'},
 alv:{n:'Alevci',c:350,t:6,hp:95,v:1.6,r:2.5,dm:9,ra:6,w:'alv',from:'kis',q:'inf',z:.27,req:['fab'],i:'Yakından alev püskürtür, evleri ve piyadeyi yakar'},
 sih:{n:'Sıhhiyeci',c:300,t:6,hp:70,v:1.7,r:3,dm:3,ra:1.6,w:'mg',from:'kis',q:'inf',z:.26,heal:'inf',hl:7,i:'Yakınındaki piyadeyi iyileştirir'},
 zpt:{n:'Muharebe aracı',c:650,t:8,hp:290,v:2.4,r:5.2,dm:17,ra:2.3,w:'ot',from:'fab',q:'veh',z:.45,i:'Otomatik top: piyadeye, hafif araca ve helikoptere karşı'},
 hsv:{n:'Uçaksavar',c:700,t:9,hp:210,v:2.2,r:9.5,dm:46,ra:.8,w:'sam',from:'fab',q:'veh',z:.45,see:9,i:'Yalnız havayı vurur, en uzun menzilli uçaksavar'},
 emp:{n:'Elektronik harp',c:1100,t:13,hp:200,v:1.9,r:6.8,dm:26,ra:.17,w:'emp',from:'fab',q:'veh',z:.46,req:['hav'],i:'Aracı, helikopteri ve savunmayı 3 saniye kilitler'},
 onr:{n:'Kurtarma aracı',c:600,t:9,hp:340,v:1.9,r:3,dm:4,ra:2,w:'mg',from:'fab',q:'veh',z:.46,heal:'veh',hl:11,i:'Yakınındaki araçları savaş içinde onarır'},
 mkn:{n:'Makineli',c:250,t:5,hp:82,v:1.3,r:4.7,dm:6,ra:6,w:'mg',from:'kis',q:'inf',z:.27,i:'Ağır makineli tüfek, piyadeyi biçer'},
 bmc:{n:'Bombacı',c:300,t:5,hp:75,v:1.5,r:4.8,dm:24,ra:.8,w:'gl',from:'kis',q:'inf',z:.26,i:'Bomba atar, küçük alana hasar verir'},
 haf:{n:'Hafif tank',c:500,t:6,hp:240,v:2.9,r:4.5,dm:25,ra:.85,w:'sh',from:'fab',q:'veh',z:.42,i:'Ucuz ve hızlı tank'},
 agr:{n:'Ağır tank',c:1800,t:18,hp:980,v:1.25,r:5.1,dm:66,ra:.62,w:'sh',from:'fab',q:'veh',z:.6,req:['hav'],i:'Kalın zırh, büyük top'},
 avc:{n:'Tank avcısı',c:950,t:11,hp:230,v:1.9,r:7.8,dm:100,ra:.28,w:'ray',from:'fab',q:'veh',z:.46,req:['tic'],i:'Elektromanyetik top, tankı çok uzaktan deler'},
 alt:{n:'Alev tankı',c:800,t:10,hp:430,v:1.9,r:3.3,dm:17,ra:6,w:'alv',from:'fab',q:'veh',z:.47,i:'Piyadeyi ve binaları yakar'},
 rob:{n:'Robot araç',c:450,t:6,hp:140,v:2.7,r:5.2,dm:20,ra:1.3,w:'gl',from:'fab',q:'veh',z:.34,i:'İnsansız, küçük ve hızlı, bomba atar'},
 bal:{n:'Balistik füze',c:2200,t:22,hp:200,v:1.3,r:16,dm:270,ra:.06,w:'bal',from:'fab',q:'veh',z:.52,req:['sup'],i:'Haritanın yarısı kadar uzağa dev füze atar'},
 kmk:{n:'Kamikaze dron',c:350,t:5,hp:45,v:4.2,r:.75,dm:150,ra:1,w:'kmz',from:'hav',q:'air',z:.3,i:'Hedefe dalar ve patlar, tek kullanımlık'}});
/* ağır araçlar (modelleri agir.js). px kulenin gövdedeki yeri, tw namlu aralığı (sırayla ateş), ml namlu boyu, uh namlu yüksekliği */
Object.assign(U,{
 dtk:{n:'Dörtlü top',c:700,t:9,hp:230,v:2.3,r:6,dm:12,ra:6.5,w:'flak',from:'fab',q:'veh',z:.46,px:-.33,tw:.14,ml:.62,uh:.62,i:'Kamyon üstünde dört namlu: uçağı, helikopteri ve piyadeyi biçer'},
 zdt:{n:'Zırhlı dörtlü',c:1050,t:12,hp:420,v:2,r:6.6,dm:16,ra:6.5,w:'flak',from:'fab',q:'veh',z:.48,px:-.32,tw:.2,ml:.55,uh:.5,req:['tic'],i:'Yarım paletli, zırhlı uçaksavar. Dörtlü topun ağırı'},
 krt:{n:'Koca tüp',c:900,t:11,hp:240,v:2,r:8.5,dm:105,ra:.2,w:'him',vol:2,from:'fab',q:'veh',z:.47,px:-.33,ml:.4,uh:.65,req:['tic'],i:'İki dev tüpten ağır roket atar, binaya ve kalabalığa karşı'},
 grd:{n:'Grad',c:1200,t:13,hp:200,v:2.2,r:12,dm:24,ra:.1,w:'him',vol:10,from:'fab',q:'veh',z:.48,px:-.36,ml:.35,uh:.6,req:['tic'],i:'Çok uzağa onlu roket yağdırır'},
 fzk:{n:'Füzeli araç',c:950,t:11,hp:220,v:2.1,r:12,dm:120,ra:.4,w:'sam',from:'fab',q:'veh',z:.48,px:-.36,ml:.4,uh:.65,see:10,req:['tic'],i:'Yalnız havayı vurur, tek füzesi uçağı düşürür'},
 ckt:{n:'Çift namlu',c:2400,t:20,hp:1250,v:1.1,r:5.4,dm:62,ra:1.15,w:'sh',from:'fab',q:'veh',z:.66,tw:.31,ml:1.1,uh:.52,req:['hav'],i:'İki büyük toplu dev tank'},
 kkt:{n:'Komuta tankı',c:3000,t:25,hp:1400,v:1,r:5.4,dm:62,ra:1.1,w:'sh',from:'fab',q:'veh',z:.68,tw:.34,ml:1.1,uh:.5,mk:1,heal:'veh',hl:9,req:['hav'],i:'Çift top, havayı da vuran döner makineliler ve yakınındaki araçları onaran kule'},
 nkt:{n:'Nükleer top',c:2800,t:24,hp:300,v:1.05,r:14,dm:210,ra:.075,w:'nks',from:'fab',q:'veh',z:.66,px:-.03,ml:.58,uh:.69,req:['hav'],i:'Çok uzağa nükleer mermi atar, düştüğü yerde radyasyon kalır'},
 nk6:{n:'Altılı top',c:3600,t:28,hp:340,v:1,r:12,dm:85,ra:.07,w:'nkk',vol:6,from:'fab',q:'veh',z:.66,px:-.09,ml:.32,uh:.61,req:['hav'],i:'Altı namludan art arda küçük nükleer mermi'}});
/* özel timler: 17 kişi ve iki zırhlı araç. rol: ad, kişi, silahını aldığı asker */
const TROL={ko:{n:'Tim komutanı',a:1,k:'er'},kn:{n:'Keskin nişancı',a:2,k:'kes'},rk:{n:'Roketatarcı',a:2,k:'rok'},mk:{n:'Makineli tüfekçi',a:2,k:'mkn'},sh:{n:'Sıhhiyeci',a:2,k:'sih'},ta:{n:'Taarruzcu',a:8,k:'er'}},TBN={okk:'Özel Kuvvetler timi',poh:'Özel Harekât timi'},isS=k=>k=='sur'||k=='kap';
for(const b in TBN){for(const q in TROL){const T=TROL[q],a=U[T.k];U[b+q]={...a,n:T.n,hp:Math.round(a.hp*(q=='ko'?3.4:2.6)),dm:a.dm*(b=='okk'?1.8:1.65),v:Math.max(a.v,b=='okk'?1.6:1.75),r:a.r+(q=='kn'?1.4:.9),see:q=='ko'||q=='kn'?9:7,c:300,from:'-',rl:q,tb:b,req:[]}}
 U[b+'ar']={n:b=='okk'?'Tim aracı':'Polis zırhlısı',c:700,t:9,hp:620,v:2.8,r:5,dm:16,ra:4,w:'mg',from:'-',q:'veh',z:.42,rl:'ar',tb:b,yer:9};
 U['t'+b]={n:TBN[b],c:b=='okk'?5200:4600,t:b=='okk'?30:26,hp:100,v:1.6,q:'inf',z:.26,from:b,tim:b,i:'17 kişi ve 2 zırhlı araç: komutan, 2 keskin nişancı, 2 roketatarcı, 2 makineli tüfekçi, 2 sıhhiyeci, 8 taarruzcu'}}
U.ek={n:'Özel',c:1500,t:16,hp:220,v:1.7,r:11,dm:42,ra:.12,w:'him',from:'fab',q:'veh',z:.48,req:['hav']};
const MOD={
 turk:{er:{n:'Mehmetçik',hp:70},rok:{n:'Karaok',dm:36},cip:{n:'Kirpi',c:450,hp:250,v:2.9,dm:10},tan:{n:'Altay',hp:410,v:2.05,dm:40},obu:{n:'Fırtına',ra:.31,r:9.5},hel:{n:'Atak',c:1000,dm:30,v:3.3},jet:{n:'KAAN',c:1100},
  oz:{n:'Korkut',c:1100,hp:380,v:2.1,r:6.6,dm:15,ra:5.5,w:'flak',z:.46,i:'Çift 35 mm top: uçağı, helikopteri ve piyadeyi biçer'},ek:{n:'Bayraktar',c:900,t:11,hp:150,v:2.5,r:7.2,dm:78,ra:.42,w:'mam',from:'hav',q:'air',z:.45,i:'Uzaktan akıllı mühimmat bırakan SİHA, tank avcısı'}},
 atlas:{er:{n:'Piyade'},rok:{n:'Javelin',dm:38,c:300},cip:{n:'Humvee'},tan:{n:'Abrams',c:700,hp:430,dm:41},obu:{n:'Paladin',dm:84},hel:{n:'Apache',c:900,hp:300,dm:33},jet:{n:'Raptor',c:1000,hp:240},oz:{n:'Lazer tankı',i:'Hedefe anında vuran lazer'},ek:{n:'HIMARS',vol:6,dm:54,ra:.14,i:'Çok uzağa altı güdümlü roket atar'}},
 demir:{er:{n:'Muhafız',c:80},rok:{n:'Kornet'},cip:{n:'BTR',c:450,hp:230,v:2.8,dm:11},tan:{n:'T-90',c:600,hp:450},obu:{n:'Msta'},hel:{n:'Ka-52',hp:270},jet:{n:'Su-57'},oz:{n:'Terminatör',c:1700,hp:1050,v:1.2,r:4.8,dm:95,ra:.55,w:'sh',z:.62,i:'En ağır zırh, çift namlu'},ek:{n:'TOS-1',c:1400,hp:480,v:1.4,r:6.8,dm:40,ra:.11,w:'ter',vol:8,z:.5,i:'Sekiz termobarik roket, düştüğü yeri yakar'}},
 golge:{jet:{c:1000},oz:{n:'Hayalet',c:900,hp:220,v:3,r:4.4,dm:85,ra:.5,w:'rkt',hid:1,z:.42},er:{c:75},cip:{c:300},obu:{n:'Roketatar'}}};
MOD.bozkir={tan:MOD.demir.tan,oz:MOD.demir.oz};
/* yeni birliklerin ülke adları ve farkları */
{const Y={turk:{kes:{n:'Komando',dm:96},hvn:{n:'Havancı'},alv:{n:'Alevci'},sih:{n:'Sıhhiyeci'},zpt:{n:'Kaplan',v:2.6},hsv:{n:'Hisar-A',ra:.9},emp:{n:'Koral',r:7.6},onr:{n:'Kurtaran'},kmk:{n:'Kargu',c:300}},
 atlas:{kes:{n:'Ranger',r:8.2},zpt:{n:'Bradley',hp:320},hsv:{n:'Avenger',c:600,v:2.6},emp:{n:'Growler'},onr:{n:'Hercules',hl:13},kmk:{n:'Coyote',v:4.8}},
 demir:{kes:{n:'Spetsnaz',hp:58},alv:{n:'Alevci',dm:11,hp:115},zpt:{n:'BMP-3',dm:20},hsv:{n:'Pantsir',c:800,hp:250,ra:1},emp:{n:'Krasuha'},onr:{n:'BREM'},kmk:{n:'Lancet',dm:180,c:400}},
 golge:{kes:{n:'Çöl avcısı',c:380},zpt:{n:'Toplu pikap',c:450,hp:200,v:2.7},hsv:{n:'Füzeli pikap',c:550,hp:160},emp:{n:'Karıştırıcı'},onr:{n:'Çekici'},kmk:{n:'Eşek arısı',c:250,dm:120}},bozkir:{}};for(const f in Y)Object.assign(MOD[f],Y[f]);
 const Z={turk:{haf:'Tulpar',agr:'Altay T2',avc:'Şahi',rob:'Barkan',bal:'Bora',alt:'Yalaza'},atlas:{haf:'Booker',agr:'Abrams X',avc:'Railgun',rob:'Ripsaw',bal:'ATACMS',alt:'Zippo'},demir:{haf:'Sprut',agr:'Armata',avc:'Krizantem',rob:'Uran-9',bal:'İskender',alt:'Buratino'}};for(const f in Z)for(const k in Z[f])MOD[f][k]={n:Z[f][k]};
 const A={turk:{dtk:'Gökdeniz',krt:'Boran',grd:'Sakarya',fzk:'Sungur',ckt:'Kurtboğan',kkt:'Serdar'},demir:{krt:'Uragan',fzk:'Neva',ckt:'Mamut',kkt:'Voyvoda'},atlas:{ckt:'Goliath',kkt:'Marshal'},golge:{dtk:'Dörtlü pikap',krt:'Yaban arısı'}};for(const f in A)for(const k in A[f])MOD[f][k]={...MOD[f][k],n:A[f][k]};
 /* yeni ülkeler: özel araçlar model ailesinden, adlar kendilerinden */
 for(const f in ULK){const L=ULK[f];MOD[f]={};for(const k of['oz','ek'])MOD[f][k]={...MOD[L.u[k]||L.m][k]};for(const k in L.ad)MOD[f][k]={...MOD[f][k],n:L.ad[k]}}}
const UD={};for(const f in F){UD[f]={};for(const k in U){if(k=='ek'&&!MOD[f].ek)continue;const u=UD[f][k]={...U[k],...(MOD[f][k]||{})};u.see=U[k].see||6;/**/if(f=='atlas')u.see=8;if(k=='ek')u.see=8;if(f=='golge')u.v*=1.2;const z=F[f].z;if(z)for(const g in z)if(g=='all'||g==u.q||TUR[g]?.includes(k))for(const p in z[g])if(u[p]!=null)u[p]=p=='see'?u[p]+z[g][p]:p=='c'?Math.round(u.c*z[g].c/10)*10:u[p]*z[g][p];/* kara birlikleri ağırbaşlı yürür (1.52): asker ve araç %20, ikmal kamyonu %10 yavaş */if(u.q!='air'&&u.v)u.v*=k=='kam'?.9:.8}}
/* ülkeye özel savunma */
const BM_={turk:{fuz:{n:'Hisar',ra:1.25,i:'Seri ateşli hava savunma füzesi'},laz:{n:'Gökberk',ra:2.5,dm:30,i:'Hızlı atan lazer, SİHA ve helikopter avcısı'},mak:{n:'Sarp kulesi',r:6.2}},
 atlas:{fuz:{n:'Patriot',dm:62,i:'Uçağa ve tanka karşı güçlü füze'},laz:{n:'Lazer kulesi',r:7.6}},
 demir:{fuz:{n:'S-400',r:10.5,ra:.8,dm:52,i:'En uzun menzilli hava savunması'},top:{n:'Malka topu',dm:115},laz:{n:'Peresvet',dm:42,ra:1.7}}},BD={};
for(const f in F){BD[f]={};for(const k in B)BD[f][k]={...B[k],...(BM_[F[f].m?'-':f]?.[k]||{})}}
/* 1.53 denge: savunma silahları %35 sert vurur ve %30 dayanıklıdır, birliklerin vuruşu %7 hafifler */
const SVG_=q=>{if(q.w){q.dm=Math.round(q.dm*1.35);q.hp=Math.round(q.hp*1.3/10)*10}};for(const f in F){for(const k in BD[f])SVG_(BD[f][k]);for(const k in UD[f])if(UD[f][k].dm)UD[f][k].dm*=.93}for(const k in B)SVG_(B[k]);
/* mermi türleri: dik atış ve roket */
const ARC={nks:1,nkk:1,art:1,him:1,ter:1,hvn:1,gl:1,bal:1},RK={bal:1,rkt:1,tur:1,him:1,ter:1,mam:1,sam:1},SPL={nks:2.5,nkk:1.3,gl:.8,bal:2.3,hvn:1.1,art:1.4,him:1.25,ter:1.55,mam:.8};
const W={nks:{inf:1.3,veh:1,bld:1.5,air:0},nkk:{inf:1.2,veh:1,bld:1.4,air:0},ray:{inf:.4,veh:1.25,bld:.5,air:0},gl:{inf:1.15,veh:.55,bld:.9,air:0},bal:{inf:1,veh:1,bld:1.6,air:0},tes:{inf:1.2,veh:1.05,bld:.4,air:.9},snp:{inf:1,veh:.12,bld:.05,air:.1},hvn:{inf:1.1,veh:.5,bld:1.25,air:0},alv:{inf:1.6,veh:.6,bld:1.3,air:0},ot:{inf:.8,veh:.85,bld:.45,air:.8},sam:{inf:0,veh:0,bld:0,air:1.5},emp:{inf:.05,veh:1,bld:.5,air:1},kmz:{inf:1,veh:1.5,bld:1.3,air:0},mg:{inf:1,veh:.35,bld:.25,air:.5},rkt:{inf:.35,veh:1,bld:.8,air:1.2},sh:{inf:.55,veh:1,bld:1,air:0},art:{inf:1,veh:.8,bld:1.7,air:0},las:{inf:1,veh:1.1,bld:.8,air:1},flak:{inf:1.1,veh:.55,bld:.35,air:1.9},mam:{inf:.7,veh:1.35,bld:.9,air:0},him:{inf:.9,veh:1,bld:1.4,air:0},ter:{inf:1.7,veh:.85,bld:1.3,air:0},tur:{inf:.8,veh:1,bld:.5,air:1.1}};
const SV={kam:1,doz:1},dfn=k=>!!(B[k]&&B[k].w);
const UP={yelek:{n:'Çelik yelek',c:1000,t:20,from:'kis',i:'er',d:'Piyade %25 az hasar alır'},yuk:{n:'Hızlı yükleme',c:1000,t:18,from:'ikm',i:'kam',d:'Kamyonlar %20 fazla getirir'},zirh:{n:'Kompozit zırh',c:1500,t:26,from:'fab',i:'tan',d:'Araçlar %20 az hasar alır'},mermi:{n:'Delici mermi',c:1500,t:26,from:'fab',i:'obu',d:'Tank ve obüs %25 güçlü'},gudum:{n:'Lazer güdüm',c:1500,t:24,from:'hav',i:'jet',d:'Roketler %25 güçlü'}};
const PW={bom:{n:'Bombardıman',cd:90,d:'Seçtiğin noktayı bombalar'},par:{n:'Paraşütçü',cd:110,d:'4 tüfekçi, 2 roketçi indirir'},tam:{n:'Saha onarımı',cd:70,d:'Alandaki birlikleri iyileştirir'}};
/* ad, gelir, ilk saldırı sn, ordu büyüklüğü, üretim hızı, kıdemli çıkan birlik oranı */
const LV=[['Kolay',.7,300,.6],['Orta',1,210,1],['Zor',1.4,130,1.3],['Çok zor',2,110,1.5,1.5,.35],['Acımasız',3,90,1.8,2.1,.7],['Efsane',4.5,70,2.1,3,1]],RANK=[250,900,2200],SWT=150;
/* gelir: her kuruş kaynağıyla sayılır. s: kam kamyon, pet petrol, tic ticaret, kas kasaba, san sandık, gan ganimet */
const GN={kam:'Kamyonlar',pet:'Petrol kuyuları',tic:'Ticaret merkezi',kas:'Kasaba vergisi',san:'Para sandıkları',gan:'Ganimet'};
function pay(o,g,s,x,y){if(!(g>0))return;const p=G.p[o];if(!MIS){p.m+=g;p.inc=p.inc||{};p.inc[s]=(p.inc[s]||0)+g;p.ac=(p.ac||0)+g}if(!o&&x!=null&&g>=30)fx.push({k:'tx',x,y,s:'+'+g,t:0,d:1})}
/* ---------- durum ---------- */
/* MIS: arkadaşının kurduğu savaşta misafirsin; can, para, ölüm ve üretim ondan gelir (ag.js). KS: komutu yürütülen oyuncunun seçimi */
let MIS=0,KS=[];
let G=null,I=new Map,blk=new Int32Array(N*N),fc=new Map,vis=new Uint8Array(N*N),dirty=true;
let sel=[],tab='b',mode=null,cam={x:9,y:38,z:20,yaw:-.55},vw=0,vh=0,paused=false,live=false,boxM=false,boxR=null,hov=null,force=true,note='',noteT=0,noteA=false;
/* NU: sahipsiz. Oyuncular 0..9, 0 sensin. tm takım (0: takımsız), aynı takım birbirine ateş etmez ve gördüğünü paylaşır */
/* ateşin çıktığı yer yeni namluların ucuna denk gelir: [ileri, yükseklik, yan] */
const NUC={tan:[.69,.205],obu:[.71,.37],zpt:[.39,.225],haf:[.48,.175],agr:[.82,.25],avc:[.65,.25],alt:[.38,.18],ckt:[.77,.29,.19],kkt:[.79,.3,.2]},NUO={turk:[.52,.27,0,.11],atlas:[.38,.24],demir:[.72,.27,0,.18]};
for(const f in UD)for(const k in UD[f]){const m=MK(f,k),q=k=='oz'?NUO[m]:m=='golge'&&/^(tan|obu|zpt)$/.test(k)?0:NUC[k];if(!q)continue;const u=UD[f][k];u.ml=q[0];u.uh=q[1];if(q[2])u.tw=q[2];if(q[3])u.cn=q[3]}
const NU=99,YK=.7,/* santral öbürlerinden küçük, sur parçası tam kare */bOl=k=>k=='san'?.59:isS(k)?1:YK,al=(a,b)=>a==b||!!(G.p[a]&&G.p[b]&&G.p[a].tm&&G.p[a].tm==G.p[b].tm),RC=o=>G.p[o].c||F[G.p[o].f].c,ALLP=()=>G.p.map((p,i)=>i);const ud=e=>B[e.k]?(e.o<NU?BD[G.p[e.o].f]:B)[e.k]:UD[G.p[e.o].f][e.k],isB=e=>e.b===1,foe=(a,b)=>b.o<NU&&!al(a.o,b.o),ix=(x,y)=>(y|0)*N+(x|0),inn=(x,y)=>x>=0&&y>=0&&x<N&&y<N;
const kind=e=>isB(e)?'bld':e.ld?'veh':ud(e).q;
function rng(s){return()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
/* harita düzeni: üs köşede, kasaba ortada; büyük haritada boş köşelere yeni kasaba, maden ve kuyu gelir. Karşı taraf hep aynadaki görüntü. */
/* k: 1 iki üs, 4 dört köşe, 10 on üs. x,y üs ortası; sx,sy üssün yönü. Sıra: köşeler, sonra kenar ortaları; çiftler birbirinin aynası */
function BAS(n,k,th){if(k!=8&&th&&DZN[th])return usYer(n,k,th);if(k==8){const a=8.5,z=n-8.5,u=Math.round(n*.34)+.5,v=n-Math.round(n*.29)-.5;return[[u,z,1,1],[n-u,a,-1,-1],[n-u,z,-1,1],[u,a,1,-1],[a,v,1,1],[z,n-v,-1,-1],[a,n-v,1,-1],[z,v,-1,1]]}const a=8.5,z=n-8.5,m=(n/2|0)+.5,u=Math.round(n/3)+.5,w=Math.round(n*2/3)+.5,L=[[a,z,1,1],[z,a,-1,-1],[z,z,-1,1],[a,a,1,-1]];if(k>4)L.push([a,m,1,1],[z,n-m,-1,-1],[u,z,1,1],[n-u,a,-1,-1],[w,z,1,1],[n-w,a,-1,-1]);return L}
/* haritanın çevresinde dolaşma sırası */
const HAL=(k,n,th)=>k!=8&&th&&DZN[th]?(B=>{const a=B.map(b=>Math.atan2(b[1]-n/2,b[0]-n/2)),s=B.map((b,i)=>i).sort((i,j)=>a[i]-a[j]),z=s.indexOf(0);return[...s.slice(z),...s.slice(0,z)]})(BAS(n,k,th).slice(0,k>4?10:k?4:2)):k==8?[0,4,6,3,1,5,7,2]:k>4?[0,4,3,9,7,1,5,2,8,6]:[0,3,1,2],YERS=(n,th)=>HARI[th]?.y8?8:n>=120?10:4;
/* yer seçmeyenleri yerleştirir: takım arkadaşı yan yana, rakip uzağa. L: [{m takım, p yer ya da -1}] */
function yerles(L,k,N_,th){const H=HAL(k,N_,th),n=H.length,B_=BAS(N_,k,th),C=L.map(q=>q.p>=0&&q.p<n?q.p:-1),us=new Set;C.forEach((p,i)=>{if(p>=0){if(us.has(p))C[i]=-1;else us.add(p)}});if(C[0]<0){const b=H.find(p=>!us.has(p));C[0]=b;us.add(b)}const hd=(p,q)=>hyp(B_[p][0]-B_[q][0],B_[p][1]-B_[q][1])/N_*6;
 const sira=L.map((q,i)=>i).filter(i=>C[i]<0).sort((a,b)=>(L[b].m&&L[b].m==L[0].m)-(L[a].m&&L[a].m==L[0].m)||(L[a].m||9)-(L[b].m||9)||a-b);
 for(const i of sira){const es=C.filter((p,j)=>p>=0&&L[i].m&&L[j].m==L[i].m),her=C.filter(p=>p>=0);let b=-1,bs=-1e9;for(const p of H){if(us.has(p))continue;const v=es.length?-Math.min(...es.map(q=>hd(p,q)))*10+Math.min(9,...C.filter((q,j)=>q>=0&&!(L[i].m&&L[j].m==L[i].m)).map(q=>hd(p,q))):Math.min(...her.map(q=>hd(p,q)));if(v>bs){bs=v;b=p}}C[i]=b;us.add(b)}return C}
/* haritaya özgü yerleşim: üsler ve üs dibindeki para aynı kalır; kasabalar, kuyular ve öbür paralar haritanın kendi düzenine göre dağılır. Her üs çiftine eşit düşer */
function yerlesim(L,n,k,th,es){const[Pt,,yg,uz]=YT[th],A=Pt.split(' ');let sd=n*7+k*3;for(const c of th)sd=sd*31+c.charCodeAt(0)&0xffffff;const r=rng(sd+5),M=n-1,kn=k>4?10:k?4:2,BB=BAS(n,k===true?4:k||1,es?0:th).slice(0,kn).map(b=>[b[0]|0,b[1]|0]),ESK=BAS(n,k===true?4:k||1).slice(0,kn).map(b=>[b[0]|0,b[1]|0]),yk=(x,y,R)=>ESK.some(b=>hyp(b[0]-x,b[1]-y)<R);
 const us=L.piles.filter(p=>yk(p[0],p[1],8.2)||yk(M-p[0],M-p[1],8.2)),ob=L.piles.length-us.length,nk=L.oil.length;L.keep=[[L.c,L.c,3.5],...(es?L.keep.filter(q=>q[2]==8.5):BB.filter((b,i)=>i%2==0).map(b=>[...b,8.5]))];if(L.keep.length<2)L.keep.push([8,39+L.d,8.5]);/* üs dibindeki iki maden: biri dışta, biri içte */L.piles=es?us:BB.filter((b,i)=>i%2==0).flatMap(([x,y])=>{const sx=x<n/2?1:-1,sy=y>n/2?1:-1;return[[x+4*sx,y+4*sy,14000],[x-5*sx,y-5*sy,9000]]});L.oil=[];L.ev=[];L.yk=[];L.yr=1;L.chk=[...(es?[[n-9,8]]:[BB[1]]),[L.c,L.c],...BB.filter((b,i)=>i%2==0)];
 const bos=(x,y,R,g)=>x>R*.8+1&&y>R*.8+1&&x<M-R*.8-1&&y<M-R*.8-1&&hyp(M-2*x,M-2*y)>2*R+2&&L.keep.every(q=>hyp(q[0]-x,q[1]-y)>q[2]+R+g&&hyp(M-q[0]-x,M-q[1]-y)>q[2]+R+g),ekle=(x,y,R)=>{L.keep.push([x,y,R]);L.chk.push([x,y])};
 /* üssün çevresinde, ortaya bakan yarıda: açı haritadan haritaya değişir */
 const dib=(b,R,d0,d1,ac)=>{for(let z=0;z<160;z++){const a=Math.atan2(n/2-b[1],n/2-b[0])+ac*(1-z/200)+(r()-.5)*(.3+z*.02),d=(d0+r()*(d1-d0))*(z>90?1.35:1),x=Math.round(b[0]+Math.cos(a)*d),y=Math.round(b[1]+Math.sin(a)*d);if(bos(x,y,R,z>110?0:1)){ekle(x,y,R);return[x,y]}}},ser=(R,g)=>{for(let z=0;z<300;z++){const x=1+r()*(n-2)|0,y=1+r()*(n-2)|0;if(bos(x,y,R,g*(1-z/300)))return[x,y]}};
 const c1=(r()<.5?-1:1)*(.35+r()*.5),c2=-c1*(.6+r()*.9);let pk=ob,kk=nk;
 /* kasabalar: büyük yer isteyen önce */
 const ns=Math.max(1,Math.round((n<72?1:n<110?2:n<170?4:n/30)*yg));for(let i=0;i<Math.min(ns,14);i++){const ad=A[i%A.length],R=KOYR[ad],q=ser(R,n<72?.5:n*.05);if(!q)continue;const[x,y]=q,t=r()*2|0,fx=r()<.5,fy=r()<.5;L.keep.push([x,y,R]);L.yk.push([x,y]);L.chk.push([x,y]);KOY[ad].forEach(([a,b],j)=>{if(fx)a=-2-a;if(fy)b=-2-b;if(t)[a,b]=[b,a];if(ad!='izgara'&&r()<.1)return;L.ev.push([x+a+1,y+b+1,(r()*4|0)])})}
 for(let i=0;i<BB.length;i+=2){for(const[ac,ks]of i?[[c1,1]]:[[c1,1],[c2,1]]){const q=pk>0&&dib(BB[i],3,13.5*uz,19*uz,ac);if(q){L.piles.push([...q,12000]);pk--}}const o=kk>0&&dib(BB[i],3.2,12*uz,17*uz,(c1+c2)/2+(c1>0?-1.1:1.1));if(o){L.oil.push(o);kk--}}
 for(;pk>0;pk--){const q=ser(3,n*.07);if(q){ekle(...q,3);L.piles.push([...q,14000])}}for(;kk>0;kk--){const q=ser(3.2,n*.06);if(q){ekle(...q,3.2);L.oil.push(q)}}
 return L}
/* es: 1.48 ve öncesinin kayıtları eski dizilişle açılır */
function LAY(n,k,th,es){const L=LAY0(n,k),o=th&&YT[th]&&k!=8?yerlesim(L,n,k,th,es):L;o.bs=BAS(n,k===true?4:k||1,es?0:th);o.hal=HAL(k===true?4:k||1,n,es?0:th);return o}
function LAY0(n,k){const d=n-48,h=d/2,c=n/2;if(k==8){/* sekiz tepe: her kenarda iki üs, köşelerde para, kuyular ortadaki düzlükte */const Z=v=>Math.round(v),T8=tepeO(n),B8=BAS(n,8),b=[B8[0],B8[2],B8[4],B8[6]].map(q=>[q[0]|0,q[1]|0]),e=n-1,K=[[.3,.43],[.3,.585]].map(q=>q.map(v=>Z(v*n))),kp=[[4,n-7],[4,6]],ev=[[c-10,c-9,0],[c-7,c-9,1],[c-10,c-6,2],[c+6,c-10,3],[c+9,c-9,0]];
 return{d,h,c,yz:1,keep:[...b.map(q=>[...q,8.5]),...b.map(([x,y],i)=>i<2?[x,e-T8.D-T8.L-2,4.5]:[T8.D+T8.L+2,y,4.5]),[c,c,4],[c-8,c-7,4],[c+8,c-8,4],...K.map(q=>[...q,3]),...kp.map(q=>[...q,4]),[Z(n*.42),Z(n*.35),3]],piles:[...b.flatMap(([x,y],i)=>i<2?[[x+5,e-4,14000],[x-5,e-3,9000]]:[[12,y+5,14000],[3,y-5,9000]]),...kp.map(q=>[...q,15000]),[Z(n*.42),Z(n*.35),14000]],oil:K,ev:ev.map(q=>[Z(q[0]),Z(q[1]),q[2]]),chk:[...b,...K,[4,n-10],[4,10],[Z(c),Z(c)]]}}
 const L={d,h,c,
 keep:[[8,39+d,8.5],[c,c,3.5],[8,20+d,3],[27,40+d,3],[15,31+d,3.2],[21.5+h,30.5+h,4.6],[11.5,23.5+d,3.4]],
 piles:[[12,43+d,14000],[3,34+d,9000],[8,20+d,12000],[27,41+d,12000]],oil:[[15,31+d]],
 ev:[[19+h,28+h,0],[22+h,28+h,1],[19+h,31+h,2],[22+h,31+h,3],[24+h,33+h,0],[10,22+d,1],[13,24+d,2]],chk:[[n-9,8],[c,c],[8,20+d],[27,40+d],[15,31+d]]};
 /* üçüncü ve dördüncü üs boş köşelere: maden ve düzen senin üssünün aynadaki hali */
 if(d&&k){L.keep.push([n-9,39+d,8.5],[n-21,40+d,3],[n-19,n-11,3],[n-9,n-17,3.4]);L.piles.push([n-13,43+d,14000],[n-4,34+d,9000]);L.oil.push([n-9,n-17]);L.chk.push([n-9,39+d],[n-19,n-12],[n-10,n-16])}
 else if(d){L.keep.push([n-9,n-8,5.5],[n-19,n-11,4.8],[n-9,n-17,3.4]);L.piles.push([n-7,n-8,15000],[n-11,n-5,12000]);L.oil.push([n-9,n-17]);L.ev.push([n-21,n-10,2],[n-18,n-10,3],[n-21,n-14,0],[n-18,n-14,1]);L.chk.push([n-9,n-9],[n-19,n-12],[n-10,n-16])}
 if(d>=48){L.keep.push([16,40,5],[7,35,3],[42,86,3.4],[25,54,3.2]);L.piles.push([7,34,14000],[42,87,14000]);L.oil.push([25,54]);L.ev.push([14,37,1],[17,37,3],[14,41,0]);L.chk.push([16,39.9],[42,85],[25,53])}
 /* on üslü harita: sol ve sağ kenar ortası, alt ve üst kenarda ikişer üs */
 if(k>4){const m=n/2|0,u=Math.round(n/3),w=Math.round(n*2/3);L.keep.push([8,m,8.5],[u,39+d,8.5],[w,39+d,8.5]);L.piles.push([12,m+5,14000],[3,m-5,9000],[u+5,43+d,14000],[u-5,44+d,9000],[w+5,43+d,14000],[w-5,44+d,9000]);L.chk.push([8,m],[u,39+d],[w,39+d])}
 /* çok büyük haritalarda ara bölgelere de kasaba, maden ve kuyu */
 if(d>=72){const P=[[n*.33,n*.36],[n*.52,n*.17],[n*.19,n*.55],...(d>=120?[[n*.38,n*.67]]:[])].map(p=>p.map(Math.round));L.yk=P;P.forEach(([x,y],i)=>{L.keep.push([x,y,5.2]);L.piles.push([x-3,y+2,14000],[x+3,y+3,11000]);L.oil.push([x+3,y-2]);L.ev.push([x-3,y-3,i],[x,y-3,(i+1)%4],[x-1,y+3,(i+2)%4]);L.chk.push([x,y])})}
 return L}
/* arazi: tohumdan üretilir, menüdeki harita resmi de aynı işlevi kullanır. m: 1 kaya, 2 ağaç, 3 yıkıntı, 4 su */
function harta(seed,n,k,th){const L=LAY(n,k,th),M=n-1,A=(n/48)**2,I=(x,y)=>(y|0)*n+(x|0),in_=(x,y)=>x>=0&&y>=0&&x<n&&y<n,cl=(p,q,e)=>L.keep.some(k=>hyp(k[0]-p,k[1]-q)<k[2]+e||hyp(k[0]-(M-p),k[1]-(M-q))<k[2]+e);const H=HARI[th]||HARI.col;for(let s=seed;;s++){const r=rng(s),m=new Uint8Array(n*n),hz=new Uint8Array(n*n);/* tepe önce yerini alır, haritanın kendi arazisi çevresine çizilir */HARI_TP=H.tp||1;const tp=L.yz?[]:s-seed<60?tepeler(m,n,r,cl,A,hz):[];if(H.su&&s-seed<40)suCiz(m,H,L,n,r,cl,hz);if(H.sek&&s-seed<40)arzS(m,H,L,n,r,cl,hz);
 for(let i=0;i<.9*A*Math.min(1.3,H.kaya??1);i++){let x=r()*n,y=r()*n;const c=3+r()*5;for(let j=0;j<c;j++){const R=.8+r()*1.3;for(let a=-3;a<4;a++)for(let b=-3;b<4;b++){const p=(x|0)+a,q=(y|0)+b;if(in_(p,q)&&hyp(a,b)<=R&&!cl(p,q,0)&&m[I(p,q)]!=4&&!hz[I(p,q)])m[I(p,q)]=m[I(M-p,M-q)]=1}x+=(r()-.5)*3;y+=(r()-.5)*3}}
 for(let i=0;i<17*A*(H.agac??1);i++){const x=1+(r()*(n-2)|0),y=1+(r()*(n-2)|0),t=(H.yik?i%5>1:i%5==4)?3:2,c=t==3?1:1+(r()*3|0);for(let j=0;j<c;j++){const p=clamp(x+(r()*3|0)-1,1,n-2),q=clamp(y+(r()*3|0)-1,1,n-2);if(!m[I(p,q)]&&!hz[I(p,q)]&&!cl(p,q,1))m[I(p,q)]=m[I(M-p,M-q)]=t}}
 /* bütün üsler, madenler ve kasabalar birbirine bağlı mı */
 /* kendi düzeni olan haritada ulaşılmayan yer kalırsa ortaya doğru köprü açılır */
 if(H.sek){const dol=()=>{const v=new Uint8Array(n*n),Q=[I(L.c,L.c)];v[Q[0]]=1;while(Q.length){const c=Q.pop(),x=c%n;for(const[o,b]of[[c-1,x>0],[c+1,x<M],[c-n,c>=n],[c+n,c<n*M]])if(b&&!v[o]&&(!m[o]||m[o]>4&&m[o]<31)){v[o]=1;Q.push(o)}}return v};let v=dol();for(const[a,b]of[...L.chk,[L.bs[0][0]|0,L.bs[0][1]|0],...tp]){if(v[I(a|0,b|0)])continue;let x=a|0,y=b|0;for(let g=0;g<n*2&&!v[I(x,y)];g++){for(let q=-1;q<2;q++)for(let p=-1;p<2;p++){const X=clamp(x+p,0,M),Y=clamp(y+q,0,M);if(m[I(X,Y)]<5)m[I(X,Y)]=m[I(M-X,M-Y)]=0}const dx=L.c-x,dy=L.c-y;Math.abs(dx)>Math.abs(dy)?x+=Math.sign(dx):y+=Math.sign(dy)}v=dol()}}
 const v=new Uint8Array(n*n),Q=[I(L.bs[0][0],L.bs[0][1])];v[Q[0]]=1;while(Q.length){const c=Q.pop(),x=c%n;for(const[o,b]of[[c-1,x>0],[c+1,x<M],[c-n,c>=n],[c+n,c<n*M]])if(b&&!v[o]&&(!m[o]||m[o]>4&&m[o]<31)){v[o]=1;Q.push(o)}}if(L.chk.every(p=>v[I(...p)])&&tp.every(p=>v[I(p[0],p[1])])){const yl=yolAg(m,L,n,k,tp,hz.map(h=>h==1?1:0),1);/* yol için sökülen ağacın yeri düzlükle aynı kalır */if(L.yh)for(let i=0;i<n*n;i++)if(!m[i])m[i]=L.yh[i];if(H.y8)yl.t.push(...yl.a.splice(0));return{m,yl,tp}}}}
/* hücre: 0 düz, 1 kaya, 2 ağaç, 3 yıkıntı, 4 su, 5-u (otuz altılık) çıkılabilen tepe */
const terrain=(seed,k,th)=>{const h=harta(seed,N,k,th);return[Array.from(h.m,v=>v.toString(36)).join(''),h.yl]};
/* TPH: tepe yüksekliği 0-1; çevresindeki kayalar da komşusundan alır */
let TPH=null;function tepH(){TPH=null;const m=G.map;for(let i=0;i<m.length;i++)if(m[i]>'4'){TPH=new Float32Array(N*N);break}if(!TPH)return;for(let i=0;i<m.length;i++)if(m[i]>'4'&&m[i]<'v')TPH[i]=(parseInt(m[i],36)-5)/25;/* uçurum: üstle altın arası dik iner */if(m.includes('v'))for(let g=0;g<12;g++)for(let i=0;i<m.length;i++)if(m[i]=='v'){let s=0,k=0;const x=i%N,y=i/N|0;for(let b=-1;b<2;b++)for(let a=-1;a<2;a++)if(inn(x+a,y+b)){s+=TPH[i+a+b*N];k++}TPH[i]=s/k}const o=TPH.slice();for(let y=1;y<N-1;y++)for(let x=1;x<N-1;x++){const c=y*N+x;if(m[c]!='1')continue;let s=0,k=0;for(let b=-1;b<2;b++)for(let a=-1;a<2;a++){const e=c+a+b*N;if(m[e]>'4'){s+=o[e];k++}}if(k)TPH[c]=Math.max(.02,s/k)}if(HARI[G.th]?.y8){/* düzlükteki ağaç ve yıkıntı da çevresinin yüksekliğinde durur */for(let g=0;g<8;g++){const o=TPH.slice();for(let c=0;c<m.length;c++)if(m[c]>'0'&&m[c]<'4'&&!o[c]){let s=0,k=0;const x=c%N,y=c/N|0;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const p=x+a,q=y+b;if(inn(p,q)&&(o[q*N+p]||m[q*N+p]=='0'||m[q*N+p]=='5')){s+=o[q*N+p];k++}}if(k)TPH[c]=s/k}}}}
const tepK=(x,y)=>!!TPH&&inn(x,y)&&TPH[ix(x,y)]>.5;
let msz=96,riv=2,bpa=1e6;/* bpa: yalnız senin başlangıç paran */
let theme='col';
/* X: bölüm ayarı {no,o,th,m,rl,al,kl,rk,atk,day} */
/* oyuncu renkleri */
const RENK=[['#e5141e','Kırmızı'],['#1f6bff','Mavi'],['#ffcf1a','Sarı'],['#27c43f','Yeşil'],['#ff7a12','Turuncu'],['#9a4dff','Mor'],['#ff5fb4','Pembe'],['#17c4d8','Turkuaz'],['#eeeee6','Beyaz'],['#8f5a2c','Kahverengi']];
/* K: savaş menüsünden gelen oyuncular [{f ülke ya da rast, c renk ya da -1, m takım, z zorluk, p yer ya da -1}], ilki sensin; O: {hz hız, ss süper silah kapalı} */
function newGame(f,lv,seed=Math.random()*1e6|0,n=msz,R=riv,P0=bpa,X=null,K=null,O={}){if(K){R=K.length-1;if(R>3&&n<120)n=120}if(R>1&&n<72)n=72;const r=rng(seed),HA_=HAR.filter(h=>!h.y8),TH=X?X.th:HARI[theme]?theme:HA_[r()*HA_.length|0].id,y8=HARI[TH].y8;if(y8){n=Math.max(96,n);if(K&&K.length>8){K=K.slice(0,8);R=7}}const yr=y8||K?YERS(n,TH):R>1?4:1,kd=y8||K?yr:R>1;setN(n);const L=LAY(N,kd,TH),M=N-1,dd=L.d,o=[...OYN.filter(k=>k!=f),'golge'];for(let i=o.length-1;i>0;i--){const j=r()*(i+1)|0;[o[i],o[j]]=[o[j],o[i]]}{const q=ayri(o,f);o.length=0;o.push(...q)}if(X)o.splice(0,9,...X.o);
 G={v:2,yer:2,n:N,th:TH,seed,lv,t:0,id:1,e:[],sh:[],p:[...Array(R+1).keys()].map(i=>({f:i?o[i-1]:f,m:i?5000:P0,k:i?LV[lv][1]:1,xp:0,rk:0,pts:0,pw:{},sc:0,up:{},lost:0,kill:0})),ai:[null,...Array(R).fill(0).map((_,i)=>({n:1,atk:LV[lv][2]+i*35,hit:null}))],piles:[],strikes:[],over:0,map:'',fog:null};[G.map,G.yl]=terrain(seed,kd,TH);
 const BS=BAS(N,yr,TH);let YR=ALLP();if(K){G.v=3;G.hz=O.hz||1;YR=yerles(K,yr,N,TH);const bos=RENK.map((q,i)=>i).filter(i=>!K.some(q=>q.c==i)),ul=[...OYN,'golge'];G.p.forEach((p,i)=>{const q=K[i],c=q.c>=0?q.c:bos.splice(i?r()*bos.length|0:0,1)[0]??i;p.f=F[q.f]?q.f:ul[r()*ul.length|0];p.c=RENK[c][0];p.tm=q.m||0;p.sl=YR[i];if(q.ins&&i){p.k=1;p.m=P0;G.ai[i]=null}else if(i){p.z=q.z;p.k=LV[q.z][1];p.m=KAD[q.z].m;G.ai[i].atk=LV[q.z][2]+i%4*30;G.ai[i].th=i*.1}if(O.mp)G.mp=1;if(O.ys)G.ys=1;if(O.om>1)G.om=Math.min(5,O.om|0);if(O.ss)p.kl=['sup','bal']})}
 if(X){G.th=X.th;G.bol={no:X.no,day:X.day||0,st:X.st};G.p.forEach((p,i)=>{p.lv=i?{'*':X.al}:X.rl;p.kl=i?X.ak:X.kl;if(i)p.m=X.m});if(X.atk)G.ai.forEach((a,i)=>{if(a)a.atk=X.atk+i*30})}
 I.clear();fx=[];sel=[];mode=null;
 for(const[x,y,a]of L.piles)G.piles.push({x,y,a,m:a},{x:M-x,y:M-y,a,m:a});
 for(const[x,y]of[[L.c,L.c],...L.oil.flatMap(([x,y])=>[[x,y],[M-x,M-y]])])G.e.push({id:G.id++,o:NU,k:'oil',b:1,x:x+.5,y:y+.5,hp:1,cap:0,cs:NU});
 /* yolun ya da engelin üstüne düşen ev kurulmaz */if(L.yr){const yo=new Set;for(const w of['a','t'])for(const P of G.yl[w])for(let i=0;i<P.length-2;i+=2)for(let u=0;u<1;u+=.1)for(const[a,b]of w=='a'?[[-.45,0],[.45,0],[0,-.45],[0,.45]]:[[0,0]])yo.add((P[i+1]+(P[i+3]-P[i+1])*u+b|0)*N+(P[i]+(P[i+2]-P[i])*u+a|0));L.ev=L.ev.filter(([x,y])=>[[x,y],[N-2-x,N-2-y]].every(([x,y])=>[0,1,N,N+1].every(d=>{const c=y*N+x+d;return!yo.has(c)&&(G.map[c]=='0'||G.map[c]>'4'&&G.map[c]<'v')})))}
 L.ev.forEach(([x,y,v],i)=>{for(const[a,b]of[[x,y],[N-2-x,N-2-y]])G.e.push({id:G.id++,o:NU,k:'ev',b:1,v,x:a+1,y:b+1,hp:950,pr:1,q:[],g:[],a:0,rx:0})});
 for(const o of ALLP()){const[q,w,sx,sy]=BS[YR[o]],A=(k,x,y)=>addU(o,k,q+x*sx,w+y*sy);addB(o,'hq',q-1.5,w-1.5,1);A('kam',3,1);A('doz',2.6,2.4);for(let i=0;i<4;i++)A('er',3+i*.7,-2.5);for(let i=0;i<2;i++)A('rok',3.3+i*.7,-3.3);A('tan',5,-1.2);A('cip',5.4,.6)}
 vis.fill(0);G.ex=new Uint8Array(N*N);init();{const[q,w,sx,sy]=BS[YR[0]];cam.x=q+1.5*sx;cam.y=w-2*sy}cam.yaw=-.55;cam.z=vw&&vw<vh?17:14.4}
function init(){tepH();/* eski kayıt: yollar eldeki haritaya göre kurulur */if(!G.yl){const k=G.v>=3?YERS(N,G.th):G.p.length>2;G.yl=yolAg(Uint8Array.from(G.map,Number),LAY(N,k,G.yer?G.th:0,G.yer<2),N,k,null,null,0)}I.clear();for(const e of G.e)I.set(e.id,e);reblock();icons();dirty=true;fog();panel(true)}
/* kapılar yalnız dosta açık: blk içindeki değerleri sırası gelen birliğin takımına göre değişir. blkS: surlar yokmuş gibi */
let KAP=[],KPT=-1,blkS=null;const kapT=o=>o<0?-1:G.p[o]?.tm?100+G.p[o].tm:o,kapAc=o=>{if(!KAP.length)return;const t=kapT(o);if(t==KPT)return;KPT=t;for(const g of KAP)blk[g[0]]=o>=0&&al(o,g[1].o)&&g[1].pr>=1?0:g[1].id};
function reblock(){for(let i=0;i<N*N;i++)blk[i]=G.map[i]!='0'&&G.map[i]<'5'||G.map[i]=='v'?-1:0;for(const p of G.piles)if(p.a>0)blk[ix(p.x,p.y)]=-2;for(const e of G.e)if(isB(e)){if(e.k=='oil'){blk[ix(e.x,e.y)]=e.id;continue}each(e,i=>blk[i]=e.id)}KPT=-1;KAP=[];let su=0;for(const e of G.e)if(isS(e.k)&&!e.dead){su=1;if(e.k=='kap')KAP.push([ix(e.x,e.y),e])}if(su){blkS=blk.slice();for(const e of G.e)if(isS(e.k))blkS[ix(e.x,e.y)]=0}else blkS=null;fc.clear()}
function each(e,f){const s=B[e.k]?B[e.k].s:1;let x0=Math.round(e.x-s/2),y0=Math.round(e.y-s/2),x1=x0+s-1,y1=y0+s-1;if(B[e.k]&&e.k!='ev'&&!isS(e.k)){/* yapı çeyrek kare kayık durabilir: yalnız gerçekten örttüğü kareler kapanır */const h=s*bOl(e.k)/2-.25;x0=Math.floor(e.x-h);x1=Math.ceil(e.x+h)-1;y0=Math.floor(e.y-h);y1=Math.ceil(e.y+h)-1}for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)f(y*N+x,x,y)}
function addB(o,k,x,y,done){const s=B[k].s,e={id:G.id++,o,k,b:1,x:x+s/2,y:y+s/2,hp:0,pr:done?1:0,q:[],qp:0,a:0,cd:0,see:0,rx:0,ry:0,rep:0};e.hp=maxhp(e)*(done?1:.1);G.e.push(e);I.set(e.id,e);reblock();
 for(const u of G.e)if(!isB(u)&&blk[ix(u.x,u.y)]>0&&ud(u).q!='air'){const p=freeNear(u.x,u.y);u.x=p[0];u.y=p[1]}return e}
function addU(o,k,x,y){const e={id:G.id++,o,k,x,y,hp:UD[G.p[o].f][k].hp,a:o?2.4:-.7,ta:o?2.4:-.7,cd:0,ord:null,tg:0,sc:Math.random()*.4,kl:0,car:0,shot:0,st:0};e.hp=maxhp(e);if(k=='jet'){e.am=2;e.ld=1;e.alt=0}G.e.push(e);I.set(e.id,e);return e}
/* kalıcı seviyeler: yalnız bölümlerde oyuncuda lv bulunur, serbest savaşta herkes 1. seviyedir */
const lvKey=e=>e.b?e.k=='ev'||e.k=='oil'?'':B[e.k].w?'sav':'hq':e.k=='doz'?'kam':LVK[e.k]||e.k,LVK={dtk:'cip',zdt:'cip',krt:'obu',grd:'obu',fzk:'cip',ckt:'tan',kkt:'tan',nkt:'obu',nk6:'obu',kes:'er',sih:'er',alv:'er',hvn:'rok',zpt:'cip',hsv:'cip',emp:'obu',onr:'kam',kmk:'hel',haf:'tan',agr:'tan',avc:'tan',alt:'tan',rob:'cip',bal:'obu',mkn:'er',bmc:'rok',...Object.fromEntries(Object.keys(TBN).flatMap(b=>[[b+'ar','cip'],...Object.keys(TROL).map(q=>[b+q,TROL[q].k=='rok'?'rok':'er'])]))},lvOf=e=>{const l=G.p[e.o]?.lv;return l?l['*']||l[lvKey(e)]||1:1},LH=n=>1+.08*(n-1),LD_=n=>1+.06*(n-1),tierOf=n=>n>8?3:n>5?2:n>2?1:0,lck=(o,k)=>!!G.p[o].kl?.includes(k);
const maxhp=e=>(isB(e)?B[e.k].hp*(G.p[e.o]?.f=='golge'&&e.k!='ev'?.85:1):ud(e).hp)*(e.k=='ev'?1:LH(lvOf(e)));
const has=(o,k)=>G.e.some(e=>e.o==o&&e.k==k&&e.pr>=1),cnt=(o,k)=>G.e.reduce((n,e)=>n+(e.o==o&&e.k==k),0);
const reqOk=(o,d)=>(d.req||[]).every(k=>has(o,k));
function power(o){let a=0,b=0;for(const e of G.e)if(e.o==o&&isB(e)&&e.pr>=1){const p=B[e.k].p||0;p>0?a+=p:b-=p}return G.p[o].f=='golge'?[a,0]:[a,b]}
function freeNear(x,y){x=clamp(x,0,N-1);y=clamp(y,0,N-1);if(!blk[ix(x,y)])return[x,y];for(let r=1;r<9;r++)for(let a=0;a<r*8;a++){const p=(x|0)+.5+Math.cos(a/r/8*TAU)*r,q=(y|0)+.5+Math.sin(a/r/8*TAU)*r;if(inn(p,q)&&!blk[ix(p,q)])return[p,q]}return[x,y]}
/* ---------- yol bulma ---------- */
/* yol alanı hedeften dışa doğru yayılır, soran birliğin hücresine (at) varınca durur; daha uzaktan soran olursa kaldığı yerden sürer. fB: adım başına iş payı */
const fQ=new Int32Array(1<<18);let fB=1e9;function field(key,seeds,at=-1,blk_=blk){if(KAP.length)key+='|'+KPT;const blk=blk_;let F=fc.get(key);if(!F){if(fc.size>170)fc.delete(fc.keys().next().value);F={d:new Float32Array(N*N).fill(1e9),r:seeds,m:0};for(const s of seeds)F.d[s]=0;fc.set(key,F)}const d=F.d;if(!F.r.length||at>=0&&d[at]+3<F.m)return d;if(fB<=0)return null;
 const q=fQ,K=q.length-1,M=N-1;let h=0,t=0;for(const s of F.r)q[t++&K]=s;
 while(h!=t){const c=q[h++&K];F.m=d[c];if(--fB<=0||at>=0&&d[at]+3<F.m){h--;break}const x=c%N,y=c/N|0,a=d[c]+1,b=d[c]+1.414,l=x>0,r=x<M,u=y>0,w=y<M,L=l&&!blk[c-1],R=r&&!blk[c+1],U=u&&!blk[c-N],W_=w&&!blk[c+N];let n;
  if(U&&L&&!blk[n=c-N-1]&&b<d[n]-.01){d[n]=b;q[t++&K]=n}if(U&&a<d[n=c-N]-.01){d[n]=a;q[t++&K]=n}if(U&&R&&!blk[n=c-N+1]&&b<d[n]-.01){d[n]=b;q[t++&K]=n}
  if(L&&a<d[n=c-1]-.01){d[n]=a;q[t++&K]=n}if(R&&a<d[n=c+1]-.01){d[n]=a;q[t++&K]=n}
  if(W_&&L&&!blk[n=c+N-1]&&b<d[n]-.01){d[n]=b;q[t++&K]=n}if(W_&&a<d[n=c+N]-.01){d[n]=a;q[t++&K]=n}if(W_&&R&&!blk[n=c+N+1]&&b<d[n]-.01){d[n]=b;q[t++&K]=n}}
 F.r=new Int32Array(t-h);for(let i=0;h!=t;)F.r[i++]=q[h++&K];return F.r.length&&at>=0&&d[at]>1e8?null:d}
function los(x,y,a,b,skip){const l=hyp(a-x,b-y),n=Math.ceil(l/.3),px=-(b-y)/l*.4,py=(a-x)/l*.4;for(let i=1;i<=n;i++){const u=x+(a-x)*i/n,v=y+(b-y)*i/n;for(const s of[-1,1]){const p=u+px*s,q=v+py*s;if(!inn(p,q))continue;const c=blk[ix(p,q)];if(c&&c!=skip)return false}}return true}
const turn=(a,b,m)=>{let d=(b-a)%TAU;if(d>Math.PI)d-=TAU;if(d<-Math.PI)d+=TAU;return a+clamp(d,-m,m)};
/* askerler binerken araç yerinde bekler; oyuncu emir verirse yürür */
const biner=u=>u.bn!=null&&Math.abs(G.t-u.bn)<.3;
/* konvoy: birlikte yollanan araçlar tek bir yolu paylaşır. Her aracın şeridi ve sırası bellidir, öndekiyle arasını korur, dar yerde şeritler birleşir.
   ord.kv = {k: konvoy, l: şeridin yana kayması}; ortak yol KNV'de durur, kayda girmez */
let KNV=new Map;
function kolYol(x,y,gx,gy){const at=blk[ix(x,y)]?-1:ix(x,y);if(at<0)return 0;let P=[[x,y]];
 if(!los(x,y,gx,gy)){const c=ix(...freeNear(gx,gy)),f=field(c,[c],at);if(!f)return null;if(f[at]>1e8)return 0;const Q=[[x,y]];let q=at;for(let n=0;n<N*6&&f[q]>0;n++){const X=q%N,Y=q/N|0;let b=f[q],e=-1;for(let j=-1;j<2;j++)for(let i=-1;i<2;i++){if(!i&&!j||!inn(X+i,Y+j))continue;const w=q+i+j*N;if(i&&j&&(blk[q+i]||blk[q+j*N]))continue;if(f[w]<b){b=f[w];e=w}}if(e<0)break;q=e;Q.push([q%N+.5,(q/N|0)+.5])}
  let i=0;while(i<Q.length-1){let j=i+1;while(j+1<Q.length&&los(...Q[i],...Q[j+1]))j++;P.push(Q[j]);i=j}}else P.push([gx,gy]);
 /* yarım karede bir nokta; köşeler yumuşar, yol iki engelin ortasına çekilir */
 let R=[P[0]];for(let i=1;i<P.length;i++){const[a,b]=P[i-1],[c,d]=P[i],n=Math.max(1,Math.round(hyp(c-a,d-b)*2));for(let k=1;k<=n;k++)R.push([a+(c-a)*k/n,b+(d-b)*k/n])}
 const M=R.length-1,nor=i=>{const a=R[Math.max(0,i-2)],b=R[Math.min(M,i+2)],l=hyp(b[0]-a[0],b[1]-a[1])||1;return[-(b[1]-a[1])/l,(b[0]-a[0])/l]},en=(p,n,e)=>{let w=0;while(w<2.4){const a=p[0]+n[0]*e*(w+.2),b=p[1]+n[1]*e*(w+.2);if(!inn(a,b)||a<.4||b<.4||a>N-.4||b>N-.4||blk[ix(a,b)])break;w+=.2}return w},yum=k=>{while(k--)for(let i=1;i<M;i++){const a=(R[i-1][0]+R[i+1][0]+2*R[i][0])/4,b=(R[i-1][1]+R[i+1][1]+2*R[i][1])/4;if(!blk[ix(a,b)]&&los(R[i-1][0],R[i-1][1],a,b))R[i]=[a,b]}};
 yum(4);for(let i=2;i<M-1;i++){const n=nor(i),l=en(R[i],n,1),r=en(R[i],n,-1);if(l+r<4.2&&l+r>.4){const k=clamp((l-r)/2,-.7,.7),a=R[i][0]+n[0]*k,b=R[i][1]+n[1]*k;if(!blk[ix(a,b)])R[i]=[a,b]}}yum(6);
 const L=[];let u=0;for(let i=0;i<=M;i++){if(i)u+=hyp(R[i][0]-R[i-1][0],R[i][1]-R[i-1][1]);const n=nor(i);L.push({x:R[i][0],y:R[i][1],nx:n[0],ny:n[1],s:u,a:Math.max(0,en(R[i],n,-1)-.45),b:Math.max(0,en(R[i],n,1)-.45)})}
 /* daralma önceden bilinir: araçlar geçide varmadan sıraya girer */const A=L.map(p=>p.a),B_=L.map(p=>p.b);L.forEach((p,i)=>{for(let j=Math.max(0,i-2);j<=Math.min(M,i+4);j++){p.a=Math.min(p.a,A[j]);p.b=Math.min(p.b,B_[j])}});return L}
const kvYer=(Y,u,i0)=>{let b=0,bd=1e9;const a=i0==null?0:Math.max(0,i0-6),c=i0==null?Y.length:Math.min(Y.length,i0+12);for(let i=a;i<c;i++){const d=(Y[i].x-u.x)**2+(Y[i].y-u.y)**2;if(d<bd){bd=d;b=i}}const p=Y[b],z=(u.x-p.x)*p.nx+(u.y-p.y)*p.ny,t=(u.x-p.x)*p.ny-(u.y-p.y)*p.nx;return{i:b,s:p.s+clamp(t,-.6,.6),z}};
const kolAd=o=>o.kv.k+'|'+o.fx+'|'+o.fy,kolEn=(p,l)=>clamp(l,-p.a,p.b);
/* her adımda bir: kim nerede, kim ne hızla gitsin */
function kolTik(){const M=new Map;for(const e of G.e){const o=e.ord;if(!o||!o.kv||e.dead)continue;const k=kolAd(o);let K=M.get(k);if(!K){K=KNV.get(k)||{};K.u=[];M.set(k,K)}K.u.push(e)}KNV=M;
 for(const K of M.values()){const o0=K.u[0].ord;if(!K.y){if(K.y===0||G.t<(K.t||0))continue;const e=K.u.find(e=>!blk[ix(e.x,e.y)]);const y=e?kolYol(e.x,e.y,o0.fx,o0.fy):0;if(y==null){K.t=G.t+.1;continue}K.y=y&&y.length>1?y:0;if(!K.y)continue}
  const Y=K.y,L=K.u.map(u=>{const q=u._kq,n=kvYer(Y,u,q&&q.K==K?q.i:null);n.K=K;n.t=G.t;n.u=u;n.b=q&&q.K==K?q.b:0;n.bz=q&&q.K==K?q.bz:0;u._kq=n;return n});
  let vc=9,zm=.4;for(const q of L){const D=ud(q.u);vc=Math.min(vc,D.v);zm=Math.max(zm,D.z)}const gz=zm*2.25,SR=new Map;L.sort((a,b)=>b.s-a.s||a.u.id-b.u.id);/* sıra, şeritte o an kaçıncı olduğudur */for(const q of L){const l=q.u.ord.kv.l,n=SR.get(l)||0;SR.set(l,n+1);q.h=q.s+n*gz}const H=L.map(q=>q.h).sort((a,b)=>a-b),h=H[H.length>>1];
  for(const q of L){const D=ud(q.u),f=h-q.h;/* geride kalan yetişir, öne kaçan bekler */q.v=Math.min(D.v,vc*clamp(1.14+f*.4,.6,2));q.e=kolEn(Y[Math.min(Y.length-1,q.i+3)],q.u.ord.kv.l)}
  for(let i=1;i<L.length;i++){const q=L[i],A=ud(q.u);let w=0;if(q.bz>G.t)continue;for(let j=i-1;j>=0;j--){const p=L[j],ds=p.s-q.s;if(ds>2.6)break;const P=p.u;if(!P.mv&&P.tg&&!P.ord.m)continue;const m=A.z+ud(P).z;if(Math.min(Math.abs(q.z-p.z),Math.abs(q.e-p.e))>m*.78)continue;const v=Math.max(0,Math.max(0,P.hz||0)+(ds-m*1.08)*2);if(v<q.v){q.v=v;if(v<A.v*.12)w=!(P.hz>.12)&&p.v>.3?1:0}}
   /* uzun beklerse kilit çözülsün */if(w)q.b+=1/30;else q.b=Math.max(0,q.b-1/30);if(q.b>5){q.b=0;q.bz=G.t+1.5}}}}
function kol(u,o,dt,d0,D){const q=u._kq;if(!q||q.t!=G.t||!q.K.y||q.K!=KNV.get(kolAd(o)))return null;const Y=q.K.y,E=Y[Y.length-1].s;if(d0<2.2||E-q.s<1.6||d0<4.5&&los(u.x,u.y,o.x,o.y))return null;
 const b=1+D.v*.45;let i=q.i;while(i<Y.length-1&&Y[i].s<q.s+b)i++;const p=Y[i];let l=kolEn(p,o.kv.l),x=p.x+p.nx*l,y=p.y+p.ny*l;if(!los(u.x,u.y,x,y)){x=p.x;y=p.y;if(!los(u.x,u.y,x,y))return null}
 if(q.s>(o.ks??-9)+.15){o.ks=q.s;o.bt=0}u._kf=clamp(q.v/D.v,0,1);u.fr=Math.min(u.fr??1,u._kf);return surus(u,Math.atan2(y-u.y,x-u.x),Math.max(d0,1),dt,D)}
/* boş park yeri: istenen noktadan dışa doğru, kimseyle çakışmayan ilk yer */
function yerBul(x,y,T,ara,g){for(const gr of[1,0])for(let r=0;r<5;r+=.4){const n=r?Math.ceil(r*9):1;for(let k=0;k<n;k++){const a=x+Math.cos(k/n*TAU)*r,b=y+Math.sin(k/n*TAU)*r;if(!inn(a,b)||a<.6||b<.6||a>N-.6||b>N-.6||blk[ix(a,b)]||T.some(t=>hyp(t[0]-a,t[1]-b)<(t[2]+ara)/2*.96)||gr&&!los(g[0],g[1],a,b))continue;return[a,b]}}return freeNear(x,y)}
/* yürüyüş emri alan gruba sıra, şerit ve varışta park yeri verir. Tanklar öne, uzun menzilli araçlar arkaya */
function konvoyKur(us,g){const H=us.filter(u=>u.ord&&u.ord.fx!=null&&!u.ord.id&&!SV[u.k]&&ud(u).q!='air'),A=H.filter(u=>ud(u).q=='veh');if(A.length<2)return;const md=k=>A.map(u=>u[k]).sort((a,b)=>a-b)[A.length>>1],mx=md('x'),my=md('y'),n=A.length,D0=hyp(g[0]-mx,g[1]-my);
 let z=0;for(const u of A)z=Math.max(z,ud(u).z);const ara=clamp(z*2.05,.9,1.4),ar=ara*1.01,dr=ara*1.08,sg=z*1.68;
 let h=Math.atan2(g[1]-my,g[0]-mx),Y=null;if(D0>5){const b=A.slice().sort((p,q)=>hyp(p.x-mx,p.y-my)-hyp(q.x-mx,q.y-my))[0];Y=kolYol(b.x,b.y,g[0],g[1]);if(Y&&Y.length>8){const p=Y[Y.length-7],q=Y[Y.length-1];h=Math.atan2(q.y-p.y,q.x-p.x)}}else if(D0<1.5){let a=0,b=0;for(const u of A){a+=Math.cos(u.a);b+=Math.sin(u.a)}h=Math.atan2(b,a)}
 const c=Math.cos(h),s=Math.sin(h),K=A.map(u=>{const e=Y?kvYer(Y,u):{s:(u.x-mx)*c+(u.y-my)*s,z:(u.y-my)*c-(u.x-mx)*s},R=ud(u).r||0;return{u,z:e.z,s:e.s,p:e.s+(!R?-4:R>=6.5?-2.5:0)}}).sort((a,b)=>b.p-a.p);
 const ml=n<4?1:n<13?2:3,fl=Math.min(n,Math.ceil(Math.sqrt(n*1.5))),sr=Math.ceil(n/fl),S=new Set(H),T=[];for(const e of G.e)if(!e.dead&&!isB(e)&&!S.has(e)&&!e.ord&&ud(e).q=='veh'&&Math.abs(e.x-g[0])<9&&Math.abs(e.y-g[1])<9)T.push([e.x,e.y,ud(e).z*2]);
 G.kn=(G.kn||0)+1;const yer=(o,y)=>[g[0]+c*o-s*y,g[1]+s*o+c*y];
 for(let i=0;i<n;i+=fl){const Q=K.slice(i,i+fl).sort((a,b)=>a.z-b.z);Q.forEach((q,j)=>{const w=yer((sr-1)*dr/2-i/fl*dr,(j-(Q.length-1)/2)*ar),e=yerBul(w[0],w[1],T,ara,g);T.push([e[0],e[1],ara]);q.u.ord.x=e[0];q.u.ord.y=e[1];q.u.ord.yn=h})}
 if(Y)K.sort((a,b)=>b.s-a.s);if(Y)for(let i=0;i<n;i+=ml){const Q=K.slice(i,i+ml).sort((a,b)=>a.z-b.z);Q.forEach((q,j)=>{if(hyp(q.u.x-mx,q.u.y-my)<15)q.u.ord.kv={k:G.kn,l:+((j-(ml-1)/2)*sg).toFixed(2)}})}
 /* yayalar araçların arkasında durur */const I_=H.filter(u=>ud(u).q=='inf').map(u=>({u,z:(u.y-g[1])*c-(u.x-g[0])*s})),fw=Math.max(4,Math.round(fl*ar/.6));for(let i=0;i<I_.length;i+=fw){const Q=I_.slice(i,i+fw).sort((a,b)=>a.z-b.z);Q.forEach((q,j)=>{const w=yer(-(sr-1)*dr/2-ara-.2-i/fw*.6,(j-(Q.length-1)/2)*.6),e=yerBul(w[0],w[1],T,.5,g);T.push([e[0],e[1],.5]);q.u.ord.x=e[0];q.u.ord.y=e[1]})}}
function go(u,tx,ty,dt,t){ /* t: hedef varlık (bina) ya da {fx,fy} grup noktası */
 if(biner(u)&&!u.ord)return 0;
 const D=ud(u);let gx=tx,gy=ty,ys=0;const d0=hyp(tx-u.x,ty-u.y);if(d0<.05)return 0;
 u._kf=1;if(t&&t.kv&&D.q=='veh'){const k=kol(u,t,dt,d0,D);if(k!=null)return k}
 if(D.q!='air'&&!los(u.x,u.y,tx,ty,t&&t.id)){let f;const at=blk[ix(u.x,u.y)]?-1:ix(u.x,u.y);if(t&&t.id&&isB(t)){const s=[];each(t,i=>s.push(i));f=field('b'+t.id,s,at)}else{const p=t&&t.fx!=null?[t.fx,t.fy]:[tx,ty],c=ix(...freeNear(...p));f=field(c,[c],at)}if(!f){u.mv=1;return 0}
  /* yol yok: araya sur çekilmiş. Surlar yokmuş gibi yürür, önüne çıkan düşman suru yıkar */
  if(at>=0&&f[at]>1e8&&blkS){let sd;if(t&&t.id&&isB(t)){sd=[];each(t,i=>sd.push(i))}else{const p=t&&t.fx!=null?[t.fx,t.fy]:[tx,ty];sd=[ix(...freeNear(...p))]}const q=field('s'+(t&&t.id||sd[0]),sd,at,blkS);if(!q){u.mv=1;return 0}if(q[at]<1e8){f=q;ys=1}}
  const c=ix(u.x,u.y),x=u.x|0,y=u.y|0;let bd=blk[c]?1e9:f[c],bx=-1,by;for(let j=-1;j<2;j++)for(let i=-1;i<2;i++){if(!i&&!j||!inn(x+i,y+j))continue;const n=c+i+j*N;if(i&&j&&((ys?blkS:blk)[c+i]||(ys?blkS:blk)[c+j*N]))continue;if(f[n]<bd){bd=f[n];bx=x+i;by=y+j}}if(bx>=0){gx=bx+.5;gy=by+.5;if(ys){const w=I.get(blk[ix(bx,by)]);if(w&&isS(w.k)){if(al(u.o,w.o))return 0;if(can(u,w)){u.dv=w.id;u.dvt=G.t+25}else return 0}}}}
 const want=Math.atan2(gy-u.y,gx-u.x);if(D.q=='veh')return surus(u,want,d0,dt,D);if(D.q=='air'){u._hd=[want,d0,gx,gy];u.mv=1;return D.v*dt}const sp=Math.min(D.v*dt,d0);u.a=want;shift(u,Math.cos(want)*sp,Math.sin(want)*sp);u.mv=1;return sp}
/* dönüş hızı birden başlayıp birden bitmez */
function yonel(u,want,mx,iv,dt){const w=clamp(turn(0,want-u.a,9)*3.2,-mx,mx);u._w=(u._w||0)+clamp(w-(u._w||0),-iv*dt,iv*dt);u.a+=u._w*dt}
/* helikopter ve dron uçuşu: ağırlığı var, yavaşça hızlanır, varmadan fren yapar, yan yana gelenler süzülerek ayrılır. SİHA sabit kanatlıdır, havada durmaz: gideceği yere varınca çevresinde döner */
function hava(u,dt){const D=ud(u),H=u._hd,t=u.tg&&I.get(u.tg);u._hd=0;if(u.stn>0)H&&(H[1]=0);const ix_=(u._ix||0)*dt,iy_=(u._iy||0)*dt;u._ix=u._iy=0;
 if(u.k=='ek'){let w;if(H){w=H[0];u._or=null}else{const O=u._or||(u._or=[u.x-Math.sin(u.a)*1.5,u.y+Math.cos(u.a)*1.5]),q=Math.atan2(u.y-O[1],u.x-O[0]),R=hyp(u.x-O[0],u.y-O[1]);w=q+Math.PI/2+clamp((R-1.5)*.9,-.9,.9)}yonel(u,w,1.9,5,dt);const v=D.v*(H?1:.82);u._v=(u._v??v)+clamp(v-(u._v??v),-1.5*dt,1.5*dt);shift(u,Math.cos(u.a)*u._v*dt+ix_,Math.sin(u.a)*u._v*dt+iy_,1);u.mv=1;return}
 const iv=u.k=='kmk'?9:3.4,V=H?Math.min(D.v,Math.sqrt(2*iv*.7*Math.max(0,H[1]-.05))):0;if(H||t)yonel(u,H&&H[1]>.6?H[0]:t?Math.atan2(t.y-u.y,t.x-u.x):u.a,2.6,9,dt);else yonel(u,u.a,2.6,9,dt);
 const k=H?V*clamp(.35+.65*Math.cos(H[0]-u.a),.3,1):0,X=(H?Math.cos(H[0])*k:0)-(u._vx||0),Y=(H?Math.sin(H[0])*k:0)-(u._vy||0),L=hyp(X,Y),q=L>iv*dt?iv*dt/L:1;u._vx=(u._vx||0)+X*q;u._vy=(u._vy||0)+Y*q;shift(u,u._vx*dt+ix_,u._vy*dt+iy_,1);u.mv=hyp(u._vx,u._vy)>.3?1:0}
/* araç sürüşü: gövdenin baktığı yöne gider, dönerken yavaşlar, kalkarken hızlanır, varırken frenler. Paletli yerinde döner, tekerlekli yürürken döner, kısa yolu geri geri alır */
const TEKR={kam:1,cip:1,emp:1,hsv:1,bal:1,grd:1,fzk:1,dtk:1,krt:1,okkar:1,pohar:1};
/* ağırlık: 0 cip, 1 ağır tank. Ağır araç geç kalkar, geç durur, gövdesi ağır döner */
const agr_=D=>clamp((2.7-D.v*1.25)/1.6,0,1);
function surus(u,want,dl,dt,D){const kam=u.k=='kam',v=D.v*(kam?1.2:1),tk=TEKR[u.k],gA=kam?0:agr_(D);if(!(Math.abs(G.t-(u.ht??-9))<.1)||!isFinite(u.hz)){u.hz=0;u.rv=0;u.wz=0}u.ht=G.t;const kc=u.kc||0;u.kc=Math.abs(kc)>.03?kc*.86:0;want+=kc;
 let df=turn(0,want-u.a,9);u.rv=dl<(u.rv?2:1.5)&&Math.abs(df)>(u.rv?1.3:2.1)?1:0;if(u.rv)df=turn(0,df+Math.PI,9);
 const yer=dl<.6&&Math.abs(df)>.8,wr=kam?5:tk?(1.5+v*.7)*(yer?1:.5+.5*Math.min(1,Math.abs(u.hz)/(v*.45))):1.3+v*.75;const ad=Math.abs(df),iv=kam?30:tk?16-5*gA:13-4*gA,wh=Math.sign(df)*Math.min(wr,ad*7,Math.sqrt(1.3*iv*ad));u.wz=(u.wz||0)+clamp(wh-(u.wz||0),-iv*dt,iv*dt);u.a+=u.wz*dt;
 let vt=v*(ad<.3?1:ad<.8?(kam?.85:.65):ad<1.4?(kam?.6:tk?.42:.12):tk&&!yer?.32:0);if(u.rv)vt*=.55;vt=Math.min(vt,(kam?.7:.35)*v+dl*2.2)*(u.fr??1);u.fr=1;
 const hd=u.rv?-vt:vt;u.hz+=clamp(hd-u.hz,-dt*v*(kam?4.5:4.5-1.7*gA),dt*v*(kam?4.5:hd<0?4.5-1.7*gA:3.1-1.8*gA));u.dn=ad>.6?1:0;u.mv=1;
 /* dar yerde köşeye takılmasın diye yola biraz daha sıkı uyar */
 let dv=0;const X=u.x|0,Y=u.y|0;for(let j=-1;j<2&&!dv;j++)for(let i=-1;i<2;i++)if(!inn(X+i,Y+j)||blk[ix(X+i,Y+j)]){dv=1;break}
 const g=u.a+(dv&&ad<1.3?df*.75:0),sp=Math.sign(u.hz)*Math.min(Math.abs(u.hz)*dt,dl);shift(u,Math.cos(g)*sp,Math.sin(g)*sp);return Math.abs(sp)}
/* yol verme: bekleyen araç, üstüne gelen dost aracın yolundan kendi motoruyla kenara çekilir */
const verir=p=>!p.ord&&!p.yl&&!p.mv&&!(p.stn>0)&&!biner(p)&&p.k!='kam'&&!(p.k=='doz'&&(p.job||p.hold))&&!(G.t-(p.yt??-9)<1.2);
function kenaraCek(p,nx,ny,need,g,us){const hx=Math.cos(p.a),hy=Math.sin(p.a),q=hx*nx+hy*ny,k=need/(Math.abs(q)>.5?q:1),x=p.x+(Math.abs(q)>.5?hx:nx)*k,y=p.y+(Math.abs(q)>.5?hy:ny)*k;if(!inn(x,y)||x<.6||y<.6||x>N-.6||y>N-.6||blk[ix(x,y)]||!los(p.x,p.y,x,y))return false;const z=ud(p).z;let n=0;for(const w of us){if(w==p||w==g||Math.abs(w.x-x)>1.4||Math.abs(w.y-y)>1.4)continue;const W=ud(w);if(W.q!='veh'||hyp(w.x-x,w.y-y)>(W.z+z)*.9)continue;if(!verir(w)||++n>2||(g&&g.yd||0)>2)return false}p.yl={x,y,t:G.t+3.5};p.yt=G.t;p.yd=(g&&g.yl?g.yd||0:0)+1;return true}
function yolAc(g,p,dx,dy,d,m,us){if(g.k=='kam'&&p.k=='kam')return;if(p.mv&&g._kq&&p._kq&&g._kq.t==G.t&&p._kq.t==G.t&&g._kq.K==p._kq.K&&g._kq.K.y&&g.ord&&hyp(g.ord.x-g.x,g.ord.y-g.y)>3)return;const e=g.hz<0?-1:1,c=Math.cos(g.a)*e,s=Math.sin(g.a)*e,on=c*dx+s*dy;if(on<=0||on>2.5)return;const z=c*dy-s*dx;if(Math.abs(z)>=m*.95)return;const o=g.ord;if(o&&!o.id&&!o.bin&&hyp(o.x-g.x,o.y-g.y)<on-m*.6)return;
 if(p.mv&&!p.yl){/* karşılıklı gelenler birbirine yan verir */if(Math.cos(g.a)*Math.cos(p.a)+Math.sin(g.a)*Math.sin(p.a)<-.3)g.kc=(Math.abs(z)>.12?(z>0?-1:1):1)*.55;else if(on<m+.4&&!(g.gec>G.t))/* öndekini takip et */g.fr=Math.min(g.fr??1,clamp((d-m)/.4+.25,.25,1));return}
 let yv=!!p.yl;if(!yv&&verir(p)){const y=z>=0?1:-1;yv=kenaraCek(p,-s*y,c*y,m+.12-Math.abs(z),g,us)||kenaraCek(p,s*y,-c*y,m+.12+Math.abs(z),g,us)}
 if(g.gec>G.t)return;if(on<m+.45)g.fr=Math.min(g.fr??1,clamp((d-m)/.45,yv?.3:.45,1));if(!yv&&on<1.6)g.kc=(z>0?-1:1)*(1.05-.4*Math.abs(z)/m)}
/* giden birlik önündeki duran aracın yanından dolanır: hangi yana yakınsa oraya */
function dolan(u,dx,dy,d,dt,hv){if(!u.mv)return;const c=Math.cos(u.a),s=Math.sin(u.a),on=(c*dx+s*dy)/d;if(on<.2)return;const z=c*dy-s*dx,y=Math.abs(z)<.04?u.id%2*2-1:z>0?-1:1,h=ud(u).v*dt*on;shift(u,-dy/d*y*h,dx/d*y*h,hv)}
function shift(u,vx,vy,air){const x=clamp(u.x+vx,.3,N-.3),y=clamp(u.y+vy,.3,N-.3);if(air||!blk[ix(x,y)]||blk[ix(u.x,u.y)]){u.x=x;u.y=y}else if(!blk[ix(x,u.y)])u.x=x;else if(!blk[ix(u.x,y)])u.y=y;if(!air)kenar(u)}
/* gövde kayaya, ağaca ve suya girmesin: engel karesinden aracın yarıçapı kadar uzak tutulur */
function kenar(u){const R=Math.min(.46,ud(u).z+.03),X=u.x|0,Y=u.y|0;for(let j=-1;j<2;j++)for(let i=-1;i<2;i++){const a=X+i,b=Y+j;if(!i&&!j||!inn(a,b)||G.map[b*N+a]=='0'||G.map[b*N+a]>'4'&&G.map[b*N+a]<'v')continue;const dx=u.x-clamp(u.x,a,a+1),dy=u.y-clamp(u.y,b,b+1),d=hyp(dx,dy);if(d>=R||d<1e-4)continue;const k=Math.min(.05,R-d)/d,x=u.x+dx*k,y=u.y+dy*k;if(inn(x,y)&&!blk[ix(x,y)]){u.x=x;u.y=y}}}
const dist=(u,t)=>{if(isB(t)){const s=(B[t.k]?B[t.k].s:1)/2;return hyp(Math.max(0,Math.abs(u.x-t.x)-s),Math.max(0,Math.abs(u.y-t.y)-s))}return hyp(u.x-t.x,u.y-t.y)};
/* ---------- savaş ---------- */
const hidden=e=>!isB(e)&&e.o<NU&&ud(e).hid&&e.shot<=0&&!e.spot;
/* yere ateş: işaretlenen nokta hedef sayılır. Orada düşman varsa vurulur */
const yerH=o=>({id:-7,k:'ev',b:1,o:NU,x:o.x,y:o.y,yer:1,g:[],hp:1}),canY=u=>{const w=W[ud(u).w];return!!w&&(w.inf>0||w.veh>0||w.bld>0)&&!SV[u.k]};
function yerVur(x,y,o,m,w,src){let b=null,bd=.75;for(const t of G.e){if(t.dead||t.o>=NU||al(o,t.o)||isS(t.k)||!(W[w][kind(t)]>0)||kind(t)=='air')continue;const d=dist({x,y},t);if(d<bd){bd=d;b=t}}if(b)hurt(b,m*W[w][kind(b)],src);return b}
const can=(e,t)=>{if(t.yer)return canY(e);const D=ud(e);return D.w&&W[D.w][kind(t)]>0};
/* atış yolu: kaya ve tepe düz giden ateşi keser. Obüs gibi kavisli silahlar ve uçaklar üstünden aşar */
function gor(e,t){const D=ud(e);if(ARC[D.w]||e.k=='jet'||e.k=='kmk'||D.w=='kmz'||t.k=='jet'&&!t.ld)return true;const l=hyp(t.x-e.x,t.y-e.y),n=Math.ceil(l/.3),a=hAt(e.x,e.y)+(e.hi?1.15:isB(e)?.8:D.q=='air'?ALT:.45),b=hAt(t.x,t.y)+ehgt(t)+.15;/* tepedekine ve tepeden atışı kendi tepesinin kenarı kesmez */const tk=tepK(e.x,e.y)||tepK(t.x,t.y);for(let i=1;i<n;i++){const u=i/n,x=e.x+(t.x-e.x)*u,y=e.y+(t.y-e.y)*u;if(kes_(x,y,a+(b-a)*u,tk))return false}return true}
function kes_(x,y,h,tk){if(!inn(x,y))return false;const i=ix(x,y),c=G.map[i];return(c=='1'||c>'4')&&!(tk&&TPH&&TPH[i]>0)&&hAt(x,y)+(c=='1'?1.1:.1)>h}
function gorS(u,t){if(u.gk!=t.id||!(G.t<u.gt)||u.gt>G.t+1){u.gk=t.id;u.gt=G.t+.25;u.gv=gor(u,t)}return u.gv}
function acquire(e,R,sab){const DR=ud(e).r;sab=sab||e.hi||isB(e);let b=null,bs=1e9;for(const t of G.e){const ax=t.x-e.x,ay=t.y-e.y;if(ax>R+2||ax<-R-2||ay>R+2||ay<-R-2||!foe(e,t)||isS(t.k)||hidden(t))continue;const d=dist(e,t);if(d>R||!can(e,t))continue;let s=d+(isB(t)&&!dfn(t.k)&&t.k!='ev'?6:0)-(W[ud(e).w][kind(t)])*2;if(s<bs){if((sab||d<=DR)&&!gor(e,t)){if(sab||(s+=6)>=bs)continue}bs=s;b=t}}return b}
function hurt(t,d,src){if(t.dead||t.o>=NU)return;if(!t.o&&!isB(t)&&G.t-(G.wa||-99)>18){G.wa=G.t;tell(SV[t.k]?'Araçların saldırı altında':'Birliğin saldırı altında')}{const q=kind(t),u=G.p[t.o].up;if(q=='inf'&&u.yelek)d*=.75;if(q=='veh'&&u.zirh)d*=.8}if(!MIS)t.hp-=d;t.ht=G.t;if((isB(t)&&t.k!='ev'&&!isS(t.k))||SV[t.k]){const a=G.ai[t.o];if(a&&src)a.hit={x:src.x,y:src.y,t:G.t,id:src.id};if(!t.o&&(!G.al||G.t-G.al>14)){G.al=G.t;tell('Üssün saldırı altında',1);sfx('siren',null,.6)}}
 else if(src&&src.k&&!t.ord&&!t.tg&&can(t,src)&&dist(t,src)<ud(t).see+3)t.tg=src.id;
 if(t.hp<=0&&!MIS){t.dead=1;if(t.k=='ev'){const o=t.o;t.g.forEach((q,i)=>{if(i%2)return;const p=freeNear(t.x+Math.random()*2-1,t.y+1.6),n=addU(o,q.k,...p);n.hp*=.4})}const D=ud(t),big=isB(t);if(t.yc&&t.yc.length)inis(t,.55);oldu(t);G.p[t.o].lost++;if(big&&t.k!='ev'&&!isS(t.k))G.p[t.o].lb=(G.p[t.o].lb||0)+1;const o=src?src.o:-1;if(o!=t.o&&G.p[o]){const p=G.p[o];p.kill++;p.xp+=(D.c||2000)*.5;if(!G.over&&t.k!='ev')pay(o,t.gnl=Math.round((D.c||0)*.15/5)*5,'gan',vis[ix(t.x,t.y)]?t.x:null,t.y);if(src&&I.get(src.id))src.kl=(src.kl||0)+1;while(!G.ys&&p.rk<3&&p.xp>=RANK[p.rk]){p.rk++;p.pts++;if(!o)tell('Rütbe aldın, ★ düğmesinden yeni güç aç')}}
  if(big){reblockSoon=true}}}
let reblockSoon=false;
function oldu(t){const D=ud(t),big=isB(t);wreck(t);boom(t.x,t.y,big?B[t.k].s*.85:D.q=='inf'?.22:D.q=='veh'?clamp(.5+D.hp/4500,.56,.8):.8,D.q=='air'?ALT:0)}
function splash(x,y,R,d,w,src,o){for(const t of G.e){if(t.o>=NU||al(o,t.o))continue;const q=dist({x,y},t);if(q<=R)hurt(t,d*(W[w][kind(t)]||0)*(1-.5*q/R),src)}}
/* kısa süreli kilit: araçta motor ve silah durur, binada atış gecikir */
function stun(t){if(isB(t)){if(dfn(t.k))t.cd=Math.max(t.cd||0,3)}else if(ud(t).q!='inf'&&t.k!='jet')t.stn=3;const h=hAt(t.x,t.y)+ehgt(t);for(let i=0;i<8;i++){const a=i*TAU/8;part('E',t.x+Math.cos(a)*.35,t.y+Math.sin(a)*.35,h,.3,.4,Math.cos(a),Math.sin(a),.3)}}
function shoot(e,t){/* bizi vuran düşman sisin içinde de olsa birkaç saniye görünür (yavaş atanlar bir sonraki atışa kadar) */if(t.o<NU&&al(0,t.o)&&!al(0,e.o))hedAyd(e.x,e.y,2,Math.max(5,1/ud(e).ra+1.5));const D=ud(e),u_=G.p[e.o].up,m=(e.kl>=3?1.3:1)*LD_(lvOf(e))*D.dm*((D.w=='sh'||D.w=='art'||D.w=='nks'||D.w=='nkk'||D.w=='flak'||D.w=='ot')&&u_.mermi||RK[D.w]&&u_.gudum?1.25:1);if(D.w=='kmz'){e.shot=2.5;splash(t.x,t.y,1.15,m,'kmz',e,e.o);boom(t.x,t.y,.75,ehgt(t)-.15);if(MIS){e.cd=1;return}e.dead=1;sel=sel.filter(i=>i!=e.id);return}e.cd=1/D.ra;e.shot=2.5;e.rec=1;const inf=D.q=='inf',gv=D.q=='veh',l=inf?.23:D.w=='mam'?.1:D.w=='art'?.77:gv?(D.w=='mg'?e.k=='cip'?.15:.3:D.w=='sh'?.7:.5):e.k=='jet'?.5:.7,a=e.ta||0,L_=D.ml||l,sd=D.tw?(e.sd=-(e.sd||1))*D.tw:0,mx=e.x+Math.cos(a)*L_+(D.px?Math.cos(e.a)*D.px:0)-Math.sin(a)*sd,my=e.y+Math.sin(a)*L_+(D.px?Math.sin(e.a)*D.px:0)+Math.cos(a)*sd,h=e.hi?1.15:D.uh?D.uh:isB(e)?(D.mh||.5)*YK:e.k=='jet'?JALT-.1:D.q=='air'?ALT-.1:inf?.29:D.w=='art'?.5:D.vol?.5:gv?(e.k=='tan'?.26:e.k=='cip'?.42:.36):.42,g=hAt(mx,my);
 if(D.w!='las'&&D.w!='emp'&&D.w!='alv'&&D.w!='ray'&&D.w!='tes'){const tw=e.k=='oz'&&(D.w=='sh'||D.w=='flak')?D.cn||.12:0,gr=!isB(e)&&!inf&&D.q!='air';for(const q of tw?[-tw,tw]:[0])muz(D.w,mx-Math.sin(a)*q,my+Math.cos(a)*q,g+h,a,gr)}
 if(t.yer&&/^(alv|emp|ray|tes)$/.test(D.w)){const b=yerVur(t.x,t.y,e.o,m,D.w,e);if(b&&D.w=='emp')stun(b)}
 if(D.w=='alv'){const q=Math.random,n=dist(e,t)+.4;for(let i=0;i<3;i++){const b=a+(q()-.5)*.3,v=n*(1.5+q()*.8);part('y',mx+Math.cos(b)*.1*i,my+Math.sin(b)*.1*i,g+h,.2+i*.09,.4+q()*.25,Math.cos(b)*v,Math.sin(b)*v,.12)}hurt(t,m*W.alv[kind(t)],e);t.yan=G.t+.6;if(q()<.05)burn(t.x,t.y);if(q()<.5)sfx('alv',e);return}
 if(D.w=='ray'){const x2=t.x,y2=t.y,h2=hAt(x2,y2)+ehgt(t);fx.push({k:'ray',x:mx,y:my,h:g+h,x2,y2,h2,t:0,d:.45});part('g',mx,my,g+h,.9,.12);part('m',x2,y2,h2,1,.1);for(let i=0;i<6;i++)part('E',x2,y2,h2,.25,.4,Math.random()*4-2,Math.random()*4-2,Math.random()*2);hurt(t,m*W.ray[kind(t)],e);sfx('las',e,1.2,.42);sfx('tank',e,.5,1.5);return}
 if(D.w=='tes'){let p=[e.x,e.y,hAt(e.x,e.y)+1.5],c=t;const vur=[];for(let i=0;i<3&&c;i++){const h2=hAt(c.x,c.y)+ehgt(c);fx.push({k:'emp',x:p[0],y:p[1],h:p[2],x2:c.x,y2:c.y,h2,t:0,d:.3});part('g',c.x,c.y,h2,.8,.12);hurt(c,m*W.tes[kind(c)]*(i?.55:1),e);vur.push(c);p=[c.x,c.y,h2];const q=c;c=G.e.find(z=>!z.dead&&foe(e,z)&&!isB(z)&&!vur.includes(z)&&!hidden(z)&&hyp(z.x-q.x,z.y-q.y)<2.4)}sfx('las',e,1,.75);return}
 if(D.w=='emp'){const h2=hAt(t.x,t.y)+ehgt(t);fx.push({k:'emp',x:mx,y:my,h:g+h+.2,x2:t.x,y2:t.y,h2,t:0,d:.4});stun(t);hurt(t,m*W.emp[kind(t)],e);sfx('las',e,1,.55);return}
 if(D.w=='mg'||D.w=='las'||D.w=='flak'||D.w=='snp'||D.w=='ot'){/* temas noktası: hedefin ateş edene bakan yüzü */const L_2=hyp(t.x-mx,t.y-my)||1,yz=t.yer||kind(t)=='inf'||ud(t).q=='air'?0:Math.min(L_2*.6,isB(t)?B[t.k].s*.5:.3)/L_2,x2=t.x+(mx-t.x)*yz+(Math.random()-.5)*.16,y2=t.y+(my-t.y)*yz+(Math.random()-.5)*.16;fx.push({k:D.w,x:mx,y:my,h:g+h,x2,y2,h2:hAt(x2,y2)+ehgt(t),t:0,d:D.w=='las'?.25:D.w=='snp'?.22:D.w=='flak'||D.w=='ot'?.13:.09});
  /* seste kaç el varsa o kadar iz ve namlu alevi: tüfek 3, araç makinelisi 4; çok hızlı atanda araya sığdığı kadar. Hasar değişmez */if(D.w=='mg'){const n=Math.min(inf?3:4,lvl>6?2:4,Math.max(1,Math.floor(1/D.ra/.08))),ar=n>1?Math.min(inf?.08:.12,1/D.ra/n):0;for(let i=1;i<n;i++){const X=x2+(Math.random()-.5)*.2,Y=y2+(Math.random()-.5)*.2;fx.push({k:'mg',x:mx,y:my,h:g+h,x2:X,y2:Y,h2:hAt(X,Y)+ehgt(t),t:-ar*i,d:.09,mz:e.ta||0,mh:1})}}if(D.w=='flak'&&ud(t).q=='air'){part('b',x2,y2,hAt(x2,y2)+ehgt(t),.5,.9);part('m',x2,y2,hAt(x2,y2)+ehgt(t),.8,.08)}else if(D.w!='las')spk(x2,y2,hAt(x2,y2)+(kind(t)=='inf'?.08:ehgt(t)),kind(t)!='inf'&&!t.yer,D.w=='snp'?.2:D.w=='mg'?.08:.115);else part('g',x2,y2,hAt(x2,y2)+ehgt(t),.8,.2);hurt(t,m*W[D.w][kind(t)],e);if(t.yer)yerVur(t.x,t.y,e.o,m,D.w,e);sfx(D.w=='las'?'las':D.w=='flak'||D.w=='ot'?'flak':D.w=='snp'?'snp':inf?'tuf':'mgv',e,D.w=='ot'?.9:1,D.w=='ot'?.8:1);if(D.w=='mg'&&!t.yer&&kind(t)!='inf'&&Math.random()<.05)sfx('sek',t)}
 else{const d=Math.max(.12,hyp(t.x-mx,t.y-my)/(ARC[D.w]?6.5:D.w=='sh'?16:9));for(let i=0;i<(D.vol||1);i++){const z=D.vol?(D.w=='ter'?1.5:.75):0,rx=(Math.random()-.5)*2*z,ry=(Math.random()-.5)*2*z;/* altılı topta her mermi kendi namlusundan çıkar */const nb=D.w=='nkk'?i*2.0944+(i>2?1.0472:0):0,nz=D.w=='nkk'?Math.cos(nb)*.087:0,nv=D.w=='nkk'?Math.sin(nb)*.087:0;G.sh.push({w:D.w,x0:mx-Math.cos(a)*nv*.58-Math.sin(a)*nz,y0:my-Math.sin(a)*nv*.58+Math.cos(a)*nz,h0:h+nv*.81,h1:D.vol?.1:ehgt(t),x:t.x+rx,y:t.y+ry,id:t.id,t:-i*(D.w=='ter'?.17:.24),d,m,o:e.o,s:e.id,...(i?{vl:a}:{})})}if(D.vol)e.shot=3.5;sfx(D.w=='sh'?'tank':D.w=='hvn'||D.w=='gl'?'hav':D.w=='art'||D.w[0]=='n'?'obus':'rok',e,D.w=='gl'?.7:D.w=='bal'?1.6:D.vol?1.3:inf?.8:1,D.w=='gl'?1.35:D.w=='bal'?.6:D.w=='sh'&&e.k=='oz'?.86:D.vol?.8:D.w=='mam'?1.15:1)}}
let fx=[],marks=[];
/* para sandıkları: haritaya dağılır, üstünden geçen kara birliği alır */
const crN=()=>Math.round(6*(N/48)**2);function crate1(){for(let i=0;i<40;i++){const x=2+Math.random()*(N-4),y=2+Math.random()*(N-4);if(blk[ix(x,y)]||hyp(x-8,y-N+9)<11||hyp(x-N+9,y-8)<11||G.crates.some(c=>hyp(c.x-x,c.y-y)<6))continue;G.crates.push({x,y,a:200+(Math.random()*5|0)*100});return}}
function crates(dt){if(MIS)return;if(!G.crates){G.crates=[];for(let i=crN();i--;)crate1()}G.ct=(G.ct||0)+dt;if(G.ct>30){G.ct=0;if(G.crates.length<crN())crate1()}G.cc=(G.cc||0)+dt;if(G.cc<.2)return;G.cc=0;let got=false;for(const c of G.crates)for(const u of G.e){if(isB(u)||u.o>=NU||u.dead||Math.abs(u.x-c.x)>.9||Math.abs(u.y-c.y)>.9||ud(u).q=='air')continue;pay(u.o,c.a,'san',c.x,c.y);if(!u.o){tell('Para sandığı bulundu, '+c.a+' dolar');sfx('para')}else AGB.mes(u.o,'Para sandığı bulundu, '+c.a+' dolar','para');c.x9=got=true;break}if(got)G.crates=G.crates.filter(c=>!c.x9)}
/* kule hızı: ağır kule yavaş döner */
const kulH=D=>D.q=='veh'?4.6-2*agr_(D):7;
function unit(u,dt){const D=ud(u);u.cd-=dt;u.shot=Math.max(0,u.shot-dt);u.rec=Math.max(0,(u.rec||0)-dt*5);u.sc-=dt;u.mv=0;if(u.stn>0){u.stn-=dt;return}if(D.mk){u.mc=(u.mc||0)-dt;if(u.mc<=0){const a={id:u.id,o:u.o,k:'dtk',x:u.x,y:u.y,a:u.ta,ta:u.ta,kl:u.kl,sd:u.ms||1},q=acquire(a,5.5,1);if(q){a.ta=Math.atan2(q.y-u.y,q.x-u.x);shoot(a,q);u.ms=a.sd;u.mc=.28}else u.mc=.4}}if(D.heal){u.hw=(u.hw||0)-dt;if(u.hw<=0){u.hw=.5;for(const t of G.e)if(t.o==u.o&&t!=u&&!isB(t)&&!t.dead&&ud(t).q==D.heal&&t.hp<maxhp(t)&&hyp(t.x-u.x,t.y-u.y)<3.4){t.hp=Math.min(maxhp(t),t.hp+D.hl*.5);t.iy=G.t+.6}}}
 if(D.hid&&u.sc<=0)u.spot=G.e.some(t=>foe(u,t)&&dist(u,t)<(dfn(t.k)?4:1.6));
 if(u.k=='kam')return truck(u,dt);if(u.k=='doz')return dozer(u,dt);if(u.k=='jet')return jet(u,dt);
 if(u.ord&&u.ord.en){const b=I.get(u.ord.en);if(!b||b.dead||(b.o!=NU&&b.o!=u.o)||b.g.length>=5){u.ord=null;return}if(dist(u,b)<.8){if(MIS)return;b.o=u.o;b.seen=1;b.g.push({k:u.k,cd:0});u.dead=1;sel=sel.filter(i=>i!=u.id);if(!u.o)sfx('tik')}else go(u,clamp(u.x,b.x-1,b.x+1),clamp(u.y,b.y-1,b.y+1),dt,b);return}
 if(u.ord&&u.ord.bin){const v=I.get(u.ord.bin);if(!v||v.dead||v.o!=u.o||(v.yc||[]).length>=ud(v).yer){u.ord=null;return}v.bn=G.t;if(hyp(v.x-u.x,v.y-u.y)<.85){if(MIS)return;(v.yc=v.yc||[]).push({k:u.k,h:u.hp/maxhp(u),kl:u.kl,gn:u.gn,tn:u.tn});u.dead=1;sel=sel.filter(i=>i!=u.id);if(!u.o)sfx('tik')}else go(u,v.x,v.y,dt,{fx:v.x,fy:v.y});return}
 if(u.ord&&u.ord.at){const o=u.ord,t=yerH(o),d=hyp(o.x-u.x,o.y-u.y);u.tg=0;u.gd=null;u.yl=null;if(!canY(u)){u.ord=null;return}u.ta=turn(u.ta,Math.atan2(o.y-u.y,o.x-u.x),dt*7);if(d<=D.r&&(d<.6||gorS(u,t))){u.st=0;if(u.cd<=0&&Math.abs(turn(0,Math.atan2(o.y-u.y,o.x-u.x)-u.ta,9))<.35)shoot(u,t)}else go(u,o.x,o.y,dt,o);return}
 let o=u.ord,t=u.tg&&I.get(u.tg);if(t&&(t.dead||hidden(t)))t=null;
 if(o&&o.id){t=I.get(o.id);if(!t||t.dead||hidden(t)){u.ord=o=null;t=null}}
 else if(u.sc<=0){u.sc=.35+Math.random()*.15;const R=o&&o.m?D.r:Math.max(D.r+1.5,5.5);const n=acquire(u,R);if(!t||dist(u,t)>R+1||(n&&isB(t)&&!isB(n)))t=n}
 if(t&&u.gd&&!o&&hyp(u.x-u.gd[0],u.y-u.gd[1])>6.5)t=null;if(!t&&!o&&u.gd&&!biner(u)&&hyp(u.x-u.gd[0],u.y-u.gd[1])>(u.k=='ek'?4.5:1.4))u.ord=o={x:u.gd[0],y:u.gd[1],gz:1};
 if(u.dv){const w=I.get(u.dv);if(!w||w.dead||G.t>u.dvt||!o&&!t)u.dv=0;else{u.st=0;if(o)o.bt=0;if(!t||t.id==w.id||dist(u,t)>D.r)t=w}}
 u.tg=t?t.id:0;
 if(t){const d=dist(u,t),inR=d<=D.r&&gorS(u,t);{const w=Math.atan2(t.y-u.y,t.x-u.x);u.ta=turn(u.ta,w,dt*kulH(D));if(inR&&u.cd<=0&&can(u,t)&&(D.q!='veh'||Math.abs(turn(0,w-u.ta,9))<.3))shoot(u,t)}
  if(!(o&&o.m)){if(!inR)go(u,isB(t)?clamp(u.x,t.x-1,t.x+1):t.x,isB(t)?clamp(u.y,t.y-1,t.y+1):t.y,dt,t);return}}
 else u.ta=turn(u.ta,u.a,dt*(D.q=='veh'?2-agr_(D):4));
 if(o)u.yl=null;if(o&&!o.id){const d=hyp(o.x-u.x,o.y-u.y);if(d<(D.q=='veh'?.32:D.q=='air'?u.k=='ek'?1.4:.3:.25)){u.ord=null;u.yn=o.yn;if(o.m)u.gd=[o.x,o.y];return}const x=u.x,y=u.y,a0=u.a;if(d<(o.bd??1e9)-.15){o.bd=d;o.bt=0}else o.bt+=dt*(u.dn&&d>2.5?.3:1);go(u,o.x,o.y,dt,o);
  /* varacağı yer doluysa etrafında dönüp durmaz: yakınında bir tam dönüşe varmadan durur */if(D.q=='veh'&&d<4.5)o.dv=(o.dv||0)+Math.abs(turn(0,u.a-a0,9));
  if(hyp(u.px-u.x||0,u.py-u.y||0)<D.v*dt*.35*(u._kf<.15?0:u._kf??1))u.st+=dt*(u.dn?.3:1);else u.st=Math.max(0,u.st-dt);if(u.st>(d<2.5?.5:o.m?20:5)||d<4.5&&o.bt>2||d<1.7&&o.bt>.9||o.dv>(d<2.6?3.2:3.8)){u.st=0;u.ord=null;/* koruduğu yer de burası olur, yoksa sürekli geri dönmeye çalışır */if((o.m||o.gz)&&d<4.5)u.gd=[u.x,u.y]}u.px=x;u.py=y}else if(!o&&u.yl)cekil(u,dt);
 /* varınca gövde grubun baktığı yöne döner */if(!u.ord&&!t&&!u.yl&&u.yn!=null&&D.q=='veh'&&!biner(u)){const k=turn(0,u.yn-u.a,9),w=Math.min(1.3-.6*agr_(D),Math.abs(k)*3+.15)*dt;u.a+=clamp(k,-w,w);if(Math.abs(k)<.03)u.yn=null}else if(u.mv)u.yn=null}
function cekil(u,dt){const q=u.yl;if(u.ord||G.t>q.t||G.t<q.t-9||hyp(q.x-u.x,q.y-u.y)<.14){u.yl=null;if(u.gd)u.gd=[u.x,u.y];return}const a=u.a;go(u,q.x,q.y,dt);q.dv=(q.dv||0)+Math.abs(turn(0,u.a-a,9));if(q.dv>1.8)q.t=0}
/* dozer: şantiyeye gider, kurar ya da onarır */
function finishB(e){e.pr=1;fc.clear();KPT=-2;if(!e.o&&isS(e.k)){if(!G.e.some(q=>!q.o&&isS(q.k)&&q.pr<1)){sfx('ok');vo('Surlar hazır')}}else if(!e.o){sfx('ok');vo(ud(e).n+' hazır')}if(e.k=='ikm'&&!MIS)addU(e.o,'kam',...exit(e))}
const jobOf=(u,id)=>{const j=I.get(id);return j&&!j.dead&&j.o==u.o&&(j.pr<1||j.hp<maxhp(j))?j:null},jobs=u=>(u.job?1:0)+(u.jl?u.jl.length:0),taken=(u,id)=>G.e.some(q=>q.k=='doz'&&q.o==u.o&&q!=u&&!q.dead&&(q.job==id||q.jl&&q.jl.includes(id)));
function dozer(u,dt){if(u.job&&!u.ord){const j=I.get(u.job);if(j&&(isS(j.k)||dist(u,j)<3.2)&&G.t-(u.wk||0)>.5){u.jt=(u.jt||0)+dt;if(u.jt>14){u.jt=0;if(u.jl&&u.jl.length)u.jl.push(u.job);u.job=0}}else u.jt=0}if(u.ord){const o=u.ord;if(hyp(o.x-u.x,o.y-u.y)<.35)u.ord=null;else{go(u,o.x,o.y,dt,o);u.st+=dt;if(u.st>N){u.st=0;u.ord=null}}return}u.st=0;let j=jobOf(u,u.job);
 if(!j){u.job=0;while(!j&&u.jl&&u.jl.length){j=jobOf(u,u.jl.shift());if(j)u.job=j.id}}
 if(!j){if(u.yl)cekil(u,dt);if(!u.hold&&u.sc<=0){u.sc=.6;let bd=1e9;for(const e of G.e)if(e.o==u.o&&isB(e)&&e.pr<1&&!taken(u,e.id)){const d=dist(u,e);if(d<bd){bd=d;u.job=e.id}}}return}
 /* kayanın ya da surun arkasında kalan parçayı uzanıp yapar */if((u.jt||0)>4)u.uz=j.id;const s=B[j.k].s/2;if(dist(u,j)>(u.uz==j.id?3.2:.85)){go(u,clamp(u.x,j.x-s,j.x+s),clamp(u.y,j.y-s,j.y+s),dt,j);return}u.a=turn(u.a,Math.atan2(j.y-u.y,j.x-u.x),dt*4);u.wk=G.t;
 if(j.pr<1){const q=dt/B[j.k].t;j.pr=MIS?Math.min(.99,j.pr+q):j.pr+q;j.hp=Math.min(maxhp(j),j.hp+maxhp(j)*.9*q);if(j.pr>=1)finishB(j)}else j.hp=Math.min(maxhp(j),j.hp+60*dt)}
/* savaş uçağı: pistten kalkar, iki füze atar, döner, yeniden yüklenir */
const JZ=7,JALT=3.1,slot=(b,i)=>[b.x+(-.35+(i%2)*1.3)*YK,b.y+(-.55+(i>>1)*1.25)*YK];
function jet(u,dt){const D=ud(u);let b=I.get(u.hb);if(!b||b.dead){const used=e=>G.e.filter(q=>q.k=='jet'&&q!=u&&!q.dead&&q.hb==e.id).map(q=>q.sl);b=G.e.find(e=>e.o==u.o&&e.k=='hav'&&e.pr>=1&&!e.dead&&used(e).length<4);if(b){u.hb=b.id;u.sl=[0,1,2,3].find(i=>!used(b).includes(i))}else{u.hb=0;u.ld=0}}
 let o=u.ord,t=o&&o.at?yerH(o):o&&o.id?I.get(o.id):null;if(o&&o.id&&(!t||t.dead||hidden(t))){u.ord=o=null;t=null}
 /* alan koruma: bölgede döner, düşman görünce vurur, cephanesi azalınca doldurup aynı yere döner */
 const Z=u.gd;if(Z){if(o&&o.z&&t&&hyp(t.x-Z[0],t.y-Z[1])>JZ+3)u.ord=o=t=null;if(!o&&(u.ld?u.am>1:u.am>0)&&(u.zt=(u.zt||0)-dt)<=0){u.zt=.3;const n=acquire({o:u.o,k:u.k,id:u.id,x:Z[0],y:Z[1]},JZ);if(n){u.ord=o={id:n.id,z:1};t=n}}}
 if(u.ld&&b){[u.x,u.y]=slot(b,u.sl);u.a=u.ta=-Math.PI/2;u.alt=0;u._v=.6;u._w=0;if(u.am<2){u.rl=(u.rl||0)+dt;if(u.rl>2.6){u.rl=0;u.am++}}if(!((o||Z)&&u.am>1))return;u.ld=0}
 u._v=u._v==null||u.alt==null?D.v:u._v;u.alt=Math.min(1,(u.alt||0)+dt*.95*clamp((u._v-1.5)/3,0,1));u.mv=1;let gx,gy,v=D.v,tr=2.9;if(o&&u.am>0){gx=t?t.x:o.x;gy=t?t.y:o.y;const d=hyp(gx-u.x,gy-u.y);if(t){if(d<=D.r&&Math.abs(turn(0,Math.atan2(gy-u.y,gx-u.x)-u.a,9))<.45&&u.cd<=0){u.ta=u.a;shoot(u,t);u.am--;u.cd=.32}}else if(d<1||d<3.3&&(u.ot=(u.ot||0)+dt)>.9){u.ot=0;const n=acquire(u,7);u.ord=n?{id:n.id}:null}}
 else if(Z&&!o&&(u.am>1||!b)){const R=2.9+u.id%3*.45,a=Math.atan2(u.y-Z[1],u.x-Z[0]),h=a+.7;gx=Z[0]+Math.cos(h)*R;gy=Z[1]+Math.sin(h)*R;if(hyp(u.x-Z[0],u.y-Z[1])<6)v=1.5*R*(1+.4*clamp(turn(0,G.t*1.5+u.id*2.4-a,9),-1,1))}
 else if(b){[gx,gy]=slot(b,u.sl);const d=hyp(gx-u.x,gy-u.y);if(d<5){v*=.55;tr=6;u.alt=Math.max(.12,Math.min(u.alt,d/5))}if(d<.45){u.ld=1;u.rl=0;return}}else{gx=u.x+Math.cos(u.a+.6)*3;gy=u.y+Math.sin(u.a+.6)*3}
 const w=Math.atan2(gy-u.y,gx-u.x),df=Math.abs(turn(0,w-u.a,9)),d=hyp(gx-u.x,gy-u.y);const T_=tr*(d<1.5?2:1);yonel(u,d<2.6&&df>1&&!(!o||u.am<1)||u.alt<.25&&u._v<v*.8&&!(b&&!o&&!Z)?u.a:w,T_,tr>4?60:14,dt);u.ta=u.a;u._v+=clamp(v-u._v,-7*dt,5.5*dt);u.x=clamp(u.x+Math.cos(u.a)*u._v*dt,-3,N+3);u.y=clamp(u.y+Math.sin(u.a)*u._v*dt,-3,N+3)}
/* içine asker girilen bina */
function evict(b){if(MIS)return AGB.emr('bosalt',b.id);const o=b.o;for(const q of b.g){const n=addU(o,q.k,...freeNear(b.x+Math.random()*2-1,b.y+1.6));n.ord={x:n.x+Math.random()*2-1,y:n.y+1}}b.g=[];b.o=NU}
function house(e,dt){if(e.o>=NU)return;if(e.g.length){e.w=(e.w||0)+dt;if(e.w>=8){e.w=0;pay(e.o,Math.round(25*G.p[e.o].k),'kas',e.x,e.y-1)}}for(const[i,q]of e.g.entries()){q.cd-=dt;if(q.cd>0)continue;const D=UD[G.p[e.o].f][q.k],a={id:e.id,o:e.o,k:q.k,x:e.x+Math.cos(i*1.26)*.75,y:e.y+Math.sin(i*1.26)*.75,ta:0,kl:0,hi:1},t=acquire(a,D.r+1.6);if(t){a.ta=Math.atan2(t.y-a.y,t.x-a.x);shoot(a,t);q.cd=1/D.ra}else q.cd=.3}}
function truck(u,dt){if(u.ord){const o=u.ord;if(o.id||hyp(o.x-u.x,o.y-u.y)<.4){u.ord=null}else{go(u,o.x,o.y,dt,o);u.st+=dt;if(u.st>N){u.st=0;u.ord=null}return}}u.st=0;
 if(u.car>=200||u.dl){let b=null,bd=1e9;for(const e of G.e)if(e.o==u.o&&e.pr>=1&&(e.k=='ikm'||(e.k=='hq'))){const d=dist(u,e)+(e.k=='hq'?5:0);if(d<bd){bd=d;b=e}}if(!b)return;if(dist(u,b)<.75){u.w=(u.w||0)+dt;if(u.w>.8){u.w=0;const g=Math.round(u.car*G.p[u.o].k*(G.p[u.o].up.yuk?1.2:1)*(G.p[u.o].lv?1+.05*(lvOf(u)-1):1));pay(u.o,g,'kam',b.x,b.y-1);u.car=0;u.dl=0}}else go(u,clamp(u.x,b.x-1,b.x+1),clamp(u.y,b.y-1,b.y+1),dt,b);return}
 let p=G.piles[u.pi];if(!p||p.a<=0){let bd=1e9;p=null;G.piles.forEach((q,i)=>{if(q.a<=0)return;let d=hyp(q.x-u.x,q.y-u.y);const h=G.e.find(e=>e.o==u.o&&(e.k=='ikm'||e.k=='hq'));if(h)d+=hyp(q.x-h.x,q.y-h.y);if(d<bd){bd=d;p=q;u.pi=i}})}
 if(!p){if(u.car)u.dl=1;return}
 const px=p.x+.5,py=p.y+.5;if(hyp(px-u.x,py-u.y)<1.35){u.w=(u.w||0)+dt;if(u.w>1.9){u.w=0;const g=Math.min(200,p.a);if(!MIS)p.a-=g;u.car=g;u.dl=1;if(p.a<=0)reblock()}}else go(u,px,py,dt,{fx:px+Math.sign(u.x-px),fy:py+Math.sign(u.y-py)})}
function bld(e,dt,low){if(e.k=='oil'){const s=G.p.map(()=>0);for(const u of G.e)if(!isB(u)&&u.k!='kam'&&ud(u).q!='air'&&hyp(u.x-e.x,u.y-e.y)<2.3)s[u.o]++;const q=ALLP().filter(o=>s[o]),c=q.length&&q.every(o=>al(o,q[0]))?q[0]:-1;if(c>=0&&!(e.cs<NU&&al(c,e.cs))){e.cap+=dt;if(MIS)e.cap=Math.min(e.cap,3.9);if(e.cap>4){e.cs=c;e.cap=0;if(!c)tell('Petrol kuyusu senin, düzenli gelir geliyor');else if(vis[ix(e.x,e.y)]&&!al(0,c))tell('Rakip petrol kuyusunu aldı')}}else e.cap=Math.max(0,e.cap-dt);if(e.cs<NU){e.w=(e.w||0)+dt;if(e.w>=5){e.w=0;const g=Math.round(50*G.p[e.cs].k);pay(e.cs,g,'pet',e.x,e.y-1)}}return}
 if(e.k=='ev')return house(e,dt);
 const D=ud(e),p=G.p[e.o];if(e.pr<1)return;if(0){const s=dt/D.t;e.pr=Math.min(1,e.pr+s);e.hp=Math.min(maxhp(e),e.hp+maxhp(e)*.9*s);if(e.pr>=1){fc.clear();if(!e.o)sfx('ok');if(e.k=='ikm')addU(e.o,'kam',...exit(e))}return}
 if(e.rep){if(e.hp>=maxhp(e))e.rep=0;else if(p.m>=1){e.hp=Math.min(maxhp(e),e.hp+45*dt);p.m-=12*dt}}
 if(e.k=='tic'){if(!low){e.w=(e.w||0)+dt;if(e.w>=5){e.w=0;pay(e.o,Math.round(60*p.k),'tic',e.x,e.y-1)}}return}
 if(e.k=='sup'){if(!low)p.sc=Math.min(SWT,p.sc+dt/Math.max(1,cnt(e.o,'sup')));return}
 if(D.w){e.cd-=dt;e.rec=Math.max(0,(e.rec||0)-dt*5);if(low&&D.p)return;e.sc=(e.sc||0)-dt;let t=I.get(e.tg);if(!t||t.dead||hidden(t)||dist(e,t)>D.r||!gorS(e,t)){t=null;if(e.sc<=0){e.sc=.3;t=acquire(e,D.r)}}e.tg=t?t.id:0;if(t){e.ta=turn(e.ta||0,Math.atan2(t.y-e.y,t.x-e.x),dt*6);if(e.cd<=0)shoot(e,t)}return}
 if(e.q.length){const up=e.q[0][0]=='^',u=up?UP[e.q[0].slice(1)]:UD[p.f][e.q[0]];e.qp+=dt*(low?.45:1)*(LV[p.z]?.[4]||1)/u.t;if(MIS){e.qp=Math.min(e.qp,.99);return}if(e.qp>=1&&up){e.qp=0;const k=e.q.shift().slice(1);p.up[k]=1;if(!e.o){tell(UP[k].n+' tamamlandı');vo('Araştırma tamamlandı')}}else if(e.qp>=1&&(full(e.o)||u.tim&&ORD(e.o)+19>ARM(e.o))){e.qp=1;if(!e.o&&G.t-(G.ft||-99)>25){G.ft=G.t;tell('Ordu sınırı doldu ('+ARM(0)+'), sıra bekliyor')}}else if(e.qp>=1&&u.tim){e.qp=0;e.q.shift();timCik(e,u.tim)}else if(e.qp>=1){e.qp=0;const k=e.q.shift(),n=addU(e.o,k,...exit(e));if(Math.random()<(LV[p.z]?.[5]||0)&&!SV[k])n.kl=3;if(k=='jet'||SV[k]);else if(e.rx)n.ord={x:e.rx+Math.random()-.5,y:e.ry+Math.random()-.5,fx:e.rx,fy:e.ry};else{const s=freeNear(e.x+(Math.random()-.5)*3,e.y+3);n.ord={x:s[0],y:s[1]}}if(!e.o){}}}}
/* tim binadan toplu çıkar: önde yaya, arkada iki araç. tn aynı timi bir arada tutar */
function timCik(e,b){const tn=G.tn=(G.tn||0)+1,L=[];for(const q in TROL)for(let i=0;i<TROL[q].a;i++)L.push(b+q);const p0=exit(e),R=e.rx?[e.rx,e.ry]:freeNear(e.x,e.y+4.2);L.push(b+'ar',b+'ar');L.forEach((k,i)=>{const ar=i>16,sx=ar?(i-17.5)*2.2:(i%6-2.5)*.55,sy=ar?1.5:-(i/6|0)*.55,n=addU(e.o,k,...freeNear(p0[0]+sx*.8,p0[1]+Math.random()*.6));n.tn=tn;const q=freeNear(R[0]+sx,R[1]-sy);n.ord={x:q[0],y:q[1],fx:R[0],fy:R[1],m:0}});if(!e.o){tell(TBN[b]+' göreve hazır: 17 kişi, 2 araç')}}
/* araçtan iniş: h kalan can oranı (araç vurulursa düşük) */
function inis(v,h=1){const L=v.yc||[];if(MIS){AGB.emr('in',v.id);return L.length}v.yc=[];L.forEach((q,i)=>{const a=i*TAU/Math.max(1,L.length),n=addU(v.o,q.k,...freeNear(v.x+Math.cos(a)*.9,v.y+Math.sin(a)*.9));n.hp=Math.max(1,maxhp(n)*q.h*h);n.kl=q.kl;n.gn=q.gn;n.tn=q.tn});return L.length}
const exit=e=>freeNear(e.x+(Math.random()-.5),e.y+B[e.k].s/2+.5);
function step(dt){if(G.over)return;fB=45000;G.t+=dt;if(G.bol?.day&&G.t>=G.bol.day){G.over=1;finish();return}crates(dt);G.rs=(G.rs||0)+dt;if(G.rs>=1){G.rs=0;for(const p of G.p){p.rt=(p.rt||0)+((p.ac||0)*60-(p.rt||0))*.03;p.ac=0}}const low=ALLP().map(o=>{const p=power(o);return p[1]>p[0]});G.low=low;
 kolTik();for(let i=0;i<G.e.length;i++){const e=G.e[i];if(!e.dead)isB(e)?isS(e.k)||bld(e,dt,low[e.o]):(kapAc(e.o),unit(e,dt),e.k!='jet'&&ud(e).q=='air'&&!e.dead&&hava(e,dt))}
 const us=G.e.filter(e=>!isB(e)&&!e.dead&&e.k!='jet');/* yarım saniyedir ilerleyemeyen, duranların kenarından sıyrılır; varacağı yere yakınsa sıyrılmaz */for(const u of us){const o=u.ord;if(o&&o.bt>1.2&&u.mv&&!(u.gec>G.t)&&ud(u).q=='veh'&&hyp(o.x-u.x,o.y-u.y)>1.3)u.gec=G.t+1.4;if(!u.mv||u.dn||u._kf<.5||o&&!o.bin&&!o.id&&hyp(o.x-u.x,o.y-u.y)<1.3){u.skt=0;continue}const ts=ud(u).q=='veh'&&u.k!='kam'?1.7:.6;if(!u.skt||G.t-u.skt>ts+.3||G.t<u.skt){u.skt=G.t;u.skx=u.x;u.sky=u.y}else if(G.t-u.skt>ts){if(hyp(u.x-u.skx,u.y-u.sky)<ud(u).v*.15)u.gec=G.t+1;u.skt=0}}const UB=us.map(ud),GN=Math.ceil(N/2.6)+1,GH=new Int32Array(GN*GN).fill(-1),GS=new Int32Array(us.length),gc=v=>clamp(v/2.6|0,0,GN-1);/* yalnız komşu karelerdekilere bakılır: büyük orduda herkesi herkesle karşılaştırmak yavaş */for(let i=us.length-1;i>=0;i--){const c=gc(us[i].y)*GN+gc(us[i].x);GS[i]=GH[c];GH[c]=i}
 for(let i=0;i<us.length;i++){const a=us[i],A=UB[i],cx=gc(a.x),cy=gc(a.y);for(let gy=Math.max(0,cy-1);gy<=cy+1&&gy<GN;gy++)for(let gx=Math.max(0,cx-1);gx<=cx+1&&gx<GN;gx++)for(let j=GH[gy*GN+gx];j>=0;j=GS[j]){if(j<=i)continue;const b=us[j],dx=b.x-a.x;if(dx>2.5||dx<-2.5)continue;const dy=b.y-a.y;if(dy>2.5||dy<-2.5)continue;const Bd=UB[j];if((A.q=='air')!=(Bd.q=='air'))continue;if(A.q=='air'){const m=(A.z+Bd.z)*1.1,d=hyp(dx,dy)||.01;if(d<m){const k=(m-d)*2.2,x=dx/d*k||.1,y=dy/d*k;a._ix=(a._ix||0)-x;a._iy=(a._iy||0)-y;b._ix=(b._ix||0)+x;b._iy=(b._iy||0)+y}continue}let m=A.z+Bd.z;if(SV[a.k]||SV[b.k])m*=.55;else if(a.mv&&b.mv&&a._kq&&b._kq&&a._kq.t==G.t&&b._kq.t==G.t&&a._kq.K==b._kq.K)m*=.8;const d=hyp(dx,dy)||.01,ar=A.q=='veh'&&Bd.q=='veh';if(ar&&(a.mv||b.mv)&&al(a.o,b.o)){if(a.mv)yolAc(a,b,dx,dy,d,m,us);if(b.mv)yolAc(b,a,-dx,-dy,d,m,us)}if(d<m){kapAc(a.o);const f=(m-d)*.5*Math.min(1,dt*10),x=dx/d*f||.01,y=dy/d*f;/* duran araç yerinden oynamaz: giden araç ve yaya etrafından dolanır. Yaya aracı hiç itemez */const ya=A.q=='inf',yb=Bd.q=='inf',hv=A.q=='air';let wa=1;if(ya!=yb)wa=ya?2:0;else if(ya)wa=a.mv&&!b.mv&&a.o==b.o?.4:1;else if(!a.mv&&!b.mv){if(biner(a)||biner(b))continue;/* üst üste durmuşlarsa biri çekilir */if(d>m*.9)continue;if(ar){const p=verir(b)?b:verir(a)?a:null,y=p==b?1:-1;if(p&&G.t-(p.yt??-9)>4&&kenaraCek(p,dx/d*y,dy/d*y,m-d+.08,null,us))continue}if(d>m*.7)continue}else if(!a.mv)wa=0;else if(!b.mv)wa=2;const g=wa==2?a:wa?null:b;if(g){if(g.mv&&g.gec>G.t&&g.gec<G.t+2)continue;if(ar){const X=g==a?dx:-dx,Y=g==a?dy:-dy,z=Math.cos(g.a)*Y-Math.sin(g.a)*X;if(g.mv&&!(g==a?b:a).yl)g.kc=(z>0?-1:1)*1.05}else dolan(g,g==a?dx:-dx,g==a?dy:-dy,d,dt,hv)}if(wa)shift(a,-x*wa,-y*wa,hv);if(wa<2){kapAc(b.o);shift(b,x*(2-wa),y*(2-wa),hv)}}}}
 kapAc(-1);for(const s of G.sh){const t=I.get(s.id);if(t&&!t.dead&&!ARC[s.w]){s.x=t.x;s.y=t.y}s.t+=dt;
  /* düz giden mermi yolda tepeye çarparsa orada patlar */
  if(s.t>0&&s.t<s.d&&!ARC[s.w]&&s.h0<1.5&&!s.x9){const u=s.t/s.d,x=s.x0+(s.x-s.x0)*u,y=s.y0+(s.y-s.y0)*u;if(inn(x,y)&&(G.map[ix(x,y)]=='1'||G.map[ix(x,y)]>'4')&&!(TPH&&TPH[ix(x,y)]>0&&(tepK(s.x0,s.y0)||tepK(s.x,s.y)))){const a=hAt(s.x0,s.y0)+s.h0,h=a+(hAt(s.x,s.y)+s.h1-a)*u+(RK[s.w]&&s.w!='mam'?Math.sin(u*Math.PI)*.8:0);if(hAt(x,y)+(G.map[ix(x,y)]=='1'?.8:0)>h){s.x9=1;if(SPL[s.w])splash(x,y,SPL[s.w],s.m,s.w,I.get(s.s)||{x:s.x0,y:s.y0,o:s.o},s.o);boom(x,y,.3);continue}}}
  if(s.t>=s.d){s.x9=1;const src=I.get(s.s)||{x:s.x0,y:s.y0,o:s.o};if(SPL[s.w]){if(ARC[s.w]&&al(0,s.o))hedAyd(s.x,s.y,s.w[0]=='n'||s.w=='bal'?4:3);splash(s.x,s.y,SPL[s.w],s.m,s.w,src,s.o);boom(s.x,s.y,s.w=='mam'?.5:s.w=='him'?.6:s.w=='hvn'?.42:s.w=='gl'?.32:s.w=='bal'?1.35:s.w=='nks'?1.5:s.w=='nkk'?1.12:.7);if(s.w[0]=='n'){(G.rad||(G.rad=[])).push({x:s.x,y:s.y,o:s.o,t:s.w=='nks'?9:4,r:s.w=='nks'?2.2:1.2,d:0});if(s.w=='nks')sfx('nuk',{x:s.x,y:s.y},.6,1.4)}if(s.w=='ter')burn(s.x,s.y)}else{if(t&&!t.dead)hurt(t,s.m*W[s.w][kind(t)],src);else if(s.id==-7)yerVur(s.x,s.y,s.o,s.m,s.w,src);boom(s.x,s.y,.24,s.h1-.15)}}}
 G.sh=G.sh.filter(s=>!s.x9);if(G.rad&&G.rad.length){for(const z of G.rad){z.t-=dt;z.d-=dt;if(z.d<=0){z.d=.5;splash(z.x,z.y,z.r,4,'nks',{x:z.x,y:z.y,o:z.o},z.o)}}G.rad=G.rad.filter(z=>z.t>0)}
 for(const s of G.strikes){s.t+=dt;while(s.h.length&&s.h[0].t<=s.t){const h=s.h.shift(),src={x:h.x,y:h.y,o:s.o,id:0};splash(h.x,h.y,h.r,h.d,'art',src,s.o);boom(h.x,h.y,h.r*.75)}}G.strikes=G.strikes.filter(s=>s.h.length||s.t<s.d);
 for(const p of G.p)for(const k in p.pw)p.pw[k]=Math.max(0,p.pw[k]-dt);
 if(G.e.some(e=>e.dead)){for(const e of G.e)if(e.dead)I.delete(e.id);G.e=G.e.filter(e=>!e.dead);sel=sel.filter(i=>I.has(i))}
 if(reblockSoon){reblockSoon=false;reblock();for(const o of MIS?[]:ALLP())if(!G.p[o].out&&!G.e.some(e=>e.o==o&&isB(e)&&!dfn(e.k)&&!isS(e.k)&&e.k!='ev')){G.p[o].out=1;if(!o&&!G.mp){G.over=2;finish();break}
  /* düşen rakibin kalan birlikleri ve kuyuları da gider */
  for(const e of G.e){if(e.o==o&&e.k!='ev'){e.dead=1;e.hp=0;boom(e.x,e.y,.5)}else if(e.o==o){e.o=NU;e.g=[]}if(e.cs==o)e.cs=NU}reblockSoon=true;if(G.over)break;if(G.mp){if(AGB.bitis())break;tell(!o?'Üssün düştü, savaş sürüyor':al(0,o)?'Takım arkadaşın yenildi':F[G.p[o].f].n+' yenildi',1);continue}if(G.p.every((p,i)=>p.out||al(0,i))){G.over=1;finish()}else tell(al(0,o)?'Müttefikin '+F[G.p[o].f].n+' yenildi':F[G.p[o].f].n+' yenildi, geriye '+G.p.filter((p,i)=>!al(0,i)&&!p.out).length+' rakip kaldı',1)}}
 for(const o of ALLP()){const a=G.ai[o];if(a&&!G.p[o].out){a.th=(a.th||0)-dt;if(a.th<=0){a.th=1;think(o,a)}}}}
/* ---------- kurma, üretim, güç ---------- */
/* sur yalnız boş kareye kurulur; kapı kendi surunun yerine de geçer */
const SURMAX=300,surN=o=>G.e.reduce((n,e)=>n+(e.o==o&&isS(e.k)),0),surAt=(o,x,y)=>G.e.find(e=>e.o==o&&e.k=='sur'&&(e.x|0)==x&&(e.y|0)==y);
function surOk(o,x,y){return inn(x,y)&&!blk[ix(x,y)]}
/* m: {sk 'cizgi'|'kale', a:[x,y], b:[x,y]} -> [[x,y,tür]] */
function surHuc(m){const P=m.a.map(Math.floor),Q=m.b.map(Math.floor),L=[];if(m.sk=='kale'){const x0=Math.min(P[0],Q[0]),x1=Math.max(P[0],Q[0]),y0=Math.min(P[1],Q[1]),y1=Math.max(P[1],Q[1]),cx=(x0+x1)>>1,cy=(y0+y1)>>1,X=x1-x0>4,Y=y1-y0>4;for(let x=x0;x<=x1;x++)L.push([x,y0,X&&x==cx?'kap':'sur']);for(let y=y0+1;y<=y1;y++)L.push([x1,y,Y&&y==cy&&y<y1?'kap':'sur']);if(y1>y0)for(let x=x1-1;x>=x0;x--)L.push([x,y1,X&&x==cx?'kap':'sur']);if(x1>x0)for(let y=y1-1;y>y0;y--)L.push([x0,y,Y&&y==cy?'kap':'sur']);return L}
 const n=Math.max(Math.abs(Q[0]-P[0]),Math.abs(Q[1]-P[1]));for(let i=0;i<=n;i++)L.push([Math.round(P[0]+(Q[0]-P[0])*(n?i/n:0)),Math.round(P[1]+(Q[1]-P[1])*(n?i/n:0)),'sur']);return L}
/* parasının ve sınırın yettiği kadarını kurar, kepçe sırayla yapar */
function surKur(o,L){const p=G.p[o];L=L.filter(q=>surOk(o,q[0],q[1]));if(!L.length)return[0,'Buraya sur kurulamaz'];const z=freeDoz(o,L[0][0],L[0][1]);if(!z)return[0,'Kepçe gerek'];if(MIS){const n=Math.min(L.length,p.m/B.sur.c|0,SURMAX-surN(o));if(n<1)return[0,p.m<B.sur.c?'Para yetmiyor':'Sur sınırı doldu ('+SURMAX+')'];AGB.emr('sur',L);sfx('insa');return[n,n<L.length?'Kalanına para ya da sınır yetmiyor':'']}if(hyp(z.x-L[0][0],z.y-L[0][1])>hyp(z.x-L[L.length-1][0],z.y-L[L.length-1][1])&&hyp(L[0][0]-L[L.length-1][0],L[0][1]-L[L.length-1][1])>1.5)L.reverse();let n=0,sb='',kn=surN(o);for(const[x,y,k]of L){if(kn>=SURMAX){sb='Sur sınırı doldu ('+SURMAX+')';break}if(p.m<B[k].c){sb='Para yetmiyor';break}p.m-=B[k].c;const e={id:G.id++,o,k,b:1,x:x+.5,y:y+.5,hp:0,pr:0,q:[],qp:0,a:0,cd:0,see:0,rx:0,ry:0,rep:0};e.hp=maxhp(e)*.1;G.e.push(e);I.set(e.id,e);const j=I.get(z.job);if(!j||j.pr>=1){z.job=e.id;z.ord=null}else(z.jl=z.jl||[]).push(e.id);n++;kn++}z.hold=0;reblock();for(const u of G.e)if(!isB(u)&&blk[ix(u.x,u.y)]>0&&ud(u).q!='air'){const q=freeNear(u.x,u.y);u.x=q[0];u.y=q[1]}if(!o)sfx('insa');return[n,sb]}
/* var olan sur parçasını kapıya çevirir */
function kapiYap(e){const p=G.p[e.o],c=B.kap.c-B.sur.c;if(p.m<c)return false;const z=freeDoz(e.o,e.x,e.y);if(!z)return false;if(MIS)return AGB.emr('kapi',e.id);p.m-=c;const f=e.hp/maxhp(e);e.k='kap';e.pr=Math.min(e.pr,.3);e.hp=maxhp(e)*Math.min(f,.4);const j=I.get(z.job);z.hold=0;if(z.job!=e.id&&!(z.jl||[]).includes(e.id)){if(!j||j.pr>=1){z.job=e.id;z.ord=null}else(z.jl=z.jl||[]).push(e.id)}reblock();return true}
/* görünen genişlik */
const genB=k=>k=='oil'?1.3:k=='ev'?1.84:B[k].s*bOl(k);
/* rampada geçit kapanmasın: yapının çevresindeki boş kareler birbirine bağlı kalmalı */
function yanYol(T){const x0=T[0][0],y0=T[0][1],x1=T[T.length-1][0],y1=T[T.length-1][1],R=9,D=new Set(T.map(q=>q[1]*N+q[0])),C=[];let rmp_=0;for(let y=y0-1;y<=y1+1;y++)for(let x=x0-1;x<=x1+1;x++)if(inn(x,y)){const c=y*N+x,m=G.map[c];if(m>'7'&&m<'u')rmp_=1;if(!D.has(c)&&!blk[c])C.push(c)}if(!rmp_)return true;if(!C.length)return false;const V=new Set([C[0]]),Q=[C[0]];while(Q.length){const c=Q.pop(),x=c%N,y=c/N|0;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const p=x+a,q=y+b,n=q*N+p;if(inn(p,q)&&p>=x0-R&&p<=x1+R&&q>=y0-R&&q<=y1+R&&!blk[n]&&!D.has(n)&&!V.has(n)){V.add(n);Q.push(n)}}}return C.every(c=>V.has(c))}
/* oyuncu: çeyrek kare adımla, binaya değmeyecek kadar yakına, hafif yamaca da kurar; keşif şartı yok */
function okYer(k,x,y){const s=B[k].s,cx=x+s/2,cy=y+s/2,w=genB(k),T=[];let a=9,b=-9,ok=true;each({k,x:cx,y:cy},(c,i,j)=>{if(!inn(i,j)||blk[c]<0)return ok=false;const t=TPH?TPH[c]:0;a=Math.min(a,t);b=Math.max(b,t);T.push([i,j])});if(!ok||(b-a)*(HR().ty||2.6)>1.15)return false;
 for(const e of G.e)if(isB(e)&&!e.dead){const g=(w+genB(e.k))/2+.05;if(Math.abs(e.x-cx)<g&&Math.abs(e.y-cy)<g)return false}
 for(const p of G.piles)if(p.a>0&&Math.abs(p.x+.5-cx)<w/2+1.4&&Math.abs(p.y+.5-cy)<w/2+1.4)return false;return yanYol(T)}
function okSpot(o,k,x,y){if(isS(k))return surOk(o,x,y)||k=='kap'&&!!surAt(o,x,y);if(!G.ai[o])return okYer(k,x,y);const s=B[k].s;let near=false;for(let j=0;j<s;j++)for(let i=0;i<s;i++){if(!inn(x+i,y+j)||x+i<1||y+j<1||x+i>N-2||y+j>N-2)return false;const mh=G.map[ix(x+i,y+j)];if(blk[ix(x+i,y+j)]||mh>'7'&&mh<'u'||mh!=G.map[ix(x,y)]&&(mh=='u'||G.map[ix(x,y)]=='u'))return false}/* rampaya bina olmaz */
 const m=!G.ai[o]||dfn(k)&&s==1?0:1;for(let j=-m;j<s+m;j++)for(let i=-m;i<s+m;i++)if(inn(x+i,y+j)&&blk[ix(x+i,y+j)]>0)return false;
 for(const p of G.piles)if(p.a>0&&p.x>=x-2&&p.x<=x+s+1&&p.y>=y-2&&p.y<=y+s+1)return false;
 for(const e of G.e)if(e.o==o&&isB(e)&&!dfn(e.k)&&e.k!='ev'&&hyp(e.x-x-s/2,e.y-y-s/2)<8)near=true;return near||!G.ai[o]}
function findSpot(o,k,at){const h=at||G.e.find(e=>e.o==o&&e.k=='hq')||G.e.find(e=>e.o==o&&isB(e)&&e.k!='ev')||G.e.find(e=>e.o==o&&e.k=='doz');if(!h)return null;const en=G.p.length>2||G.v>2?[N/2,N/2]:o?[8,N-9]:[N-9,8];let b=null,bs=1e9;const s=B[k].s;let pile=null;if(k=='ikm'){let bd=1e9;for(const p of G.piles)if(p.a>0){const d=hyp(p.x-h.x,p.y-h.y)+G.e.filter(e=>e.o==o&&e.k=='ikm'&&hyp(e.x-p.x,e.y-p.y)<6).length*9;if(d<bd){bd=d;pile=p}}}
 const Y0=Math.max(1,Math.floor(Math.min(h.y-24,pile?pile.y-8:N))),Y1=Math.min(N-1,Math.ceil(Math.max(h.y+24,pile?pile.y+8:0))),X0=Math.max(1,Math.floor(Math.min(h.x-24,pile?pile.x-8:N))),X1=Math.min(N-1,Math.ceil(Math.max(h.x+24,pile?pile.x+8:0)));
 for(let y=Y0;y<=Y1;y++)for(let x=X0;x<=X1;x++){if(hyp(x-h.x,y-h.y)>24&&!(pile&&hyp(x-pile.x,y-pile.y)<8)||!okSpot(o,k,x,y))continue;const cx=x+s/2,cy=y+s/2;let v=hyp(cx-h.x,cy-h.y);if(pile)v=hyp(cx-pile.x,cy-pile.y);else if(dfn(k)){v=Math.abs(v-5.5)*.8+hyp(cx-en[0],cy-en[1])*.5;for(const e of G.e)if(e.o==o&&dfn(e.k))v+=Math.max(0,3.4-hyp(e.x-cx,e.y-cy))*(e.k==k?3:1.6)}else v+=Math.abs(v-4.5)*.4+hyp(cx-en[0],cy-en[1])*(k=='san'||k=='sup'?-.15:.08);if(v<bs){bs=v;b=[x,y]}}return b}
/* seçili kepçe varsa işi o alır; yoksa işi en az olan en yakın dozer */
const freeDoz=(o,x,y)=>{let L=G.e.filter(u=>u.o==o&&u.k=='doz'&&!u.dead);{const S=o?KS:sel,q=S.length?L.filter(u=>S.includes(u.id)):L;if(q.length)L=q}let b=null,bs=1e9;for(const u of L){const s=hyp(u.x-x,u.y-y)+jobs(u)*100;if(s<bs){bs=s;b=u}}return b};
function place(o,k,x,y){const d=B[k],p=G.p[o],z=freeDoz(o,x,y);if(k=='kap'){const w=surAt(o,x,y);if(w){const c=kapiYap(w);if(c&&!o)sfx('insa');return c}}if(d.ul&&d.ul!=p.f||lck(o,k)||!z||p.m<d.c||!reqOk(o,d)||!okSpot(o,k,x,y)||(k=='sup'&&cnt(o,'sup')))return false;if(MIS){sfx('insa');return AGB.emr('kur',k,x,y)}p.m-=d.c;const e=addB(o,k,x,y);const j=I.get(z.job);z.hold=0;if(!j||j.pr>=1){z.job=e.id;z.ord=null}else(z.jl=z.jl||[]).push(e.id);if(!o)sfx('insa');return true}
function research(o,k,b){const u=UP[k],p=G.p[o];if(p.up[k]||p.m<u.c||G.e.some(e=>e.o==o&&e.q&&e.q.includes('^'+k)))return false;b=b||G.e.find(e=>e.o==o&&e.k==u.from&&e.pr>=1);if(!b||b.q.length>=QM)return false;if(MIS)return AGB.emr('aras',k,b.id);p.m-=u.c;b.q.push('^'+k);return true}
const QM=50,/* ordu sınırı katı 1-5: oyuncu 120-600; rakiplerin toplamı daha yavaş büyür ki 10 ordulu savaş akıcı kalsın */ARM=o=>{const k=G.om||1;const K=kad_(o),f=K?K.or>1&&G.p.length>5?1+(K.or-1)*.25:K.or:1;return G.ai[o]?Math.round(Math.min((G.bol?70:130)*k,(G.bol?330*(.7+k*.3):(PCK?620:480)*(.8+k*.2))/(G.p.length-1))*f):120*k},ORD=o=>G.e.reduce((n,e)=>n+(e.o==o&&!isB(e)?1+(e.yc?e.yc.length:0):0),0),full=o=>ORD(o)>=ARM(o);/* bina başına sıra; ordu sınırı. Sınır dolunca sıra bekler, yer açılınca sürer */
function train(o,k,pref){const p=G.p[o],d=UD[p.f][k];let b=null;if(lck(o,k)||p.m<d.c||!reqOk(o,d))return false;for(const e of G.e)if(e.o==o&&e.k==d.from&&e.pr>=1&&e.q.length<QM&&(!b||e.q.length<b.q.length))b=e;if(pref)b=pref.k==d.from&&pref.q.length<QM?pref:null;if(!b||G.ai[o]&&full(o))return false;if(k=='jet'&&cnt(o,'jet')+G.e.reduce((n,e)=>n+(e.o==o&&e.q?e.q.filter(q=>q=='jet').length:0),0)>=4*cnt(o,'hav'))return false;if(MIS)return AGB.emr('uret',k,b.id);p.m-=d.c;b.q.push(k);return true}
/* yarım inşaattan vazgeç: harcanmayan pay geri döner */
function abort(b){if(b.pr>=1||b.dead)return;if(MIS)return AGB.emr('vaz',b.id);G.p[b.o].m+=Math.round(B[b.k].c*(1-b.pr*.5));b.dead=1;reblockSoon=true}
function cancel(o,b){if(b&&b.q.length){if(MIS)return AGB.emr('iptal',b.id);const k=b.q.pop();if(!b.q.length)b.qp=0;G.p[o].m+=k[0]=='^'?UP[k.slice(1)].c:UD[G.p[o].f][k].c}}
function usePw(o,k,x,y){const p=G.p[o];if(k=='sw'){if(p.sc<SWT||!has(o,'sup'))return false;if(MIS)return AGB.emr('guc',k,x,y);p.sc=0;const h=[];const fm=MF(p.f)=='golge'?'golge':MF(p.f),V0=fm=='atlas'?2.2:3.8;/* füzenin kalkıp varması */if(fm=='turk')for(let i=0;i<7;i++){const a=i*TAU/6,q=i?2.5:0;h.push({t:V0+i*.45,x:x+Math.cos(a)*q,y:y+Math.sin(a)*q,r:2.6,d:400})}else for(let i=0;i<26;i++){const a=Math.random()*TAU,r=Math.sqrt(Math.random())*3.6;h.push({t:V0+i*.13,x:x+Math.cos(a)*r,y:y+Math.sin(a)*r,r:1.9,d:135})}G.strikes.push({k:'sw',f:p.f=='bozkir'?p.f:fm,o,x,y,t:0,d:V0+3.8,h});if(o)tell(al(0,o)?'Müttefikin süper silahını ateşledi':'Rakip süper silahını ateşledi',!al(0,o));sfx('siren');sfx('dus',{x,y},1.4);return true}
 if(p.pw[k]!==0)return false;if(MIS){if(k=='tam')fx.push({k:'hl',x,y,r:4,t:0,d:.9});if(k!='bom')sfx('tel');return AGB.emr('guc',k,x,y)}p.pw[k]=PW[k].cd;
 if(k=='bom'){const h=[];for(let i=0;i<8;i++)h.push({t:1.4+i*.11,x:x-2.6+i*.75,y:y+(i%2-.5)*.9,r:1.5,d:125});G.strikes.push({k,o,x,y,t:0,d:3.2,h})}
 if(k=='par'){for(let i=0;i<6;i++){const q=freeNear(x+Math.cos(i)*1.3,y+Math.sin(i)*1.3),u=addU(o,i<4?'er':'rok',...q);u.dr=1.6}}
 if(k=='tam'){for(const e of G.e)if(e.o==o&&hyp(e.x-x,e.y-y)<4)e.hp=Math.min(maxhp(e),e.hp+maxhp(e)*.6);fx.push({k:'hl',x,y,r:4,t:0,d:.9})}
 sfx(k=='bom'?'ucak':'tel');return true}
/* ---------- bilgisayar rakip ---------- */
const PLAN=['hq','san','ikm','kis','fab','mak','san','tar','tic','hav','fuz','ikm','san','tar','fab','mak','san','okk','sup','tic','poh','tes','laz','san','fuz','rmp','top','tar','tes','tic'];
/* rakibin kademesi. kp kepçe, or ordu sınırı katı, sv savunma sayısı, ek fazladan üretim binası, hz ağır birliklere geçiş hızı, ur saniyede üretim emri, sr bina başına sıra, nb üssü bekleyen birlik, ka kamyon, m başlangıç parası. Bölümler kendi ayarını kullanır */
const KAD=[
 {kp:2,or:.55,sv:7,ek:[],gn:2,hz:.75,ur:2,sr:3,nb:0,ka:1,m:4000},
 {kp:3,or:.85,sv:14,ek:['fab','kis'],gn:4,hz:1,ur:3,sr:3,nb:3,ka:2,m:7000},
 {kp:4,or:1,sv:22,ek:['fab','tic','kis'],gn:6,hz:1.3,ur:4,sr:4,nb:6,ka:3,m:11000},
 {kp:5,or:1.15,sv:30,ek:['fab','tic','kis','hav'],gn:9,hz:1.7,ur:5,sr:4,nb:9,ka:4,m:16000},
 {kp:6,or:1.35,sv:40,ek:['fab','tic','kis','hav','ikm','tic'],gn:12,hz:2.2,ur:7,sr:5,nb:12,ka:5,m:23000},
 {kp:7,or:1.6,sv:52,ek:['fab','tic','kis','hav','ikm','tic','fab','kis','hav'],gn:16,hz:3,ur:10,sr:6,nb:16,ka:6,m:32000}],/* gn: plan bitince üssün büyümesi, kaç ek bina */GNS=['tic','fab','kis','tic','hav','fab','tic','kis'],
 SVL=['mak','tar','tar','fuz','mak','tes','tar','fuz','rmp','laz','top','tes','fuz','mak','laz','rmp','top','tar'],
 kad_=o=>G.bol||!G.ai[o]?null:KAD[G.p[o].z??G.lv]||null,PLZ={};
/* kademenin inşaat planı: önce ekonomi, sonra binaların arasına dağılan savunma */
/* çok ordulu savaşta ordu başına savunma azalır ki oyun akıcı kalsın */
function planZ(z){const rs=G.p.length-1,f=rs>6?.6:rs>4?.75:rs>2?.9:1,A=z+'_'+f;if(PLZ[A])return PLZ[A];const K=KAD[z],b=PLAN.filter(k=>!dfn(k)&&(z||k!='sup'&&k!='okk'&&k!='poh')),L=b.slice(0,5),R=[...b.slice(5),...K.ek.slice(0,Math.ceil(K.ek.length*f))];let n=0;R.forEach((k,i)=>{L.push(k);const t=Math.round((i+1)/R.length*K.sv*f);while(n<t)L.push(SVL[n++%SVL.length])});for(let i=0;i<K.gn*f;i++)L.push(GNS[i%GNS.length]);return PLZ[A]=L}
function think(o,a){const p=G.p[o],lv=p.z??G.lv,agg=LV[lv][3],Kd=kad_(o),gt=G.t*(Kd?Kd.hz:1),yok=a.yok||(a.yok={}),gk=Kd&&!p.gk&&(p.gk=1,p.k*=1.55),/* büyüyen üssü ve orduyu besleyecek gelir */own=G.e.filter(e=>e.o==o&&e.k!='ev'),dz=own.filter(e=>e.k=='doz').length,blds=own.filter(e=>isB(e)&&!isS(e.k));let want=null;const need={};for(const k of Kd?planZ(lv):PLAN){if(lck(o,k)||B[k].ul&&B[k].ul!=p.f||Kd&&(yok[k]>G.t||dfn(k)&&!reqOk(o,B[k])))continue;need[k]=(need[k]||0)+1;if(blds.filter(e=>e.k==k).length<need[k]){want=k;break}}
 if(want&&!reqOk(o,B[want]))want=null;const building=blds.filter(e=>e.pr<1).length>=Math.max(1,dz);if(!dz&&!has(o,'hq'))want=null;if(dz+blds.reduce((n,b)=>n+(b.q||[]).filter(k=>k=='doz').length,0)<(Kd?G.t>45/Kd.hz?Math.min(Kd.kp,1+Math.floor(gt/60)):1:lv&&G.t>60?2:1))train(o,'doz');const pwr=power(o);if(pwr[1]>pwr[0]&&!building&&dz&&!blds.some(e=>e.k=='san'&&e.pr<1))want='san';
 if(want&&!building&&p.m>=B[want].c&&(lv||Math.random()<.4)){/* savunmanın bir bölümü ikmal ve üretim binalarının yanına */let at;if(Kd&&dfn(want)&&Math.random()<.4){const q=blds.filter(e=>!dfn(e.k)&&e.pr>=1);at=q[Math.random()*q.length|0]}const s=findSpot(o,want,at);if(s)place(o,want,...s);else yok[want]=G.t+45}
 const army=own.filter(e=>!isB(e)&&!SV[e.k]&&e.k!='jet'),trucks=own.filter(e=>e.k=='kam').length+blds.reduce((n,b)=>n+(b.q||[]).filter(k=>k=='kam').length,0);
 if(trucks<2+cnt(o,'ikm')+(Kd?Kd.ka:lv>2?lv-1:+(lv>0))&&has(o,'ikm'))train(o,'kam');
 if(!a.up&&gt>240&&Math.random()<.025*agg*(Kd?Kd.hz:1)){const k=Object.keys(UP).filter(k=>!p.up[k]&&has(o,UP[k].from));a.up=k[Math.random()*k.length|0]}if(a.up&&(p.up[a.up]||research(o,a.up)))a.up=null;
 const res=(a.up?UP[a.up].c:0)+(want&&army.length>=4+G.t/60*agg?B[want].c*.8:0);
 /* zordan sonraki seviyeler aynı anda daha çok fabrikayı çalıştırır */
 for(let j=Kd?Kd.ur:Math.max(1,lv-1);j--;)if(p.m>res+100&&(lv||Math.random()<.55)){const f=MF(p.f),pf_=p.f,w={mkn:1.4,bmc:1.2,haf:2.2,agr:gt>300?1.8:0,avc:1.2,alt:1,rob:1.4,bal:cnt(o,'bal')<2?1.2:0,er:gt<200?5:3.6,rok:3.4,cip:1.5,tan:f=='demir'?7:4,obu:gt>300?1.5:0,hel:f=='atlas'?3:1.5,jet:f=='atlas'?3:1.2,oz:3,ek:F[pf_].u?.ek=='turk'||f=='turk'&&!F[pf_].u?3.5:2,kes:.8,hvn:1,alv:gt>200?.9:.4,sih:cnt(o,'sih')<2?.7:0,zpt:2.4,hsv:cnt(o,'hsv')<4&&G.e.some(e=>foe({o},e)&&!isB(e)&&ud(e).q=='air')?2.2:.2,emp:cnt(o,'emp')<3?.8:0,onr:cnt(o,'onr')<2?.6:0,kmk:1.6,dtk:1.8,zdt:gt>240?1.4:0,krt:1,grd:gt>240?1.3:0,fzk:cnt(o,'fzk')<3&&G.e.some(e=>foe({o},e)&&!isB(e)&&ud(e).q=='air')?1.6:.15,ckt:gt>360?1.6:0,kkt:gt>420&&cnt(o,'kkt')<2?1:0,nkt:gt>420&&cnt(o,'nkt')<2?1:0,nk6:gt>480&&cnt(o,'nk6')<2?.7:0,tokk:ORD(o)+22<ARM(o)?1.6:0,tpoh:ORD(o)+22<ARM(o)?1.4:0};/* parası bol olan üst kademe pahalı ve güçlü birliğe yönelir */if(Kd&&lv>2&&p.m>4000)for(const k in w)if(UD[pf_][k])w[k]*=Math.pow(UD[pf_][k].c/700,(lv-2)*.35);let ks=Object.keys(w).filter(k=>UD[pf_][k]&&!lck(o,k)&&UD[pf_][k].c<=p.m-res&&has(o,UD[pf_][k].from)&&reqOk(o,UD[pf_][k]));let s=ks.reduce((n,k)=>n+w[k],0)*Math.random();for(const k of ks)if((s-=w[k])<=0){const b=blds.filter(e=>e.k==UD[pf_][k].from);if(b.some(e=>e.q.length<(Kd?Kd.sr:lv>2?3:2)))train(o,k);break}}
 for(const b of blds)if(b.pr>=1&&b.hp<maxhp(b)*.7&&p.m>300)b.rep=1;
  const en=G.e.filter(e=>foe({o},e)&&isB(e)&&e.k!='ev'&&!isS(e.k));if(!en.length)return;const h=blds[0];
 const home=army.filter(u=>!u.atk&&!(u.ord&&u.ord.en));
 for(const j of own)if(j.k=='jet'&&j.ld&&j.am>1&&!j.ord&&gt>240/(Kd?1:agg)){const L=G.e.filter(e=>foe({o},e)&&(SV[e.k]||e.k=='obu'||e.k=='ek'||e.k=='san'||dfn(e.k)||e.k=='tan'));if(L.length&&Math.random()<.12)j.ord={id:L[Math.random()*L.length|0].id}}
 if(G.t>90&&Math.random()<.1){const v=G.e.find(e=>e.k=='ev'&&(e.o==NU||e.o==o)&&e.g.length<3&&hyp(e.x-h.x,e.y-h.y)<27),q=home.filter(u=>ud(u).q=='inf'&&!u.ord&&!u.tg);if(v&&q.length>3)for(const u of q.slice(0,3))u.ord={en:v.id,x:v.x,y:v.y}}
 if(a.hit&&G.t-a.hit.t<3){for(const u of army)if(!u.atk||hyp(u.x-h.x,u.y-h.y)<16)if(!u.tg)u.ord={x:a.hit.x+Math.random()*2-1,y:a.hit.y+Math.random()*2-1}}
 else{const oil=G.e.filter(e=>e.k=='oil'&&!(e.cs<NU&&al(o,e.cs))).sort((p,q)=>hyp(p.x-h.x,p.y-h.y)-hyp(q.x-h.x,q.y-h.y))[0];const sc=home.filter(u=>!u.ord&&!u.tg);if(oil&&sc.length>=5&&!army.some(u=>u.oil)){for(const u of sc.slice(0,3)){u.oil=1;u.ord={x:oil.x+Math.random()*2-1,y:oil.y+1.2}}}}
 if(G.crates&&Math.random()<.2){const u=home.find(u=>!u.ord&&!u.tg&&!u.oil&&ud(u).q!='air');if(u){const c=G.crates.filter(c=>hyp(c.x-h.x,c.y-h.y)<N*.45).sort((p,q)=>hyp(p.x-u.x,p.y-u.y)-hyp(q.x-u.x,q.y-u.y))[0];if(c)u.ord={x:c.x,y:c.y}}}
 for(const u of army)if(u.oil&&!u.ord&&!u.tg)u.oil=0;
 const nb=Kd?Kd.nb:0,size=Kd?Math.min(ARM(o)*.5,(5+a.n*2.5)*agg):(5+a.n*2.5)*agg;if(G.t>a.atk&&home.length>=size+nb){a.n++;a.atk=G.t+[100,65,40,34,28,22][lv];const c=en.map(e=>[e,hyp(e.x-h.x,e.y-h.y)+(dfn(e.k)?5:0)+Math.random()*8]).sort((x,y)=>x[1]-y[1])[0][0];/* üssün başında bir bölük kalır */if(nb)home.sort((x,y)=>hyp(x.x-h.x,x.y-h.y)-hyp(y.x-h.x,y.y-h.y)).splice(0,nb);home.forEach((u,i)=>{u.atk=1;const r=Math.sqrt(i)*.8,q=freeNear(c.x+Math.cos(i*2.4)*r,c.y+Math.sin(i*2.4)*r);u.ord={x:q[0],y:q[1],fx:c.x,fy:c.y}});konvoyKur(home,freeNear(c.x,c.y))}
 for(const u of army)if(u.atk&&!u.ord&&!u.tg){const c=en.reduce((b,e)=>hyp(e.x-u.x,e.y-u.y)<hyp(b.x-u.x,b.y-u.y)?e:b);u.ord={x:c.x+Math.random()*3-1.5,y:c.y+Math.random()*3-1.5,fx:c.x,fy:c.y}}
 const dense=L=>{let b=null,bs=0;for(const e of L){const s=L.reduce((n,q)=>n+(hyp(q.x-e.x,q.y-e.y)<3.5),0);if(s>bs){bs=s;b=e}}return[b,bs]};
 if(p.sc>=SWT&&has(o,'sup')){const[b]=dense(en);if(b)usePw(o,'sw',b.x,b.y)}
 if(p.pts>0){for(const k of['bom','par','tam'])if(p.pw[k]==null){p.pw[k]=0;p.pts--;break}}
 if(p.pw.bom===0){const[b,s]=dense(G.e.filter(e=>foe({o},e)&&!isB(e)));if(s>=5)usePw(o,'bom',b.x,b.y)}
 if(p.pw.par===0&&lv){const b=en[Math.random()*en.length|0];usePw(o,'par',b.x+4,b.y);for(const u of G.e)if(u.dr)u.atk=1}}
/* ---------- sis ---------- */
/* uzağa düşen kendi mermin çevresini kısa süre aydınlatır, isabet görünür */
function daire(x,y,r){x|=0;y|=0;for(let j=-r;j<=r;j++){if(y+j<0||y+j>=N)continue;const w=Math.sqrt(r*r+1-j*j)|0,a=Math.max(0,x-w),b=Math.min(N-1,x+w);if(a<=b)vis.fill(1,(y+j)*N+a,(y+j)*N+b+1)}}
/* açılan alanın yarıçapı. Yalnız görüntü içindir; hedef seçme menzili ud().see olarak kalır */
const gorM=e=>{if(e.k=='oil')return 6;if(e.pr<1)return 3;const s=ud(e).see||5;return Math.round(isS(e.k)?s:isB(e)?s*1.4:ud(e).q=='air'?s*1.6+2:s*1.7)};
function hedAyd(x,y,r,s=5){const L=G.gz||(G.gz=[]),q=L.find(z=>hyp(z.x-x,z.y-y)<1.2);if(q)q.t=Math.max(q.t,G.t+s);else L.push({x,y,r,t:G.t+s});daire(x,y,r)}
function fog(){vis.fill(0);if(G.gz){G.gz=G.gz.filter(z=>z.t>G.t);for(const z of G.gz)daire(z.x,z.y,z.r)}for(const e of G.e){const o=e.k=='oil'?e.cs:e.o;if(o>=NU||!al(0,o))continue;daire(e.x,e.y,gorM(e))}
 for(let i=0;i<N*N;i++)if(vis[i])G.ex[i]=1;
 for(const e of G.e)if(isB(e)&&e.o!=0&&vis[ix(e.x,e.y)])e.seen=1}
const seen=e=>e.o<NU&&al(0,e.o)||(isB(e)?e.seen||(e.k=='oil'||e.k=='ev')&&G.ex[ix(e.x,e.y)]:vis[ix(e.x,e.y)]&&!hidden(e));
