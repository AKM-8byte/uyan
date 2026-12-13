# Efekt ve ortam sesleri: sentez. Çıktı assets/sfx/*.mp3
import numpy as np, os, sys, subprocess, scipy.signal as sg, soundfile as sf
K=os.path.dirname(os.path.abspath(__file__))+'/../'; O=K+'assets/sfx/'; FS=48000; rng=np.random.default_rng(1)
T=lambda s:np.arange(int(s*FS))/FS
def bant(x,a,b,n=2): return sg.sosfilt(sg.butter(n,[a,b],'bandpass',fs=FS,output='sos'),x)
def alc(x,f,n=2): return sg.sosfilt(sg.butter(n,f,'lowpass',fs=FS,output='sos'),x)
def yuk(x,f,n=2): return sg.sosfilt(sg.butter(n,f,'highpass',fs=FS,output='sos'),x)
def gur(s): return rng.standard_normal(int(s*FS))
def pembe(s):
    n=int(s*FS); f=np.fft.rfftfreq(n,1/FS); X=(rng.standard_normal(len(f))+1j*rng.standard_normal(len(f)))/np.sqrt(np.maximum(f,20)); x=np.fft.irfft(X,n); return x/np.std(x)
def kahve(s):
    n=int(s*FS); f=np.fft.rfftfreq(n,1/FS); X=(rng.standard_normal(len(f))+1j*rng.standard_normal(len(f)))/np.maximum(f,15); x=np.fft.irfft(X,n); return x/np.std(x)
def yav(s,hz,lo=0,hi=1): # yavaş rastgele eğri, döngüsel
    n=max(3,int(s*hz)); p=rng.random(n); p=np.r_[p,p[:3]]; from scipy.interpolate import CubicSpline
    q=p[:n+1].copy(); q[-1]=q[0]; return lo+(hi-lo)*np.clip(CubicSpline(np.linspace(0,s,n+1),q,bc_type='periodic')(T(s)),0,1)
_ir={}
def yanki(x,s=2.5,kar=.3,par=5000,on=.02,tohum=0):
    k=(s,par,on,tohum)
    if k not in _ir:
        r=np.random.default_rng(100+tohum); n=int(s*FS); t=np.arange(n)/FS; ir=r.standard_normal((n,2))*np.exp(-6.9*t/s)[:,None]; ir=np.stack([alc(ir[:,c],par,1) for c in(0,1)],1); ir[:int(on*FS)]*=np.linspace(0,1,int(on*FS))[:,None]; _ir[k]=ir/np.sqrt((ir**2).sum(0))
    x=np.atleast_2d(x.T).T; x=np.repeat(x,2,1) if x.shape[1]==1 else x; w=np.stack([sg.fftconvolve(x[:,c],_ir[k][:,c]) for c in(0,1)],1); y=np.zeros_like(w); y[:len(x)]=x*(1-kar); return y+w*kar*1.0
def stereo(a,b=None): b=a if b is None else b; n=min(len(a),len(b)); return np.stack([a[:n],b[:n]],1)
def yaz(ad,x,tepe=.7,don=False,rms=None):
    x=np.atleast_2d(x.T).T; x=np.repeat(x,2,1) if x.shape[1]==1 else x; x=np.nan_to_num(x)
    if don: # kesintisiz döngü: sonu başa çapraz geçir
        c=int(1.5*FS); k=np.sqrt(np.linspace(0,1,c))[:,None]; b=x[:-c].copy(); b[:c]=b[:c]*k+x[-c:]*k[::-1]; x=b
    x=x/np.max(np.abs(x))*tepe; w=K+'_is/tmp.wav'; sf.write(w,x.astype('f4'),FS,subtype='FLOAT'); subprocess.run(['ffmpeg','-y','-loglevel','error','-i',w,'-b:a','160k',O+ad+'.mp3'],check=True)
zar=lambda t,a,d:np.minimum(t/a,1)*np.exp(-np.maximum(t-a,0)/d)
def vur(f0,f1,d,s=.5,k=30): t=T(s); f=f1+(f0-f1)*np.exp(-t*k); return np.sin(2*np.pi*np.cumsum(f)/FS)*zar(t,.004,d)
U={}
def sfx(f): U[f.__name__]=f; return f
@sfx
def kalp():
    s=1.1; t=T(s); x=np.zeros(len(t)); 
    for o,f0,f1,d,g in((0,78,42,.085,1),(.30,96,54,.055,.62)): v=vur(f0,f1,d,.5,26)*g+alc(gur(.5)*zar(T(.5),.006,.028),190)*2.2*g; i=int(o*FS); x[i:i+len(v)]+=v
    yaz('kalp',yanki(np.tanh(x*1.4),.7,.18,700),.95)
