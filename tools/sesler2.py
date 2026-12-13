# Bölüm 2-7 efekt ve ortam sesleri (sentez)
from sesler import *; from sesler import _ir
U.clear(); t_=T
def tink(fs,d,s,a=None): t=T(s); return sum(np.sin(2*np.pi*f*t+i)*np.exp(-t/(d/(1+i*.45)))*(a[i] if a else 1/(1+i)) for i,f in enumerate(fs))
def koy(x,v,o,pan=.5):
    i=int(o*FS); v=v[:max(0,len(x)-i)]; 
    if x.ndim==1: x[i:i+len(v)]+=v
    else: x[i:i+len(v),0]+=v*np.sqrt(1-pan); x[i:i+len(v),1]+=v*np.sqrt(pan)
def am(n,hz,a=.5): t=np.arange(n)/FS; return 1-a+a*np.sin(2*np.pi*hz*t)
@sfx
def yorgan():
    s=2.2; x=np.zeros((int(s*FS),2)); 
    for i in range(9): d=rng.uniform(.18,.6); e=np.sin(np.pi*np.linspace(0,1,int(d*FS)))**1.5; v=bant(gur(d),500,rng.uniform(2500,6500))*e*rng.uniform(.2,1)*(1+.5*alc(gur(d),40)*8); koy(x,v[:len(e)],rng.uniform(0,1.5),rng.uniform(.3,.7))
    yaz('yorgan',yanki(x,.5,.15,4000),.4)
def adim_(ad,par,gov,kir,s=.7):
    t=T(s); x=vur(gov,gov*.55,.05,s,40)*.9+bant(gur(s),par[0],par[1])*zar(t,.003,.030)*.8
    if kir:
        for i in range(26): k=T(.02); koy(x,bant(gur(.02),1500,7000)*zar(k,.0006,.004)*rng.uniform(.05,.5),rng.uniform(.0,.17))
    yaz(ad,yanki(x,.6 if not kir else .9,.16,3800),.6)
@sfx
def adim_ev(): adim_('adim_ev',(160,900),86,False)
@sfx
def adim_dis(): adim_('adim_dis',(300,2600),104,True)
@sfx
def gicir(): # tahta gıcırtısı
    s=1.3; t=T(s); f=np.cumsum(190+70*np.sin(2*np.pi*.9*t)+25*alc(gur(s),6)*6)/FS; d=sg.sawtooth(2*np.pi*f); x=sum(bant(d,c*.92,c*1.08)*g for c,g in((420,1),(980,.7),(1730,.5),(2600,.2)))*np.sin(np.pi*t/s)**2*(.3+.7*(alc(gur(s),14)*12>0)); yaz('gicir',yanki(x,.7,.2,3500),.28)
@sfx
def lif(): # kas lifi: ip gibi gerilme
    s=12; x=[bant(kahve(s),70,420)*yav(s,1.6,.1,1)+bant(sg.sawtooth(2*np.pi*np.cumsum(46+10*yav(s,.5))/FS),120,700)*yav(s,.9,0,.5)*.6 for _ in(0,1)]; yaz('lif',stereo(*x),.5,True)
@sfx
def kapakcik(): s=1.1; t=T(s); yaz('kapakcik',yanki(vur(170,70,.06,s,30)+bant(gur(s),140,700)*zar(t,.003,.035)*1.4,1.1,.3,1400),.8)
@sfx
def cinla(): # kulak taşları, ince uğultu
    s=14; x=np.zeros((int(s*FS),2)); 
    for i in range(90): koy(x,tink([rng.choice([1568,1760,2093,2349,2637])*rng.choice([1,2])],.12,.6)*rng.uniform(.05,.5),rng.uniform(0,s-.7),rng.random())
    n=np.sin(2*np.pi*3520*T(s))*yav(s,.3,0,.06)+np.sin(2*np.pi*5274*T(s))*yav(s,.3,0,.03); x+=n[:,None]; yaz('cinla',yanki(x,3,.5,7000)[:int(s*FS)],.35,True)
