"""Use the campus photographs to detail the bridge paths and dormitory streets."""

from importlib import import_module
import math
import random

import bpy
from mathutils import Vector

photo = import_module("refine-photo-details")
night = import_module("refine-night")
g = photo.g

TERRAIN = {"grass", "aerial_lawn", "aerial_plant", "lawn_far", "grass_bank"}


def surface(x, y):
    hit, contact, _, face, obj, _ = bpy.context.scene.ray_cast(
        bpy.context.evaluated_depsgraph_get(), Vector((x,y,24)), -photo.UP, distance=28)
    if not hit or not obj.data.materials:
        return "", contact.z
    return obj.data.materials[obj.data.polygons[face].material_index].name, contact.z


def frame_at(name, origin, axis):
    return photo.Frame(name, origin, math.atan2(axis.y,axis.x))


def street_markings():
    layout = photo.layout.LAYOUT
    nodes = layout["nodes"]
    marks = g.Geometry("双桥与宿舍路口 · 斑马线和导向标线")
    for road in layout["roads"]:
        if road["id"] not in {"RD19","RD37","RD41","RD43","RD49","RD52"}:
            continue
        points = [photo.aerial.ground(p) for p in [nodes[road["from"]],*road["via"],nodes[road["to"]]]]
        start, end = points[:2]
        axis = (end-start).normalized()
        distance = (end-start).length
        if distance < 6:
            continue
        frame = frame_at(marks.name,start,axis)
        frame.geo = marks
        width = road["width"]*layout["metresPerPixel"]
        z = .124 if road["kind"] == "main" else .109
        count = max(5,round(width/.83))
        crossing = 4.4 if distance < 12 else 6.0
        for i in range(count):
            y = (i/(count-1)-.5)*(width-.87)
            frame.box("campus_marking",crossing,y,z,2.22,.37,.007)
        if distance < 20:
            continue
        for x in range(13, int(distance)-3,5):
            frame.box("photo_street_ink",x,0,z,1.7,.12,.007)
        outline = [(-1.26,-.115),(.46,-.115),(.46,-.41),(1.35,0),(.46,.41),(.46,.115),(-1.26,.115)]
        for side in (-1,1):
            frame.face("campus_marking", *((13.6+side*x,side*(width*.25+y),z+.005) for x,y in outline))
    marks.make()


def bridge_paths(nodes, records):
    for key in ("B01","B02"):
        bridge = nodes[key]
        deck = next(obj for obj in bridge.children_recursive
                    if obj.type=="MESH" and "asphalt" in obj.data.materials)
        vertices = [deck.matrix_world @ v.co for v in deck.data.vertices]
        a, b = (vertices[0]+vertices[3])/2, (vertices[-3]+vertices[-2])/2
        length = (b-a).xy.length
        inner = (vertices[0]-vertices[3]).length/2
        frame = frame_at(bridge.name+" · 桥面石板与深色分缝",(a+b).xy/2,(b-a).xy.normalized())
        # Sample the same deck segments as the existing bridge so the slabs follow its arch.
        deck_segments = len(vertices)//4
        for segment in range(deck_segments):
            left = segment*length/deck_segments-length/2
            right = (segment+1)*length/deck_segments-length/2
            low = vertices[segment*4].z-.013
            high = vertices[segment*4+1].z-.013
            for lo, hi in ((.018,.482),(.518,.982)):
                x0, x1 = left+(right-left)*lo, left+(right-left)*hi
                z0, z1 = low+(high-low)*lo, low+(high-low)*hi
                for side in (-1,1):
                    a,b = sorted((side*(inner+.09),side*(inner+1.27)))
                    frame.face("bridge_side_paver",(x0,a,z0),(x1,a,z1),(x1,b,z1),(x0,b,z0))
        group = frame.geo.make()
        group.parent = bridge
        group.matrix_parent_inverse = bridge.matrix_world.inverted()
        record = records[key]
        record["description"] += "石栏内侧补有分缝铺装。"
        record["streetView"] = {**record["nightView"],"label":"查看双桥晴天街景","daylight":True}


def solar_lamps():
    nodes = photo.layout.LAYOUT["nodes"]
    geo = g.Geometry("双桥与鹿鸣苑 · 太阳能弯臂路灯")
    for start, finish, distance, offset in (("QE","Q1",19,-5.8),("TD3","TD4",11,-4.6),("TD4","TD5",25,-4.7)):
        a, b = (photo.aerial.ground(nodes[n]) for n in (start,finish))
        frame = frame_at(geo.name,a,(b-a).normalized())
        frame.geo = geo
        x,y,_ = frame.pos(distance,offset,0)
        mat,_ = surface(x,y)
        if mat in TERRAIN | {"sidewalk","aerial_paver","walk_pavers","sidewalk_edge"}:
            night.lantern(frame,distance,offset,5.3,solar=True,name="路口太阳能灯")
    geo.make()


