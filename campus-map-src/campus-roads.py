"""Final pass for the aligned campus streets, stone plaza and east walk."""
import bpy
import hashlib
import json
import math
import random
from importlib import import_module
from pathlib import Path

import numpy as np
from mathutils import Matrix, Vector

photo=import_module("refine-photo-details")
qing=import_module("refine-qingyun")
g,up,ground=photo.g,photo.UP,photo.aerial.ground
layout=photo.layout.LAYOUT


def bitmap(name, pixels, normal=False):
    h,w,_=pixels.shape
    im=bpy.data.images.new(name,width=w,height=h,alpha=False)
    if normal:
        im.colorspace_settings.name='Non-Color'
    rgba=np.ones((h,w,4),np.float32)
    rgba[:,:,:3]=np.clip(pixels,0,1)
    im.pixels.foreach_set(rgba.ravel())
    im.pack()
    return im


def materials():
    rng=np.random.default_rng(260615)
    # Periodic, independent coarse patches, fines, mineral chips and pores.
    size=1024
    def field(n):
        a=rng.standard_normal((n,n)).astype('f')
        x=np.arange(size,dtype='f')*n/size
        j=x.astype(int)
        k=(j+1)%n
        t=x-j
        t=t*t*(3-2*t)
        a=a[:,j]*(1-t)+a[:,k]*t
        return a[j,:]*(1-t[:,None])+a[k,:]*t[:,None]
    fines=field(1024)
    aggregate=field(428)
    chip=field(597)
    relief=.55*fines+.58*aggregate+.33*chip
    grain=.045*fines+.04*aggregate+.019*chip+.015*field(48)+.011*field(14)+.009*field(5)
    grain+=np.where(chip>1.25,.103,np.where(chip<-1.27,-.053,0))
    pixels=np.array([.308,.316,.345])+grain[:,:,None]
    tex=bitmap("路面 · 细集料、砂砾与压实色差",pixels)
    material=g.material("qs_asphalt","FFFFFF",.86,uv_size=4.8,image=tex)
    dx=np.roll(relief,1,axis=1)-np.roll(relief,-1,axis=1)
    dy=np.roll(relief,1,axis=0)-np.roll(relief,-1,axis=0)
    p=np.stack([dx,dy,np.full_like(dx,2.6)],axis=2)
    p/=np.linalg.norm(p,axis=2,keepdims=True)
    tree=material.node_tree
    sample=tree.nodes.new('ShaderNodeTexImage')
    sample.image=bitmap("路面 · 碎石法线",.5+.5*p,True)
    normal=tree.nodes.new('ShaderNodeNormalMap')
    normal.inputs['Strength'].default_value=.43
    tree.links.new(sample.outputs['Color'],normal.inputs['Color'])
    tree.links.new(normal.outputs['Normal'],tree.nodes.get("Principled BSDF").inputs['Normal'])
    for key,tint,scale,n,joint in [
        ("qs_curb",(.675,.669,.66),1.1,0,0),("qs_slab",(.732,.72,.711),4.8,6,.103),
        ("qs_band",(.384,.38,.404),2.4,6,.067),("qs_terrace",(.801,.74,.675),3.6,12,.199),
        ("qs_stone",(.753,.744,.718),1.9,0,0),("qs_turf",(.351,.438,.209),4.8,0,0)]:
        m=512
        a,b=np.indices((m,m))
        grain=rng.standard_normal((m,m))*(.033 if key=='qs_stone' else .05)
        if n:
            cell=np.floor(a*n/m).astype(int)
            col=np.floor(b*n/m).astype(int)
            grain+=rng.normal(0,.014,(n,n))[cell,col]
            grain-=joint*((a*n%m<n*1.42)|(b*n%m<n*1.42))
        if key=='qs_turf':
            grain+=.041*field(12)[::2,::2]+.036*field(120)[::2,::2]
        g.material(key,"FFFFFF",.81,uv_size=scale,image=bitmap(key+" · 颗粒",np.asarray(tint)+grain[:,:,None]))
    for name,color in [('qs_gold','F0BF49'),('qs_white','E9E6D9'),('qs_carve','A6A29D'),
                       ('qs_fold','D2D0CA'),('qs_bronze','A28027'),('qs_steel','E5E7E5'),
                       ('qs_flag','983B75'),('qs_border','686971'),('qs_bark','6C6355')]:
        g.material(name,color,.73)


