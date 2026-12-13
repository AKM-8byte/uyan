# Beyin yüzeyi -> şehir verisi. fsaverage6 (FreeSurfer) + beyin sapı/beyincik yordamsal
import os,json,numpy as np, nibabel as nib
from scipy.spatial import cKDTree
H=os.path.expanduser('~/nilearn_data/fsaverage6/'); K=os.path.dirname(os.path.abspath(__file__))+'/../assets/models/'
def gii(p): return [d.data for d in nib.load(H+p).darrays]
P=[];F=[];S=[];n=0
for h in('left','right'):
    v,f=gii(f'pial_{h}.gii.gz')[:2]; s=gii(f'sulc_{h}.gii.gz')[0]; P.append(v);F.append(f+n);S.append(s);n+=len(v)
P=np.concatenate(P).astype('f4');F=np.concatenate(F).astype('u4');S=np.concatenate(S).astype('f4')*10; print(P.min(0),P.max(0),P.shape,F.shape,S.min(),S.max())
# RAS -> three: x sağ, y yukarı (z), z öne (y) ; birim: 10 mm = 1
Q=np.stack([P[:,0],P[:,2],P[:,1]],1)/10; F=F[:,[0,2,1]]
N=np.zeros_like(Q); fn=np.cross(Q[F[:,1]]-Q[F[:,0]],Q[F[:,2]]-Q[F[:,0]]); [np.add.at(N,F[:,i],fn) for i in range(3)]; N/=np.linalg.norm(N,axis=1,keepdims=True)+1e-9
print('dış yön?',np.mean(np.sum(N*(Q-[0,1.5,-1.5]),1)>0))
# mahalleler (MNI, mm): hareket, his, görme, işitme, konuşma, ön; o mesele: sağ medial/ön
B={'hareket':[(-38,-20,55),(38,-20,55),(-10,-25,68),(10,-25,68),(-52,-8,35),(52,-8,35)],'gorme':[(-10,-92,0),(10,-92,2),(-25,-88,12),(25,-88,12),(-30,-80,-10),(30,-80,-10)],'isitme':[(-52,-22,8),(52,-22,8),(-58,-35,10),(58,-35,10)],'on':[(-35,45,20),(35,45,20),(-10,58,10),(10,58,10),(-25,60,-5),(25,60,-5)]}
R=np.zeros((len(Q),4),'f4')
for i,k in enumerate(B):
    c=np.array([[x/10,z/10,y/10] for x,y,z in B[k]]); d=np.min(np.linalg.norm(Q[:,None]-c[None],axis=2),1); R[:,i]=np.exp(-(d/1.9)**2)
rng=np.random.default_rng(3)
# --- damar ağacı: oluklardan giden en kısa yollar ---
from scipy.sparse import coo_matrix; from scipy.sparse.csgraph import dijkstra
E=np.concatenate([F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]]); w=np.linalg.norm(Q[E[:,0]]-Q[E[:,1]],axis=1)*(1+2.2/(1+np.exp((S[E].mean(1)-1)*.7))); g=coo_matrix((w,(E[:,0],E[:,1])),(len(Q),)*2).tocsr()
damar=[]
for sx in(-1,1):
    kok=np.argmin(np.linalg.norm(Q-[sx*3.4,-1.0,.6],axis=1)); yan=np.where((Q[:,0]*sx>2.2))[0]; uc=rng.choice(yan,70,replace=False); D,pr=dijkstra(g,directed=False,indices=kok,return_predecessors=True); say={}
    for u in uc:
        a=u
        while a!=kok and a>=0: say[a]=say.get(a,0)+1; a=pr[a]
    say[kok]=70; bas=set()
    for u in sorted(uc,key=lambda u:-D[u]):
        yol=[u]; a=u
        while a!=kok:
            a=pr[a]; yol.append(a)
            if a in bas: break
        bas.update(yol)
        if len(yol)>6:
            yol=yol[::-1]; c=Q[yol]+N[yol]*.05
            for _ in range(4): c[1:-1]=.5*c[1:-1]+.25*(c[:-2]+c[2:])
            dd=np.r_[0,np.cumsum(np.linalg.norm(np.diff(c,axis=0),axis=1))]; kk=np.searchsorted(list(bas) and np.sort([0]),0); d0=float(np.linalg.norm(0)) ; damar.append((c,np.array([.016+.0125*say[i]**.55 for i in yol]),dd,float(D[yol[0]]*.5)))