@sfx
def surt(): s=10; x=[bant(kahve(s),40,220)*yav(s,3,.2,1)+bant(gur(s),700,3200)*(np.maximum(0,alc(gur(s),25)*16))**2*.12 for _ in(0,1)]; yaz('surt',stereo(*x),.6,True)
@sfx
def tabak(): yaz('tabak',yanki(tink([1870,2950,4310,5620,7100],.16,1.2,[1,.7,.5,.3,.2])+bant(gur(1.2),2000,8000)*zar(T(1.2),.0005,.006)*.8,.7,.15,6000),.5)
@sfx
def cay(): x=np.zeros(int(1.8*FS)); [koy(x,tink([2480,4120,6480],.10,.5)*g,o) for o,g in((0,.8),(.21,.5),(.43,.7),(.66,.35),(.95,.15))]; yaz('cay',yanki(x,.6,.15,7000),.32)
@sfx
def kapak(): # bulaşık makinesi kapağı
    s=1.8; t=T(s); x=bant(pembe(s),90,600)*np.sin(np.pi*np.minimum(t/.85,1))**2*.25; koy(x,vur(120,52,.07,.8,24)*1.3+bant(gur(.8),250,2400)*zar(T(.8),.002,.028),.82); koy(x,bant(gur(.1),1500,5000)*zar(T(.1),.0008,.008)*.8,.90); [koy(x,tink([2100,3300,4700],.09,.4)*.12*g,.86+o) for o,g in((0,1),(.05,.7),(.12,.5))]; yaz('kapak',yanki(x,.6,.14,3600),.75)
@sfx
def perde():
    s=2.2; t=T(s); e=np.sin(np.pi*np.minimum(t/1.7,1))**1.2; x=bant(gur(s),1200,7000)*e*.28+bant(pembe(s),200,900)*e*.2
    for i in range(34): o=.1+1.5*i/34+rng.uniform(0,.02); koy(x,tink([2900+rng.uniform(-500,900),5200],.02,.12)*rng.uniform(.2,.7),o)
    yaz('perde',yanki(x,.6,.15,6000),.42)
@sfx
def kuslar():
    s=26; x=np.zeros((int(s*FS),2)); 
    for i in range(30):
        o=rng.uniform(0,s-2); p=rng.random(); b=rng.uniform(2700,4800); u=rng.uniform(.2,1)**2; n=rng.integers(2,7); dt=rng.uniform(.09,.2); sek=rng.integers(0,3)
        for j in range(n):
            d=rng.uniform(.05,.11); k=T(d); f=b*(1+[.18*np.sin(np.pi*k/d),.25*(1-k/d),.12*np.sin(2*np.pi*38*k)][sek]); koy(x,np.sin(2*np.pi*np.cumsum(f)/FS)*np.sin(np.pi*k/d)**1.2*u,o+j*dt,p)
    yaz('kuslar',yanki(x,1.6,.35,5200)[:int(s*FS)],.35,True)
@sfx
def isin(): # camın içindeki ışık
    s=16; t=T(s); L=[]
    for c in(0,1): L.append(sum(np.sin(2*np.pi*f*t+c*1.3+i+.6*np.sin(2*np.pi*.11*t*(1+i*.3)))*yav(s,.35,.05,1)/(1+.35*i) for i,f in enumerate((587.3,880,1174.7,1760,2349.3,3520))))
    yaz('isin',yanki(stereo(*L),3.2,.5,7000)[:int(s*FS)],.32,True)
@sfx
def ruzgar(): s=22; yaz('ruzgar',stereo(*[sum(bant(pembe(s),f*.8,f*1.25,2)*yav(s,.5,0,1)**2 for f in(210,380,640,1100))+alc(kahve(s),180)*.5*yav(s,.4,.3,1) for _ in(0,1)]),.55,True)
@sfx
def uzay(): s=26; t=T(s); yaz('uzay',stereo(*[sum(np.sin(2*np.pi*f*t+i+c+np.sin(2*np.pi*.05*t+i))*yav(s,.12,.1,1) for i,f in enumerate((36.7,55,73.4,110.2)))*.5+alc(kahve(s),90)*.3 for c in(0,1)]),.5,True)
@sfx
def gunes(): # kaynayan yüzey
    s=20; yaz('gunes',stereo(*[alc(kahve(s),140)*yav(s,.9,.4,1)+bant(pembe(s),90,480)*yav(s,1.3,.1,.8)*.7+bant(gur(s),900,5000)*np.maximum(0,alc(gur(s),30)*18-.4)**2*.16 for _ in(0,1)]),.65,True)
