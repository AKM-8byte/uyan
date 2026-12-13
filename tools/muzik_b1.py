import json,os; from calgi import *
P=json.load(open(os.path.dirname(os.path.abspath(__file__))+'/../_is/plan.json',encoding='utf8')); z=lambda s,t:P[s]['bas']+t
B=P['orman']['bas']; son=P['molekul']['bas']+P['molekul']['sure']; p=Parca(son-B+1); r=p.rng
# karanlık: tek re
p.yay('bas',['D2'],9.5,16,.34,4,4); p.yay('cello',['D3','A3'],13.5,12,.30,4,3); p.yay('keman',['A5'],17,9,.10,4,3,.3)
# sinyal koşusu: arp ve pizzicato, giderek sıklaşan
t=23.6; dz=['D3','A3','D4','F4','A4','D5','C5','A4','F4','D4','A3','F3']; i=0; h=.40
while t<42.5:
    v=.20+.16*min(1,(t-23.6)/10); p.cal('arp',dz[i%12] if t<32 else {'D3':'A#2','A3':'F3','D4':'A#3','F4':'D4','A4':'F4','D5':'A#4','C5':'A4','F3':'D3'}.get(dz[i%12],dz[i%12]),t,v,-.3+.6*(i%2)); 
    if i%6==0: p.cal('piz','D2' if t<32 else 'A#2',t,.42)
    t+=h; i+=1; h=max(.21,h*.992)
p.yay('cello',['D3','A3','D4'],23.4,9.5,.42,2,2); p.yay('viyola',['F4','A4'],25,8,.30,2,2); p.yay('cello',['A#2','F3','D4'],32.4,10.5,.50,1.5,3); p.yay('keman',['F4','A#4','D5'],33,10,.34,2.5,3.5)
p.yay('tremK',['D5','F5'],39,6.5,.16,3,2.5)
# sinaps: boşluk, yavaşlık
s=P['sinaps']['bas']; p.yay('bas',['D2'],s-1,13,.30,3,4); p.yay('keman',['E5','A5'],s+3,11,.11,4,4,.2); 
for dt,n in((1.2,'A4'),(6.5,'F4'),(9.6,'E4'),(12.6,'D5')): p.cal('piyano',n,s+dt,.50,.1,.7)
for j in range(46): q=s+13.4+j*.21+r.uniform(0,.12); p.cal('cam',r.choice(['D6','F6','A6','C7','E6']),q,.05+.06*r.random(),r.uniform(-.7,.7),.8)
p.yay('cello',['A#2','F3'],s+13,9,.36,2.5,2.5); p.yay('viyola',['D4','A4'],s+13.5,9,.26,2.5,2.5)
p.yay('cello',['F2','C3','A3'],s+22.6,6,.42,1.2,2); p.yay('keman',['C5','F5'],s+22.8,7,.24,1.2,2.5); p.yay('cello',['C3','G3','E4'],s+28.2,6.5,.50,1.5,2); p.yay('keman',['G4','E5','G5'],s+28.2,6.5,.30,2,2)
# ağ: genişleme
a=P['ag']['bas']
for k,(c1,c2) in enumerate(((['D2','D3','A3'],['F4','A4','D5']),(['A#1','A#2','F3'],['F4','A#4','D5']),(['F2','C3','A3'],['F4','A4','C5']),(['C2','G2','E3'],['G4','C5','E5']))): p.yay('cello',c1,a+k*4.1,4.8,.62,1,1.6); p.yay('keman',c2,a+k*4.1+.1,4.8,.42,1.2,1.6); p.yay('viyola',c2[:2],a+k*4.1,4.8,.28,1,1.5,-.2)
for k,n in enumerate(['A4','F5','E5','D5','A4','C5','E5','G5']): p.cal('piyano2',n,a+1.2+k*2.05,.42,0,.6)
# şehir
c=P['sehir']['bas']; p.yay('bas',['D2'],c+.5,11,.40,3,3); p.yay('tremC',['D3','A3'],c+1.5,9,.16,3,3)
for dt,n,m in((1.8,'D4','A4'),(8.3,'F4','C5'),(11.2,'A4','E5')): p.cal('arp',n,c+dt,.45,-.2); p.cal('arp',m,c+dt+.22,.40,.2); p.cal('cam','A6',c+dt+.1,.09,.3,.8)
ak=[(['D2','D3','A3'],['F4','A4']),(['A#1','A#2','F3'],['D4','F4']),(['F2','F3','C4'],['A4','C5']),(['C2','G3','E4'],['G4','C5'])]
for k in range(5): l,u=ak[k%4]; t0=c+12+k*4.2; p.yay('cello',l,t0,4.9,.50,1,1.5); p.yay('viyola',u,t0,4.9,.34,1.2,1.5); 
for k in range(5):
    u=[['D4','F4','A4','D5'],['D4','F4','A#4','D5'],['C4','F4','A4','C5'],['C4','E4','G4','C5'],['D4','F4','A4','F5']][k]
    for j in range(14): p.cal('arp',u[[0,1,2,3,2,1][j%6]],c+12+k*4.2+j*.3,.20+.03*k,-.3+.6*(j%2))