@sfx
def alarm(): # telefon alarmı: ahşap çubuk tınılı, 2,4 sn'lik kalıp
    L=2.4; x=np.zeros(int(L*FS)); no=[(0,76),(.15,83),(.30,88),(.45,83),(.75,76),(.90,83),(1.05,90),(1.20,88)]
    for o,n in no: f=440*2**((n-69)/12); t=T(.9); v=(np.sin(2*np.pi*f*t)+.35*np.sin(2*np.pi*f*3.93*t)*np.exp(-t*22)+.12*np.sin(2*np.pi*f*9.2*t)*np.exp(-t*50))*zar(t,.002,.16); i=int(o*FS); v=v[:len(x)-i]; x[i:i+len(v)]+=v
    yaz('alarm',x,.8)
@sfx
def derin(): # su altı karanlığı
    s=32; a=kahve(s)*.5; g=lambda f,p:np.sin(2*np.pi*f*T(s)+p+1.5*np.sin(2*np.pi*.06*T(s)+p)); d=sum(g(f,i)*yav(s,.12,.1,1) for i,f in enumerate((41.2,61.7,82.4,82.9,123.5)))*.35; n1,n2=[bant(pembe(s),180,900)*yav(s,.25)*.10 for _ in(0,1)]; yaz('derin',stereo(alc(a,220)+d+n1,alc(kahve(s)*.5,220)+d+n2),.6,True)
@sfx
def tik(): t=T(.06); yaz('tik',bant(gur(.06),1800,6500)*zar(t,.0005,.006)+np.sin(2*np.pi*1250*t)*zar(t,.0005,.008)*.5,.5)
@sfx
def dagil(): # harflerin dağılması
    s=2.6; t=T(s); x=np.zeros((len(t),2))
    for i in range(260): o=rng.beta(1.3,2.6)*2.2; f=rng.uniform(1800,7800); v=np.sin(2*np.pi*f*T(.09))*zar(T(.09),.001,.016)*rng.uniform(.1,1)*(1-o/2.4); p=rng.random(); j=int(o*FS); x[j:j+len(v),0]+=v*np.sqrt(1-p); x[j:j+len(v),1]+=v*np.sqrt(p)
    yaz('dagil',yanki(x,2.2,.4,6000),.45)
def suzul(s,f0,f1,f2,ters=False,par=1.):
    t=T(s); k=t/s; fc=np.where(k<.55,f0*(f1/f0)**(k/.55),f1*(f2/f1)**((k-.55)/.45)); out=[]
    for c in(0,1):
        n=pembe(s); Z=np.abs(sg.stft(n,FS,nperseg=2048)[2]); f,tt,S=sg.stft(n,FS,nperseg=2048); F=np.interp(tt,t,fc); W=np.exp(-(np.log2(np.maximum(f,20)[:,None]/F[None])/.75)**2); y=sg.istft(S*W,FS,nperseg=2048)[1][:len(t)]; y=np.pad(y,(0,len(t)-len(y))); out.append(y*np.sin(np.pi*k**.8)**2)
    return np.stack(out,1)
@sfx
def gecis1(): yaz('gecis1',yanki(suzul(3.2,90,900,140)+stereo(vur(60,30,.8,3.2,2))*.10,3,.35,3000),.7)
@sfx
def gecis2(): yaz('gecis2',yanki(suzul(2.4,160,2200,240),2.4,.35,5000),.6)
@sfx
def gecis3(): s=4.5; yaz('gecis3',yanki(suzul(s,60,420,70)+stereo(np.sin(2*np.pi*np.cumsum(38+30*np.sin(np.pi*T(s)/s)**2)/FS)*np.sin(np.pi*T(s)/s)**2)*.5,3.5,.4,1800),.8)
@sfx
def kivilcim(): # boğumdan boğuma atlayan sinyal
    s=.5; t=T(s); e=bant(gur(s),900,5200)*zar(t,.002,.03)*(.5+.5*np.sign(np.sin(2*np.pi*97*t+3*np.sin(40*t)))); b=np.sin(2*np.pi*np.cumsum(260+900*np.exp(-t*26))/FS)*zar(t,.003,.07); yaz('kivilcim',yanki(e*.5+b*.8+vur(120,60,.07,s)*.8,1.6,.32,4200),.6)
@sfx
def dalga(): # ormandan geçen alarm dalgası
    s=3.4; t=T(s); f=180+90*np.exp(-t*1.2); x=sum(np.sin(2*np.pi*np.cumsum(f*h)/FS)*a for h,a in((1,1),(2.01,.4),(3.02,.2)))*np.sin(np.pi*np.minimum(t/s,1))**1.4; yaz('dalga',yanki(x+bant(pembe(s),200,1400)*.5*np.sin(np.pi*t/s)**3,4,.5,2200),.6)
