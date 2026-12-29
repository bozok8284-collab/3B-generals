/* Türkiye'nin özel birlikleri: iki komutanlık binası, zırhlı araçları ve 17 kişilik timleri.
   Modeller özgündür, gerçek kurum arması kullanılmaz. */
let TIM=null;/* model kurulurken: {b:'okk'|'poh', r:rol} */
/* rol: ad, kişi sayısı, silahı hangi askerin modelinden gelir */
const TROL={ko:{n:'Tim komutanı',a:1,k:'er'},kn:{n:'Keskin nişancı',a:2,k:'kes'},rk:{n:'Roketatarcı',a:2,k:'rok'},mk:{n:'Makineli tüfekçi',a:2,k:'mkn'},sh:{n:'Sıhhiyeci',a:2,k:'sih'},ta:{n:'Taarruzcu',a:8,k:'er'}};
const TBIR={okk:{n:'Özel Kuvvetler Komutanlığı',h:'#77765a',d:'#3a3c2c',w:'#8d8a78',a:'#7d2436'},poh:{n:'Polis Özel Harekât Daire Başkanlığı',h:'#2c3a52',d:'#171d29',w:'#a9adb0',a:'#2f62b8'}};
for(const q in TBIR){PAINT[TBIR[q].h]=2;PAINT[TBIR[q].d]=2;PAINT[TBIR[q].w]=1;PAINT[TBIR[q].a]=.5}
/* kutulardan yazı: 5x7 nokta harfler, yan yana noktalar tek kutu */
const HRF={A:'0111010001100011111110001100011000100000',E:'11111100001000011110100001000011111',H:'10001100011000111111100011000110001',K:'10001100101010011000101001001010001',L:'10000100001000010000100001000011111',M:'10001110111010110101100011000110001',N:'10001110011010110011100011000110001',O:'01110100011000110001100011000101110',P:'11110100011000111110100001000010000',R:'11110100011000111110101001001010001',S:'01111100001000001110000010000111110',T:'11111001000010000100001000010000100',U:'10001100011000110001100011000101110',V:'10001100011000110001010100101000100',Z:'11111000010001000100010001000011111','İ':'01110001000010000100001000010001110'};HRF['Ö']=HRF.O;
/* d: 0 öne (+z), 1/-1 yana bakan yüz (araç yanı). x,y yazının ortası */
function yazi(o,s,x,y,z,px,c,arka=0){const W=(s.length*6-1)*px;for(let i=0;i<s.length;i++){const h=HRF[s[i]];if(!h)continue;for(let r=0;r<7;r++)for(let k=0;k<5;k++){if(h[r*5+k]!='1')continue;let n=1;while(k+n<5&&h[r*5+k+n]=='1')n++;const X=(i*6+k+n/2)*px-W/2;o.box(c,x+(arka?-X:X),y+(3-r)*px,z,n*px,px*1.04,.012);k+=n-1}if(s[i]=='İ'||s[i]=='Ö')for(const q of s[i]=='İ'?[2.5]:[1.5,3.5]){const X=(i*6+q)*px-W/2;o.box(c,x+(arka?-X:X),y+4.6*px,z,px,px,.012)}}}
/* zırhlı aracın birlik donanımı */
function timArac(b,t,p){const P=TIM.b=='poh';for(const o of[b,t]){const g0=o.geo;o.geo=(...a)=>{const g=g0(...a),M=g.attributes.mt.array;for(let i=3;i<M.length;i+=4)if(M[i]>1.5)M[i]=P?1:7;return g}}
 if(P){for(const s of[-1,1])b.box('#e8eaec',-.16,.262,s*.226,.56,.022,.006,0,0,s*-.148);b.box(K1,.0,.522,0,.05,.014,.26);b.box('#2f6ae0',.0,.534,-.07,.04,.026,.1);b.box('#d8322a',.0,.534,.07,.04,.026,.1)}}
