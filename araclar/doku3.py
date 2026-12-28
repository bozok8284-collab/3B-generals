# fotoğraf dokularını oyunun kullandığı kare katmanlara çevirir: NNc renk, NNn (r,g eğim, b pürüz)
import numpy as np
from PIL import Image,ImageFilter
from concurrent.futures import ThreadPoolExecutor
T='/tmp/claude-0/s/687444794038/scratchpad/tex/';A=T+'aframe-enviropacks/package/asset/';N=T+'_nice2dev_assets-2d/package/files/textures/';O='/home/user/kizil-ova-3b/doku/';Z=2048;S0='/tmp/claude-0/s/687444794038/scratchpad/'
def im(f): return np.asarray(Image.open(f).convert('RGB').resize((Z,Z),Image.LANCZOS)).astype(np.float32)/255
def blur(l,r):
    F=np.fft.fft2(l);k=np.fft.fftfreq(Z);g=np.exp(-2*(np.pi*r)**2*(k[:,None]**2+k[None]**2));return np.fft.ifft2(F*g).real
def dik(c):   # kenarları döşenebilir yap
    for ax in (0,1):
        w=130;a=np.moveaxis(c,ax,0);h=a[:Z//1].copy();t=(np.arange(w)/w)[:,None,None];t=t*t*(3-2*t);b=np.roll(a,Z//2,0)
        m=np.ones(Z);m[:w]=t[:,0,0];m[-w:]=t[::-1,0,0];c=np.moveaxis(a*m[:,None,None]+b*(1-m)[:,None,None],0,ax)
    return c.astype(np.float32)
def lum(c): return c@np.array([.3,.59,.11],np.float32)
def flat(c,r,k):   # iri ışık farkını azalt: tekrar belli olmasın
    l=lum(c);b=blur(l,r);return c*(1+k*(b.mean()/b-1))[...,None]
def derive(c,s):
    l=blur(lum(c),.8);l=l-blur(l,30)*.8;return np.stack([(np.roll(l,1,1)-np.roll(l,-1,1))*s,(np.roll(l,1,0)-np.roll(l,-1,0))*s],-1)
def tint(c,rgb,k,con=1.):  # ortalama rengi rgb'ye taşı, k kadar kendi renginden koru
    l=lum(c);m=l.mean();d=c-l[...,None];d=d-d.mean((0,1));return np.clip((1+(l/m-1)*con)[...,None]*np.array(rgb)/255+d*k,0,1)
# ad, renk, kabartma, pürüz, işlem
P=N+'polyhaven/';C=N+'ambientcg/'
L=[
 ('cim',A+'forrest_ground_03_2k_jpg/forrest_ground_03_diff_2k.jpg',A+'forrest_ground_03_2k_jpg/forrest_ground_03_nor_2k.jpg',lambda c:tint(flat(c,60,.7),(82,100,42),.35,1.5)),
 ('karma',P+'forrest_ground_01_diff_1k.jpg',5,lambda c:tint(flat(c,60,.7),(98,100,58),.9,1.2)),
 ('toprak',P+'grass_path_3_diff_1k.jpg',5,lambda c:tint(flat(c,70,.7),(122,100,72),.6,1.15)),
 ('kum',P+'sand_01_diff_1k.jpg',5,lambda c:tint(flat(c,70,.6),(160,134,96),.5,1.2)),
 ('kaya',A+'rock_05_2k_jpg/rock_05_diff_2k.jpg',A+'rock_05_2k_jpg/rock_05_nor_2k.jpg',lambda c:tint(flat(c,80,.5),(128,124,116),.35,1.3)),
 ('catlak',A+'sandstone_cracks_2k_jpg/sandstone_cracks_diff_2k.jpg',A+'sandstone_cracks_2k_jpg/sandstone_cracks_nor_2k.jpg',lambda c:tint(flat(c,80,.6),(150,124,90),.35,1.6)),
 ('beton',C+'Concrete034_1K-JPG_Color.jpg',6,lambda c:tint(c,(128,128,128),.0,1.5)),
 ('duvar',P+'concrete_wall_003_diff_1k.jpg',5,lambda c:tint(flat(c,90,.45),(128,126,122),.35,.8)),
 ('oluk',C+'CorrugatedSteel009_1K-JPG_Color.jpg',7,lambda c:tint(c,(128,128,128),.25,1.)),
 ('boya',P+'green_metal_rust_diff_1k.jpg',9,lambda c:tint(c,(128,128,126),.5,1.5)),
 ('asfalt',P+'concrete_floor_worn_001_diff_1k.jpg',12,lambda c:tint(c,(98,97,94),.2,2.2)),
]

import subprocess,struct,os,sys
OUT='/home/user/3b-generals/android/doku-astc/';W=S0+'astc/w/';os.makedirs(OUT,exist_ok=True);os.makedirs(W,exist_ok=True)
hf=lambda f,r:(lambda l:l-blur(l,r))(lum(im(f)))
KA=hf(L[4][1],5);KU=hf(L[5][1],5)   # 2K kaynaklardan ince ayrinti
def pack(a,n,blk):
    P=Image.fromarray((np.clip(a,0,1)*255+.5).astype(np.uint8));o=b'';z=Z;x=a
    while 1:
        f=W+n;Image.fromarray((np.clip(x,0,1)*255+.5).astype(np.uint8)).save(f+'.png',compress_level=1)
        subprocess.run([S0+'astc/bin/astcenc-avx2','-cl',f+'.png',f+'.astc',blk,'-medium' if z==Z else '-thorough','-silent','-j','4'],check=True)
        o+=open(f+'.astc','rb').read()[16:]
        if z==1:break
        z//=2;x=x.reshape(z,2,z,2,3).mean((1,3))
    open(OUT+n+'.astc','wb').write(o);return len(o)
def one(i):
    n,f,nr,fn=L[i];k=2 if '1k' in f.lower() else 1;c=im(f)
    if n in('beton','oluk','asfalt','boya'):c=dik(c)
    o=np.clip(fn(c),0,1)
    if isinstance(nr,str): x=im(nr)*2-1;v=np.stack([x[...,0],-x[...,1]],-1)
    else: v=derive(c,nr*2)   # iki kat piksel: egim ayni kalsin
    if k==2:
        d=np.roll({'karma':KU,'toprak':KU,'kum':KU}.get(n,KA),(311,97),(0,1))*{'oluk':.12,'boya':.18}.get(n,.3)
        o=np.clip(o+d[...,None],0,1);v=v+derive(np.repeat((d*.8)[...,None],3,2),3)
    h=lum(o);h=h-blur(h,80);h=np.clip(.5+h/(h.std()*5),0,1)
    b=np.dstack([np.clip(.5+v*.5,0,1),h]).astype(np.float32)
    return n,pack(o.astype(np.float32),f'{i:02d}c','5x5'),pack(b,f'{i:02d}n','6x6'),v.std().round(3)
for i in map(int,sys.argv[1:]): print(*one(i),flush=True)