@sfx
def fuzyon(): s=4; t=T(s); yaz('fuzyon',yanki(vur(160,32,.55,s,6)*1.2+bant(gur(s),300,5000)*zar(t,.003,.11)*.6+tink([880,1318,1760,2637],.6,s)*.22,3.4,.4,4500),.9)
@sfx
def carpma(): s=.6; t=T(s); yaz('carpma',yanki(vur(420,180,.04,s,40)+bant(gur(s),1200,6000)*zar(t,.001,.012)*.5,1.6,.35,5000),.5)
@sfx
def sokak_o(): # sabah caddesi
    s=30; n=int((s)*FS); L=[]
    for c in(0,1): L.append(alc(kahve(s),220)*.55*yav(s,.3,.4,1)+bant(pembe(s),180,1100)*yav(s,.25,.1,.7)*.5+bant(pembe(s),1200,4200)*yav(s,.5,0,.16))
    x=stereo(*L); 
    for i in range(7): d=rng.uniform(3,5.5); k=T(d); e=np.exp(-((k-d/2)/(d*.17))**2); v=bant(pembe(d),150,1500)*e*rng.uniform(.5,1.1); koy(x,v,rng.uniform(0,s-d),rng.random())
    yaz('sokak_o',x,.55,True)
@sfx
def siren(): # iki tonlu, döngü; kaymayı film hızı verir
    s=12; t=T(s); f=np.where((t%1.2)<.6,435,580.); f=alc(f,30); f=f+0; p=2*np.pi*np.cumsum(f)/FS; x=sum(np.sin(p*k)*a for k,a in((1,1),(2,.55),(3,.5),(4,.22),(5,.2),(7,.08))); x=np.tanh(x*1.2); yaz('siren',stereo(bant(x,350,4200)),.6)
@sfx
def araba(): # yanından geçen araç: ses + emiş
    s=5; t=T(s); e=1/(1+((t-2.3)/.30)**2); f=np.where(t<2.3,1.1,.92); L=bant(pembe(s),120,900)*e+bant(gur(s),700,5200)*e**2*.8+sum(np.sin(2*np.pi*np.cumsum(62*k*alc(f,8))/FS)*e**.8/k for k in(1,2,3,4))*.5; p=1/(1+np.exp(-(t-2.3)*3.2)); x=np.stack([L*np.sqrt(1-p*.8),L*np.sqrt(.2+p*.8)],1); yaz('araba',yanki(x,1.2,.18,3500),.8)
@sfx
def led(): s=14; t=T(s); yaz('led',stereo(*[sum(np.sin(2*np.pi*f*t+c)*a for f,a in((100,.6),(200,.5),(300,.15),(400,.18),(1200,.03)))*yav(s,.4,.7,1)+bant(gur(s),3000,9000)*.02+np.sin(2*np.pi*1318.5*t+c)*yav(s,.5,0,.07) for c in(0,.6)]),.4,True)
@sfx
def yaya(): # yeşil: geçit bip sesi
    L=3.; x=np.zeros(int(L*FS)); [koy(x,np.sin(2*np.pi*1020*T(.055))*zar(T(.055),.003,.05),i*.25) for i in range(12)]; yaz('yaya',yanki(x,.8,.25,3500)[:int(L*FS)],.22)
@sfx
def role(): s=.4; yaz('role',yanki(bant(gur(s),900,4500)*zar(T(s),.0006,.007)+vur(260,120,.02,s,60)*.8,.5,.15,4500),.5)
def motor_(hz,s,n=8):
    t=T(s); x=np.zeros(len(t)); pr=1/hz; k=0; o=0
    while o<s: g=1+.08*((k%4)-1.5)+rng.uniform(-.05,.05); d=T(.09); v=(np.sin(2*np.pi*np.cumsum(62+90*np.exp(-d*60))/FS)*zar(d,.0015,.020)+bant(gur(.09),90,700)*zar(d,.001,.012)*.5)*g; koy(x,v,o); o+=pr*(1+rng.uniform(-.004,.004)); k+=1
    return x+bant(sg.sawtooth(2*np.pi*hz*2*t),200,1100)*.05+bant(gur(s),1200,5000)*.02*am(len(t),hz,.6)
