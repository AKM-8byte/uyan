# npy ışık haritası -> gürültü giderme -> webp (kök 2 kodlu). python isik_isle.py cikti.glb
import sys,glob,json,os,numpy as np; from PIL import Image; import scipy.ndimage as nd
g=sys.argv[1]; b=json.load(open(g.replace('.glb','.json'))); b['ust']={}
def bilat(x,it=3,s=.10): # kenar koruyan yumuşatma (log uzayı)
    L=np.log(x+.004); M=(x.sum(2)>1e-7)
    for k in range(it):
        st=1 if k<2 else 2; T=np.zeros_like(L); W=np.zeros(L.shape[:2]); 
        for dy in(-st,0,st):
            for dx in(-st,0,st):
                Q=np.roll(L,(dy,dx),(0,1)); m=np.roll(M,(dy,dx),(0,1)); d=((Q-L)**2).sum(2); w=np.exp(-d/(2*(s*2.2)**2))*m*(1 if dx or dy else 1.2); T+=Q*w[...,None]; W+=w
        L=np.where(W[...,None]>0,T/np.maximum(W,1e-6)[...,None],L)
    return np.exp(L)-.004
for ad in [a+e for a in b['gruplar'] for e in('','-2')]:
    p=g.replace('.glb',f'_{ad}.npy')
    if not os.path.exists(p): continue
    x=np.load(p).astype('f4'); x=np.maximum(x,0); u=float(np.percentile(x,99.9)); b['ust'][ad]=u
    y=np.clip(x/u,0,1); y=np.where(y<=.0031308,y*12.92,1.055*np.power(np.maximum(y,1e-9),1/2.4)-.055); y=y+(np.random.default_rng(0).random(y.shape)-.5)/255; Image.fromarray((np.clip(y,0,1)*255+.5).astype('u1')[::-1]).save(g.replace('.glb',f'_{ad}.webp'),quality=92,method=5); os.remove(p); print(ad,'ust',round(u,2))
json.dump(b,open(g.replace('.glb','.json'),'w'))
