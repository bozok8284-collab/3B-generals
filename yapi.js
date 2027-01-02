'use strict';
/* iş makinesi (paletli kepçe) ve kale surları: modeller ve hareket.
   Kepçe: b palet, t dönen üst gövde, k1 bom, k2 kol, k3 kova. Her parçanın başlangıcı kendi mafsalıdır. */
const KEP={x:.13,y:.1,L1:.5,L2:.34,Y:'#e2a312',K:'#3a3d3f',D:'#26282a'};
PAINT[KEP.Y]=.4;PAINT[KEP.K]=.4;
function kepModel(p,b,t,track,out){const{Y,K,D}=KEP,ST='#aab0b0',GL='#1d2a30',KP='#17181a';
 p.h=p.d=K;track(.76,.13,.215,.18);b.box(D,0,.07,0,.4,.07,.34);b.cyl(K,0,.13,0,.15,.055,.14,20);
 for(const s of[-1,1])b.box(K,0,.085,s*.215,.5,.05,.1);
 /* üst gövde: motor kapağı, koyu denge ağırlığı, sol önde kabin */
 t.box(D,-.03,0,0,.56,.035,.4);t.ext(Y,[[-.3,.035],[-.3,.2],[-.27,.225],[-.03,.225],[-.03,.035]],0,.4);
 t.ext(K,[[-.4,.03],[-.4,.15],[-.37,.21],[-.29,.225],[-.29,.03]],0,.41);t.box(K,-.17,.225,.03,.18,.014,.22);
 for(let i=0;i<4;i++)t.box(KP,-.235+i*.045,.24,.03,.02,.006,.18);t.cyl(KP,-.24,.225,-.12,.016,.1,.016,10);
 for(const s of[-1,1]){t.box(D,-.18,.075,s*.2,.17,.1,.012);for(let i=0;i<5;i++)t.box(K,-.245+i*.032,.08,s*.206,.01,.09,.006);t.box(KP,-.15,.18,s*.201,.24,.018,.006)}
 t.ext(Y,[[-.03,.035],[-.03,.17],[.17,.13],[.2,.035]],.135,.13);t.box(K,.07,.165,.13,.16,.008,.09,0,-.2);
 t.ext(D,[[-.03,.03],[-.03,.36],[.13,.36],[.2,.2],[.2,.03]],-.125,.148);t.ext(Y,[[-.05,.355],[-.05,.38],[.13,.38],[.155,.355]],-.125,.165);
 for(const z of[-.203,-.047]){t.ext(GL,[[-.012,.17],[-.012,.34],[.12,.34],[.178,.2],[.178,.17]],z,.01);t.rod(D,.07,.17,z,.07,.34,z,.006)}
 t.ext(GL,[[.132,.345],[.138,.345],[.206,.2],[.206,.08],[.2,.08],[.2,.2]],-.125,.12);t.box(GL,-.034,.18,-.125,.006,.15,.11);
 t.box(p.a,.03,.38,-.125,.1,.006,.1);t.bar('#ffce5a',.15,.395,-.17,.013,.02);t.bar('#ffce5a',.15,.395,-.08,.013,.02);t.rod(KP,.19,.3,-.205,.24,.33,-.25,.004);t.box(KP,.235,.29,-.25,.008,.07,.03);
 for(const s of[-1,1])t.box(K,.15,.035,s*.035-.0,.12,.12,.018);t.cyl('#ff9a2a',-.02,.38,-.17,.014,.025,.012,8);
 const k=out.kol=[mb(1),mb(1),mb(1)],[a,c,d]=k,{L1,L2}=KEP;
 a.ext(K,[[-.03,-.03],[-.035,.03],[.1,.135],[.2,.17],[.27,.165],[L1+.02,.03],[L1+.025,-.02],[L1-.02,-.025],[.26,.085],[.2,.09],[.1,.055],[.03,-.035]],0,.062);
 for(const s of[-1,1]){a.rod(D,.03,-.06,s*.05,.12,.03,s*.05,.017);a.rod(ST,.12,.03,s*.05,.2,.115,s*.05,.009);a.whl(ST,.2,.12,s*.045,.02,.02,10)}
 a.box(K,.17,.13,0,.05,.05,.04);a.rod(D,.17,.178,0,.35,.15,0,.017);a.rod(ST,.35,.15,0,L1+.005,.085,0,.01);a.whl(ST,L1,0,0,.022,.09,10);a.rod(KP,.06,.12,.036,.24,.175,.036,.006);
 c.ext(K,[[-.1,.02],[-.085,.06],[.03,.05],[L2+.015,.022],[L2+.015,-.02],[.03,-.035],[-.03,-.03]],0,.05);c.rod(D,-.03,.075,0,.15,.075,0,.015);c.rod(ST,.15,.075,0,L2-.07,.06,0,.008);c.rod(ST,L2-.07,.06,.02,L2+.02,.05,.02,.007);c.rod(ST,L2-.07,.06,-.02,L2+.02,.05,-.02,.007);
 const B=[[-.01,.035],[.06,.075],[.13,.062],[.175,.01],[.165,-.085]],w=.21;for(let i=0;i<4;i++){const[x,y]=B[i],[X,Z]=B[i+1],l=hyp(X-x,Z-y);d.box(K,(x+X)/2,(y+Z)/2-.009,0,l+.012,.018,w,0,Math.atan2(Z-y,X-x))}
 for(const s of[-1,1])d.ext(K,[...B,[.09,-.075],[.0,-.02]],s*w/2,.014);for(let i=0;i<5;i++)d.box(ST,.158,-.125,(i-2)*w/4.6,.014,.05,.02,0,-.12);d.box(D,.01,.0,0,.04,.05,.07);d.box('#5b4630',.09,-.03,0,.1,.055,w-.04);
 out.ty=.185;out.s=1.12}
