# OIDN ile ışık haritası temizleme: blender -b -P temizle.py -- dosya.npy ...
import bpy,sys,numpy as np,os,tempfile
for f in sys.argv[sys.argv.index('--')+1:]:
    x=np.load(f).astype('f4'); h,w,_=x.shape; M=x.sum(2)>1e-7
    # boş pikselleri komşuyla doldur
    for _ in range(10):
        y=x.copy(); k=M.copy()
        for d,a in((1,0),(-1,0),(1,1),(-1,1)): r=np.roll(x,d,a); m=np.roll(M,d,a)&~k; y[m]=r[m]; k|=m
        x,M=y,k
    bpy.ops.wm.read_factory_settings(use_empty=True); S=bpy.context.scene; S.render.engine='CYCLES'; S.cycles.samples=1; S.cycles.use_denoising=True; S.cycles.denoiser='OPENIMAGEDENOISE'; S.cycles.denoising_input_passes='RGB'; S.cycles.filter_width=.01; S.cycles.pixel_filter_type='BOX'; S.render.resolution_x=w; S.render.resolution_y=h; S.render.film_transparent=False
    im=bpy.data.images.new('i',w,h,float_buffer=True); im.pixels.foreach_set(np.concatenate([x,np.ones((h,w,1),'f4')],2).ravel()); im.update(); 
    bpy.ops.mesh.primitive_plane_add(size=1); o=bpy.context.object; m=bpy.data.materials.new('m'); m.use_nodes=True; n=m.node_tree.nodes; n.clear(); t=n.new('ShaderNodeTexImage'); t.image=im; t.interpolation='Closest'; e=n.new('ShaderNodeEmission'); u=n.new('ShaderNodeOutputMaterial'); m.node_tree.links.new(t.outputs[0],e.inputs[0]); m.node_tree.links.new(e.outputs[0],u.inputs[0]); o.data.materials.append(m)
    c=bpy.data.cameras.new('c'); c.type='ORTHO'; c.ortho_scale=1; k=bpy.data.objects.new('c',c); S.collection.objects.link(k); k.location=(0,0,1); S.camera=k; S.view_settings.view_transform='Raw'; S.render.image_settings.file_format='OPEN_EXR'; S.render.image_settings.color_depth='32'; p=os.path.join(tempfile.gettempdir(),'uyan_oidn.exr'); S.render.filepath=p; bpy.ops.render.render(write_still=True)
    r=bpy.data.images.load(p); r.colorspace_settings.name='Non-Color'; z=np.empty(w*h*4,'f4'); r.pixels.foreach_get(z); z=z.reshape(h,w,4)[:,:,:3]; print('oran',float(z.mean()/x.mean())); np.save(f,np.maximum(z,0).astype('f2')); print('temiz',f,flush=True)