@sfx
def motor_rol(): x=motor_(25.0,12); yaz('motor_rol',stereo(alc(x,1600)+.0,alc(np.roll(x,90),1500)),.7,True)
@sfx
def mekanik(): # kapak/itici tıkırtısı, kasnak
    s=10; x=np.zeros((int(s*FS),2)); o=0
    while o<s-.1: koy(x,(bant(gur(.05),1400,6500)*zar(T(.05),.0006,.005)+tink([2400,3800],.012,.05)*.4)*rng.uniform(.4,1),o,rng.uniform(.3,.7)); o+=.0625*(1+rng.uniform(-.06,.06))
    x+=(bant(sg.sawtooth(2*np.pi*142*T(s)),500,2400)*.10)[:,None]; yaz('mekanik',yanki(x,.4,.1,5000)[:int(s*FS)],.4,True)
@sfx
def emme(): s=3.2; t=T(s); yaz('emme',yanki(suzul(s,180,1300,260)*1.0+stereo(vur(50,38,.9,s,2))*.3,1,.2,3500),.75)
@sfx
def sikisma(): s=3.2; t=T(s); f=50+150*(t/s)**2.2; yaz('sikisma',yanki(np.sin(2*np.pi*np.cumsum(f)/FS)*(t/s)**1.3*np.minimum(1,(s-t)/.08)*.8+bant(pembe(s),300,2500)*(t/s)**2*.35*np.minimum(1,(s-t)/.08),.8,.2,2500),.7)
@sfx
def patlama(): # yavaş çekim yanma
    s=5.5; t=T(s); x=vur(130,24,.95,s,5)*1.3+alc(kahve(s),320)*zar(t,.012,.8)*.9+bant(gur(s),200,3000)*zar(t,.004,.22)*.7; koy(x,bant(gur(.1),2500,9000)*zar(T(.1),.0005,.01)*1.4,0); yaz('patlama',yanki(np.tanh(x*1.2),2.6,.3,2600),.97)
@sfx
def egzoz_at(): s=3.6; t=T(s); yaz('egzoz_at',yanki(vur(95,40,.35,s,7)+bant(pembe(s),120,1800)*zar(t,.02,.55)*.9,1.6,.3,2400),.85)
@sfx
def disli(): s=12; t=T(s); m=186; yaz('disli',stereo(*[(sum(np.sin(2*np.pi*m*k*t+c+.15*np.sin(2*np.pi*6.2*t))*a for k,a in((1,.5),(2,.8),(3,.5),(4,.25),(6,.12)))*am(len(t),6.2,.18)+alc(kahve(s),200)*.35+bant(gur(s),1500,5000)*.03) for c in(0,.5)]),.5,True)
@sfx
def kenet(): s=1.6; t=T(s); x=bant(gur(s),500,3500)*zar(t,.10,.05)*.25; koy(x,vur(190,80,.05,1.2,35)*1.2+tink([620,1180,1930,2870],.07,1.2)*.5+bant(gur(1.2),800,5000)*zar(T(1.2),.0006,.012),.22); yaz('kenet',yanki(x,.9,.2,4000),.85)
@sfx
def lastik(): s=14; yaz('lastik',stereo(*[bant(pembe(s),200,1400)*yav(s,1,.6,1)+bant(gur(s),1500,6000)*.10*yav(s,2,.4,1)+alc(kahve(s),120)*.4 for _ in(0,1)]),.55,True)
@sfx
def egzoz_o(): x=alc(motor_(25,12),420)*1.2; s=12; yaz('egzoz_o',yanki(stereo(x+bant(pembe(s),90,500)*.16*am(len(x),25,.6),np.roll(x,300)+bant(pembe(s),90,500)*.16),1.2,.3,900)[:len(x)],.75,True)
@sfx
def peti(): # katalizör: tutma, parçalama
    s=12; x=np.zeros((int(s*FS),2)); 
    for i in range(150): koy(x,(tink([rng.choice([1174,1396,1760,2093])*rng.choice([.5,1,2])],.035,.2)+bant(gur(.2),2000,7000)*zar(T(.2),.0005,.004)*.4)*rng.uniform(.05,.7),rng.uniform(0,s-.3),rng.random())
    yaz('peti',yanki(x,2,.4,5500)[:int(s*FS)],.4,True)
