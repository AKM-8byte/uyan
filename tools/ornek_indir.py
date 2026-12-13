import json,os,re,pathlib,urllib.parse,urllib.request,concurrent.futures as cf
K=str(pathlib.Path(__file__).resolve().parents[1]/'_is/ornek')+'/'; t=[x['path'] for x in json.load(open(K+'agac.json'))['tree'] if x['path'].endswith('.wav')]
al=[p for p in t if (p.startswith('Keys/Upright Nr1') and ('_pp_' in p or '_mf_' in p) and 'RR1' in p) or (p.startswith('Keys/Upright Nr1/UR1_C1_mf_RR2')) or (p.startswith('Strings/Cello Section/susvib') and '_v1' in p) or (p.startswith('Strings/Viola Section/susvib') and '_v1' in p) or (p.startswith('Strings/Violin Section/susVib') and '_v1' in p) or (p.startswith('Strings/Solo Contrabass/SusNV') and '_v1' in p) or (p.startswith('Strings/Cello Section/trem') and '_v1' in p) or (p.startswith('Strings/Violin Section/Trem') and '_v1' in p) or p.startswith('Strings/Harp') or p.startswith('Percussion/Glock') or (p.startswith('Strings/Cello Section/pizzT') and '_v1_RR1' in p) or (p.startswith('Woodwinds/Flute/susNV') and '_v1' in p) or (p.startswith('Strings/Solo Violin/Arco') and '_p' in p) or (p.startswith('Woodwinds/Clarinet/susLong') and '_v1' in p) or p.startswith('Percussion/Timpani/Rolls') or ('BDrum' in p and 'rr1' in p)]
def f(p):
    o=K+p.replace('/','__'); 
    if os.path.exists(o): return 0
    urllib.request.urlretrieve('https://raw.githubusercontent.com/sgossner/VSCO-2-CE/master/'+urllib.parse.quote(p),o); return os.path.getsize(o)
with cf.ThreadPoolExecutor(8) as e: s=sum(e.map(f,al))
print(len(al),round(s/1e6),'MB')
