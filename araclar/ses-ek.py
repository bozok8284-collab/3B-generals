"""1.22: nişancı, havan ve alev sesleri -> ses-kayit.js'e eklenir. Çalıştırma: ses_malzeme.py yanındayken"""
import json,base64,os
from ses_malzeme import *
def snp():
    o=new(2.2);crack(o,0,.8);add(o,dec(flt(rs(pick(SP),.5),0,260),.06,.01),0,.5);tail(pick(MOm),.6,o,.03,.8,3200);return o
def hav():
    o=new(1.3);add(o,dec(flt(rs(CF,1.7),60,1800),.12,.03),0,1);add(o,dec(flt(rs(pick(SP),.7),0,1400),.03,.005),0,.5);tail(pick(SPm),.2,o,.04,.7,1200);return o
def alv():
    o=new(1.1);x=nr(flt(LA[int(.5*SR):int(1.6*SR)],110,2600));add(o,atk(x,.08),0,1);y=nr(flt(MI,200,1500));add(o,atk(dec(y,.5,.3),.1),0,.5);n=int(.45*SR);o[-n:]*=np.linspace(1,0,n);return o
W=dict(snp=(3,snp,1.7,.5),hav=(2,hav,1.6,.5),alv=(2,alv,1.1,.5));Y=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../ses-kayit.js')
s=open(Y).read();a,b=s.index('const KAY=')+10,s.rindex('}')+1;d=json.loads(s[a:b]);T='/tmp/ses_ek_'
def coz(v):open(T+'c.mp3','wb').write(base64.b64decode(v));return Le(T+'c.mp3')
print({k:round(yuk(coz(d[k][0])),3)for k in('tuf','mgv','flak','tank','obus','rok','pk')})
for k,(n,f,dr,md)in W.items():
    d[k]=[]
    for i in range(n):
        x=fin(f(),dr,md);wr(T+k+str(i)+'.mp3',x);d[k].append(base64.b64encode(open(T+k+str(i)+'.mp3','rb').read()).decode())
    c=np.cumsum(x**2);print(k,round(yuk(x),3),'d90 %.2f'%(np.searchsorted(c,.9*c[-1])/SR))
open(Y,'w').write(s[:a]+json.dumps(d)+s[b:])