@sfx
def kabarcik():
    s=1.6; x=np.zeros(int(s*FS)); 
    for i in range(16): o=rng.beta(1,2.5)*1.1; f=rng.uniform(260,900); t=T(.12); v=np.sin(2*np.pi*np.cumsum(f*(1+t*6))/FS)*zar(t,.004,.03)*rng.uniform(.2,1); j=int(o*FS); x[j:j+len(v)]+=v
    yaz('kabarcik',yanki(alc(x,2600)+vur(150,48,.16,s,9)*.8,1.8,.35,2600),.6)
@sfx
def kapi(): # alıcının açılması
    s=1.8; t=T(s); x=sum(np.sin(2*np.pi*f*t+i)*zar(t,.02+.02*i,.5-.05*i)*a for i,(f,a) in enumerate(((392,1),(587.3,.7),(784,.5),(1174.7,.35),(1568,.2)))); yaz('kapi',yanki(x+vur(110,55,.2,s)*.7,3,.5,5000),.55)
@sfx
def iyonlar(): # altın parıltı akışı
    s=14; x=np.zeros((int(s*FS),2)); no=[587.3,659.3,784,880,1174.7,1318.5,1568,1760,2349]
    for i in range(420): o=rng.uniform(0,s-.6); f=rng.choice(no)*rng.choice([1,2]); t=T(.5); v=np.sin(2*np.pi*f*t)*zar(t,.003,.07)*rng.uniform(.05,.6); p=rng.random(); j=int(o*FS); x[j:j+len(v),0]+=v*np.sqrt(1-p); x[j:j+len(v),1]+=v*np.sqrt(p)
    yaz('iyonlar',yanki(x,3,.5,6000)[:int(s*FS)],.4,True)
@sfx
def sehirugultu():
    s=30; x=[alc(kahve(s),260)*.6+bant(pembe(s),300,1300)*yav(s,.2,.05,.25)+sum(np.sin(2*np.pi*f*T(s)+c)*yav(s,.15,0,.12) for f in(98,147,196.5)) for c in(0,1)]; yaz('sehir_beyin',stereo(*x),.5,True)
@sfx
def yanis(): # mahalle yanması
    s=2.2; t=T(s); x=bant(gur(s),60,180)*zar(t,.01,.25)+sum(np.sin(2*np.pi*f*t)*zar(t,.25,.6)*.3 for f in(100,200,300,400)); yaz('yanis',yanki(x,2.6,.4,3000),.5)
@sfx
def akinti(): s=16; x=[bant(pembe(s),120,700)*yav(s,.8,.25,1)+alc(kahve(s),160)*.5 for _ in(0,1)]; yaz('akinti',stereo(*x),.5,True)
@sfx
def foton():
    s=3.2; t=T(s); f=520+260*(t/s)**3; a=(t/s)**3; x=np.sin(2*np.pi*np.cumsum(f)/FS)*(.6+.4*np.sin(2*np.pi*13*t))*a; i=int(2.95*FS); x[i:]*=np.linspace(1,0,len(x)-i)**2; v=np.zeros(len(x)+FS*2); v[:len(x)]=x*.35; h=vur(300,65,.35,1.8,14); v[i:i+len(h)]+=h; b=sum(np.sin(2*np.pi*q*T(1.8))*zar(T(1.8),.003,.5)*.3 for q in(880,1318.5,1760,2637)); v[i:i+len(b)]+=b; yaz('foton',yanki(v,3,.4,7000),.7)
@sfx
def patlama_isik(): s=4.5; t=T(s); x=sum(np.sin(2*np.pi*f*t+i)*(t/s)**2.2 for i,f in enumerate((293.7,440,587.3,880,1174.7)))*.2; n=bant(pembe(s),400,6000)*(t/s)**3*.6; yaz('yukselis',yanki(stereo(x+n,x+bant(pembe(s),400,6000)*(t/s)**3*.6),2,.4,6000),.6)
@sfx
def oda(): s=24; x=[alc(kahve(s),300)*.4+bant(pembe(s),200,3000)*.05 for _ in(0,1)]; yaz('oda',stereo(*x),.25,True)
@sfx
def gozkapak(): s=1.2; t=T(s); yaz('gozkapak',yanki(alc(pembe(s),900)*np.sin(np.pi*t/s)**2+vur(70,40,.3,s,6)*.8,1.2,.3,1200),.5)
if __name__=='__main__':
    for k in(sys.argv[1:] or U): U[k](); print(k,end=' ',flush=True)
