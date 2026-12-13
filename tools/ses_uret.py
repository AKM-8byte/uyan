# Anlatım üretimi: python ses_uret.py [id ...]  (boşsa eksik olan hepsi). Büyük dil katmanı 4 bit: 4 GB karta sığar.
import sys,json,os,time,random,torch,soundfile as sf, bitsandbytes as bnb
from voxcpm import VoxCPM
K=os.path.dirname(os.path.abspath(__file__))+'/..'; M=json.load(open(K+'/tools/metin.json',encoding='utf8')); D=K+'/_is/ses/ham'; os.makedirs(D,exist_ok=True)
a=sys.argv[1:]; ek=''
if a and a[0].startswith('+'): ek=a.pop(0)[1:]
ids=a or [k for k in M if not os.path.exists(f'{D}/{k}.wav')]
_c=torch.cuda.is_available; torch.cuda.is_available=lambda:False
m=VoxCPM.from_pretrained("openbmb/VoxCPM2",load_denoiser=False,optimize=False); torch.cuda.is_available=_c; t=m.tts_model
def q(mod):
    for n,c in list(mod.named_children()):
        if isinstance(c,torch.nn.Linear):
            y=bnb.nn.Linear4bit(c.in_features,c.out_features,bias=c.bias is not None,compute_dtype=torch.bfloat16,quant_type='nf4'); y.weight=bnb.nn.Params4bit(c.weight.data.float(),requires_grad=False,quant_type='nf4')
            if c.bias is not None: y.bias=torch.nn.Parameter(c.bias.data.to(torch.bfloat16),requires_grad=False)
            setattr(mod,n,y)
        else: q(c)
q(t.base_lm); t.to('cuda')
for n,c in t.named_children():
    if n not in('audio_vae','base_lm'): c.to(torch.bfloat16)
t.device='cuda'; 
if hasattr(t,'config') and hasattr(t.config,'device'): t.config.device='cuda'
L=640
t.base_lm.setup_cache(1,L,'cuda',torch.bfloat16); t.residual_lm.setup_cache(1,L,'cuda',torch.bfloat16)
torch.cuda.empty_cache(); print('hazır',round(torch.cuda.memory_allocated()/1e9,2),'GB',[str(x.device) for x in list(t.parameters())[:2]],flush=True)
STIL=["(soft deep calm voice, close, unhurried, quiet, thoughtful)","(soft deep calm voice, close, unhurried, quiet, thoughtful)","(calm native Turkish male narrator, deep, quiet, unhurried, clear diction)","(Türkçe, sakin, kalın, yakın, acelesiz erkek sesi, tane tane)"]
NV=int(os.environ.get('SECENEK','0')); YAZ=json.load(open(K+'/tools/okunus.json',encoding='utf8')) if os.path.exists(K+'/tools/okunus.json') else {}
if NV: os.makedirs(K+'/_is/ses/sec',exist_ok=True)
for k in ids:
    for v in range(max(1,NV)):
        c=f'{K}/_is/ses/sec/{k}_{v}.wav' if NV else f'{D}/{k}{ek}.wav'
        if NV and os.path.exists(c): continue
        torch.cuda.empty_cache(); z=time.time(); torch.manual_seed(random.randrange(1<<30)); s=M[k]; y=YAZ.get(k,[s]); s=y[v%len(y)]
        w=m.generate(text=STIL[v%4 if NV else 0]+s,reference_wav_path=K+'/_is/ses/vox_1.wav',cfg_value=2.0 if v<2 else 2.3,inference_timesteps=10 if v<2 else 14)
        sf.write(c,w,t.sample_rate); print(k,v,round(len(w)/t.sample_rate,2),'sn',round(time.time()-z),'s',flush=True)
