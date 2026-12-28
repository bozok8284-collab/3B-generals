"""Gerçek kayıtlardan (CC0) oyun sesleri kurar -> ses-kayit.js"""
import subprocess,numpy as np,base64,json,sys
D='/tmp/claude-0/s/687444794038/scratchpad/';P=D+'npmses/game-sound-effects/package/public/sounds/';SR=44100
rg=np.random.default_rng(5);U=rg.uniform
def L(f):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',P+f+'.mp3','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).astype(float)
def rs(x,r):n=int(len(x)/r);return np.interp(np.arange(n)*r,np.arange(len(x)),x)
def flt(x,lo=0,hi=1e9,o=4):
    n=len(x)*2;X=np.fft.rfft(x,n);f=np.fft.rfftfreq(n,1/SR);H=np.ones_like(f)
    if lo:H*=1/np.sqrt(1+(lo/np.maximum(f,1))**(2*o))
    if hi<1e8:H*=1/np.sqrt(1+(f/hi)**(2*o))
    return np.fft.irfft(X*H,n)[:len(x)]
def cut(x,t,d,fade=.08):
    a=int(t*SR);h=x[max(0,a-600):a+int(.06*SR)];p=max(0,a-600)+int(np.argmax(abs(h)>.3*abs(h).max()))-50;y=x[max(0,p):max(0,p)+int(d*SR)].copy();n=min(len(y),int(fade*SR));y[-n:]*=np.linspace(1,0,n)**2;y[:40]*=np.linspace(0,1,40);return y/abs(y).max()
def new(d):return np.zeros(int(d*SR))
def add(o,x,t=0,g=1):
    a=int(t*SR);n=min(len(o)-a,len(x))
    if n>0:o[a:a+n]+=x[:n]*g
    return o
def dec(x,tau,hold=0):t=np.arange(len(x))/SR;return x*np.exp(-np.maximum(0,t-hold)/tau)
def ech(o,L_):
    c=o.copy()
    for t,g,f in L_:add(o,flt(c,60,f,1),t,g)
    return o
def fin(o,dr=1.5,mid=.5,pk=.92):
    """telefon hoparlörü için orta tınıları güçlendir, yumuşak doyur"""
    o=o/abs(o).max();sat=np.tanh(o*5);h=flt(o,330)+.35*flt(sat,330);l=flt(o,45,330);eh,el=(h**2).sum(),(l**2).sum()+1e-9
    g=np.sqrt(mid/(1-mid)*el/eh);g=np.clip(g,.7,5);o=l+h*g;o=np.tanh(o/abs(o).max()*dr);o*=pk/abs(o).max();n=int(.05*SR);o[-n:]*=np.linspace(1,0,n);return o
g=[L('opengameart/gunshot-%d'%i)for i in(1,2,3,4)]
SH=[cut(g[0],t,.42)for t in(2.04,3.42)]+[cut(g[1],t,.6)for t in(.69,1.41,2.11)]+[cut(g[2],.7,.6)]+[cut(g[3],t,.34)for t in(.45,.81,1.25)]
SM=SH[2:6];SS=SH[6:]+SH[:2] # büyük, küçük
fw=[L('freesound/firework-%d'%i)for i in(1,2,3,4)];BM=[cut(fw[0],1.38,.42),cut(fw[2],.04,.4),cut(fw[2],.48,1.0),cut(fw[3],1.56,1.0),cut(fw[1],1.98,1.2)]
TH=L('opengameart/thunder-1');TH=TH[int(.3*SR):];TH/=abs(TH).max()
MI=[L('impact-sounds/impactMining_00%d'%i)for i in range(5)];ME=[L('impact-sounds/impactMetal_heavy_00%d'%i)for i in range(5)];PL=[L('impact-sounds/impactPlate_heavy_00%d'%i)for i in range(5)];CS=[L('freesound/casing-%d'%i)for i in(1,2,3)]
MG=L('opengameart/turret-1');CR=[L('opengameart/car_crash-%d'%i)for i in(1,2)];HM=[L('opengameart/hammer-%d'%i)for i in(1,3,5)]
nr=lambda x:x/abs(x).max()
MI,ME,PL,CS,CR,HM=[[nr(x)for x in q]for q in(MI,ME,PL,CS,CR,HM)]
pick=lambda q:q[rg.integers(len(q))]
def debris(o,t0,d,n,amp,lo=.5,hi=1.1):
    for _ in range(n):
        u=U()**1.7;add(o,rs(pick(MI),U(lo,hi)),t0+u*d,amp*(1-.75*u)*U(.25,1))
def burst(n,gap,pit,src,d,casing=.12):
    o=new(d);s=pick(src)
    for i in range(n):add(o,rs(s if U()<.6 else pick(src),pit*U(.97,1.03)),.002+i*gap*U(.96,1.04),U(.8,1))
    if casing:add(o,pick(CS),.25+n*gap,casing)
    return o
def bang(o,p,k=1,t=0):
    """tek büyük patlama: atış çatlağı + havai fişek gövdesi + gök gürültüsü kuyruğu"""
    add(o,rs(pick(SM),p*1.7),t,.8);add(o,rs(pick(SM),p),t,1);add(o,rs(pick(BM),p*1.05),t+.004,1);add(o,dec(rs(TH,.9/k**.4),.55*k,.12),t+.03,.75);k>1.2 and gur(o,t+.05,.5*k)
def gur(o,t,d):
    """videodaki gibi uzun gürleme: üst üste binen, giderek boğulan gerçek patlama gövdeleri"""
    n=int(d*9)
    for i in range(n):
        u=i/n;x=flt(rs(pick(BM),U(.28,.42)),50,1400*(1-u)+350,1);m=int(.05*SR);x=x.copy();x[:m]*=np.linspace(0,1,m);add(o,x,t+u*d*1.5+U(0,.05),.62*(1-u)**.8)
