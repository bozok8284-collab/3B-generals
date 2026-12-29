"""CC0 kayıtlardan yeni silah/patlama sesleri: 1 doğal, 2 ağır"""
import subprocess,numpy as np,glob,os
K='/tmp/claude-0/s/687444794038/scratchpad/kl/';SR=44100;rg=np.random.default_rng(11);U=rg.uniform
def L(f):
    p=[q for q in glob.glob(K+f)];assert p,f
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p[0],'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).astype(float)
    i=int(np.argmax(abs(x)>.12*abs(x).max()));x=x[max(0,i-40):];return x/abs(x).max()
def rs(x,r):n=int(len(x)/r);return np.interp(np.arange(n)*r,np.arange(len(x)),x)
def flt(x,lo=0,hi=1e9,o=2):
    n=len(x)*2;X=np.fft.rfft(x,n);f=np.fft.rfftfreq(n,1/SR);H=np.ones_like(f)
    if lo:H/=np.sqrt(1+(lo/np.maximum(f,1))**(2*o))
    if hi<1e8:H/=np.sqrt(1+(f/hi)**(2*o))
    return np.fft.irfft(X*H,n)[:len(x)]
def new(d):return np.zeros(int(d*SR))
def add(o,x,t=0,g=1):
    a=int(t*SR);n=min(len(o)-a,len(x))
    if n>0:o[a:a+n]+=x[:n]*g
    return o
def dec(x,tau,h=0):t=np.arange(len(x))/SR;return x*np.exp(-np.maximum(0,t-h)/tau)
def atk(x,a):n=int(a*SR);x=x.copy();x[:n]*=np.linspace(0,1,n);return x
nr=lambda x:x/abs(x).max()
G=lambda n,k,c:[L(f'sk/gun/{k}/{n}-shot{i}.flac')for i in range(1,c+1)]
AK,AKm=G('ak-47-near','automatic',4),G('ak-47-mid','automatic',2);AR,ARm=G('ar-15-near','rifle',2),G('ar-15-mid','rifle',2)
SP,SPm=G('springfield-1917-3006-near','rifle',2),G('springfield-1917-3006-mid','rifle',2);MO,MOm=G('mosin-nagant-near','rifle',4),G('mosin-nagant-mid','rifle',3)
SA=G('savage-10-300blk-near','rifle',2);AS=G('arisaka-near','rifle',2)
B='oga-9/battle-at-sea/';CF=L(B+'cannon_fire_1.ogg');CH=L(B+'cannon_hit_1.ogg');CC=L(B+'cannon_hit_cannon_1.ogg');CW=L(B+'cannon_hit_wall_1.ogg')
MU=L('oga-11/muffled-distant-explosion/*.wav');CHK=L('oga-11/chunky-explosion/*.mp3');KR=L('oga-9/cugzilia-sound-effects-wip/*/krakenexplosion.wav');FAR=L('oga-11/explosion-somewhere-far/*.mp3');DU=L('oga-6/various-sound-effects-0/dull_explosion.wav')
TH=L('oga-9/100-cc0-sfx-2/sfx_100_v2/sfx100v2_thunder_01.ogg');LA=L('oga-12/rocket-launch/launch/launch/launch.wav');MI=L('oga-10/missile-sound/missile.wav');MX=L('oga-12/tiny*/*/*/ExplosionMetal.wav')
pick=lambda q:q[rg.integers(len(q))]
def tail(m,g,o,t,r=1,hi=5000):
    """uzaktan mikrofonla alınmış aynı silahın arazi yankısı: ilk vuruş atılır, kuyruğu kalır"""
    x=rs(m,r);a=int(.06*SR/r);return add(o,flt(atk(x[a:],.05),120,hi),t+.05,g)
def burst(n,gap,src,mid,d,r=1,g=.5,lo=0):
    o=new(d);last=0
    for i in range(n):
        t=.002+i*gap*(1+U(-.05,.05)*(i>0));x=rs(pick(src),r*U(.985,1.015));add(o,x,t,U(.86,1));last=t
        if lo:add(o,dec(flt(rs(pick(SP),r*.6),0,260),.05,.01),t,lo)
    for i in range(n):tail(pick(mid),g*(.45 if i<n-1 else 1),o,.002+i*gap,r)
    return o
def crack(o,t,r,g=1):add(o,rs(pick(SP),r),t,g);add(o,rs(pick(MO),r*1.25),t,g*.7);return o
def rubble(o,t,d,n,g):
    for _ in range(n):
        u=U()**1.6;s=int(U(.15,1.6)*SR);x=CW[s:s+int(.22*SR)];x=nr(atk(x,.004))*np.linspace(1,0,len(x))**1.5;add(o,flt(rs(x,U(.7,1.3)),200),t+u*d,g*(1-.75*u)*U(.3,1))
def tuf(v):return burst(3,.1,AK,AKm,1.5,1,.34)if v==1 else burst(4,.082,AR,ARm,1.6,.9,.45,.5)
def mgv(v):return burst(5,.115,SA,SPm,1.8,.86,.4,.35)if v==1 else burst(5,.125,AS+SP,MOm,2.0,.74,.5,.6)
def tank(v):
    o=new(2.6 if v==1 else 3.4);crack(o,0,.62);add(o,rs(CF,1),.0,.9);tail(pick(SPm),.55,o,.02,.6,2600)
    if v==2:add(o,rs(MU,1.15),.0,.75);add(o,dec(rs(CHK,.85),.45,.12),.01,.65);tail(pick(MOm),.6,o,.05,.42,1600)
    return o
