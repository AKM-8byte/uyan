# Bölüm 2-7 müzikleri. Tek motif: "o mesele" = La-Fa-Mi (bitmeyen cümle); telefonda bir nota eklenir: Re.
import json,os,sys; from calgi import *
PL=json.load(open(os.path.dirname(os.path.abspath(__file__))+'/../_is/plan.json',encoding='utf8'))
def basla(ilk,son): B=PL[ilk]['bas']; p=Parca(PL[son]['bas']+PL[son]['sure']-B+1.2); return p,lambda s,t=0:PL[s]['bas']-B+t
S=str.split
def arpej(p,ad,no,t0,t1,h,v=.22,v2=None,pan=.3,h2=None):
    t=t0; i=0; h2=h2 or h; v2=v2 or v
    while t<t1: k=(t-t0)/(t1-t0); p.cal(ad,no[i%len(no)],t,v+(v2-v)*k,-pan+2*pan*(i%2)); t+=h+(h2-h)*k; i+=1
def akor(p,alt,ust,t,s,v=.45,gir=1.2,cik=1.6): 
    p.yay('cello',S(alt),t,s,v,gir,cik); 
    if ust: p.yay('viyola',S(ust),t+.05,s,v*.62,gir*1.15,cik,-.15)
def motif(p,t,v=.5,ad='piyano',ar=1.25,okt=0,son=False):
    for i,n in enumerate(('A3','F4','E4')+(('D4',) if son else ())): p.cal(ad,nota(n)+12*okt,t+i*ar+(.25 if i==3 else 0),v*(1+.1*i),0,.75)
