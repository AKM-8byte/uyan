import torch; from voxcpm import VoxCPM
m=VoxCPM.from_pretrained("openbmb/VoxCPM2",load_denoiser=False,optimize=False); t=m.tts_model
import collections
for n,c in t.named_children():
    p=list(c.parameters()); print(n,type(c).__name__,round(sum(x.numel() for x in p)/1e6),'M',{str(x.dtype) for x in p},{str(x.device) for x in p})