def remove_old():
    replace={
        "校区路网 · 高德底图和航拍对照":None, "双桥与宿舍路口 · 斑马线":None,
        "弘毅文体馆北侧 · 铺装与路口":{"campus_lane","sidewalk","white","yellow"},
        "北门 · 门楼、铺地和路口":{"asphalt","white","yellow"},
        "北门中轴草坪":{"aerial_paver","aerial_lawn"},
        "南门 · 红瓦门楼":{"asphalt","white","yellow"},
        "敏学园 · 天演路街景":{"lab_base"},
        "敏学园② · 西立面":{"campus_marking","lab_marking"},
        "鹿鸣苑 · 楼间斑马线":None,"鹿鸣苑街道 · 路缘、步道与树带":{"warm_curb"},
        "图书馆东侧滨水广场":{"aerial_joint","aerial_lawn"},
    }
    for obj in list(bpy.data.objects):
        if obj.type!='MESH' or not obj.parent or not obj.active_material:continue
        key=obj.active_material.name.split('.')[0]
        if any(obj.parent.name.startswith(prefix) and (mats is None or key in mats) for prefix,mats in replace.items()):
            bpy.data.objects.remove(obj,do_unlink=True)
    # The rectangular legacy track used a 110 m cross section, spanning both
    # the grandstand and the east street. Fit it between those edges, keeping
    # the long axis and elevation. The web walkers use the same correction.
    field=bpy.data.objects.get("弘毅田径场 · 跑道、足球场及灯杆")
    if field and not field.get('qs_fitted'):
        pivot=Matrix.Translation((*g.xy(622,639),0))
        rot=Matrix.Rotation(math.radians(-13),4,'Z')
        squash=pivot@rot@Matrix.Diagonal((.795,1,1,1))@rot.inverted()@pivot.inverted()
        # Blender decomposes object transforms and drops shear. Apply in the
        # actual mesh frame, so the centre stays fixed in the registered plan.
        for obj in [field,*field.children_recursive]:
            if obj.type!='MESH':continue
            if obj.data.users>1:obj.data=obj.data.copy()
            obj.data.transform(obj.matrix_world.inverted()@squash@obj.matrix_world)
            obj.data.update()
        field['qs_fitted']=True