def b2():
    p,z=basla('uyandi','surtunme'); u=z('uyandi')
    p.yay('keman',S('A5'),u+.4,8,.10,2,3,.2); akor(p,'D3 A3','F4 A4',u+5,6,.30,2.5,2.5); akor(p,'A#2 F3','D4 A4',u+10.5,5,.32,1.6,2); akor(p,'F2 C3','A3 C4 F4',u+15,5.5,.34,1.6,2.4)
    for t,n in((6.4,'A4'),(7.6,'D5'),(9.4,'C5'),(11,'F5'),(12.6,'E5'),(14.6,'C5'),(16.2,'A4')): p.cal('piyano',n,u+t,.42,.1,.65)
    p.cal('piyano','A3',u+18.6,.45,0,.8); p.cal('piyano','F4',u+20.2,.45,0,.8)
    k=z('kas'); arpej(p,'piz',S('D2 A2 D3 F3 D3 A2'),k+10.4,k+19.6,.46,.30,.52,.2,.30); p.yay('tremC',S('D3 A3'),k+9,11,.16,3,2); p.yay('bas',['D2'],k+1,9,.28,3,3); arpej(p,'arp',S('D4 F4 A4 D5 A4 F4'),k+11.5,k+20,.46,.14,.26,.4,.30); p.yay('cello',S('D2 A2 F3'),k+18.4,4.6,.5,1.5,1.4); p.yay('keman',S('F5 A5'),k+18.6,4.4,.20,1.6,1.6)
    q=z('kalkis'); akor(p,'D3 A3','F4',q+1,8,.28,2.5,2.5); p.cal('piyano','D4',q+2.2,.4); p.cal('piyano','A4',q+4.8,.4); p.cal('piyano','F4',q+7.4,.38)
    for i,(a,b) in enumerate((('A#1 F2 D3','D4 F4'),('C2 G2 E3','E4 G4'),('D2 A2 F3','F4 A4'),('F2 C3 A3','A4 C5'))): akor(p,a,b,q+10+i*2,2.8,.40+.05*i,.6,1.1)
    p.yay('keman',S('C5 F5'),q+15,4.6,.26,1.6,1.6); p.yay('keman',S('E6'),q+18.2,7,.10,1.5,3,.3); p.yay('bas',['E1'],q+18.6,6,.30,1.5,2.5)
    d=z('damar'); p.yay('bas',['D2'],d+.5,9,.34,2.5,2); p.yay('cello',S('D3 F3'),d+3,7,.30,2.5,2)
    h=z('kalp'); p.yay('cello',S('D2 A2'),h+1,9,.34,2,2.5); p.yay('viyola',S('F3 A3 D4'),h+7,8,.26,2.5,2.5); p.yay('cello',S('A#1 F2 D3'),h+9.5,6.5,.40,2,1.6)
    for i,(a,b,c) in enumerate((('D2 A2 F3','A3 D4 F4','A5'),('C2 G2 E3','G3 C4 E4','G5'),('A#1 F2 D3','F3 A#3 D4','F5'),('F2 C3 A3','A3 C4 F4','C6'))): akor(p,a,b,h+16+i*3.8,4.4,.46,1,1.5); p.yay('solo',[c],h+16.2+i*3.8,4.2,.17,1.1,1.5,.15)
    for t,n in((18.4,'A4'),(20.2,'F4'),(22.4,'E4'),(24.6,'G4'),(27,'A4'),(28.8,'C5')): p.cal('piyano',n,h+t,.45,.1,.7)
    a=z('ayakta'); akor(p,'F2 C3 A3','C4 F4',a+.8,6.5,.30,1.6,2); p.cal('piyano','C5',a+1.6,.42); p.cal('piyano','A4',a+3.2,.40); p.cal('piyano','F4',a+5,.36)
    c=z('kulak'); arpej(p,'cam',S('D6 A5 F6 E6 A6 C6 D6 F6'),c+.5,c+10.5,.52,.10,.13,.6); p.yay('keman',S('A5 E6'),c,11,.10,2.5,2.5,.2); p.yay('viyola',S('D4 A4'),c+1,10,.24,2.5,2.5); arpej(p,'arp',S('D4 A4 E5 F5'),c+3,c+10.5,1.04,.26,.26,.4)
    s=z('adim'); 
    for i in range(22): p.cal('piz',S('D2 A2 D2 A2 A#1 F2 A#1 F2 F2 C3 F2 C3 C2 G2 C2 G2')[i%16],s+.6+i*.98,.50)
    for i,(x,y) in enumerate((('D3 F3','A4'),('A#2 D3','F4'),('F3 A3','C5'),('C3 E3','E4'),('D3 F3','A4'))): p.yay('cello',S(x),s+.6+i*3.92,4.4,.34,.9,1.4); p.cal('piyano',y,s+1.6+i*3.92,.44); p.cal('piyano',nota(y)+(3 if i!=3 else 3),s+3.2+i*3.92,.36)
    p.yay('keman',S('F5 A5'),z('surtunme')+2.5,9,.18,3,2.5); p.bitir('b2',.72)