def rok(v):
    o=new(2.4);w=dec(atk(LA[int(.4*SR):int(3.2*SR)],.03),.55,.2);m=dec(atk(rs(MI,.9),.04),.6,.3)
    crack(o,0,.8,.6 if v==1 else .8);add(o,nr(flt(w,180,6500)),.02,.6);add(o,nr(flt(m,150)),.03,.4)
    if v==2:add(o,dec(flt(LA[int(.4*SR):],0,300),.4,.1),0,.5);add(o,rs(CF,1.25),0,.6)
    return o
def po(v):
    o=new(3);crack(o,0,.5,.8);add(o,dec(rs(CH,1.15 if v==1 else .95),.22 if v==1 else .4,.08),.0,1);add(o,rs(MX,.8),.01,.45 if v==1 else .3);tail(pick(SPm),.4,o,.03,.5,1800)
    if v==2:add(o,dec(rs(CHK,.9),.45,.15),.0,.9);add(o,rs(MU,1.1),0,.6);add(o,dec(rs(FAR,.9),.5,.2),.12,.4)
    rubble(o,.25,1.4,9 if v==1 else 14,.2);return o
def pb(v):
    o=new(5);crack(o,0,.36,.8);add(o,dec(rs(CH,.78),.4 if v==1 else .65,.15),0,1);add(o,dec(rs(KR,1),.5 if v==1 else .9,.2),.02,.7);add(o,dec(rs(TH,.8),.6 if v==1 else 1.1,.2),.12,.35);tail(pick(SPm),.4,o,.05,.36,1300)
    if v==2:add(o,dec(rs(CHK,.62),.7,.25),0,1);add(o,rs(MU,.75),0,.9);add(o,rs(DU,.6),.18,.5);add(o,dec(rs(KR,.65),.9,.3),.1,.6)
    rubble(o,.35,2.6,18 if v==1 else 26,.17);return o
def fin(o,dr,mid):
    """hafif doyurma; telefon hoparlörü çalabilsin diye 300 Hz üstü en az 'mid' oranında"""
    o=flt(o,32);o=nr(o);h=flt(o,300);l=o-h;eh,el=(h**2).sum(),(l**2).sum();g=np.clip(np.sqrt(mid/(1-mid)*el/eh),1,3.6);o=nr(l+h*g);o=np.tanh(o*dr);o=nr(o)*.95;n=int(.25*SR);o[-n:]*=np.linspace(1,0,n)**1.5;return o
def yuk(x):y=flt(x,150);w=int(.08*SR);c=np.convolve(y**2,np.ones(w)/w,'valid');return np.sqrt(c.max())
F=dict(tuf=tuf,mgv=mgv,tank=tank,rok=rok,po=po,pb=pb);DR=dict(tuf=1.5,mgv=1.8,tank=2.2,rok=1.5,po=2,pb=2.2);MD=dict(tuf=.5,mgv=.5,tank=.45,rok=.5,po=.48,pb=.42)
def wr(f,x):subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-c:a','libmp3lame','-b:a','96k',f],input=x.astype(np.float32).tobytes(),check=True)
def Le(f):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32).astype(float)
if __name__=='__main__':
    V={0:{k:Le(f'../eski/{k}0.mp3')for k in F}}
    for v in(1,2):V[v]={k:fin(F[k](v),DR[k],MD[k])for k in F}
    # aynı yükseklikte dinlensin
    for k in F:
        t=min(yuk(V[v][k])for v in V)
        for v in V:V[v][k]=V[v][k]*t/yuk(V[v][k])
        m=max(abs(V[v][k]).max()for v in V)
        for v in V:V[v][k]*=.95/m
    P=[(0,'tuf',.4,-1),(.5,'mgv',.4,1),(1.5,'tank',.9,0),(2.1,'tuf',.35,0),(2.5,'po',.8,0),(3.3,'mgv',.4,0),(3.9,'rok',.5,0),(4.7,'pb',1,0),(5.6,'tuf',.3,0),(6.6,'tank',.8,0),(7.0,'po',.7,0),(7.6,'mgv',.35,0)]
    for v in V:
        o=new(11)
        for t,k,g,_ in P:add(o,V[v][k],t+.05,g)
        V[v]['sav']=nr(np.tanh(nr(o)*1.6))*.95
        for k,x in V[v].items():
            wr(f'{k}{v}.mp3',x);X=abs(np.fft.rfft(x))**2;f=np.fft.rfftfreq(len(x),1/SR);b=[int(100*X[(f>=a)&(f<c)].sum()/X.sum())for a,c in((0,120),(120,300),(300,1000),(1000,4000),(4000,22000))]
            c=np.cumsum(x**2);print(v,k,'%.1fs pk%.2f yuk%.3f d90 %.2f'%(len(x)/SR,abs(x).max(),yuk(x),np.searchsorted(c,.9*c[-1])/SR),b)