def clear_traffic(network):
    """Relocate old planting groups intersecting the final, unioned surfaces."""
    from mathutils.bvhtree import BVHTree
    from mathutils.kdtree import KDTree
    parts=[p for p in network['parts'] if p['material'] in
           ('qs_asphalt','qs_slab','qs_band','qs_curb') and p['z']>.09]
    triangles=[t for p in parts for t in p['tri']]
    points=[(*ground(v),0) for t in triangles for v in t]
    lanes=BVHTree.FromPolygons(points,[(i,i+1,i+2) for i in range(0,len(points),3)],all_triangles=True)
    sites=KDTree(len(network['planting']))
    for i,p in enumerate(network['planting']):
        sites.insert((*ground(p),0),i)
    sites.balance()

    def components(obj):
        mesh=obj.data
        n=len(mesh.vertices)
        v=np.empty(n*3,dtype='f')
        mesh.vertices.foreach_get('co',v)
        mat=np.array(obj.matrix_world)
        xyz=v.reshape((-1,3))@mat[:3,:3].T+mat[:3,3]
        edges=np.empty(len(mesh.edges)*2,dtype=np.int32)
        mesh.edges.foreach_get('vertices',edges)
        a,b=edges.reshape((-1,2)).T
        parent=np.arange(n)
        while True:
            old=parent.copy()
            np.minimum.at(parent,a,parent[b])
            np.minimum.at(parent,b,parent[a])
            parent=parent[parent]
            if np.array_equal(parent,old):break
        keys,index=np.unique(parent,return_inverse=True)
        index=index.ravel()
        count=np.bincount(index)
        centers=np.array([np.bincount(index,weights=col)/count for col in xyz.T]).T
        bottom=np.full(len(keys),np.inf)
        np.minimum.at(bottom,index,xyz[:,2])
        return xyz,centers,bottom,index

    moves=[]
    for trunk in list(bpy.data.objects):
        if trunk.type!='MESH' or not trunk.parent or not trunk.active_material or trunk.active_material.name!='trunk':continue
        xyz,centers,base,index=components(trunk)
        roots=[]
        for k in np.nonzero(base<.51)[0]:
            pts=xyz[(index==k)&(xyz[:,2]<base[k]+.19)]
            if len(pts):
                point=pts[:,:2].mean(axis=0)
                if all(np.linalg.norm(point-other)>.32 for other in roots):
                    roots.append(point)
        if not roots:continue
        shifts=np.zeros((len(roots),3))
        for j,root in enumerate(roots):
            p=Vector((*root,0))
            if lanes.find_nearest(p,.37)[0] is None:continue
            options=sites.find_n(p,28)
            if not options:continue
            choice=next((hit for hit in options if all((hit[0]-q).length>2.1 for q in moves)),options[0])
            shifts[j]=choice[0]-p
            moves.append(choice[0])
        if not shifts.any():continue
        # Assign a whole branch or canopy island to a root. Do not distort
        # individual triangles, or move nearby railings, lights or buildings.
        for obj in trunk.parent.children_recursive:
            if obj.type!='MESH' or not obj.active_material:continue
            if not obj.active_material.name.startswith(('trunk','leaf','photo_stake','palm_skirt')):continue
            pos,mid,low,group=components(obj)
            nearest=KDTree(len(roots))
            for i,r in enumerate(roots):nearest.insert((*r,0),i)
            nearest.balance()
            offset=np.array([shifts[nearest.find((x,y,0))[1]] for x,y,z in mid])
            if obj==trunk:
                for k in np.nonzero(low<.51)[0]:
                    start=pos[(group==k)&(pos[:,2]<low[k]+.19),:2].mean(axis=0)
                    offset[k]=shifts[nearest.find((*start,0))[1]]
            if not offset.any():continue
            inv=np.array(obj.matrix_world.inverted())
            local=(pos+offset[group])@inv[:3,:3].T+inv[:3,3]
            obj.data.vertices.foreach_set('co',local.astype('f').ravel())
            obj.data.update()
    print('Trees moved off circulation surfaces:',len(moves))

def surface_network(mesh):
    geo=g.Geometry("旗山 · 道路、步道与连续路口")
    cache={}
    def pos(p,z):
        k=tuple(p)
        if k not in cache: cache[k]=tuple(ground(p))
        if part.get('ramp') and z>0:
            d=min(max(x0-p[0],p[0]-x1,y0-p[1],p[1]-y1,0)
                  for x0,y0,x1,y1 in part['ramp'])
            z+=.142*max(0,1-d/4)
        return (*cache[k],z)
    for part in mesh['parts']:
        m,z=part['material'],part['z']
        verts,ind,faces=[],{},[]
        for tri in part['tri']:
            face=[]
            for p in tri:
                k=tuple(p)
                if k not in ind:
                    ind[k]=len(verts)
                    verts.append(pos(p,z))
                face.append(ind[k])
            faces.append(tuple(face))
        geo.add(m,verts,faces)
        for ring in part['sides']:
            base=part['bottom']
            for a,b in zip(ring,ring[1:]):
                geo.quad('qs_border' if m=='qs_asphalt' else m,pos(a,base),pos(b,base),pos(b,z),pos(a,z))
    node=geo.make()
    node['layoutHash']=mesh['layout']
    node['路段数']=len(layout['roads'])