def b3():
    p,z=basla('mutfak','inis'); m=z('mutfak')
    arpej(p,'piz',S('F3 A3 C4 A3 F3 C4 A3 C4'),m+.8,m+9,.36,.24,.26,.3); p.cal('klar','C5',m+1.6,.20,-.1,.5,1.4); p.cal('klar','A4',m+3.2,.20,-.1,.5,1.2); p.cal('klar','D5',m+4.7,.20,-.1,.5,1.8); p.cal('klar','C5',m+6.8,.18,-.1,.5,1.6)
    akor(p,'F2 C3 A3','C4 F4 A4',m+10.9,4.6,.50,1.3,1.6); p.yay('keman',S('C5 F5 A5'),m+11.1,5,.34,1.5,1.8); arpej(p,'arp',S('F4 A4 C5 F5 A5 C6'),m+11.2,m+16.8,.24,.34,.20,.4); akor(p,'C3 G3 E4','G4 C5',m+14.6,4.4,.40,1.2,1.8)
    c=z('cam'); p.yay('keman',S('E5 A5'),c,15,.15,2.5,3,.2); p.yay('viyola',S('A3 E4'),c+.5,7.5,.26,2,2); p.yay('viyola',S('G3 D4'),c+7.6,7.6,.26,2,2); 
    for t,n in((1.4,'A5'),(2.6,'E5'),(4.6,'C6'),(6.6,'B5'),(8.4,'G5'),(10,'D6'),(11.6,'B5'),(13.4,'E6')): p.cal('cam',n,c+t,.14,.2,.9); p.cal('arp',nota(n)-12,c+t+.02,.34,-.2)
    y=z('yukselis'); 
    for i,(a,b,d) in enumerate((('A2 E3 C4','E4 A4','C5 E5'),('F2 C3 A3','F4 A4','C5 F5'),('C2 G2 E3','G4 C5','E5 G5'),('G2 D3 B3','G4 B4','D5 G5'))): akor(p,a,b,y+i*2.2,2.9,.44+.06*i,.8,1.2); p.yay('keman',S(d),y+.1+i*2.2,2.9,.24+.05*i,.8,1.2)
    p.yay('keman',S('E6'),y+9,14.5,.12,3,3,.3); p.yay('bas',['A1'],y+9.5,14,.26,3,3); 
    for t,n in((11.2,'A4'),(13,'E5'),(18.6,'C5'),(20.4,'B4'),(22,'E5')): p.cal('piyano',n,y+t,.42,.1,.85)
    g=z('gunes'); p.yay('tremC',S('A2 E3'),g-1.5,13,.26,4,1.5); 
    for i,(a,b,d) in enumerate((('A1 A2 E3','C4 E4','A4 E5'),('F1 F2 C3','C4 F4','A4 F5'),('D2 A2 F3','D4 A4','D5 A5'),('E2 B2 G#3','E4 B4','E5 B5'))): akor(p,a,b,g+i*2.9,3.8,.50+.08*i,1,1.4); p.yay('keman',S(d),g+i*2.9+.1,3.8,.30+.06*i,1.1,1.4)
    p.yay('tremK',S('E6'),g+7,5.6,.20,3,.8)
    k=z('cekirdek'); p.yay('bas',['A1'],k,24,.36,2.5,3); p.yay('tremC',S('A2 E3'),k+.3,5.9,.22,1.6,.4); akor(p,'A2 E3 C#4','A4 C#5 E5',k+6.1,5.6,.62,.10,2.6); p.yay('keman',S('E5 A5 C#6'),k+6.1,6,.40,.12,3); p.cal('cam','A6',k+6.1,.2,0,.9); arpej(p,'arp',S('A5 E5 C#5 A4 E4'),k+6.2,k+7.8,.16,.45,.2)
    arpej(p,'piz',S('A2 C3 E3 B2 D3 A2 F3 E3'),k+12,k+20.5,.23,.26,.34,.5); arpej(p,'arp',S('E5 C5 F5 B4 D5 A4 G5'),k+12.1,k+20.5,.31,.16,.22,.6); akor(p,'F2 C3 A3','C4 F4',k+19.6,4.8,.50,1.6,1); p.yay('tremK',S('C6 F6'),k+19,5,.16,3.6,.6)
    d=z('donus'); akor(p,'C2 G2 E3','G4 C5 E5',d,7.4,.50,.5,2); p.yay('keman',S('G5 C6'),d,7.5,.26,.6,2); arpej(p,'arp',S('C6 G5 E5 C5 G4 E4'),d+.4,d+6.8,.26,.32,.18,.4)
    s=z('sacilma'); 
    for i,(a,b,n) in enumerate((('F2 C3 A3','C4 F4 A4','A5'),('C2 G2 E3','C4 E4 G4','G5'),('D2 A2 F3','D4 F4 A4','F5'),('A#1 F2 D3','D4 F4 A#4','D6'),('F2 C3 A3','C4 F4 A4','C6'))): akor(p,a,b,s+i*4.2,5,.40,1.2,1.8); p.cal('flut',n,s+.8+i*4.2,.22,.15,.65,3.4,1.2)
    arpej(p,'arp',S('F4 C5 A4 F5 C5 A5'),s+.4,z('inis')+7,.35,.20,.14,.45); p.bitir('b3',.78)