/* duruş: [bom, kol, kova, dönüş]. Açılar yataydan, üst gövdeye göre */
const KDUR=[.62,-1.42,-1.55,0],KYOL=[.78,-1.75,-2.3,0],KAZ=[[.42,-.75,-.55,0],[.12,-.95,-.75,0],[.1,-1.35,-1.7,0],[.5,-1.4,-2.35,0],[.85,-1.1,-2.3,.55],[.88,-.8,-2.1,1.15],[.86,-.7,-.75,1.25],[.8,-.75,-.6,.6]];
const kazi=t=>{const n=KAZ.length,u=(t%1+1)%1*n,i=u|0,f=u-i,k=f*f*(3-2*f),a=KAZ[i],b=KAZ[(i+1)%n];return a.map((v,j)=>v+(b[j]-v)*k)};
/* mafsal yerleri, üst gövdenin kendi düzleminde */
const kolYer=q=>{const{x,y,L1,L2}=KEP,X=x+Math.cos(q[0])*L1,Y=y+Math.sin(q[0])*L1;return[[x,y,q[0]],[X,Y,q[1]],[X+Math.cos(q[1])*L2,Y+Math.sin(q[1])*L2,q[2]]]};

/* çelik kale surları. Parçalar: sur (iki kare arası, boy 1), burç, kapı. Yükseklik tankın biraz üstünde */
const CEL=['#aab3b8','#9fa9ae','#b3bbbf'],CK='#6f787e',CS_='#c6cccf',SURH=.56;for(const c of CEL)MTL[c]=[.36,.5];MTL[CK]=[.45,.45];MTL[CS_]=[.28,.65];
const percin=(o,x,y,z,s,r=.011)=>LD||o.add(new THREE.SphereGeometry(r,6,4),CS_,x,y,z+s*.002);
function surModel(){const o=mb(),q=rng(7),cl=()=>CEL[q()*3|0],W=.17,H=SURH;o.box(CK,0,-.12,0,1.01,H+.1,W);
 for(const s of[-1,1]){const z=s*W/2;
  /* eğimli etek, iki sıra zırh levhası, dikey kirişler */
  o.box(CK,0,-.1,s*(W/2+.03),1.01,.17,.05,0,0,-s*.3);
  for(let i=0;i<2;i++){const x=-.25+i*.5;o.box(cl(),x,.075,z+s*.012,.42,.25,.035);o.box(cl(),x,.34,z+s*.012,.42,.2,.035);for(const a of[-.18,.18]){for(const y of[.1,.2,.3])percin(o,x+a,y,z+s*.03,s);for(const y of[.365,.51])percin(o,x+a,y,z+s*.03,s)}}
  for(const x of[-.5,0,.5])o.box(CK,x,-.06,z+s*.022,.055,H+.06,.055);o.box(CS_,0,H-.035,z+s*.02,1.01,.035,.05)}
 o.box(CK,0,H-.01,0,1.01,.025,W+.07);
 for(let i=0;i<4;i++){const x=-.375+i*.25;for(const s of[-1,1])o.tap(cl(),x,H+.01,s*(W/2+.005),.165,.12,.04,.82,.8)}return o.geo()}