def renew_decks():
    bpy.context.view_layer.update()
    for obj in bpy.data.objects:
        if obj.type!='MESH' or not obj.active_material:continue
        if obj.active_material.name.split('.')[0] not in {'asphalt','campus_lane','bowen_road','teaching_asphalt'}:continue
        mesh=obj.data
        if mesh.users>1:
            mesh=obj.data=mesh.copy()
        mesh.materials[0]=g.materials['qs_asphalt'][0]
        uv=mesh.uv_layers.active or mesh.uv_layers.new(name='Surface UV')
        verts=[obj.matrix_world@v.co for v in mesh.vertices]
        for loop in mesh.loops:
            p=verts[loop.vertex_index]
            uv.data[loop.index].uv=(p.x/4.8,p.y/4.8)


def frame(name,p,q):
    direction=ground(q)-ground(p)
    return photo.Frame(name,ground(p),math.atan2(direction.y,direction.x))


def camera(p,z,q,h,label,fov=59):
    def web(point,height):
        x,y=ground(point)
        return [round(x,3),height,round(-y,3)]
    return dict(position=web(p,z),target=web(q,h),verticalFov=fov,daylight=True,label=label)


def lamps(f,x,y,sign=1,banner=True):
    steel='qs_steel'
    f.line(steel,(x,y,.1),(x,y,5.79),.076,9)
    f.line(steel,(x,y,.14),(x,y,.55),.131,10)
    prev=(x,y,5.79)
    for i in range(1,7):
        theta=i*math.pi/12
        tip=(x,y+sign*.86*(1-math.cos(theta)),5.79+.86*math.sin(theta))
        f.line(steel,prev,tip,.054)
        prev=tip
    f.box(steel,x,y+sign*1.14,6.67,.28,.81,.106)
    f.box('night_lamp',x,y+sign*1.14,6.596,.224,.66,.046)
    if banner:
        for s in (-1,1):
            f.box('qs_flag',x,y+s*.345,3.35,.023,.547,.96)
            for z in (2.86,3.84):
                f.line(steel,(x,y,z),(x,y+s*.651,z),.016)
            for j in range(3):
                f.box('qs_white',x,y+s*.345,3.035+j*.044,.027,.21 if j!=2 else .32,.012)
            for j in range(15):
                a,b=.41888*j,.41888*(j+1)
                f.line('qs_white',(x,y+s*.345+.134*math.cos(a),3.48+.134*math.sin(a)),(x,y+s*.345+.134*math.cos(b),3.48+.134*math.sin(b)),.017)


def east_street(records,attach,font):
    n=layout['nodes']
    f=frame("海国环路 · 敏学园⑤东侧林带与路灯",n['EXM'],n['EXN'])
    length=(ground(n['EXM'])-ground(n['EXN'])).length
    # Frame x points north. Left is the campus, right is the outer tree belt.
    for i,offset in enumerate((-39,-22,-5,9.5,30,49,67,84,102,120)):
        lamps(f,offset,4.85,sign=-1,banner=(i%2==1))
    rng=random.Random(132)
    for row in range(5):
        for i in range(22):
            x=-34+i*6.6+rng.uniform(-1.8,1.8)
            y=-9-row*5.2+rng.uniform(-1.9,1.9)
            if row<2:
                h=rng.uniform(2.9,5.3)
                g.tree_geo(f.geo,*f.pos(x,y,0).xy,h,955+i+row*60)
            else:
                h=rng.uniform(11,17)
                qing.tree(f,x,y,h,3.27,860+i+row*59)
    # Recess in the broken centre line is reserved by compile-roads.py.
    x=length-24*layout['metresPerPixel']
    for sign in (-1,1):
        f.box('qs_gold',x+sign*2.05,0,.130,.11,3.73,.009)
        f.box('qs_gold',x,sign*1.82,.13,4.1,.11,.009)
    node=attach(f,None)
    for side,label in ((.62,'消防通道'),(-.62,'禁止停车')):
        photo.stamp(node,"海国环路 · "+label,label,f.pos(x+side,0,.133),.865,
                    -f.side.to_3d(),f.axis.to_3d(),'qs_gold',font,.002)
    # The flat, tiled roof in front of the south gallery is below floor 3.
    t=frame("敏学园⑤ · 三层外廊下的方砖平台",(1217.7,522.5),(1227.3,472))
    t.box('lab_base',6.5,-.63,2.33,13.6,5.38,4.48)
    t.box('qs_terrace',6.5,-.63,4.625,13.64,5.42,.136)
    for z in (3.86,4.32,4.59):
        t.box('lab_trim',6.5,-.63,z,13.88,5.63,.095)
    for x1 in (-.24,13.24):
        t.box('qs_curb',x1,-.63,4.86,.2,5.38,.48)
    t.box('qs_curb',6.5,-3.24,4.86,13.67,.22,.48)
    attach(t,None)
    records['T11'].update(approachView=camera((1221.85,526.9),9.25,(1229.6,499.6),5.72,'三楼看东侧道路',64),
                          panoramaView=camera((1226.8,522.5),1.81,(1234.1,488.8),.86,'沿海国环路向北',63))
    records['T11']['reference']+=' 三楼机位、方砖平台和东侧路灯标线按现场照片估建。'