def dorm_verges():
    nodes = photo.layout.LAYOUT["nodes"]
    for route in (("TD3","TD4"),("TD4","TD5")):
        points = [photo.aerial.ground(nodes[node]) for node in route]
        delta = points[1]-points[0]
        frame = frame_at("鹿鸣苑 · 路边行道树和防撞栏 "+route[0],points[0],delta.normalized())
        for sign in (-1,1):
            y = sign*6.25
            for i,x in enumerate(range(8,int(delta.length)-5,8)):
                px,py,_ = frame.pos(x,y,0)
                kind,z = surface(px,py)
                if kind in TERRAIN:
                    g.tree_geo(frame.geo,px,py,5.0+i%3*.71,440+sign*19+i)
                    frame.box("stone_dark",x,y,z+.075,1.27,1.27,.14)
                    frame.box("grass",x,y,z+.154,1.07,1.07,.026)
        if route[0]=="TD4":
            for x in (8.0,9.3,10.6):
                px,py,_ = frame.pos(x,4.47,0)
                kind,z = surface(px,py)
                if kind not in TERRAIN:
                    continue
                for dx in (-.44,.44):
                    frame.line("yellow",(x+dx,4.47,z),(x+dx,4.47,z+.67),.037,7)
                frame.line("yellow",(x-.44,4.47,z+.67),(x+.44,4.47,z+.67),.037,7)
        frame.geo.make()


def pavilion(pavilion, record):
    base = next(obj for obj in pavilion.children_recursive
                if obj.type=="MESH" and "sidewalk_edge" in obj.data.materials)
    source = [base.matrix_world @ v.co for v in base.data.vertices]
    center = sum(source,Vector((0,0,0)))/len(source)
    axis = (source[1]-source[0]).xy.normalized()
    frame = frame_at("水岸草亭 · 透气挑檐、木板铺面和岸边植被",center.xy,axis)
    b = frame.box
    for index in range(31):
        b("timber_end",0,(index-15)*.28,.185,8.45,.265,.054)
    for sign in (-1,1):
        cap = [(-1.40,sign*.73,4.89), (1.40,sign*.73,4.89),
               (1.40,0,5.72), (-1.40,0,5.72)]
        frame.face("thatch_a",*(cap if sign<0 else reversed(cap)))
        x = sign*1.33
        frame.face("timber", (x,-.56,4.99),(x,.56,4.99),(x,0,5.55))
        for y in (-.27,0,.27):
            frame.line("timber_end",(x,y,4.99),(x,y,5.50-abs(y)),.030,6)
    rng = random.Random(906)
    for index in range(60):
        az = rng.uniform(0,math.tau)
        scale = rng.uniform(7.4,18.0)
        u,v = math.cos(az)*scale,math.sin(az)*scale
        x,y,_ = frame.pos(u,v,0)
        mat, ground = surface(x,y)
        if mat not in TERRAIN:
            continue
        for leaf in range(rng.randint(5,10)):
            theta = leaf*2.40
            dx,dy = math.cos(theta),math.sin(theta)
            reach = rng.uniform(.23,.75)
            h = rng.uniform(.30,.94)
            frame.face(f"leaf_{leaf%6}", (u,v,ground), (u+dx*reach*.47-dy*.09,v+dy*reach*.47+dx*.09,ground+h*.67),
                       (u+dx*reach,v+dy*reach,ground+h), (u+dx*reach*.5+dy*.09,v+dy*reach*.5-dx*.09,ground+h*.56))
    group = frame.geo.make()
    group.parent = pavilion
    group.matrix_parent_inverse = pavilion.matrix_world.inverted()
    record.update(description="水边草亭采用木板地面、木柱栏杆、带通风小顶的茅草坡顶，周围补有成簇的岸生植物。",
                  reference="草亭屋顶、木栏和周边植被参考水岸俯拍，位置沿用登记总平面。",
                  streetView=frame.view((-17,14,2.4),(0,0,2.5),"查看水岸草亭与植被"))


def apply(nodes, records):
    if bpy.data.objects.get("双桥与宿舍路口 · 斑马线和导向标线"):
        return
    g.material("campus_marking","E4E2D9",.86)
    g.material("bridge_side_paver","B6AC9B",.88)
    bpy.context.view_layer.update()
    street_markings()
    bridge_paths(nodes, records)
    solar_lamps()
    dorm_verges()
    pavilion(nodes["L03"],records["L03"])