@sfx
def yagmur():
    s=20; x=np.stack([bant(gur(s),900,9000)*.16+bant(pembe(s),300,1500)*.12 for _ in(0,1)],1)
    for i in range(1500): f=rng.uniform(900,5200); d=T(.05); koy(x,(np.sin(2*np.pi*np.cumsum(f*(1+d*5))/FS)*zar(d,.001,.006)+bant(gur(.05),1500,8000)*zar(d,.0004,.003)*.8)*rng.uniform(.05,1)**2*.9,rng.uniform(0,s-.1),rng.random())
    yaz('yagmur',yanki(x,.8,.15,6000)[:int(s*FS)],.6,True)
@sfx
def damla(): s=1; d=T(s); yaz('damla',yanki(np.sin(2*np.pi*np.cumsum(620*(1+d*7))/FS)*zar(d,.002,.035)+bant(gur(s),1500,7000)*zar(d,.0004,.004)*.5,1.8,.4,5000),.55)
@sfx
def gokgur(): s=8; t=T(s); yaz('gokgur',yanki(alc(kahve(s),170)*(zar(t,.5,1.6)+.6*np.exp(-((t-2.8)/.7)**2)+.35*np.exp(-((t-4.4)/.6)**2)),3,.4,500),.75)
@sfx
def gurul(): # borudan akan su
    s=16; x=np.stack([bant(pembe(s),180,1400)*yav(s,3,.3,1)*.5+alc(kahve(s),200)*.3 for _ in(0,1)],1)
    for i in range(420): f=rng.uniform(170,900); d=T(.12); koy(x,np.sin(2*np.pi*np.cumsum(f*(1+d*rng.uniform(2,7)))/FS)*zar(d,.004,.022)*rng.uniform(.05,.8),rng.uniform(0,s-.2),rng.random())
    yaz('gurul',yanki(x,1.1,.35,2600)[:int(s*FS)],.6,True)
@sfx
def yikama(): # makinenin içi
    s=16; t=T(s); L=[]
    for c in(0,1): d=.5+.5*np.sin(2*np.pi*.62*t+c*np.pi*.8); L.append(bant(gur(s),500,6500)*(.10+.55*d**3)+bant(pembe(s),120,600)*.35+sum(np.sin(2*np.pi*f*t)*.10 for f in(49.5,99,148.5)))
    x=stereo(*L); [koy(x,tink([rng.uniform(1700,2600),rng.uniform(3000,4800)],.05,.3)*rng.uniform(.05,.35),rng.uniform(0,s-.4),rng.random()) for _ in range(22)]; yaz('yikama',yanki(x,.7,.25,4200)[:int(s*FS)],.6,True)