def b4():
    p,z=basla('sokak','gecit'); s=z('sokak')
    bs=S('D2 A2 D3 A2 F2 C3 F3 C3 C2 G2 C3 G2 A#1 F2 A#2 F2'); arpej(p,'piz',bs,s+1.2,s+15,.5875,.46,.40,.15)
    for i,(a,n) in enumerate((('F4 A4','C5'),('A4 C5','F5'),('G4 C5','E5'),('F4 A#4','D5'),('F4 A4','A5'))): p.yay('viyola',S(a),s+1.2+i*2.35*1.0,2.7,.20,.6,1); p.cal('piyano2',n,s+2.4+i*2.35,.26)
    p.yay('tremC',S('D3'),s+11,8,.16,4,1.5); p.yay('bas',['D2'],s+14,12,.26,3,4); p.yay('keman',S('A5'),s+19.5,12,.10,3,4,.3); p.yay('cello',S('D3 A3'),s+24,9,.30,3,3); motif(p,s+27.4,.42,ar=1.1); p.cal('piyano','C4',s+32.6,.36,0,.8)
    arpej(p,'piz',bs,s+35.4,s+50,.5875,.40,.34,.15); p.yay('cello',S('D3 F3'),s+36,5,.28,1.5,1.6); p.yay('cello',S('A#2 D3'),s+41,4,.30,1,1); p.yay('tremK',S('D5 A5'),s+43.6,3.8,.20,1.5,1.6); p.yay('viyola',S('F4 A4'),s+47,6,.26,1.5,2); arpej(p,'arp',S('A4 F4 D4 C4 A3'),s+45.5,s+49,.28,.28,.12); p.yay('keman',S('E6'),s+51,6,.10,2,2)
    l=z('led'); p.yay('bas',['A1'],l+.5,23,.26,3,3); p.yay('klar',['E4'],l+2,5,.16,2,2); 
    arpej(p,'cam',S('E6 C6 A5 E6 B5 G5 A5 C6'),l+5,l+15,.41,.10,.12,.6); arpej(p,'arp',S('E5 C5 A4 E4 B4 G4'),l+5.2,l+15,.82,.28,.28,.4)
    for i,(a,b) in enumerate((('A2 E3','C4 E4'),('G2 D3','B3 D4'),('F2 C3','A3 C4'))): akor(p,a,b,l+5+i*3.4,4,.30,1.2,1.5)
    akor(p,'C3 G3 E4','G4 C5',l+17.6,6.6,.42,.12,2); p.yay('keman',S('E5 G5 C6'),l+17.6,6.4,.24,.2,2); arpej(p,'cam',S('C6 E6 G6 C7'),l+17.8,l+23,.41,.12,.10,.6)
    g=z('gecit'); arpej(p,'piz',S('F2 C3 F3 C3 C2 G2 C3 G2 D2 A2 D3 A2 A#1 F2 A#2 F2'),g+1.9,g+15.2,.5875,.46,.36,.15)
    for i,(a,n) in enumerate((('A3 C4 F4','C5'),('G3 C4 E4','G4'),('A3 D4 F4','A4'),('F3 A#3 D4','F4'),('A3 C4 F4','C5'))): p.yay('viyola',S(a),g+1.9+i*2.35,2.8,.26,.5,1); p.cal('klar',n,g+2.5+i*2.35,.18,-.1,.5,1.7)
    p.yay('cello',S('F2 C3'),g+13.6,4.4,.3,1,1.6); p.bitir('b4',.66)