def monument(records,attach,kai):
    origin=next(s['point'] for s in layout['sites'] if s['id']=='L10')
    f=frame("青云桥东 · 孔子像与草坪",origin,(1157.2,602.4))
    stone='qs_stone'
    def oval(x,y,z,a,b,c,mat=stone):
        qing.oval(f,mat,x,y,z,a,b,c,n=16)
    def carving(points,r=.014,mat='qs_carve'):
        for a,b in zip(points,points[1:]):
            f.line(mat,a,b,r,7)
    def sculpture(rows,mat=stone,pleat=.0):
        n=48
        verts=[]
        faces=[tuple(reversed(range(n)))]
        for j,(z,x,y,a,b) in enumerate(rows):
            for i in range(n):
                t=math.tau*i/n
                r=1+pleat*(.63*math.cos(8*t)+.32*math.cos(14*t))
                verts.append(f.pos(x+a*math.cos(t)*r,y+b*math.sin(t)*r,z))
                k,l=j*n+i,j*n+(i+1)%n
                if j:faces.append((k-n,l-n,l,k))
        faces.append(tuple(range(len(verts)-n,len(verts))))
        f.geo.add(mat,verts,faces)
    # Truncated granite pedestal and two steps.
    v=[f.pos(x*w,y*d,z) for z,w,d in ((.324,.83,1.06),(1.53,.692,.894))
       for x,y in ((-1,-1),(1,-1),(1,1),(-1,1))]
    f.geo.add(stone,v,[(4,5,6,7),*((i,(i+1)%4,4+(i+1)%4,i+4) for i in range(4))])
    f.box(stone,0,0,1.557,1.408,1.816,.075)
    f.box(stone,0,0,1.685,1.266,1.56,.19)
    for sign in (-1,1):
        oval(.147,.235*sign,1.825,.34,.165,.114)
    sculpture([(1.78,0,0,.422,.618),(1.93,-.016,0,.405,.585),(2.19,-.039,0,.375,.563),
               (2.5,-.047,0,.373,.548),(3.3,-.039,0,.372,.454),(3.96,0,0,.338,.453),
               (4.38,0,0,.339,.466),(4.566,0,0,.278,.369),(4.68,0,0,.172,.215)],pleat=.066)
    for sign in (-1,1):
        sculpture([(2.48,.216,.359*sign,.19,.246),(2.54,.174,.364*sign,.316,.309),
                   (2.83,.114,.407*sign,.364,.302),(3.27,.108,.411*sign,.418,.272),
                   (3.725,.152,.412*sign,.399,.273),(3.957,.182,.41*sign,.39,.293),
                   (4.075,.175,.412*sign,.326,.272),(4.421,.028,.372*sign,.248,.19),
                   (4.518,0,.302*sign,.182,.138)],pleat=.062)
        carving([(.411,.13*sign,2.492),(.511,.14*sign,3.07),(.544,.14*sign,3.8),(.576,.14*sign,4.25)],.036,'qs_fold')
        carving([(.382,.46*sign,2.575),(.471,.454*sign,3.07),(.503,.44*sign,3.6),(.528,.36*sign,4.08)],.023,'qs_fold')
        for j in range(8):
            z=2.61+.077*j
            f.box('qs_carve',.44+.012*j,.197*sign,z,.015,.051,.014)
        f.box('qs_fold',.547,.223*sign,3.698,.083,.166,1.127)
        oval(.546,.117*sign,4.22-.045*sign,.085,.193,.114,'qs_fold')
    for k in range(4):
        carving([(.606,-.113,4.341-.037*k),(.631,.063,4.278-.034*k),(.603,.173,4.192-.035*k)],.021,stone)
    oval(0,0,4.643,.206,.187,.227)
    oval(.026,0,4.849,.245,.222,.306)
    oval(-.036,0,4.977,.217,.226,.204,'qs_carve')
    oval(-.048,0,5.161,.135,.142,.082)
    oval(.144,0,4.905,.129,.181,.182)
    oval(.267,0,4.824,.061,.042,.088,'qs_fold')
    for s in (-1,1):
        oval(.016,.219*s,4.809,.05,.04,.093)
        oval(.245,.091*s,4.866,.019,.052,.013,'qs_carve')
        carving([(.273,.028*s,4.924),(.26,.086*s,4.949),(.203,.17*s,4.916)],.021,'qs_fold')
        carving([(.305,.009*s,4.75),(.301,.072*s,4.746),(.273,.135*s,4.661)],.024,'qs_fold')
    sculpture([(4.33,.336,0,.026,.048),(4.45,.325,0,.05,.085),(4.605,.274,0,.072,.155),
               (4.726,.203,0,.077,.153),(4.781,.186,0,.05,.112)],pleat=.095)
    for s in (-1,0,1):
        carving([(.341,.053*s,4.61),(.367,.042*s,4.52),(.361,.028*s,4.405)],.009)
    qing.tree(f,-5.75,.34,10.9,6.72,573,.32,True,True)
    for s in (-1,1):
        carving([(-5.5,0,3.7),(-4.21,s*1.7,.381)],.052,'qs_bark')
    node=attach(f,None)
    photo.stamp(node,"孔子 · 楷书金字","孔 子",f.pos(.779,0,.96),.57,
                f.side.to_3d(),Vector((*(-.115*f.axis),1)).normalized(),'qs_bronze',kai,.01)
    for k,(x,y) in enumerate([(1094,585),(1092.5,607.5),(1132,586.9),(1154.3,590.4),(1180.6,594.2),
                               (1131,615.2),(1161,621.9),(1191,625.6)]):
        tree=frame("滨水广场 · 乔木",(x,y),(x+3,y))
        qing.tree(tree,0,0,6+k%3,3.42,481+k,.18)
        attach(tree,None)
    rec=records['B03']
    rec['aliases']=list(dict.fromkeys([*rec.get('aliases',[]),'孔子像','孔子雕像','孔子广场']))
    rec['description']+=' 桥的东端是孔子像和石板步道。'
    rec['reference']+=' 孔子像、树冠及石板拼带按正面和侧面实拍估建。'
    rec.update(approachView=camera((1113.45,595.88),1.97,origin,2.775,'看孔子像和青云桥',47),
               panoramaView=camera((1112.35,610.1),1.92,(1117.7,558.5),6.84,'从草坪旁看敏学园',61))


def apply(current,records,output,attach,font,calligraphy):
    path=Path(__file__).with_name('campus-layout.json')
    source=output/'network.json'
    if not source.is_file():
        raise RuntimeError('First run python compile-roads.py '+str(output))
    network=json.loads(source.read_text(encoding='utf8'))
    if network['layout']!=hashlib.sha256(path.read_bytes()).hexdigest():
        raise RuntimeError("Roads changed. Recompile with compile-roads.py")
    remove_old()
    materials()
    clear_traffic(network)
    surface_network(network)
    east_street(records,attach,font)
    monument(records,attach,calligraphy)
    renew_decks()

