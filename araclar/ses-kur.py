"""1.19 sesleri -> ses-kayit.js (örnek 2 tarzı). Malzeme ve yardımcılar uret.py'de."""
import json,base64,sys,re,numpy as np
from ses_malzeme import *
from concurrent.futures import ThreadPoolExecutor as T
def flak():
    o=burst(3,.13,AS+SP,MOm,2.0,.56,.5,.6)
    for i in range(3):add(o,dec(rs(CC,1.3),.12,.03),.002+i*.13,.35)
    return o
def obus():
    o=new(3.8);crack(o,0,.44);add(o,rs(CF,.75),0,1);add(o,rs(MU,.9),0,.8);add(o,dec(rs(CHK,.65),.6,.2),.01,.7);tail(pick(MOm),.6,o,.06,.36,1300);return o
def pk():
    o=new(1.7);crack(o,0,.72,.9);add(o,dec(rs(CH,1.35),.2,.05),0,.8);add(o,dec(rs(CHK,1.3),.2,.08),0,.6);add(o,rs(MX,1),.01,.4);tail(pick(SPm),.35,o,.03,.7,2200);rubble(o,.12,.7,8,.22);return o
def yik():
    o=new(4.2);add(o,dec(rs(KR,.75),1.1,.3),0,.8);add(o,rs(CW,.7),.05,.8);add(o,rs(CW,.5),.7,.6);add(o,dec(rs(CHK,.6),.7,.3),.25,.6);rubble(o,.1,3.2,46,.4);return o
def nuk():
    o=new(7);crack(o,0,.26,.8);add(o,dec(rs(CH,.5),1,.3),0,1);add(o,dec(rs(CHK,.4),1.4,.5),0,1);add(o,rs(MU,.5),0,.9);add(o,dec(rs(KR,.42),2,.8),.15,.9);add(o,dec(rs(TH,.5),2.2,1),.4,.6);add(o,dec(rs(FAR,.45),2,1),.8,.6);rubble(o,1,4,24,.14);return o
W=dict(tuf=(4,lambda:tuf(2)[:int(1.4*SR)],1.5,.5),mgv=(3,lambda:mgv(2)[:int(1.75*SR)],1.8,.5),flak=(2,flak,2,.5),tank=(3,lambda:tank(2)[:int(3*SR)],2.2,.45),obus=(2,obus,2.2,.42),rok=(3,lambda:rok(2),1.5,.5),pk=(3,pk,1.9,.5),po=(3,lambda:po(2),2,.48),pb=(2,lambda:pb(2),2.2,.42),yik=(1,yik,1.7,.5),nuk=(1,nuk,2.4,.4))
s=open('/home/user/3b-generals/ses-kayit.js').read();d=json.loads(s[s.index('{'):s.rindex('}')+1]);out={};KT={}
for k,(n,f,dr,md)in W.items():
    xs=[fin(f(),dr,md)for _ in range(n)];old=np.mean([yuk(Le(f'../eski/{k}{i}.mp3'))for i in range(len(d[k]))]);L0=[]
    m=np.mean([yuk(x)for x in xs]);xs=[x*m/yuk(x)for x in xs];p=max(abs(x).max()for x in xs);xs=[x*.95/p for x in xs];KT[k]=old/np.mean([yuk(x)for x in xs])
    out[k]=[]
    for i,x in enumerate(xs):fn=f'y_{k}{i}.mp3';wr(fn,x);out[k].append(base64.b64encode(open(fn,'rb').read()).decode())
    x=xs[0];c=np.cumsum(x**2);print(k,n,'%.1fs d90 %.2f kat %.2f'%(len(x)/SR,np.searchsorted(c,.9*c[-1])/SR,KT[k]),sum(map(len,out[k]))//1024,'KB')
for k in d:out.setdefault(k,d[k])
h='/* Son Karargâh: gerçek ses kayıtlarından kurulan efektler. Kaynaklar CC0 (kamu malı): The Free Firearm Sound Library (Ben Jaszczak, Brian Nelson, Kevin Heras, Matthew Nanney), OpenGameArt, Freesound (FSD50K) ve Kenney kayıtları. */\n'
open('ses-kayit.js','w').write(h+'const KAY='+json.dumps(out)+s[s.rindex('}')+1:]);json.dump(KT,open('kt.json','w'))
