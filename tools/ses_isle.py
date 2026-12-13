# Ham anlatımı temizle: baş/son sessizliği kırp, düzeyi eşitle, hafif sıkıştır, mp3
import glob,os,subprocess,sys,numpy as np,soundfile as sf,scipy.signal as sg
K=os.path.dirname(os.path.abspath(__file__))+'/../'; os.makedirs(K+'assets/voice',exist_ok=True); ist=sys.argv[1:]
for p in sorted(glob.glob(K+'_is/ses/ham/*.wav')):
    a=os.path.basename(p)[:-4]
    if a.endswith(('_A','_B','_C')) or (ist and a not in ist): continue
    x,fs=sf.read(p); x=x.mean(1) if x.ndim>1 else x; x=sg.resample_poly(x,48000,fs) if fs!=48000 else x; fs=48000; x=sg.sosfilt(sg.butter(2,65,'highpass',fs=fs,output='sos'),x)
    e=np.sqrt(sg.fftconvolve(x**2,np.ones(960)/960,'same').clip(0)); t=e.max()*.018; i=np.where(e>t)[0]; x=x[max(0,i[0]-int(.04*fs)):i[-1]+int(.22*fs)]; e=np.sqrt(sg.fftconvolve(x**2,np.ones(2400)/2400,'same').clip(0)); ko=e>e.max()*.12; x=x/np.sqrt((x[ko]**2).mean())*.13
    z=np.maximum(np.sqrt(sg.fftconvolve(x**2,np.ones(1200)/1200,'same').clip(1e-9)),1e-4); g=np.minimum(1,(.16/z)**.35); x=x*sg.sosfilt(sg.butter(1,25,'lowpass',fs=fs,output='sos'),g); x=np.tanh(x*1.15)/1.15; n=int(.02*fs); x[:n]*=np.linspace(0,1,n); n=int(.16*fs); x[-n:]*=np.linspace(1,0,n)**2
    sf.write(K+'_is/tmps.wav',x,fs); subprocess.run(['ffmpeg','-y','-loglevel','error','-i',K+'_is/tmps.wav','-ac','1','-b:a','128k',K+f'assets/voice/{a}.mp3'],check=True); print(a,round(len(x)/fs,2),end=' | ')