@sfx
def kes(): s=.9; x=np.zeros(int(s*FS)); koy(x,bant(gur(.2),2500,9000)*zar(T(.2),.001,.010),0); koy(x,bant(gur(.2),1800,7000)*zar(T(.2),.001,.016)+vur(300,140,.03,.2,40)*.7,.055); yaz('kes',yanki(x,1.4,.35,6000),.5)
@sfx
def kop(): s=1.6; d=T(s); yaz('kop',yanki(np.sin(2*np.pi*np.cumsum(110+260*(1-np.exp(-d*9)))/FS)*zar(d,.02,.11)+vur(90,45,.12,s,9)*.6,2,.4,2200),.6)
@sfx
def girdap(): s=18; yaz('girdap',yanki(stereo(*[alc(kahve(s),240)*yav(s,1.2,.4,1)+bant(pembe(s),250,2200)*yav(s,2.2,.1,1)*.6+sum(bant(pembe(s),f*.9,f*1.1)*yav(s,1.5,0,1)**2 for f in(320,540,910))*.8 for _ in(0,1)]),1.8,.35,3000)[:int(s*FS)],.7,True)
@sfx
def deniz():
    s=34; t=T(s); x=np.zeros((len(t),2))
    for c in(0,1): x[:,c]=alc(kahve(s),200)*.35+bant(pembe(s),250,900)*.10
    for i in range(9):
        o=i*s/9+rng.uniform(-.6,.6); d=7.; k=T(d); e=np.where(k<2.4,(k/2.4)**2.2,np.exp(-(k-2.4)/1.25)); g=rng.uniform(.5,1); p=rng.uniform(.25,.75)
        v=(bant(pembe(d),200,1500)*e*.55+bant(gur(d),1200,7500)*e**1.8*.20)*g; n=int(o*FS); ix=(n+np.arange(len(v)))%len(t); x[ix,0]+=v*np.sqrt(1-p); x[ix,1]+=v*np.sqrt(p)
    yaz('deniz',x,.65,True)
@sfx
def yuzeye(): s=2.6; t=T(s); yaz('yuzeye',yanki(bant(gur(s),400,7000)*zar(t,.03,.35)*.9+vur(140,50,.18,s,9),1.2,.2,6000),.6)
@sfx
def marti():
    s=7; x=np.zeros((int(s*FS),2))
    for o,b,u,p in((.2,1150,.7,.3),(.85,1120,.6,.32),(1.4,1080,.5,.35),(3.6,1260,.35,.75),(4.2,1220,.3,.73),(5.1,1000,.2,.5)): d=.42; k=T(d); f=b*(1+.28*np.sin(np.pi*k/d)**.7-.12*k/d); q=np.cumsum(f)/FS; koy(x,(np.sin(2*np.pi*q)+.5*np.sin(4*np.pi*q)+.3*np.sin(6*np.pi*q))*np.sin(np.pi*k/d)**.8*(1+.25*np.sin(2*np.pi*31*k))*u,o,p)
    yaz('marti',yanki(x,2.4,.45,4000),.3)
@sfx
def musluk(): # bardağa dolan su: geniş bantlı şırıltı, hafif koyulaşan gövde, kabarcıklar (ıslık yok)
    s=7.8; t=T(s); e=np.where(t<6.1,np.minimum(1,t/.12),np.exp(-(t-6.1)/.06)); dal=.7+.3*yav(s,9); x=np.zeros((len(t),2)); k=np.clip(t/6.1,0,1)
    for c in(0,1): a=bant(pembe(s),250,900); b=bant(pembe(s),500,1700); h=bant(gur(s),1800,6000); x[:,c]=(a*(1-k)*.8+b*(.25+.55*k)*.8+h*.10)*e*dal
    for i in range(330): o=rng.uniform(0,6.0); f=rng.uniform(260,700)*(1+.5*o/6); d=T(.09); koy(x,np.sin(2*np.pi*np.cumsum(f*(1+d*rng.uniform(1,5)))/FS)*zar(d,.003,.016)*rng.uniform(.05,.6),o,rng.uniform(.3,.7))
    for o,g in((6.45,1),(6.95,.55)): koy(x,np.sin(2*np.pi*np.cumsum(820*(1+T(.1)*5))/FS)*zar(T(.1),.002,.020)*.8*g,o)
    yaz('musluk',yanki(x,.5,.12,5000),.55)
@sfx
def gicirti(): # zorlanan dişli
    s=1.5; t=T(s); n=sg.sawtooth(2*np.pi*np.cumsum(118+22*np.sin(2*np.pi*5*t))/FS)*(.5+.5*(alc(gur(s),70)*9>0)); x=sum(bant(n+gur(s)*.25,f*.93,f*1.07)*a for f,a in((640,1),(1130,.8),(1870,.6),(2700,.35)))*np.sin(np.pi*np.minimum(t/1.1,1))**.7; koy(x,vur(170,80,.05,.4,30)*1.5,1.02); yaz('gicirti',yanki(x,.6,.2,3500),.5)