function burcModel(){const o=mb(),q=rng(3),cl=()=>CEL[q()*3|0],R=.25,H=.72,n=8;o.cyl(CK,0,-.12,0,R,H+.12,R-.03,n);o.cyl(CK,0,-.12,0,R+.06,.18,R+.02,n);
 for(let i=0;i<n;i++){const a=(i+.5)/n*TAU,x=Math.cos(a),z=Math.sin(a),w=R*.83;for(let j=0;j<2;j++)o.box(cl(),x*(R*.93),.08+j*.3,z*(R*.93),.03,.27,w*.84,-a);const b=i/n*TAU;o.box(CS_,Math.cos(b)*(R-.005),0,Math.sin(b)*(R-.005),.035,H,.035,-b)}
 for(let i=0;i<4;i++){const a=(i*2+.5)/n*TAU;o.box('#15181a',Math.cos(a)*(R*.98),.5,Math.sin(a)*(R*.98),.03,.05,.12,-a)}
 o.cyl(CK,0,H,0,R+.02,.05,R+.07,n);o.cyl('#5b6368',0,H+.05,0,R+.05,.012,R+.05,n);for(let i=0;i<n;i++){const a=(i+.5)/n*TAU;o.box(cl(),Math.cos(a)*(R+.035),H+.05,Math.sin(a)*(R+.035),.035,.12,.135,-a)}
 o.cyl(CK,0,H+.05,0,.035,.13,.03,8);o.box(CK,0,H+.18,0,.09,.06,.07);o.box('#ffce5a',.048,H+.19,0,.012,.04,.05);return o.geo()}
/* kapı: iki çelik ayak, üstte kiriş; kanat ayrı parça, birlik gelince yukarı kalkar */
function kapiModel(){const o=mb(),q=rng(5),cl=()=>CEL[q()*3|0];for(const s of[-1,1]){o.box(CK,s*.44,-.12,0,.17,.96,.32);for(const z of[-1,1]){o.box(cl(),s*.44,.09,z*.165,.13,.33,.03);o.box(cl(),s*.44,.45,z*.165,.13,.3,.03);for(const y of[.12,.38,.48,.72])for(const x of[-.045,.045])percin(o,s*.44+x,y,z*.182,z,.009)}o.box(CK,s*.44,-.1,0,.23,.16,.4);o.box(CS_,s*.44,.84,0,.21,.035,.37);for(const z of[-.13,.13])o.box(cl(),s*.44,.875,z,.17,.08,.05);
  for(let i=0;i<5;i++)for(const z of[-1,1])o.box(i%2?'#1d1e1f':'#e2a312',s*.345,.1+i*.09,z*.12,.012,.088,.06);o.box('#ffce5a',s*.44,.955,0,.05,.04,.05)}
 o.box(CK,0,.66,0,.72,.16,.24);for(const z of[-1,1]){o.box(cl(),0,.68,z*.125,.68,.12,.02);for(let i=0;i<6;i++)percin(o,-.3+i*.12,.74,z*.137,z,.009)}return o.geo()}
function kanatModel(){const o=mb();o.box(CK,0,-.04,0,.7,.66,.045);for(let j=0;j<4;j++)for(const z of[-1,1])o.box(CEL[j%3],0,-.02+j*.16,z*.028,.66,.14,.02);for(const x of[-.3,.3])for(const z of[-1,1])o.box(CS_,x,-.04,z*.036,.03,.66,.014);return o.geo()}