print('damar',len(damar))
# --- beyin sapı ve beyincik ---
def kure(n,m,f):
    V=[];I=[]
    for i in range(n+1):
        for j in range(m): V.append(f(np.pi*i/n,2*np.pi*j/m))
    for i in range(n):
        for j in range(m): a=i*m+j;b=i*m+(j+1)%m;c=a+m;d=b+m; I+= [[a,b,c],[b,d,c]]
    return np.array(V,'f4'),np.array(I,'u4')
def sap(t,p):
    y=np.cos(t); r=.62+.42*np.exp(-((y-.25)/.3)**2)+.25*np.exp(-((y-.95)/.3)**2); r*=np.sqrt(max(0,1-y**8)); e=1.15 if np.sin(p)>0 else .9
    return [np.cos(p)*r, -3.7+y*3.1, -2.0+np.sin(p)*r*e-.35*(1-y)*.6]
def bcik(t,p):
    d=np.array([np.sin(t)*np.cos(p),np.cos(t),np.sin(t)*np.sin(p)]); k=1-.22*np.exp(-(d[0]/.16)**2); fol=.045*np.sin(d[1]*46+2*d[2])
    v=d*np.array([4.7,2.3,2.7])*(k+fol); return [v[0],v[1]-4.0,v[2]-6.2]
EQ=[];EF=[];nn=len(Q)
for f,a,b in((sap,60,60),(bcik,130,150)):
    v,i=kure(a,b,f); EQ.append(v); EF.append(i+nn); nn+=len(v)
nQ=len(Q); Q=np.concatenate([Q,*EQ]).astype('f4'); F=np.concatenate([F,*EF]); S=np.r_[S,np.zeros(nn-nQ,'f4')].astype('f4'); R=np.r_[R,np.zeros((nn-nQ,4),'f4')]
N=np.zeros_like(Q); fn=np.cross(Q[F[:,1]]-Q[F[:,0]],Q[F[:,2]]-Q[F[:,0]]); [np.add.at(N,F[:,i],fn) for i in range(3)]; N/=np.linalg.norm(N,axis=1,keepdims=True)+1e-9
for k in range(nQ,nn):
    c=np.array([0,-3.7,-2.0]) if k<nQ+61*60 else np.array([0,-4,-6.2])
    if N[k]@(Q[k]-c)<0: N[k]*=-1
tam=F
# alan ağırlıklı nokta örnekleme
def ornek(n):
    a=np.linalg.norm(fn,axis=1); t=rng.choice(len(F),n,p=a/a.sum()); u,v=rng.random((2,n)); m=u+v>1; u[m]=1-u[m]; v[m]=1-v[m]; w=1-u-v; W=np.stack([w,u,v],1)[:,:,None]; T=F[t]
    return (Q[T]*W).sum(1),(N[T]*W).sum(1),(S[T]*W[:,:,0]).sum(1),(R[T]*W).sum(1)
# sokaklar: yüzeyde yürüyen çizgiler (geodezik), üstlerinde lambalar
tree=cKDTree(Q); kom=[[] for _ in Q]
for a,b,c in F: kom[a]+= [b,c]; kom[b]+=[a,c]; kom[c]+=[a,b]
sokak=[]
gir=np.where((S<-2)&(np.arange(len(S))<nQ))[0] # kıvrım tepeleri (sulc negatif = tepe)
for _ in range(4300):
    i=rng.choice(gir); d=rng.normal(size=3); d-=N[i]*d.dot(N[i]); d/=np.linalg.norm(d); p=Q[i].copy(); L=int(rng.integers(10,60)); yol=[i]; cur=i
    for _ in range(L):
        ks=np.array(list(set(kom[cur]))); e=Q[ks]-Q[cur]; e/=np.linalg.norm(e,axis=1,keepdims=True)+1e-9; sc=e@d-.06*np.maximum(S[ks],0); j=ks[np.argmax(sc)]
        if sc.max()<.35: break
        nd=Q[j]-Q[cur]; nd/=np.linalg.norm(nd); d=.8*d+.2*nd; d-=N[j]*d.dot(N[j]); d/=np.linalg.norm(d); yol.append(j); cur=j
    if len(yol)>7: sokak.append(yol)