/* binalar: h yardımcı parçalar */
function timBina(k,h){const{b,p,pad,wall,blk,gate,tower,lampP,crate,drum,sand,fan,acu,lad,part}=h,GL='#1f2c36',GO='#d9b54a',flag=(...q)=>{const c=p.a;p.a=F.turk.c;h.flag(...q);p.a=c};pad();wall(.8);
 const cam=(x,y,z,w,q,n,ko=p.d)=>{b.box(GL,x,y,z,w,q,.02);for(let i=0;i<=n;i++)b.box(ko,x-w/2+i*w/n,y-.01,z+.008,.022,q+.02,.02);b.box(ko,x,y-.022,z+.01,w+.05,.022,.035);b.box(ko,x,y+q,z+.01,w+.05,.022,.035)};
 if(k=='okk'){
  blk(1.5,1.12,2.45,.78,1.35);cam(.72,.2,1.79,.72,.13,4);cam(2.28,.2,1.79,.72,.13,4);cam(.72,.52,1.79,.72,.13,4);cam(2.28,.52,1.79,.72,.13,4);
  /* orta giriş kulesi, kolonlar, basamaklar */
  b.tap(p.h,1.5,.06,1.72,.66,1.12,.42,.94,.9);b.box(p.d,1.5,1.17,1.72,.68,.05,.44);b.box(GL,1.5,.5,1.93,.36,.46,.02);for(let i=0;i<4;i++)b.box(p.d,1.32+i*.12,.5,1.94,.02,.46,.02);b.box(p.a,1.5,1.0,1.92,.6,.09,.03);b.box('#6b5a34',1.5,.06,1.95,.26,.32,.02);b.box(p.d,1.5,.42,2.08,.86,.05,.36);for(const s of[-1,1])b.cyl('#b9b4a2',1.5+s*.36,.06,2.2,.035,.37,.032,14);for(let i=0;i<3;i++)b.box('#8a867a',1.5,.06,2.3+i*.07,.9,.06-.018*i,.09);
  /* yazı levhası */
  b.box('#2b2d22',1.5,.865,1.74,2.3,.19,.03);b.box(p.a,1.5,.85,1.745,2.3,.018,.035);yazi(b,'ÖZEL',.72,.955,1.762,.021,GO);yazi(b,'KUVVETLER',2.28,.955,1.762,.0135,GO);
  /* çatı helikopter pisti */
  b.cyl('#4c4d47',.86,.845,1.02,.5,.05,.5,28);b.add(new THREE.TorusGeometry(.42,.014,6,36).rotateX(Math.PI/2),'#e6e2d2',.86,.9,1.02);for(const s of[-1,1])b.box('#e6e2d2',.86+s*.12,.894,1.02,.05,.012,.38);b.box('#e6e2d2',.86,.894,1.02,.24,.012,.05);for(let i=0;i<8;i++){const a=i*TAU/8;b.box('#ffce5a',.86+Math.cos(a)*.48,.895,1.02+Math.sin(a)*.48,.022,.02,.022)}
  acu(2.05,.84,.75,.3,.22);acu(2.45,.84,.75,.26,.22);fan(2.3,.85,1.3,.12);b.cyl(K2,2.55,.84,1.3,.03,.12);b.cyl(ST,2.55,.95,1.3,.016,.75);for(let i=0;i<3;i++)b.rod(ST,2.44,1.35+i*.1,1.3,2.66,1.35+i*.1,1.3,.007);
  for(const x of[.34,2.66])tower(x,2.6,.62,.36);sand(.62,2.82,1.05,2.82);sand(1.95,2.82,2.38,2.82);crate(.4,2.05);crate(.4,2.24,'#5a4a34');drum(2.7,2.12);flag(2.72,.06,.3);lampP(.18,.2);lad(2.8,1.3,.8);
  const d=mb();d.box(K2,0,0,0,.08,.14,.16);d.add(new THREE.SphereGeometry(.22,16,6,0,TAU,0,1),'#85837a',.08,.17,0,0,0,Math.PI/2+.45);part(d,2.1,.86,1.12,'spin');
 }else{
  /* cam cepheli başkanlık binası ve yanında garaj */
  blk(1.02,1.05,1.6,1.12,1.3);b.box(p.h,1.02,.06,1.06,1.66,.2,1.36);b.box(p.a,1.02,.27,1.06,1.665,.03,1.365);for(const y of[.36,.62])cam(1.02,y,1.69,1.42,.15,8,p.h);for(const y of[.36,.62])for(let i=0;i<5;i++)b.box(GL,1.825,y,.6+i*.22,.02,.15,.15);
  b.box(p.h,1.02,.86,1.7,1.62,.26,.05);yazi(b,'POLİS',1.02,1.0,1.73,.026,'#f2f4f6');
  b.box(p.h,1.02,.06,1.8,.52,.34,.24);b.box(GL,1.02,.08,1.93,.36,.27,.02);b.box(p.d,1.02,.08,1.94,.02,.27,.02);b.box('#e8eaec',1.02,.4,1.85,.66,.04,.42);
  /* garaj: üç kapılı, çatıda yazı */
  b.tap(p.w,2.32,.06,1.02,.94,.52,1.3,1,1);b.box(p.h,2.32,.56,1.02,.98,.06,1.34);b.box('#5b5e62',2.32,.62,1.02,.88,.012,1.24);gate(2.1,1.685,.32,.36);gate(2.54,1.685,.32,.36);b.box(p.h,2.32,.62,1.66,.96,.16,.04);yazi(b,'ÖZEL HAREKAT',2.32,.7,1.685,.0115,'#f2f4f6');
  /* tepe lambaları, çatı donanımı */
  b.box(K2,1.02,1.2,1.62,.5,.03,.07);b.box('#2f6ae0',.89,1.23,1.62,.2,.06,.07);b.box('#d8322a',1.15,1.23,1.62,.2,.06,.07);acu(.55,1.19,.75,.3,.22);acu(.95,1.19,.75,.26,.22);fan(1.45,1.2,.7,.13);b.cyl(ST,1.55,1.19,1.25,.018,.8);for(let i=0;i<4;i++)b.rod(ST,1.44,1.6+i*.1,1.25,1.66,1.6+i*.1,1.25,.007);acu(2.3,.63,.8,.3,.24);
  /* eğitim kulesi: tırmanma halatı */
  b.tap('#7d8184',.42,.06,2.5,.36,.95,.36,1,1);b.box(p.h,.42,1.0,2.5,.42,.05,.42);for(let j=0;j<2;j++)b.box(K1,.42,.3+j*.34,2.685,.16,.17,.01);for(const z of[2.42,2.6])b.rod('#caa86a',.62,1.02,z,.68,.08,z+.03,.008);
for(let i=0;i<4;i++){b.box(i%2?'#e8eaec':'#c8322a',1.3+i*.1,.2,2.86,.1,.025,.025)}b.box(K2,1.2,.06,2.86,.06,.2,.06);sand(.75,2.82,1.1,2.82);crate(.36,2.02,'#2f3b50');crate(.36,2.2,'#59606a');drum(.32,1.86,'#2f4f86');flag(2.72,.06,.3);lampP(.18,.2);
  const d=mb();d.box(K2,0,0,0,.07,.12,.14);d.add(new THREE.SphereGeometry(.18,16,6,0,TAU,0,1),'#a4a8aa',.07,.15,0,0,0,Math.PI/2+.45);part(d,1.2,1.2,1.0,'spin')}
 return 1}
