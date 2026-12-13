# Işık pişirme: blender -b -P pisir.py -- ayar.json
# ayar: {girdi, cikti, ad, gruplar:[{ad, boy, nesneler:[..]|"*"}], haric:[..], gunes:{yon:[x,y,z] (three uzayı, güneşe doğru), guc, renk, yaricap}, gok:{renk,guc}|{hdri}, alanlar:[{yer,boy,bak,guc,renk}], noktalar:[{yer,guc,renk,r}], ornek, gizle:[..], mercek:[{ad,yer,hedef,fov,gen,yuk}]}
import bpy,json,sys,os,math,time,numpy as np
from mathutils import Vector
A=json.load(open(sys.argv[sys.argv.index('--')+1],encoding='utf8')); T=lambda v:Vector((v[0],-v[2],v[1]))
bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath=A['girdi']); S=bpy.context.scene
S.render.engine='CYCLES'; p=bpy.context.preferences.addons['cycles'].preferences; p.compute_device_type='OPTIX'; p.get_devices(); [setattr(d,'use',d.type!='CPU') for d in p.devices]; S.cycles.device='GPU'; S.cycles.samples=A.get('ornek',256); S.cycles.use_denoising=False; S.cycles.max_bounces=10; S.cycles.diffuse_bounces=8; S.cycles.sample_clamp_indirect=6; S.cycles.caustics_reflective=False; S.cycles.caustics_refractive=False
w=bpy.data.worlds.new('w'); S.world=w; w.use_nodes=True; n=w.node_tree.nodes; bg=n.get('Background') or n.new('ShaderNodeBackground'); g=A['gok']
if 'hdri' in g: e=n.new('ShaderNodeTexEnvironment'); e.image=bpy.data.images.load(g['hdri']); w.node_tree.links.new(e.outputs[0],bg.inputs[0])
else: bg.inputs[0].default_value=(*g['renk'],1)
bg.inputs[1].default_value=g['guc']
if 'gunes' in A:
    l=bpy.data.lights.new('gunes','SUN'); l.energy=A['gunes']['guc']; l.color=A['gunes']['renk']; l.angle=A['gunes'].get('yaricap',.012); o=bpy.data.objects.new('gunes',l); S.collection.objects.link(o); o.rotation_euler=T(A['gunes']['yon']).to_track_quat('Z','Y').to_euler()
for i,a in enumerate(A.get('alanlar',[])): l=bpy.data.lights.new('a','AREA'); l.energy=a['guc']; l.color=a['renk']; l.shape='RECTANGLE'; l.size,l.size_y=a['boy']; o=bpy.data.objects.new('alan',l); S.collection.objects.link(o); o.location=T(a['yer']); o.rotation_euler=(T(a['yer'])-T(a['bak'])).to_track_quat('Z','Y').to_euler(); l.cycles.is_portal=a.get('portal',False)
for a in A.get('noktalar',[]): l=bpy.data.lights.new('n','POINT'); l.energy=a['guc']; l.color=a['renk']; l.shadow_soft_size=a.get('r',.05); o=bpy.data.objects.new('nokta',l); S.collection.objects.link(o); o.location=T(a['yer'])
M=[o for o in S.objects if o.type=='MESH']
for o in M:
    if o.name in A.get('gizle',[]) or any(o.name.startswith(x[:-1]) for x in A.get('gizle',[]) if x.endswith('*')): o.hide_render=True
# saydam/cam gölge düşürmesin
for m in bpy.data.materials:
    if any(k in m.name.lower() for k in A.get('cam',['glass','cam','water'])) or (m.node_tree and any(x.type=='BSDF_PRINCIPLED' and x.inputs['Alpha'].default_value<.99 and not x.inputs['Alpha'].is_linked for x in m.node_tree.nodes)):
        for o in M:
            if m.name in [s.material.name for s in o.material_slots if s.material]: o.visible_shadow=False if len(o.material_slots)==1 else o.visible_shadow
# dış engeller: kapı altı, duvar aralarından ışık sızmasın. [x0,y0,z0,x1,y1,z1] kutular (three uzayı)
for i,k in enumerate(A.get('engel',[])):
    bpy.ops.mesh.primitive_cube_add(size=1,location=T([(k[j]+k[j+3])/2 for j in range(3)])); o=bpy.context.object; o.name=f'ENGEL{i}'; o.scale=(abs(k[3]-k[0]),abs(k[5]-k[2]),abs(k[4]-k[1])); m=bpy.data.materials.new('siyah'); m.use_nodes=True; m.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value=(0,0,0,1); o.data.materials.append(m)