print('sokak',len(sokak))
pts=[];nrm=[];sul=[];reg=[];tip=[];yay=[];skk=[]
for y in sokak:
    c=Q[y]; 
    for _ in range(2): c[1:-1]=.5*c[1:-1]+.25*(c[:-2]+c[2:])
    seg=np.linalg.norm(np.diff(c,axis=0),axis=1); cum=np.r_[0,np.cumsum(seg)]; s=np.arange(0,cum[-1],.036); k=np.clip(np.searchsorted(cum,s,side='right')-1,0,len(y)-2); f=((s-cum[k])/seg[k])[:,None]
    pts.append(c[k]*(1-f)+c[k+1]*f); nrm.append(N[y][k]); sul.append(S[y][k]); reg.append(R[y][k]); tip.append(np.full(len(s),1.)); yay.append((s/3.)%1); skk.append(np.full(len(s),rng.random()))
a=ornek(330000); m=rng.random(len(a[2]))<np.clip(.9-.10*a[2],.06,1); pts.append(a[0][m]);nrm.append(a[1][m]);sul.append(a[2][m]);reg.append(a[3][m]);tip.append(np.zeros(m.sum())); yay.append(rng.random(m.sum())); skk.append(rng.random(m.sum()))
pts,nrm,sul,reg,tip,yay,skk=[np.concatenate(x) for x in(pts,nrm,sul,reg,tip,yay,skk)]; print('ışık',len(pts))
i=rng.permutation(len(pts)); pts,nrm,sul,reg,tip,yay,skk=[x[i] for x in(pts,nrm,sul,reg,tip,yay,skk)]
# ikili paket
def yaz(ad,par):
    hd={};off=0;buf=b''
    for k,v in par.items(): b=v.tobytes(); b+=b'\0'*(-len(b)%4); hd[k]=[str(v.dtype),list(v.shape),off]; off+=len(b); buf+=b
    open(K+ad+'.bin','wb').write(buf); json.dump(hd,open(K+ad+'.json','w')); print(ad,len(buf)/1e6,'MB')
q8=lambda x:np.clip(np.round(x*127),-127,127).astype('i1'); c8=lambda x:np.clip(np.round(x*255),0,255).astype('u1'); one=lambda a:np.c_[a,np.zeros(len(a),a.dtype)]
# binalar: sağ ve sol ön yarı, kıvrım tepelerinde
p,n,su,rg=ornek(330000); O=np.array([3.0,3.35,4.1]); d=np.linalg.norm(p-O,axis=1); m=(su<3)&(p[:,1]>-1)&(rng.random(len(p))<np.clip(1.6*np.exp(-(d/3.6)**2)+.42*np.clip((p[:,1]-1.5)/3,0,1),0,1)); p,n,su,rg=p[m],n[m],su[m],rg[m]
from scipy.spatial import cKDTree as KT; t=KT(p); tut=np.ones(len(p),bool)
for i,j in t.query_pairs(.058): tut[j if i<j else i]&=not(tut[i] and tut[j])
p,n=p[tut],n[tut]; print('bina',len(p)); h=.022+.13*rng.random(len(p))**4+.06*rng.random(len(p))*np.exp(-(np.linalg.norm(p-O,axis=1)/2.6)**2)+.10*np.exp(-(np.linalg.norm(p-O,axis=1)/1.2)**2)*rng.random(len(p))
DP=np.concatenate([np.c_[c,r] for c,r,dd,b in damar]).astype('f4'); DL=np.array([len(c) for c,*_ in damar],'u4'); DS=np.concatenate([dd+b for c,r,dd,b in damar]).astype('f4')
yaz('beyin',{'P':Q.astype('f4'),'N':one(q8(N)),'S':S.astype('f4'),'R':c8(R),'F':F.astype('u4'),'iP':pts.astype('f4'),'iN':one(q8(nrm)),'iR':c8(reg),'iE':np.stack([c8(np.clip(.5-sul/30,0,1)),c8(tip),c8(yay),c8(skk)],1),'bP':np.c_[p,h].astype('f4'),'bN':one(q8(n)),'dP':DP,'dL':DL,'dS':DS})
i=np.argmin(np.linalg.norm(p-O,axis=1)*.35+2.2*(1-n@np.array([.45,.5,.74]))); print('O bina',i,p[i],n[i],h[i])
