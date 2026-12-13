# Sabah göğü (equirect .hdr). three uzayı: güneş +Z ufkuna yakın
import numpy as np, pathlib
KOK=pathlib.Path(__file__).resolve().parents[1]
H,W=512,1024; v,u=np.mgrid[0:H,0:W]; th=(v+.5)/H*np.pi; y=np.cos(th); ph=(u+.5)/W*2*np.pi
# Blender equirect: merkez +Y(bl) ekseni? -> yön (x,y_bl,z)= (sin th * -sin(ph)... ) ; aşağıda bl uzayında kur
bx=np.sin(th)*np.cos(np.pi*1.0-ph+np.pi/2*0) ; 
lon=(u+.5)/W*2*np.pi-np.pi; bx=np.sin(th)*np.sin(lon); by=np.sin(th)*np.cos(lon) # Blender: u=.5 -> +Y? (atan2(y,-x))/2pi+.5
lon2=((u+.5)/W-.5)*2*np.pi; bx=-np.sin(th)*np.cos(lon2); by=np.sin(th)*np.sin(lon2)
X,Y,Z=bx,y,-by; s=np.array([.28,0,1.]); s/=np.linalg.norm(s); hh=np.sqrt(X**2+Z**2)+1e-6; c=np.clip((X*s[0]+Z*s[2])/hh,0,1)
hor=np.stack([.40+1.35*c**3,.44+.46*c**3,.56-.10*c**3],2); zen=np.array([.13,.23,.47]); k=np.clip(Y,0,1)[...,None]**.5; C=hor*(1-k)+zen*k; alt=np.array([.10,.09,.085]); C=np.where(Y[...,None]<0,alt,C)
m=np.maximum(C.max(2),1e-9); e=np.ceil(np.log2(m)); f=256/2**e; rgbe=np.concatenate([np.clip(C*f[...,None],0,255),(e+128)[...,None]],2).astype('u1')
open(KOK/'_is/pisir/sabah.hdr','wb').write(b'#?RADIANCE\nFORMAT=32-bit_rle_rgbe\n\n-Y %d +X %d\n'%(H,W)+rgbe.tobytes())