/* ---------- oyunda çizim ---------- */
/* kepçenin kolu: çalışırken kazar, yürürken toplar, dururken yere yakın bekler. Dönüş açısını verir */
function kepKol(e,I2,m,x,h,y,ea,s,d,T){const wk=T-(e.wk||-9)<.25,h_=wk?kazi((e._kt=(e._kt||0)+d*.34)):e.mv?KYOL:KDUR,q=e._kq||(e._kq=[...h_]),f=Math.min(1,d*(wk?9:4));for(let i=0;i<4;i++)q[i]+=(h_[i]-q[i])*f;if(wk&&e._kt>1)e._kt-=1;const ta=ea+q[3],c=Math.cos(ta),n=Math.sin(ta);kolYer(q).forEach(([X,Y,r],i)=>put(I2['k'+(i+1)],x+c*X*s,h+(m.ty+Y)*s,y+n*X*s,-ta,r,s));return q[3]}
/* sur parçaları örnekli çizilir: P panel, T burç, K kapı, W kanat */
const lo_=g=>low(g,.075),SRM=(()=>{const f=(g,n,z)=>{const h=g();return lodOf(inst(h,mat(h),n,1),h,lo_(g),z)};return{P:f(surModel,900,11),T:f(burcModel,420,11),K:f(kapiModel,90,13),W:f(kanatModel,90,13)}})();
const sGm=()=>new THREE.MeshLambertMaterial({color:'#fff',transparent:true,opacity:.72}),SRG={P:inst(SRM.P.userData.lo,sGm(),900),T:inst(SRM.T.userData.lo,sGm(),420),K:inst(SRM.K.userData.lo,sGm(),90),W:inst(SRM.W.userData.lo,sGm(),90)};
/* Üssüm modunda surun görünüşü seviyeyle değişir: kum torbası, beton, çelik, zırhlı çelik, kale duvarı. Takımlar ilk gerektiğinde kurulur */
const SRL=[];function surSet(i){if(i==2)return SRM;if(SRL[i])return SRL[i];const kur=lo=>{const P=mb(),T=mb();
 const C=[['#a48e62','#857148'],['#b4b0a4','#918d82'],0,['#7d888e','#566168'],['#c9bd9c','#8c7c56']][i],H=[.5,.66,0,.86,1.0][i];
 if(lo&&i){/* uzak görünüş ve gölge: aynı siluet, çok daha az üçgen */P.box(C[0],0,-.12,0,1.01,H+.1,.2);P.box(C[1],0,-.12,0,1.01,.26,.32);P.box(C[1],0,H-.04,0,1.01,.07,.26);if(i>1){for(const x of[-.3,.1])P.box(C[0],x,H+.02,0,.22,.13,.22);P.box(i>3?'#8a7039':'#7c6325',0,.16,0,1.01,.075,.345)}T.cyl(C[0],0,-.12,0,.27,H+.2,.24,6);T.cyl(C[1],0,H+.08,0,.29,.1,.29,6);if(i>3)T.cyl(C[0],0,H+.18,0,.2,.26,.05,6)}
 else if(!i){for(let y=0;y<4;y++)for(let x=0;x<3;x++){const k=-.36+x*.34+(y%2)*.1;P.box(C[(x+y)%2],k>.4?.38:k,y*.12-.05,0,.31,.115,.3-y*.035)}T.cyl(C[1],0,-.1,0,.24,.34,.22,9);T.cyl(C[0],0,.2,0,.21,.3,.15,9)}
 else{P.box(C[0],0,-.12,0,1.01,H+.1,.2);P.box(C[1],0,-.12,0,1.01,.26,.32);P.box(C[1],0,H-.04,0,1.01,.07,.26);for(const s of[-1,1]){P.box(C[1],-.44,-.1,s*.12,.07,H+.06,.05);if(i>1)P.box(C[1],.06,.1,s*.115,.07,H-.12,.05)}
  if(i>1){for(const x of[-.3,.1])P.box(C[0],x,H+.02,0,.22,.13,.22);for(const s of[-1,1])for(let x=0;x<4;x++)P.box(i>3?(x%2?'#a8853a':'#6d5c3a'):x%2?'#d9a92c':'#1f201e',-.375+x*.25,.16,s*.167,.25,.075,.012)}
  if(i>3)for(const s of[-1,1])for(const x of[-.25,.25])P.box('#a8853a',x,.62,s*.12,.09,.05,.03);
  T.cyl(C[1],0,-.12,0,.32,.3,.29,8);T.cyl(C[0],0,0,0,.25,H+.12,.23,8);T.cyl(C[1],0,H+.08,0,.29,.1,.29,8);if(i>3){T.cyl(C[0],0,H+.18,0,.2,.2,.1,8);T.sph('#ffd9a0',0,H+.44,0,.06)}}
 return[P.geo(),T.geo()]},[hP,hT]=kur(0),[lP,lT]=PCK?[hP,hT]:low(()=>kur(1),.075),f=(g,l,n)=>lodOf(inst(g,mat(g),n,1),g,l,PCK?99:14);
 return SRL[i]={P:f(hP,lP,900),T:f(hT,lT,420),K:SRM.K,W:SRM.W}}
