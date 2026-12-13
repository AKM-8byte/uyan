# Seçenekleri Neon'a dinletip seçtirir: python sec.py klasör id...  (kasa dışında çalışır, yalnız replik metni gider)
import json,subprocess,os,sys,glob,re,concurrent.futures as cf
B=os.path.dirname(os.path.abspath(__file__)).replace('\\','/')+'/../'; D=B+'_is/'+sys.argv[1]+'/'; os.makedirs(D,exist_ok=True); M=json.load(open(B+'tools/metin.json',encoding='utf8')); Y=json.load(open(B+'tools/okunus.json',encoding='utf8')); ks=sys.argv[2:]
F=lambda *a:subprocess.run(['ffmpeg','-y','-loglevel','error',*a],check=True); F('-f','lavfi','-i','anullsrc=r=48000:cl=mono','-t','1.0',D+'sus.wav'); F('-i',B+'_is/ses/ham/b2_02.wav','-ar','48000','-ac','1',D+'ornek.wav')
def grup(n):
    g=ks[n*4:n*4+4]; L=[D+'ornek.wav',D+'sus.wav']; T=['0. ÖRNEK SES (beğendiğimiz konuşmacı ve ton)']; i=1
    for k in g:
        for p in sorted(glob.glob(B+f'_is/ses/sec/{k}_*.wav')):
            v=int(p[-5]); y=Y.get(k,[M[k]]); w=D+f'{k}_{v}.wav'; F('-i',p,'-af','loudnorm=I=-18','-ar','48000','-ac','1',w); L+=[w,D+'sus.wav']; T.append(f'{i}. [{k}/{v}] {y[v%len(y)]}'); i+=1
    open(D+f'l{n}.txt','w',encoding='utf8').write(''.join(f"file '{x}'\n" for x in L)); open(D+f'metin{n}.txt','w',encoding='utf8').write('\n'.join(T)); F('-f','concat','-safe','0','-i',D+f'l{n}.txt','-b:a','96k',D+f'parca{n}.mp3')
    r=subprocess.run(f'agy -p "@parca{n}.mp3 @metin{n}.txt Sesteki kayıtlar metindeki numara sırasıyla, aralarında 1 saniye sessizlik var. Her kaydı dikkatle dinle ve duyduğunu olduğu gibi yaz; doğru Türkçe telaffuz, temiz bitiş, robotik olmama ve 0 numaralı örneğe benzeyen sakin ton için 10 üzerinden puanla. Kimliği [id/no] olarak yaz. Biçim, her kayıt tek satır: id/no | puan | duyduğun | kusur. En sonda her id için bir satır: SEÇ id/no" --model gemini-4-neon-high',shell=True,cwd=D,capture_output=True,stdin=subprocess.DEVNULL,timeout=400); t=r.stdout.decode('utf8','replace'); open(D+f'cevap{n}.txt','w',encoding='utf8').write(t); return t
with cf.ThreadPoolExecutor(4) as e:
    for t in e.map(grup,range((len(ks)+3)//4)): sys.stdout.buffer.write((t+'\n').encode('utf8'))
