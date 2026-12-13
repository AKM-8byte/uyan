# Replikleri numaralı parçalar hâlinde birleştir (dinleme denetimi): python dinle.py klasör [id...]
import json,subprocess,os,sys
B=os.path.dirname(os.path.abspath(__file__)).replace('\\','/')+'/../'; D=B+'_is/'+sys.argv[1]+'/'; os.makedirs(D,exist_ok=True); M=json.load(open(B+'tools/metin.json',encoding='utf8')); ks=sys.argv[2:] or list(M)
subprocess.run(['ffmpeg','-y','-loglevel','error','-f','lavfi','-i','anullsrc=r=48000:cl=mono','-t','1.2','-b:a','128k',D+'sus.mp3'],check=True)
for n in range(0,len(ks),19):
    g=ks[n:n+19]; i=n//19; open(D+f'l{i}.txt','w',encoding='utf8').write(''.join(f"file '{B}assets/voice/{k}.mp3'\nfile '{D}sus.mp3'\n" for k in g)); open(D+f'metin{i}.txt','w',encoding='utf8').write('\n'.join(f'{j+1}. [{k}] {M[k]}' for j,k in enumerate(g)))
    subprocess.run(['ffmpeg','-y','-loglevel','error','-f','concat','-safe','0','-i',D+f'l{i}.txt','-b:a','96k',D+f'parca{i}.mp3'],check=True)
