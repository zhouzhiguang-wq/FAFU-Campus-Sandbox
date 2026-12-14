"""Night view from Bowen Library's third floor across the east waterfront."""
from importlib import import_module
import math
import random

import bmesh
import bpy
import numpy as np
from mathutils import Vector

photo = import_module("refine-photo-details")
night = import_module("refine-night")
g = photo.g
NAME = "博文图书馆东侧 · 环岛与跨水桥面"




def clear_approach(plaza):
    # Early campus vegetation was scattered before the pedestrian axis was registered.
    # These two groups contain the trees that intersect its paved approach.
    for child in list(plaza.children_recursive):
        if child.type=="MESH" and child.data.materials[0].name.startswith(("leaf_","trunk")):
            bpy.data.objects.remove(child,do_unlink=True)
    group=bpy.data.objects.get("乔木、棕榈、岸边灌木")
    if not group:
        return
    for obj in group.children_recursive:
        if obj.type!="MESH":
            continue
        mesh=obj.data
        local=np.empty(len(mesh.vertices)*3,dtype=np.float32)
        mesh.vertices.foreach_get("co",local)
        transform=np.asarray(obj.matrix_world)
        world=local.reshape(-1,3) @ transform[:3,:3].T+transform[:3,3]
        remove=np.flatnonzero((world[:,0]>55)&(world[:,0]<91)&(world[:,1]>-12)&(world[:,1]<20))
        if len(remove):
            bm=bmesh.new()
            bm.from_mesh(mesh)
            bm.verts.ensure_lookup_table()
            bmesh.ops.delete(bm,geom=[bm.verts[int(i)] for i in remove],context="VERTS")
            bm.to_mesh(mesh)
            bm.free()


def planting(frame):
    rng=random.Random(9005)

    def crown(x,y,z,rx,ry,rz,material):
        vertices=[]
        for level,num in ((-1,1),(-.48,10),(.35,10),(1,1)):
            for i in range(num):
                a=math.tau*i/num+level*.18
                reach=math.sqrt(1-level**2)*rng.uniform(.87,1.09)
                vertices.append(frame.pos(x+rx*reach*math.cos(a),y+ry*reach*math.sin(a),z+rz*level))
        polys=[]
        for i in range(10):
            j=(i+1)%10
            polys.extend(((0,1+j,1+i),(1+i,1+j,11+j,11+i),(11+i,11+j,21)))
        frame.geo.add(material,vertices,polys)

    def tree(x,y,height,spread):
        fork=height*.52
        frame.line("trunk",(x,y,.22),(x+.09,y,fork),height*.031,9)
        for i in range(10):
            a=i*math.tau/10+rng.uniform(-.21,.21)
            r=spread*rng.uniform(.29,.66)
            dx,dy=r*math.cos(a),r*math.sin(a)
            z=height*rng.uniform(.78,.96)
            frame.line("trunk",(x+.09,y,fork),(x+dx,y+dy,z-.15),height*.011,7)
            crown(x+dx,y+dy,z,spread*.49,spread*.42,height*.16,
                  ("leaf_0","leaf_3","leaf_5")[i%3])

    # A tapering planted bank occupies the right of the approach in the reference.
    widths=[(-40,-6,-13),(-32,-5.3,-16),(-20,-5.6,-18),(-6,-8.6,-20),
            (4,-10.8,-20.6),(14,-10,-18.2),(23,-9.6,-15.9),(29,-10.5,-13.5),(32,-12,-12.5)]
    for left,right in zip(widths,widths[1:]):
        x0,n0,s0=left
        x1,n1,s1=right
        frame.face("grass_bank",(x0,s0,.32),(x1,s1,.32),(x1,n1,.32),(x0,n0,.32))
        for a,b,direction in ((s0,s1,-1),(n0,n1,1)):
            edge=[(x0,a,.32),(x1,b,.32),(x1,b+direction*1.1,.035),(x0,a+direction*1.1,.035)]
            frame.face("zijin_bank",*(edge if direction==1 else reversed(edge)))
    for x,y,h,s in ((-31,-12.6,5.3,3.2),(-6,-16.2,6.7,4.6),(11,-14.7,7.6,5.35),
                    (18,-12.5,7.0,4.85),(27,-12.1,5.1,3.25)):
        tree(x,y,h,s)
    for i in range(22):
        x=rng.uniform(-30,19)
        y=rng.uniform(-15.7,-12.0)
        crown(x,y,.72,rng.uniform(.55,1.03),.7,.54,("leaf_1","leaf_3")[i%2])
    for i in range(16):
        x=72+(i%8)*5.2
        y=15+(i//8)*5.8+.09*x
        tree(x,y,rng.uniform(5.5,8.8),rng.uniform(3.1,4.9))


def apply(nodes, records):
    data=photo.aerial.REFERENCE["landscapes"]["eastPlaza"]
    center=photo.aerial.ground(data["roundSatellite"])
    corners=[photo.aerial.ground(p) for p in data["ring"]]
    axis=(sum(corners,Vector((0,0)))/4-center).normalized()
    name="博文图书馆三楼 · 临窗夜景"
    # Use a position immediately outside the upper façade, clear of its canopy.
    position=Vector((44.6,5.28,10.5))
    heading=math.radians(23.85)
    target=position+Vector((100*math.cos(heading),-100*math.sin(heading),-9.2))
    view=night.camera(position,target,"从三楼看环岛、河道与鹿鸣苑夜景")
    view["verticalFov"]=56.8
    records["P01"]["nightView"]=view
    if bpy.data.objects.get(NAME):
        return
    for name, tint in (("bowen_road","555760"), ("bowen_pavers","AEACA4")):
        if name not in g.materials:
            g.material(name,tint,.84)
    plaza=nodes["L06"]
    rail=next((o for o in plaza.children_recursive if o.type=="MESH" and "aerial_trim" in o.data.materials),None)
    if rail:
        bpy.data.objects.remove(rail,do_unlink=True)
    frame=photo.Frame(NAME,center,math.atan2(axis.y,axis.x))
    clear_approach(plaza)
    planting(frame)
    # The daytime and nighttime cameras now share a single surveyed approach.
    import_module("refine-qingyun").waterfront(frame, corners, nodes, records)
    night.attach(frame.geo,plaza)
    for key in ("R07","R08","R09"):
        badge=next(o for o in nodes[key].children_recursive if
                   o.type=="MESH" and ("正面金字竖牌" in o.name or "河道一侧楼号" in o.name))
        outward=(badge.matrix_world.to_3x3() @ Vector((0,0,1))).normalized()
        lightpos=badge.matrix_world.translation + outward*12 + Vector((0,0,-4))
        night.light("鹿鸣苑楼号墙面补光",lightpos,0xe3eadc,670,47)
    cam=bpy.data.cameras.new(name)
    cam.lens=24
    cam.sensor_width=34.61
    obj=bpy.data.objects.new(name,cam)
    bpy.context.collection.objects.link(obj)
    obj.location=position
    obj.rotation_euler=(target-position).to_track_quat("-Z","Y").to_euler()
    obj["拍摄参照"]="博文图书馆三楼夜景，窗位及高度为估算，按环岛和鹿鸣苑⑤⑥校准。"
    records["P01"]["reference"] += " 三楼夜景依拍摄者说明，按环岛、跨水桥面和鹿鸣苑⑤⑥对位。"