const surTemiz=()=>{for(const M of SRL)if(M){M.P.count=M.T.count=0;M.P.visible=M.T.visible=false}};
const surBas=()=>{for(const M of SRL)if(M)M.P.count=M.T.count=0;for(const k in SRM)SRM[k].count=SRG[k].count=0;SURL.clear()},SURL=new Map;
function surBld(k){const b=k=='sur'?surModel():kapiModel();b.translate(.5,0,.5);return{g:b,A:k=='kap'?[{g:kanatModel(),x:.5,y:0,z:.5}]:[{g:burcModel().scale(.98,.98,.98),x:0,y:0,z:.5}]}}
/* ince uzun parça: x0,y0 ile x1,y1 arası */
function surPar(M,x0,y0,x1,y1,h0,h1,c){if(M.count>=M.instanceMatrix.count)return;const L=hyp(x1-x0,y1-y0);O.position.set((x0+x1)/2,(h0+h1)/2,(y0+y1)/2);O.rotation.set(0,-Math.atan2(y1-y0,x1-x0),Math.atan2(h1-h0,L),'YZX');O.scale.set(L,1,1);O.updateMatrix();M.setMatrixAt(M.count,O.matrix);if(c)M.setColorAt(M.count,c);M.count++}
/* arada tümsek varsa panel ortadan yükselir, toprağa gömülüp kopuk görünmez */
function surBag(M,x0,y0,x1,y1,h0,h1,c,al=0){const mx=(x0+x1)/2,my=(y0+y1)/2,t=hAt(mx,my)+al,o=(h0+h1)/2;if(t>o+.05){surPar(M,x0,y0,mx,my,h0,t,c);surPar(M,mx,my,x1,y1,t,h1,c)}else surPar(M,x0,y0,x1,y1,h0,h1,c)}
/* uzun parça birer karelik panellere bölünür */
function surYol(M,x0,y0,x1,y1,h0,h1,c){const n=Math.max(1,Math.round(hyp(x1-x0,y1-y0))),f=(a,b,i)=>a+(b-a)*i/n;for(let i=0;i<n;i++)surPar(M,f(x0,x1,i),f(y0,y1,i),f(x0,x1,i+1),f(y0,y1,i+1),f(h0,h1,i),f(h0,h1,i+1),c)}
/* boşluk kalmasın: sur ucu kayaya, ağaca, binaya ve harita kenarına girer; engelin öbür yanında sur varsa ona bağlanır */
function surUzat(M,L,X,Y,a,b,g,p,C,bag,bas){const l=a&&b?Math.SQRT2:1,x=X+.5,y=Y+.5,h=g,eng=(i,j)=>{if(!inn(i,j))return false;const q=blk[j*N+i];return q&&!L.has(j*N+i)&&!SURL.has(j*N+i)&&!(q>0&&isS(I.get(q)?.k))},ciz=k=>surYol(M,x+a*bas,y+b*bas,x+a*k,y+b*k,h,h,C);
 if(!inn(X+a,Y+b)){ciz(1.24);return true}/* tel örgüye kadar */let n=0;while(n<4&&eng(X+a*(n+1),Y+b*(n+1)))n++;if(!n)return false;
 const i=X+a*(n+1),j=Y+b*(n+1);for(const[u,v]of[[0,0],[-b,a],[b,-a]]){const q=(i+u>=0&&j+v>=0&&i+u<N&&j+v<N)&&(L.get((j+v)*N+i+u)||SURL.get((j+v)*N+i+u));if(!q||q.o!=null&&p.o!=null&&!al(q.o,p.o))continue;const k0=Y*N+X,k1=(j+v)*N+i+u,k=Math.min(k0,k1)+'_'+Math.max(k0,k1);if(!bag.has(k)){bag.add(k);surYol(M,x+a*bas,y+b*bas,i+u+.5,j+v+.5,h,hAt(i+u+.5,j+v+.5)-(q.p<1?(1-q.p)*.85:0),C)}return true}
 ciz(blk[(Y+b)*N+X+a]>0?.78:n>1?1.75:.98);return true}
