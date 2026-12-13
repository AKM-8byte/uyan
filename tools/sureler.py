import subprocess,json,glob,os; K=os.path.dirname(os.path.abspath(__file__))+'/../assets/'
d={}
for f in glob.glob(K+'*/*.mp3'): d[f.replace('\\','/').split('assets/')[1]]=round(float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout),3)
json.dump(d,open(K+'sureler.json','w'),indent=0); print(len(d))
