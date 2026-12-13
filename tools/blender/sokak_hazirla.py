# Sokak seti: sadeleştir, örnekleri gerçekleştir, malzeme kümelerine göre birleştir -> _is/pisir/sokak_h.glb
import bpy,sys,collections
G,C=sys.argv[sys.argv.index('--')+1:][:2]; bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath=G)
AZ={'Simit':.07,'Plane tree':.24,'Planter':.26,'Balcony':.40,'Bakery':.25,'Condenser':.24,'Produce':.22,'Alloy wheel':.30,'Pantiles':.40,'Curtains':.5,'Casement':.6,'Warm room':.6,'cat':.34,'Lantern':.5,'Shade0':.5,'Shade1':.5,'Shade2':.5,'Shade3':.5,'Laundry':.6,'Satellite':.6,'Drain':.4}
AYRI=['cat','simit_cart','traffic_light','led_red','led_green','led_yellow','lens_red','lens_green','lens_yellow','shutter','building_home']
S=bpy.context.scene; M=[o for o in S.objects if o.type=='MESH']; yap={}
for o in M:
    if o.data in yap: continue
    k=next((v for a,v in AZ.items() if o.data.name.startswith(a) or o.name.startswith(a)),None); yap[o.data]=1
    if k:
        t=bpy.data.objects.new('t',o.data); S.collection.objects.link(t); d=t.modifiers.new('d','DECIMATE'); d.ratio=k; dg=bpy.context.evaluated_depsgraph_get(); n=bpy.data.meshes.new_from_object(t.evaluated_get(dg)); bpy.data.objects.remove(t); e=o.data
        for p in M:
            if p.data==e: p.data=n
        yap[n]=1
kum=collections.defaultdict(list)
def kume(o):
    n=o.name; 
    if n.split('.')[0] in AYRI: return n.split('.')[0]
    if n.startswith(('Asphalt',)): return 'asfalt'
    if n.startswith(('Road','Crossing','Drain','Leaf')): return 'yol'
    if n.startswith(('Flag','Kerb')): return 'kaldirim'
    if n.startswith('Plane'): return 'agac'
    if n.startswith(('Compact','Alloy','Bicycle')): return 'araba'
    z=-o.matrix_world.translation.y; b=int((z+75)//32); return f'bina{b}'
for o in M: kum[kume(o)].append(o)
for k,l in kum.items():
    bpy.ops.object.select_all(action='DESELECT')
    for o in l:
        mw=o.matrix_world.copy(); o.data=o.data.copy(); o.parent=None; o.matrix_world=mw; o.select_set(True)
    bpy.context.view_layer.objects.active=l[0]
    if k in('cat','simit_cart','traffic_light','shutter') or k.startswith(('led','lens')): 
        if len(l)>1: bpy.ops.object.join()
    else: bpy.ops.object.transform_apply(location=True,rotation=True,scale=True); len(l)>1 and bpy.ops.object.join()
    o=bpy.context.object; o.name=k; print(k,len(l),sum(len(p.vertices)-2 for p in o.data.polygons),flush=True)
for o in list(S.objects):
    if o.type!='MESH': bpy.data.objects.remove(o)
bpy.ops.export_scene.gltf(filepath=C,export_image_format='WEBP',export_image_quality=86,export_extras=True)
