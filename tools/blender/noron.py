# Sinir hücresi modelleri: iskelet -> tüp -> voxel remesh -> yumuşatma, köşe başına yol uzaklığı
import bpy, bmesh, math, random, sys
from mathutils import Vector, kdtree, noise
OUT=sys.argv[sys.argv.index('--')+1]
def temizle():
    bpy.ops.wm.read_factory_settings(use_empty=True)
def iskelet(tohum, kok, erisim, yon_agirlik=None, soma=.95):
    R=random.Random(tohum); dallar=[]
    def dal(p,d,r,uz,yol,der):
        pts=[(p.copy(),r,yol)]; adim=.16; n=int(uz/adim); off=Vector((R.uniform(0,99),R.uniform(0,99),R.uniform(0,99)))
        r0=r; cur=d.normalized()
        for i in range(n):
            w=noise.noise_vector(p*.55+off)*.20+noise.noise_vector(p*1.9+off)*.10
            cur=(cur+w).normalized(); p=p+cur*adim; yol+=adim
            k=i/max(1,n); r=r0*(1-.55*k)+ (r0*.9*math.exp(-i*.35) if der==0 else 0)
            r*=1+.12*noise.noise(p*2.3+off)
            pts.append((p.copy(),max(r,.042),yol))
        dallar.append(pts)
        if der<4 and r0>.035:
            say=2 if R.random()<.85 else 3
            for j in range(say):
                ax=Vector((R.gauss(0,1),R.gauss(0,1),R.gauss(0,1))).normalized(); q=cur.cross(ax).normalized()
                a=R.uniform(.35,.85)*(1 if j%2 else -1); nd=(cur*math.cos(a)+q*math.sin(a)).normalized()
                dal(p,nd,r0*R.uniform(.42,.62),uz*R.uniform(.55,.95),yol,der+1)
            # yan dallar
        if der<2:
            for m in range(R.randint(1,2)):
                s=pts[int(len(pts)*R.uniform(.35,.85))]; ax=Vector((R.gauss(0,1),R.gauss(0,1),R.gauss(0,1))).normalized()
                dal(s[0],(cur*.4+ax).normalized(),s[1]*.5,uz*R.uniform(.4,.7),s[2],der+2)
    for i in range(kok):
        z=1-2*(i+.5)/kok; a=i*2.39996+R.uniform(-.3,.3); s=math.sqrt(1-z*z); d=Vector((math.cos(a)*s,z,math.sin(a)*s))
        if yon_agirlik: d=(d+Vector(yon_agirlik)*R.uniform(0,.5)).normalized()
        dal(d*soma*.55,d,R.uniform(.26,.38),erisim*R.uniform(.26,.36),0,0)
    return dallar
def kur(ad,tohum,kok,erisim,voxel,hedefler,soma=.95):
    temizle(); dallar=iskelet(tohum,kok,erisim,soma=soma); bm=bmesh.new()
    bmesh.ops.create_icosphere(bm,subdivisions=4,radius=soma)
    for v in bm.verts:
        p=v.co.normalized(); v.co=p*soma*(1+.22*noise.noise(p*1.3+Vector((tohum,0,0)))+.06*noise.noise(p*4))
        v.co.y*=1.18
    for pts in dallar:
        onceki=None; up=Vector((.3,1,.2))
        for i,(p,r,y) in enumerate(pts):
            t=((pts[min(i+1,len(pts)-1)][0]-pts[max(i-1,0)][0])).normalized(); u=t.cross(up)
            if u.length<.05: u=t.cross(Vector((1,0,0)))
            u.normalize(); w=t.cross(u); halka=[bm.verts.new(p+(u*math.cos(a*math.pi/4)+w*math.sin(a*math.pi/4))*r) for a in range(8)]
            if onceki:
                for a in range(8): bm.faces.new((onceki[a],onceki[(a+1)%8],halka[(a+1)%8],halka[a]))
            else: bm.faces.new(halka[::-1])
            onceki=halka
        bm.faces.new(onceki)
    me=bpy.data.meshes.new(ad); bm.to_mesh(me); bm.free(); ob=bpy.data.objects.new(ad,me); bpy.context.collection.objects.link(ob); bpy.context.view_layer.objects.active=ob; ob.select_set(True)
    bpy.ops.mesh.customdata_custom_splitnormals_clear() if False else None
    m=ob.modifiers.new('r','REMESH'); m.mode='VOXEL'; m.voxel_size=voxel; s=ob.modifiers.new('s','SMOOTH'); s.iterations=6; s.factor=.5
    dg=bpy.context.evaluated_depsgraph_get(); taban=bpy.data.meshes.new_from_object(ob.evaluated_get(dg)); print(ad,'taban',len(taban.polygons))
    bb=bmesh.new(); bb.from_mesh(taban); gez=set(); en=[]
    for v in bb.verts:
        if v in gez: continue
        yig=[v]; gez.add(v); ada=[v]
        while yig:
            x=yig.pop()
            for e in x.link_edges:
                w=e.other_vert(x)
                if w not in gez: gez.add(w); yig.append(w); ada.append(w)
        en.append(ada)
    en.sort(key=len); [bmesh.ops.delete(bb,geom=a,context='VERTS') for a in en[:-1]]; bb.to_mesh(taban); bb.free()
    hep=[(p,y) for pts in dallar for p,r,y in pts]+[(Vector((0,0,0)),0)]; kd=kdtree.KDTree(len(hep)); [kd.insert(p,i) for i,(p,y) in enumerate(hep)]; kd.balance()
    bpy.data.objects.remove(ob); cikan=[]
    for k,h in enumerate(hedefler):
        me2=taban.copy(); o=bpy.data.objects.new(f'{ad}_{k}',me2); bpy.context.collection.objects.link(o); bpy.context.view_layer.objects.active=o
        d=o.modifiers.new('d','DECIMATE'); d.ratio=min(1,h/(len(me2.polygons)*2)); dg=bpy.context.evaluated_depsgraph_get(); me3=bpy.data.meshes.new_from_object(o.evaluated_get(dg)); o.modifiers.clear(); o.data=me3
        at=me3.attributes.new('_YOL','FLOAT','POINT')
        for i,v in enumerate(me3.vertices): at.data[i].value=0 if v.co.length<soma*.9 else hep[kd.find(v.co)[1]][1]
        for p in me3.polygons: p.use_smooth=True
        print(o.name,len(me3.polygons)); cikan.append(o)
    bpy.ops.object.select_all(action='DESELECT'); [o.select_set(True) for o in cikan]
    bpy.ops.export_scene.gltf(filepath=f'{OUT}/{ad}.glb',use_selection=True,export_attributes=True,export_materials='NONE',export_texcoords=False,export_yup=False)
kur('noron_a',3,7,9,.034,[110000,26000,9000])
kur('noron_b',11,6,12,.036,[26000,9000])
kur('noron_c',27,8,10,.036,[26000,9000])
kur('noron_d',42,5,15,.036,[26000,9000],soma=.8)
