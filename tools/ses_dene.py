import time,sys,torch,soundfile as sf
from voxcpm import VoxCPM
t=time.time()
m=VoxCPM.from_pretrained("openbmb/VoxCPM2",load_denoiser=False,optimize=False)
print("yuklendi",time.time()-t, torch.cuda.memory_allocated()/1e9 if torch.cuda.is_available() else 'cpu',flush=True)
T="Daha uyanmadım. Ama içeride biri kalktı bile."
for i,d in enumerate(["A young Turkish man in his late twenties, warm low voice, quiet, intimate, slightly tired, thoughtful inner monologue, slow pace, close to the microphone",
 "A thirty year old man, soft deep calm voice, whispering closeness, film narrator, melancholic, unhurried"]):
    t=time.time(); w=m.generate(text=f"({d}){T}",cfg_value=2.0,inference_timesteps=10)
    sf.write(f"_is/ses/vox_{i}.wav",w,m.tts_model.sample_rate); print(i,len(w)/m.tts_model.sample_rate,"sn ses",time.time()-t,flush=True)