def eslesir(ad,l): return any(ad==x or (x.endswith('*') and ad.startswith(x[:-1])) for x in l)
hr=A.get('haric',[]); kalan=[o for o in M if not eslesir(o.name,hr) and not o.hide_render]; bilgi={'gruplar':{}}; os.makedirs(os.path.dirname(A['cikti']),exist_ok=True)
for m in A.get('mercek',[]): # fotoğraf al
    if A.get('yalniz_pisir'): break
    c=bpy.data.cameras.new('c'); c.angle_x=2*math.atan(math.tan(math.radians(m['fov'])/2)*m['gen']/m['yuk']); o=bpy.data.objects.new('c',c); S.collection.objects.link(o); o.location=T(m['yer']); o.rotation_euler=(T(m['yer'])-T(m['hedef'])).to_track_quat('Z','Y').to_euler()
    if 'up' in m:
        z=(T(m['yer'])-T(m['hedef'])).normalized(); x=T(m['up']).cross(z).normalized(); y=z.cross(x); from mathutils import Matrix; o.rotation_euler=Matrix((x,y,z)).transposed().to_euler()
    S.camera=o; S.render.resolution_x=m['gen']; S.render.resolution_y=m['yuk']; S.render.image_settings.file_format='JPEG'; S.render.image_settings.quality=92; S.render.filepath=m['ad']; S.cycles.use_denoising=True; S.view_settings.view_transform='AgX'; S.view_settings.exposure=m.get('poz',0); s0=S.cycles.samples; S.cycles.samples=m.get('ornek',160); bpy.ops.render.render(write_still=True); S.cycles.samples=s0; S.cycles.use_denoising=False; print('FOTO',m['ad'],flush=True)
if A.get('yalniz_foto'): sys.exit()
def durum(k): # k=1 asıl, k=2 ikinci ışık durumu
    d=A.get('durum2'); 
    if not d: return
    bg.inputs[1].default_value=A['gok']['guc'] if k==1 else d['gok']['guc']
    if 'renk' in d.get('gok',{}): bg.inputs[0].default_value=(*((A['gok'] if k==1 else d['gok'])['renk']),1)
    for o in S.objects:
        if o.name=='gunes': g=A['gunes'] if k==1 else d.get('gunes',{**A['gunes'],'guc':0}); o.data.energy=g['guc']; o.data.color=g['renk']; o.rotation_euler=T(g['yon']).to_track_quat('Z','Y').to_euler()
        if o.name.startswith('D2_'): o.hide_render=(k==1)
        if o.name.startswith(('alan','nokta')) : o.hide_render=(k==2 and not A.get('lamba_iki',False))
if 'durum2' in A:
    for i,a in enumerate(A['durum2'].get('noktalar',[])): l=bpy.data.lights.new('n','POINT'); l.energy=a['guc']; l.color=a['renk']; l.shadow_soft_size=a.get('r',.05); o=bpy.data.objects.new(f'D2_{i}',l); S.collection.objects.link(o); o.location=T(a['yer'])
    durum(1)
# kumaş ve kıvrımlı yüzeyler: ışık köşelere (dikişsiz)
KO=[o for o in kalan if eslesir(o.name,A.get('kose',[]))]; kalan=[o for o in kalan if o not in KO]
if KO:
  if 1:
    import bmesh
    z=time.time(); bpy.ops.object.select_all(action='DESELECT'); S.render.bake.target='VERTEX_COLORS'; s0=S.cycles.samples; S.cycles.samples=A.get('kose_ornek',512)
    for o in KO:
        if o.data.users>1: o.data=o.data.copy()
        L=A.get('kose_boy',.06); bm=bmesh.new(); bm.from_mesh(o.data); sc=max(o.matrix_world.to_scale())
        for _ in range(6):
            e=[e for e in bm.edges if e.calc_length()*sc>L]
            if not e or len(bm.verts)>A.get('kose_ust',160000): break
            bmesh.ops.subdivide_edges(bm,edges=e,cuts=1,use_grid_fill=len(bm.verts)<200000)
        bmesh.ops.triangulate(bm,faces=bm.faces); bm.to_mesh(o.data); bm.free()
        c=o.data.color_attributes.new('PIS','FLOAT_COLOR','POINT'); o.data.color_attributes.active_color=c; o.select_set(True)
    bpy.context.view_layer.objects.active=KO[0]
  for dr in ((1,2) if 'durum2' in A else (1,)):
    durum(dr); bpy.ops.object.bake(type='DIFFUSE',pass_filter={'DIRECT','INDIRECT'},use_clear=True)
    for o in KO:
        n=len(o.data.vertices); a=np.empty(n*4,'f4'); o.data.color_attributes['PIS'].data.foreach_get('color',a); a=a.reshape(n,4)[:,:3].copy(); ed=np.empty(len(o.data.edges)*2,'i4'); o.data.edges.foreach_get('vertices',ed); ed=ed.reshape(-1,2); co=np.empty(n*3,'f4'); o.data.vertices.foreach_get('co',co)
        for _ in range(3): # hafif komşu yumuşatma
            t=a*1.5; w=np.full(n,1.5,'f4'); np.add.at(t,ed[:,0],a[ed[:,1]]); np.add.at(t,ed[:,1],a[ed[:,0]]); np.add.at(w,ed[:,0],1); np.add.at(w,ed[:,1],1); a=t/w[:,None]
        v=o.data.attributes.new('_ISIK' if dr==1 else '_ISIKB','FLOAT_VECTOR','POINT'); v.data.foreach_set('vector',a.astype('f4').ravel()); o['isik']='kose'; print('  köşe',o.name,n,round(float(a.mean()),3),flush=True)
  if 1:
    durum(1)
    for o in KO: o.data.color_attributes.remove(o.data.color_attributes['PIS'])
    S.render.bake.target='IMAGE_TEXTURES'; S.cycles.samples=s0; bilgi['kose']=[o.name for o in KO]; print('bitti köşe',round(time.time()-z),'sn',flush=True)