const surCiz=(e,d,S)=>SURL.set((e.y|0)*N+(e.x|0),{e,k:e.k,p:e.pr,o:e.o,sec:S.has(e.id)});
const YON8=[[1,0],[0,1],[-1,0],[0,-1],[1,1],[-1,1],[-1,-1],[1,-1]];
/* komşu parçalar birleşir; çapraz bağ yalnız arada dik bağ yoksa kurulur */
function surOr(L,M0,d,gh){let M=M0;const bag=new Set;const al_=(a,b)=>a.o==null||b.o==null||al(a.o,b.o),var_=(i,j,q)=>{const n=i>=0&&j>=0&&i<N&&j<N&&(L.get(j*N+i)||gh&&SURL.get(j*N+i));return n&&al_(q,n)?n:null};
 for(const[c,q]of L){if(G.us&&!gh){const l=q.e.lv||1;M=surSet(l>=99?4:seT(l))}const X=c%N,Y=c/N|0,x=X+.5,y=Y+.5;if(!gh&&hyp(x-cuX,y-cuY)>cuR+(G.us?4:1))continue;const nb=[];for(let i=0;i<8;i++){const[a,b]=YON8[i],n=var_(X+a,Y+b,q);if(n&&(i<4||!var_(X+a,Y,q)&&!var_(X,Y+b,q)))nb.push([a,b,n])}
  const ds=p=>p<1?-(1-p)*.85:0,g=hAt(x,y)+ds(q.p),kap=q.k=='kap',C=gh?q.c:null,ko=(M_)=>{if(C)M_.setColorAt(M_.count-1,C)};
  let yon=0;if(kap){const a=nb.find(z=>z[2].k!='kap')||nb[0];yon=a?Math.atan2(a[1],a[0]):q.yon||0;const Q=-yon;put(M.K,x,g,y,Q);ko(M.K);let ac=0;if(!gh){const e=q.e;ac=e._ka||0;const yak=G.e.some(u=>!isB(u)&&Math.abs(u.x-x)<1.7&&Math.abs(u.y-y)<1.7&&al(u.o,e.o)&&ud(u).q!='air')&&q.p>=1;e._ka=ac=clamp(ac+(yak?2.6:-1.6)*d,0,1)}put(M.W,x,g+ac*.5,y,Q);ko(M.W)}
  for(const[a,b,n]of nb){const l=a&&b?Math.SQRT2:1,kb=n.k=='kap';if(kap)continue;/* her parça kendi yarısını çizer; iki sur arası tek parça */const nx=x+a,ny=y+b;if(kb){const t=(l-.45)/l;surBag(M.P,x,y,x+a*t,y+b*t,g,hAt(x+a*t,y+b*t)+ds(q.p),C,ds(q.p));continue}if(b>0||!b&&a>0||gh&&!L.has((Y+b)*N+X+a))surBag(M.P,x,y,nx,ny,g,hAt(nx,ny)+ds(Math.min(q.p,n.p)),C,ds(Math.min(q.p,n.p)));}
  if(kap){const u=Math.round(Math.cos(yon)),v=Math.round(Math.sin(yon));for(const s of[1,-1])if(!nb.some(z=>z[0]==u*s&&z[1]==v*s))surUzat(M.P,L,X,Y,u*s,v*s,g,q,C,bag,.45)}
  else if(!nb.length){for(let i=0;i<4;i++)surUzat(M.P,L,X,Y,...YON8[i],g,q,C,bag,0)}
  else if(nb.length==1){const a=-nb[0][0],b=-nb[0][1],R=a&&b?[[a,b],[a,0],[0,b]]:[[a,b],a?[a,1]:[1,b],a?[a,-1]:[-1,b],[-b,a],[b,-a]];for(const[u,v]of R)if(surUzat(M.P,L,X,Y,u,v,g,q,C,bag,0))break}
  if(!kap){const duz=nb.length==2&&nb[0][0]==-nb[1][0]&&nb[0][1]==-nb[1][1];if(!duz||(X+Y*3)%6==0&&nb[0][2].k!='kap'&&nb[1][2].k!='kap'){put(M.T,x,g,y,Math.PI/8);ko(M.T)}}
  if(gh)continue;const e=q.e,f=e.hp/maxhp(e);if(q.p<1&&q.p>0&&Math.random()<d*7)part('d',x+Math.random()*.8-.4,y+Math.random()*.8-.4,hAt(x,y)+.1,.4,.8,0,0,.4);if(q.p>=1&&(q.sec||f<.995))bars.push([x,y,hAt(x,y)+1.15,.3,f,0]);if(f<.4&&q.p>=1&&Math.random()<d*5)part('s',x,y,hAt(x,y)+.5,.4,1.6,.12,0,.7)}}