p.yay('keman',['A5'],c+22,11,.16,4,3,.2); p.yay('cello',['F2','C3'],c+22,10,.30,2,4)
# o mesele: bitmeyen cümle
m=c+33.6; p.yay('bas',['A1'],m-1,10,.20,3,4)
for dt,n,v in((0,'A3',.55),(1.25,'F4',.62),(2.5,'E4',.70)): p.cal('piyano',n,m+dt,v,0,.75)
for dt,n,v in((5.4,'A3',.5),(6.65,'F4',.55),(7.9,'E4',.62)): p.cal('piyano',n,m+dt,v,0,.8)
# göz
g=P['goz']['bas']; p.yay('tremC',['D3','F3'],g-1.5,8.5,.22,2,2); p.yay('tremK',['A4'],g,7,.12,2,2)
for j in range(22): p.cal('piz',['D2','D2','F2','A2'][j%4],g+.2+j*.29,.22)
p.yay('bas',['D2'],g+6.5,8,.34,2,3); p.yay('keman',['D5','A5'],g+10.4,6.5,.20,4,1.6); p.yay('cello',['A#2','F3','D4'],g+12.6,5.5,.44,2,2)
for k,(l,u) in enumerate((('F2 C3 A3'.split(),['C5','F5']),('C3 G3 E4'.split(),['C5','E5']),('D2 A3 F4'.split(),['A4','D5']),('A#1 F3 D4'.split(),['D5','F5']))): p.yay('cello',l,g+17.6+k*3.8,4.6,.44,1,1.5); p.yay('keman',u,g+17.8+k*3.8,4.4,.22,1.3,1.5)
for k,n in enumerate(['C5','A4','F4','G4','E5','C5','A4','F4','D5','F5']): p.cal('piyano',n,g+18+k*1.45,.48,.1,.65)
# ağ tabaka ve molekül
q=P['retina']['bas']; p.yay('cello',['D2','A2'],q,9.5,.40,1.5,2); p.yay('viyola',['F4','A4'],q+1,8,.24,2,2); 
for j in range(26): p.cal('arp',['D4','A4','F4','D5','A4','F5'][j%6],q+.8+j*.31,.17,-.4+.8*(j%2))
o=P['molekul']['bas']; p.yay('keman',['A5'],o,7,.12,2,.6); p.yay('bas',['A1'],o+.5,6.6,.28,2,.4)
for dt,n in((1.2,'E5'),(3.1,'C5'),(5.2,'A4')): p.cal('piyano',n,o+dt,.4,0,.8)
v=o+7.1; p.cal('piyano2','D3',v,.6); p.cal('piyano2','A4',v+.02,.5); p.cal('cam','D7',v,.16,0,.9); p.cal('arp','D5',v+.1,.4); p.cal('arp','A5',v+.28,.4); p.cal('arp','F5',v+.5,.4)
p.yay('cello',['D2','A2','F3'],v+.2,5,.5,.8,1); p.yay('cello',['A#1','F3','D4'],v+4,4.2,.6,1,.25); p.yay('keman',['A4','D5','F5'],v+.6,4.4,.36,1.4,1); p.yay('keman',['A#4','D5','F5','A5'],v+4,4.2,.55,1.6,.2); p.yay('tremK',['D6'],v+3,5.2,.20,4,.15)
p.bitir('b1',.8)