for G in A['gruplar']:
    obs=[o for o in kalan if G['nesneler']=='*' or eslesir(o.name,G['nesneler'])]; kalan=[o for o in kalan if o not in obs]
    if not obs: continue
    z=time.time(); bpy.ops.object.select_all(action='DESELECT')
    for o in obs:
        if o.data.users>1: o.data=o.data.copy()
        while len(o.data.uv_layers)<1: o.data.uv_layers.new(name='UVMap')
        u=o.data.uv_layers.new(name='isik'); o.data.uv_layers.active=u; o.select_set(True)
    bpy.context.view_layer.objects.active=obs[0]; bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=math.radians(66),island_margin=0,area_weight=0,correct_aspect=True,scale_to_bounds=False); bpy.ops.uv.select_all(action='SELECT'); bpy.ops.uv.average_islands_scale(); bpy.ops.uv.pack_islands(rotate=True,margin=G.get('pay',1.6)/G['boy'],margin_method='FRACTION',shape_method='AABB'); bpy.ops.object.mode_set(mode='OBJECT')
    im=bpy.data.images.new('isik_'+G['ad'],G['boy'],G['boy'],float_buffer=True,alpha=False); mats={s.material for o in obs for s in o.material_slots if s.material}
    for o in obs:
        if not o.material_slots: m=bpy.data.materials.new('bos'); m.use_nodes=True; o.data.materials.append(m); mats.add(m)
    for m in mats: m.use_nodes=True; t=m.node_tree.nodes.new('ShaderNodeTexImage'); t.image=im; t.name='PISIR'; m.node_tree.nodes.active=t; t.select=True
    S.render.bake.use_pass_direct=True; S.render.bake.use_pass_indirect=True; S.render.bake.use_pass_color=False; S.render.bake.margin=6; print('pişiyor',G['ad'],len(obs),flush=True)
    bpy.ops.object.bake(type='DIFFUSE',pass_filter={'DIRECT','INDIRECT'},margin=6,use_clear=True)
    def kaydet(ek):
        px=np.empty(G['boy']**2*4,'f4'); im.pixels.foreach_get(px); px=px.reshape(G['boy'],G['boy'],4)[:,:,:3]; np.save(A['cikti'].replace('.glb',f"_{G['ad']}{ek}.npy"),px.astype('f2')); return px
    px=kaydet('')
    if 'durum2' in A: durum(2); bpy.ops.object.bake(type='DIFFUSE',pass_filter={'DIRECT','INDIRECT'},margin=6,use_clear=True); kaydet('-2'); durum(1)
    bilgi['gruplar'][G['ad']]=[o.name for o in obs]; print('bitti',G['ad'],round(time.time()-z),'sn ort',px.mean(),'ust',np.percentile(px,99.5),flush=True)
    for m in mats: m.node_tree.nodes.remove(m.node_tree.nodes['PISIR'])
    for o in obs: o['isik']=G['ad']; o.data.uv_layers.active=o.data.uv_layers[0]; o.data.uv_layers[0].active_render=True
for o in list(S.objects):
    if o.type in('LIGHT','CAMERA') or o.name.startswith('ENGEL'): bpy.data.objects.remove(o)
for o in M:
    o.hide_render=False
bpy.ops.export_scene.gltf(filepath=A['cikti'],export_extras=True,export_attributes=True,export_image_format='WEBP',export_image_quality=88,export_apply=False,export_animations=True); json.dump(bilgi,open(A['cikti'].replace('.glb','.json'),'w')); print('YAZILDI',A['cikti'])