const RYES=new THREE.Color('#58ff86'),RYOK=new THREE.Color('#ff5a44');
/* Üssüm: duran surlar her karede yeniden dizilmez. Bina, sur, seviye ya da bakılan yer değişince, biri seçili ya da hasarlıyken yeniden kurulur */
let surI=0,surG=null,surL=[];
function surImza(){if(!G.us||mode?.t=='s')return 0;let h=(Math.round(cuX/2)*7919+Math.round(cuY/2)*104729+Math.round(cuR/2)*1299709)|0;for(const e of G.e){if(!isB(e))continue;if(isS(e.k)&&((e.pr??1)<1||e.hp<maxhp(e)*.995))return 0;h=(Math.imul(h,31)+e.id*17+(e.lv||1)*131+(e.x*64|0)*4099+(e.y*64|0))|0}for(const[,q]of SURL)if(q.sec)return 0;return(Math.imul(h,31)+SURL.size)|0||1}
function surDiz(d){const z=surImza();if(z&&z==surI&&surG==G){for(const[M,n]of surL){M.count=n;M.visible=n>0}return 1}surOr(SURL,SRM,d);surI=z;surG=G;surL=[];for(const M of SRL)if(M)for(const k of['P','T'])surL.push([M[k],M[k].count]);for(const k in SRM)surL.push([SRM[k],SRM[k].count]);return 0}
function surSon(d){const ayni=surDiz(d);if(mode?.t=='s'){const L=new Map,H=surHuc(mode);let n=surN(0),m=G.p[0].m,top=0,ad=0;for(const[x,y,k]of H){const ok=surOk(0,x,y)&&n<SURMAX&&m>=B[k].c;if(ok){n++;m-=B[k].c;top+=B[k].c;ad++}if(inn(x,y)&&(ok||blk[ix(x,y)]>=0||blk[ix(x,y)]==-2))L.set(y*N+x,{k,p:1,c:ok?RYES:RYOK})}/* var olan sura bağlandığı görünsün */mode.top=top;mode.ad=ad;surOr(L,SRG,d,1)}if(ayni)return;for(const M of SRL)if(M)for(const k of['P','T']){M[k].visible=M[k].count>0;upM(M[k])}for(const Q of[SRM,SRG])for(const k in Q){Q[k].visible=Q[k].count>0;upM(Q[k]);if(Q==SRG&&Q[k].instanceColor)Q[k].instanceColor.needsUpdate=true}}
/* tutamaçlar: iki uç boyu ve yönü, ortadaki yeri değiştirir */
const surNok=()=>{const{a,b}=mode;return[['a',a],['b',b],['o',[(a[0]+b[0])/2,(a[1]+b[1])/2]]].map(([k,p])=>[k,proj(p[0],p[1],hAt(p[0],p[1])+1)])};
function surTutac(){for(const[k,s]of surNok()){if(!s[2])continue;const R=k=='o'?17:15;o2.beginPath();o2.arc(s[0],s[1],R,0,TAU);o2.fillStyle=k=='o'?'rgba(20,30,34,.82)':'rgba(255,196,40,.92)';o2.fill();o2.lineWidth=2.5;o2.strokeStyle=k=='o'?'#ffc428':'#1b1608';o2.stroke();o2.strokeStyle=o2.fillStyle=k=='o'?'#ffc428':'#1b1608';o2.lineWidth=2.4;const L=k=='o'?[[1,0],[-1,0],[0,1],[0,-1]]:[[.8,-.6],[-.8,.6]];for(const[u,v]of L){const X=s[0]+u*9,Y=s[1]+v*9;o2.beginPath();o2.moveTo(s[0],s[1]);o2.lineTo(X,Y);o2.moveTo(X-u*4-v*3.5,Y-v*4+u*3.5);o2.lineTo(X,Y);o2.lineTo(X-u*4+v*3.5,Y-v*4-u*3.5);o2.stroke()}}}