def b5():
    p,z=basla('kaput','duman'); k=z('kaput'); p.yay('tremC',S('D2 A2'),k+.5,9.5,.22,3,1); arpej(p,'piz',S('D2 D2 F2 D2 A2 G2'),k+4.5,k+9.4,.29,.36,.5,.1,.20)
    m=z('motor'); ost=S('D3 A3 D4 A3 F3 A3 D4 A3'); arpej(p,'piz',ost,m,m+7.6,.185,.40,.34,.3); p.yay('cello',S('D2 A2'),m,8,.5,.3,1.2); p.yay('tremK',S('A4 D5'),m+1,7,.20,2,1)
    p.yay('bas',['D2'],m+9,11,.32,2,1.2); p.yay('viyola',S('A3 D4'),m+10.4,5,.26,2.5,1.4); p.yay('viyola',S('A#3 D4 F4'),m+15.8,4.7,.34,3,.25); p.yay('tremK',S('E5 A#5'),m+16.4,4.1,.22,3.4,.12)
    akor(p,'D2 A2 F3','A3 D4 F4',m+20.5,7.4,.82,.02,3); p.yay('keman',S('D5 F5 A5'),m+20.5,7.2,.50,.03,3.2); p.yay('bas',['D1'],m+20.5,7,.6,.02,3); p.cal('cam','D6',m+20.5,.2,0,.9)
    for t,n in((24.2,'A4'),(26,'F4'),(28,'E4')): p.cal('piyano',n,m+t,.5,0,.75)
    arpej(p,'piz',ost,m+33.6,m+44,.40,.22,.40,.3,.17); arpej(p,'arp',S('D4 F4 A4 D5'),m+34,m+44,.80,.2,.3,.4,.34); p.yay('cello',S('D2 A2 F3'),m+37,5.5,.44,2.5,1.5); p.yay('keman',S('D5 A5'),m+38,5,.24,2.5,2)
    akor(p,'A#1 F2 D3','F4 A#4',m+42.4,5,.34,1.6,2); akor(p,'F2 C3 A3','C4 F4',m+47,4.8,.32,1.4,1.6); p.cal('piyano','D4',m+42.2,.5,0,.75); p.cal('piyano','F4',m+44,.5,0,.75); p.cal('piyano','C5',m+46,.5,0,.75)
    s=z('sanziman'); arpej(p,'piz',S('D2 A2 F3 A2'),s+.6,s+12,.44,.42,.42,.35); arpej(p,'arp',S('F4 D5 A4 C5 E5'),s+1.2,s+12,.31,.18,.24,.5); p.yay('cello',S('D3 A3'),s+1,6,.28,1.5,1.5); p.yay('cello',S('C3 G3'),s+6.4,5.4,.30,1.2,1.2); p.yay('tremK',S('E5'),s+11.4,3.8,.18,1.5,.3)
    arpej(p,'piz',S('F2 C3 A3 C3 F3 C3'),s+15.1,s+24,.29,.48,.50,.3); arpej(p,'arp',S('F4 C5 A4 F5 C5 A4'),s+15.1,s+24,.29,.30,.32,.4); akor(p,'F2 C3 A3','A4 C5',s+15.1,4.4,.54,.1,1.4); akor(p,'C2 G2 E3','G4 C5',s+19,5,.50,.8,1.4); p.yay('keman',S('F5 A5'),s+15.2,8.4,.26,.6,1.6)
    t=z('tekerlek'); arpej(p,'piz',S('D2 A2 D3 A2 A#1 F2 A#2 F2'),t+.2,t+7,.49,.46,.46,.2); p.cal('piyano','A4',t+1,.44); p.cal('piyano','C5',t+3.2,.40); p.cal('piyano','A4',t+5.2,.42); p.yay('cello',S('D3 F3'),t+.2,7,.32,1,1.6)
    x=z('egzoz'); p.yay('tremC',S('D2 F2'),x,6.4,.30,1.5,2); p.yay('klar',['D4'],x+5.5,5,.18,2,2); arpej(p,'cam',S('D6 F6 C6 A5 E6 G5'),x+6.4,x+15,.38,.10,.12,.7); arpej(p,'piz',S('D3 F3 A3 C4 G3'),x+6.6,x+15,.57,.26,.30,.4); p.yay('viyola',S('D4 F4'),x+6,5.4,.24,2,1.6); p.yay('viyola',S('E4 G4'),x+11,5.6,.28,1.6,1.6); p.yay('tremK',S('G5 C6'),x+13,4.2,.20,3,.4)
    d=z('duman'); 
    for i,(a,b) in enumerate((('C2 G2 E3','G4 C5'),('A1 E2 C3','E4 A4'),('D2 A2 F3','F4 A4'),('A#1 F2 D3','D4 F4'))): akor(p,a,b,d+i*4.9,5.8,.42-.03*i,1.2,2.2)
    for t,n in((1,'G4'),(3.4,'E5'),(5.8,'C5'),(8.2,'A4'),(10.4,'F4'),(12.8,'A4'),(15.2,'D5'),(17.6,'F5')): p.cal('piyano',n,d+t,.42,.1,.75)
    p.yay('solo',['A5'],d+12.6,7,.12,2.4,2.4,.2); p.bitir('b5',.80)