def ad_islak(no,f0,par,su):
    s=.75; t=T(s); x=vur(f0,f0*.5,.045,s,40)*.8+bant(gur(s),*par)*zar(t,.004,.032)*.5
    for i in range(22): k=T(.02); koy(x,bant(gur(.02),1200,5500)*zar(k,.0006,.004)*rng.uniform(.05,.35),rng.uniform(0,.16))
    if su: koy(x,bant(gur(.3),900,5000)*zar(T(.3),.012,.05)*su+bant(pembe(.3),300,1200)*zar(T(.3),.01,.06)*su*.6,.015)
    yaz(f'adim_dis{no}',yanki(x,1.0,.2,3200),.5)
for _n,_a in {1:(102,(260,2200),.25),2:(94,(220,1800),.5),3:(110,(300,2600),.15),4:(98,(240,2000),.38)}.items(): U[f'adim_dis{_n}']=(lambda n=_n,a=_a: ad_islak(n,*a))
@sfx
def bardak_koy(): yaz('bardak_koy',yanki(tink([1320,2780,4400],.07,.9)*.5+vur(210,110,.03,.9,40)*1.1+bant(gur(.9),500,3000)*zar(T(.9),.001,.010),.5,.12,4000),.5)
@sfx
def tel_koy(): yaz('tel_koy',yanki(vur(240,130,.025,.6,50)+bant(gur(.6),700,4200)*zar(T(.6),.0008,.009)*.9,.5,.12,3800),.5)
@sfx
def dokun(): yaz('dokun',yanki(vur(330,170,.016,.4,60)*.9+bant(gur(.4),500,2600)*zar(T(.4),.001,.007)*.5,.4,.1,3500),.35)
@sfx
def yutkun(): s=1.1; x=np.zeros(int(s*FS)); d=T(.3); koy(x,np.sin(2*np.pi*np.cumsum(150+210*(d/.3)**2)/FS)*np.sin(np.pi*d/.3)**2*.8+bant(gur(.3),200,1200)*np.sin(np.pi*d/.3)**4*.5,.1); koy(x,vur(260,110,.04,.4,22)*.8,.42); yaz('yutkun',yanki(alc(x,1300),.5,.15,1200),.6)
@sfx
def gece(): # açık pencereden uzak gece
    s=28; x=np.stack([alc(kahve(s),230)*.35*yav(s,.3,.5,1)+bant(pembe(s),150,700)*.05 for _ in(0,1)],1); t=T(s)
    for f,p in((4150,.2),(4420,.8)): q=np.sin(2*np.pi*f*t)*np.clip(np.sin(2*np.pi*28*t),0,1)*(np.sin(2*np.pi*(.9+.1*p)*t+p*5)>.1)*.018*yav(s,.3,.2,1); x[:,0]+=q*(1-p); x[:,1]+=q*p
    yaz('gece',x,.35,True)
@sfx
def kar(): # uyku karı: çok yumuşak taneler
    s=20; x=np.zeros((int(s*FS),2)); no=[587.3,698.5,880,1046.5,1174.7,1396.9,1760]
    for i in range(240): d=1.2; k=T(d); koy(x,np.sin(2*np.pi*rng.choice(no)*rng.choice([1,2])*k)*zar(k,.06,.28)*rng.uniform(.03,.4),rng.uniform(0,s-1.3),rng.random())
    x+=np.stack([bant(pembe(s),300,2500)*.05*yav(s,.3) for _ in(0,1)],1); yaz('kar',yanki(x,4,.6,4200)[:int(s*FS)],.35,True)
@sfx
def sonus(): # mahallenin sönüşü
    s=3.2; t=T(s); f=1-.45*(t/s); yaz('sonus',yanki(sum(np.sin(2*np.pi*np.cumsum(h*f)/FS)*a for h,a in((100,1),(200,.6),(300,.35),(400,.2)))*np.exp(-t*1.5)*np.minimum(1,t/.06)+vur(80,36,.3,s,5)*.6,3,.45,2200),.6)
if __name__=='__main__':
    for k in(sys.argv[1:] or U): U[k](); print(k,end=' ',flush=True)