S={}
S['tuf']=[ech(burst(3,.092,1.0,SS,.95),[(.11,.18,1800),(.24,.1,900)])for _ in range(3)]+[ech(burst(2,.1,.95,SM,.95),[(.12,.15,1500)])]
S['mgv']=[ech(burst(4,.1,.8,SM,1.15,.16),[(.13,.2,1400),(.28,.12,700)])for _ in range(2)]+[ech(add(new(1.0),dec(rs(nr(MG[int(.1*SR):int(.62*SR)]),.95),.25,.45)),[(.12,.2,1500),(.26,.12,800)])]
S['flak']=[ech(burst(3,.125,.55,SM,1.4,0),[(.15,.25,1200),(.33,.15,600)])for _ in range(2)]
def tank():
    o=new(2.3);bang(o,.5,1.1);add(o,rs(pick(PL),.6),.55,.13);add(o,rs(pick(CS),.45),.72,.16);return ech(o,[(.19,.22,1100),(.41,.13,600)])
S['tank']=[tank()for _ in range(3)]
def obus():o=new(2.9);bang(o,.36,1.5);return ech(o,[(.26,.28,800),(.58,.18,450)])
S['obus']=[obus()for _ in range(2)]
WH=L('opengameart/whoosh-1');HS=[L('opengameart/hiss-%d'%i)for i in(1,3)]
def rok():
    o=new(1.9);add(o,rs(pick(SM),.6),0,.75);w=rs(nr(WH),.6);w=w*np.minimum(1,np.arange(len(w))/(.03*SR));add(o,flt(w,250,3800,1),.02,.6);add(o,flt(rs(nr(pick(HS)),.55),200,2600,1),.02,.5);o=dec(o,.42,.12);add(o,dec(rs(TH,1.1),.4),.02,.35);return o
S['rok']=[rok()for _ in range(3)]
def pk():o=new(1.3);bang(o,.75,.45);add(o,rs(pick(ME),.7),.01,.3);debris(o,.06,.7,9,.28,.7,1.4);return ech(o,[(.15,.15,900)])
S['pk']=[pk()for _ in range(3)]
def po():o=new(2.8);bang(o,.42,1.4);add(o,rs(pick(CR),.75),.03,.3);debris(o,.15,1.5,18,.3);return ech(o,[(.21,.22,900),(.47,.14,500)])
S['po']=[po()for _ in range(3)]
def pb():o=new(4.0);bang(o,.3,2.2);bang(o,.42,1.5,.14);add(o,rs(pick(CR),.5),.06,.4);debris(o,.3,2.6,34,.3,.4,.9);return ech(o,[(.3,.28,650),(.68,.17,350)])
S['pb']=[pb()for _ in range(2)]
def yik():
    o=new(3.8);add(o,dec(rs(TH,.7),1.3),0,.8)
    for t in(0,.35,.8,1.4):add(o,rs(pick(CR),U(.4,.65)),t,.6*(1-t*.35))
    debris(o,0,3.1,70,.45,.35,.9);return o
S['yik']=[yik()]
def nuk():
    o=new(6);bang(o,.2,3.5);bang(o,.3,2.4,.18);add(o,rs(TH,.45),.1,1);add(o,rs(TH,.6),1.2,.6);debris(o,.8,4,30,.2,.35,.7);return ech(o,[(.5,.3,450),(1.1,.2,300)])
S['nuk']=[nuk()]
def insa():
    o=new(.95)
    for t in(0,.24,.49):add(o,pick(HM),t,.8*U(.8,1));add(o,rs(pick(ME),1.1),t,.3)
    return o
S['insa']=[insa()for _ in range(2)]
S['para']=[nr(L('opengameart/cash-1'))]
MID=dict(tank=.45,obus=.4,po=.36,pb=.32,nuk=.3,yik=.5,pk=.55)
DR=dict(tank=2.2,obus=2.2,po=2,pb=2.2,nuk=2.4,tuf=1.4,mgv=1.7,flak=1.8,pk=1.8,yik=1.6,para=1,insa=1)
out={};tot=0
for k,v in S.items():
    out[k]=[]
    for i,o in enumerate(v):
        o=fin(o,DR.get(k,1.5),MID.get(k,.6))
        assert np.isfinite(o).all();o.astype('<f4').tofile(D+'kay/x.raw');f=D+f'kay/{k}{i}.mp3'
        subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i',D+'kay/x.raw','-ar','32000','-b:a','72k',f],check=True);b=open(f,'rb').read();tot+=len(b);out[k].append(base64.b64encode(b).decode())
f=L('opengameart/campfire-2')[:int(3.3*SR)];m=int(.3*SR);n=len(f)-m;r=f[:n].copy();u=np.linspace(0,1,m);r[:m]=f[:m]*np.sqrt(u)+f[n:]*np.sqrt(1-u);r=nr(flt(r,150,o=1))*.9;r.astype('<f4').tofile(D+'kay/x.raw')
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i',D+'kay/x.raw','-ar','32000','-b:a','64k',D+'kay/ates.mp3'],check=True);out['~ates']=[base64.b64encode(open(D+'kay/ates.mp3','rb').read()).decode()]
open('/home/user/kizil-ova-3b/ses-kayit.js','w').write('/* Kızıl Ova 3B: gerçek ses kayıtlarından kurulan efektler. Kaynaklar CC0 (kamu malı): OpenGameArt, Freesound (FSD50K) ve Kenney kayıtları. */\nconst KAY='+json.dumps(out)+';\n');print('toplam KB',tot//1024,{k:len(v)for k,v in out.items()})