def b6():
    p,z=basla('bulut','gider'); b=z('bulut'); p.yay('keman',S('F5 C6'),b,9,.16,2.5,3); akor(p,'F2 C3','A3 C4',b+.5,7,.30,2.5,2.4); akor(p,'D2 A2','F3 A3 D4',b+7,7.6,.34,2,2.4)
    for t,n in((2,'C6'),(3.4,'A5'),(5.2,'F5'),(7.6,'A5'),(9.2,'D6'),(10.6,'C6'),(11.6,'A5'),(12.4,'F5'),(13,'D5'),(13.5,'A4')): p.cal('cam',n,b+t,.11,.3,.9); p.cal('arp',nota(n)-12,b+t,.30,-.2)
    y=z('yagmur'); p.cal('klar','A4',y+.8,.24,0,.6,2.2); p.cal('klar','F4',y+3,.24,0,.6,1.8); p.cal('klar','E4',y+4.8,.25,0,.6,3); akor(p,'A#1 F2 D3','F3 A#3',y,5.4,.36,1.5,2); akor(p,'A1 E2 C#3','E3 A3',y+5,5.2,.36,1.4,2)
    o=z('borular'); arpej(p,'piz',S('D2 F2 A2 D3 C3 A2'),o,o+6.4,.21,.42,.34,.3); p.yay('cello',S('D2 A2'),o,6.4,.34,.5,1.4)
    a=z('aksam'); akor(p,'F2 C3 A3','C4 F4',a+.6,8.6,.26,1.8,2.4); p.cal('piyano','C5',a+1.4,.40); p.cal('piyano','A4',a+3.4,.40); p.cal('piyano','F4',a+5.4,.36)
    m=z('makine'); arpej(p,'piz',S('D3 A3 F3 A3 D3 A3 E3 A3'),m+.2,m+9.6,.2,.26,.34,.5); p.yay('viyola',S('D4 F4'),m,10,.22,2,1.6); p.yay('flut',['A5'],m+3,5,.10,1.5,2)
    l=z('leke'); p.yay('bas',['D2'],l+.5,8.6,.28,2,2); p.yay('cello',S('D3 G3'),l+.8,8,.28,2,2); arpej(p,'arp',S('D4 G4 A4 D5 G4 C5'),l+5.6,l+11.4,.5,.20,.36,.4,.22)
    for i,(c,d,n) in enumerate((('F2 C3 A3','C4 F4','C6'),('C2 G2 E3','C4 G4','G5'),('D2 A2 F3','D4 A4','A5'))): akor(p,c,d,l+11.2+i*2.7,3.6,.46,.5,1.4); p.cal('flut',n,l+11.4+i*2.7,.22,.1,.6,2.2,.9)
    arpej(p,'arp',S('F4 C5 A4 F5 C5 A5'),l+11.3,l+18.8,.225,.28,.2,.4)
    n=z('enzim'); arpej(p,'piz',S('A3 C4 E3 G3 B3 D3'),n+.4,n+10,.31,.30,.30,.5); p.yay('viyola',S('A3 E4'),n+.4,5,.24,1.2,1.4); p.yay('viyola',S('G3 D4'),n+5,5.6,.26,1.2,1.6); [p.cal('cam',q,n+t,.18,0,.8) for t,q in((4.6,'E7'),(6.6,'C7'),(7.2,'D7'))]
    t=z('temiz'); akor(p,'F2 C3 A3','C4 F4 A4',t+.5,7.6,.34,1.6,2.4); [p.cal('piyano',q,t+s,.42,.1,.75) for s,q in((1.6,'A4'),(2.8,'C5'),(4.2,'F5'),(6,'E5'))]; p.yay('keman',S('F5 A5'),t+2,6,.18,2,2)
    g=z('gider'); lam=S('D4 A4 F4 A4'); arpej(p,'arp',lam,g+.8,g+9.4,.40,.28,.30,.35); arpej(p,'arp',S('D4 A4 F4 A4 E4 A4 F4 A4'),g+9.4,g+16,.20,.30,.34,.35); p.yay('cello',S('D2 A2'),g+1,8.6,.36,2,1.4); p.yay('cello',S('A#1 F2 D3'),g+9.4,7,.46,1,1.4); p.yay('keman',S('F5'),g+9.6,7,.16,2,1.6)
    # türbülans: aynı motif farklı hızlarda üst üste
    for (h,o,v,pn) in((.31,0,.24,-.6),(.23,0,.20,.6),(.43,-12,.28,-.2),(.17,0,.06,.3),(.53,-12,.26,.1)):
        q=g+16+h*3; i=0
        while q<g+22.6: p.cal('arp' if h>.2 else 'cam',nota(S('A4 F4 E4 A4 F4 E4 D#4 F4')[i%8])+o,q,v*(.5+.5*min(1,(q-g-16)/4)),pn); q+=h*(1+p.rng.uniform(-.06,.06)); i+=1
    p.yay('tremC',S('D3 F3 G#3'),g+16.4,6.4,.34,3,.4); p.yay("tremK",S("E4 A#4 D5"),g+18,4.8,.24,3,.3); p.yay('bas',['D2'],g+16,6.8,.4,1.5,.4)
    motif(p,g+28.2,.46,ar=1.3); akor(p,'D2 A2 F3','A3 D4',g+29.4,4.4,.36,1.4,1.8); akor(p,'A#1 F2 D3','F4 A#4',g+32.6,3.4,.44,1.2,.8); p.yay('keman',S('D5 F5 A#5'),g+32.6,3.4,.26,1.6,.7); p.bitir('b6',.74)
