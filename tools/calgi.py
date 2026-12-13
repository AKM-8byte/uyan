# Örnek tabanlı çalgılar (VSCO2 CE, CC0)
import os,re,glob,numpy as np,soundfile as sf,scipy.signal as sg,json
from sesler import yanki,FS,alc,yuk
K=os.path.dirname(os.path.abspath(__file__))+'/../_is/ornek/'
NT={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}
def nota(s): m=re.match(r'([A-G])([#b]?)(-?\d)',s); return 12*(int(m[3])+1)+NT[m[1]]+{'#':1,'b':-1,'':0}[m[2]]
def perde(x,tah): # ad oktavı belirsiz: gerçek perdeyi ölç
    y=x[int(.25*FS):int(1.6*FS)]; 
    if len(y)<FS//4: y=x
    y=y*np.hanning(len(y)); X=np.abs(np.fft.rfft(y,1<<18)); f=np.fft.rfftfreq(1<<18,1/FS); en,bi=-1,tah
    for o in(-24,-12,0,12,24):
        h=440*2**((tah+o-69)/12); 
        if h<25 or h>5000: continue
        p=0
        for k in range(1,9):
            if h*k>18000: break
            a=(f>h*k*.975)&(f<h*k*1.025); p+=np.log(X[a].max()+1e-6)-np.log(np.median(X[(f>h*k*.8)&(f<h*k*1.2)])+1e-6)
        if p>en+2: en,bi=p,tah+o
    h=440*2**((bi-69)/12); a=(f>h*.965)&(f<h*1.035); g=f[a][np.argmax(X[a])]; return bi,12*np.log2(g/h)
def oku(desen):
    r={}
    for p in sorted(glob.glob(K+desen)):
        m=re.findall(r'_([A-G]#?-?\d)(?=[_.])',os.path.basename(p).split('__')[-1])
        if not m: continue
        x,fs=sf.read(p,always_2d=True); 
        if fs!=FS: x=sg.resample_poly(x,FS,fs)
        if x.shape[1]==1: x=np.repeat(x,2,1)
        e=np.abs(x).max(1); i=np.argmax(e>e.max()*.02); x=x[max(0,i-200):]; n,ce=perde(x.mean(1),nota(m[0])); x=x/np.sqrt((x[:FS*3]**2).mean())*.08; r[n]=(x.astype('f4'),ce)
    return r
_s={}
DE=dict(piyano='Keys__Upright Nr1__*_pp_*',piyano2='Keys__Upright Nr1__*_mf_*',cello='Strings__Cello Section__susvib*',viyola='Strings__Viola Section__susvib*',keman='Strings__Violin Section__susVib*',bas='Strings__Solo Contrabass__SusNV*',arp='Strings__Harp*',cam='Percussion__Glock*',piz='Strings__Cello Section__pizzT*',tremC='Strings__Cello Section__trem*',tremK='Strings__Violin Section__Trem*',flut='Woodwinds__Flute__susNV*',solo='Strings__Solo Violin__Arco*',klar='Woodwinds__Clarinet__susLong*')
def C(ad):
    if ad not in _s: _s[ad]=oku(DE[ad]); 
    return _s[ad]
def ses(ad,n,sure=None,gir=.01,cik=.4):
    b=C(ad); k=min(b,key=lambda q:abs(q-n)); x,ce=b[k]; r=2**((n-k-np.clip(ce,-.5,.5))/12); L=int(len(x)/r); t=np.arange(L)*r; y=np.stack([np.interp(t,np.arange(len(x)),x[:,c]) for c in(0,1)],1)
    if sure is None: return y
    N=int(sure*FS)
    if N>len(y)-int(.4*FS): # uzat: ortayı çapraz geçişle tekrarla
        a=int(min(.8,len(y)/FS*.2)*FS); gv=y[a:int(len(y)*.82)]; c=min(int(.9*FS),len(gv)//3); out=y[:int(len(y)*.82)].copy(); kk=np.linspace(0,1,c)[:,None]
        while len(out)<N: out=np.concatenate([out[:-c],out[-c:]*np.cos(kk*np.pi/2)+gv[:c]*np.sin(kk*np.pi/2),gv[c:]])
        y=out
    y=y[:N].copy(); g=int(min(gir,sure*.5)*FS); e=int(min(cik,sure*.5)*FS); y[:g]*=(np.sin(np.linspace(0,np.pi/2,g))**2)[:,None]; y[-e:]*=(np.cos(np.linspace(0,np.pi/2,e))**2)[:,None]; return y
class Parca:
    def __init__(s,sure): s.s=sure; s.k=np.zeros((int((sure+8)*FS),2)); s.y=np.zeros_like(s.k); s.rng=np.random.default_rng(5)
    def ekle(s,x,t,v=1,pan=0,yan=.4):
        i=int(t*FS); 
        if i>=len(s.k) or i<0: return
        x=x[:len(s.k)-i]*v; x=x*np.array([np.sqrt(.5*(1-pan)),np.sqrt(.5*(1+pan))])*1.414; s.k[i:i+len(x)]+=x*(1-yan*.5); s.y[i:i+len(x)]+=x*yan
    def yay(s,ad,notalar,t,sure,v=.5,gir=1.4,cik=1.8,pan=0,yan=.5): # uzun yaylı akor
        for j,n in enumerate(notalar): n=nota(n) if isinstance(n,str) else n; d=s.rng.uniform(0,.12); s.ekle(ses(ad,n,sure+cik*.6,gir,cik),t+d,v/np.sqrt(len(notalar)),pan+s.rng.uniform(-.2,.2),yan)
    def cal(s,ad,n,t,v=.6,pan=0,yan=.45,sure=None,cik=.5): n=nota(n) if isinstance(n,str) else n; v=v*{'cam':.5,'piz':.72}.get(ad,1); s.ekle(ses(ad,n,sure,.002,cik) if sure else ses(ad,n),t,v,pan,yan)
    def bitir(s,ad,tepe=.8,yank=3.6):
        x=s.k+np.stack([yanki(s.y,yank,1,5200,.03,3)[:len(s.k),c] for c in(0,1)],1)*.75; x=yuk(x.T,28,2).T; n=int(s.s*FS); x=x[:n]; e=int(.05*FS); x[-e:]*=np.linspace(1,0,e)[:,None]; import subprocess; x=np.tanh(x/np.percentile(np.abs(x),99.95)*.75)*tepe
        w=K+'../tmpm.wav'; sf.write(w,x.astype('f4'),FS,subtype='FLOAT'); subprocess.run(['ffmpeg','-y','-loglevel','error','-i',w,'-b:a','192k',K+'../../assets/music/'+ad+'.mp3'],check=True); print(ad,round(s.s,1),'sn')