def b7():
    p,z=basla('deniz','son'); d=z('deniz'); p.yay('bas',['D2'],d+.4,7,.26,2,3); p.yay('keman',S('A5'),d+1,6,.08,2.5,2.5,.2); akor(p,'F2 C3 A3','C4 F4 A4',d+6.4,7,.36,.5,4); p.yay('keman',S('C5 F5 C6'),d+6.4,7,.22,.6,4.4)
    for t,n in((12,'C5'),(17,'A4'),(22.4,'F4'),(27,'G4')): p.cal('piyano',n,d+t,.34,.1,.9)
    p.yay('cello',S('F2 C3'),d+14,15,.14,5,5)
    for i,(a,b,c) in enumerate((('D2 A2 F3','A3 D4','F4 A4'),('A#1 F2 D3','A#3 D4','F4 A#4'),('F2 C3 A3','C4 F4','A4 C5'),('C2 G2 E3','C4 G4','G4 E5'),('D2 A2 F3','D4 A4','A4 F5'))): akor(p,a,b,d+30+i*4.1,5,.30+.06*i,1.5,2); p.yay('keman',S(c),d+30.2+i*4.1,4.9,.14+.05*i,1.6,2)
    motif(p,d+44.6,.5,ar=1.3)
    b=z('bardak'); akor(p,'A#1 F2 D3','F3 A#3 D4',b+.4,6,.26,2,2.6); akor(p,'F2 C3 A3','A3 C4',b+6,6.6,.28,2,2.6); p.cal('piyano','D5',b+5.6,.36,.1,.8); p.cal('piyano','C5',b+8.8,.36,.1,.8); p.cal('piyano','A4',b+11.2,.34,.1,.8)
    t=z('telefon'); p.yay('cello',S('D3'),t+4,9,.22,3,3); motif(p,t+6.4,.50,ar=1.35); p.yay('keman',S('E5'),t+9,5,.10,2.5,1.6); p.cal('piyano','D4',t+12.45,.62,0,.85); p.yay('cello',S('D2 A2 F3'),t+12.5,6.5,.34,.8,3); p.yay('viyola',S('A3 D4'),t+12.6,6,.24,1.2,3); p.cal('piyano','A4',t+16.6,.34,.1,.85); p.cal('piyano','F4',t+19.4,.32,.1,.85)
    s=z('su'); arpej(p,'arp',S('D4 F4 A4 D5 F5 A5 D5 A4'),s,s+14,.46,.15,.24,.45); akor(p,'D2 A2 F3','A3 D4',s+.4,4.6,.34,1,1.4); akor(p,'A#1 F2 D3','A#3 F4',s+4.8,4.6,.40,1,1.4); akor(p,'C2 G2 E3','C4 G4',s+9.2,5.4,.48,1,1.2); p.yay('keman',S('E5 G5 C6'),s+9.6,5,.30,1.8,1)
    # uyku: ninni; mahalleler söndükçe çalgılar çekilir
    u=z('uyku'); L=(('D2 A2 F3','A3 D4 F4','F5 A5'),('A#1 F2 D3','A#3 D4 F4','F5 A#5'),('F2 C3 A3','A3 C4 F4','F5 C6'),('C2 G2 E3','G3 C4 E4','E5 G5'))
    for i in range(9):
        a,b_,c=L[i%4]; q=u+i*4.4; v=.46-.026*i; p.yay('cello',S(a),q,5.2,v,1.1,1.8)
        if q<u+27: p.yay('viyola',S(b_),q+.05,5.2,v*.6,1.2,1.8,-.15)
        if q<u+21.5: p.yay('keman',S(c),q+.1,5.2,v*.48,1.3,1.9,.15)
        ar=[S(b_)[0],S(b_)[2],S(b_)[1],S(b_)[2]]
        if q<u+16.6: [p.cal('arp',nota(ar[j%4])+(12 if j%8>3 else 0),q+j*.55,.26-.012*i,-.35+.7*(j%2)) for j in range(8)]
    for t_,n in((2.6,'A4'),(5.4,'F4'),(7.6,'D5'),(9.8,'C5'),(13,'A4'),(16,'F4'),(18.6,'E4'),(22.4,'G4'),(26,'A4'),(30.4,'F4'),(34.2,'D4')): p.cal('piyano',n,u+t_,.44,.1,.8)
    motif(p,u+41.4,.44,ar=1.9); p.yay('bas',['D2'],u+40,12,.16,4,5); p.cal('piyano','D4',u+53.4,.46,0,.9); p.cal('piyano','A3',u+55.6,.34,0,.9); p.cal('piyano','D3',u+58.2,.34,0,.9); p.yay('cello',S('D2 A2'),u+53.6,7,.18,2,4)
    o=z('son'); p.cal('piyano','A3',o+12.6,.20,0,.95); p.bitir('b7',.72)
if __name__=='__main__':
    for k in(sys.argv[1:] or ['b2','b3','b4','b5','b6','b7']): globals()[k]()
