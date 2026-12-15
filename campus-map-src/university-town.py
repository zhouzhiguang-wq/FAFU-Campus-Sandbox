"""Fuzhou University Town. Western residences from the 2025 completion aerial.
Coordinates on the master plan are screen pixels. Frame axes in Blender are east/north.
"""
from importlib import import_module
from pathlib import Path
import hashlib
import json
import math
import random
import sys

import bpy
from mathutils import Vector

sys.path.insert(0, str(Path(__file__).resolve().parent))
photo = import_module("refine-photo-details")
g = photo.g
layout = photo.layout.LAYOUT
materials = import_module("luming-south").materials
WALL, TRIM, BLUE = "ls_porcelain", "ls_limestone", "ls_slate"
PANE, IRON = "ls_pane", "ls_steel"


def finish(f, key):
    node = f.geo.make()
    node["campusId"] = key
    # These solid colours never use textures. Keep the editable scene compact.
    for obj in node.children:
        uv = obj.data.uv_layers
        if uv and not obj.active_material.name.startswith("qs_"):
            uv.remove(uv[0])
    return node


def frame(entry, name, center_index=None):
    pts = [photo.aerial.ground(p) for p in entry["outline"]]
    axis = pts[1] - pts[0]
    origin = pts[0] if center_index is None else (pts[0]+pts[center_index])/2
    return photo.Frame(name, origin, math.atan2(axis.y, axis.x)), pts


def window(rng):
    return rng.choice([PANE, "ls_room", "ls_sky", PANE, "night_glass_warm",
                       "night_glass_cool", "ls_room", "night_glass_warm"])


def residence(entry, record, font):
    key = entry["id"]
    f, p = frame(entry, entry["name"] + " · 开口庭院", 6)
    w, d, wing = (p[1]-p[0]).length/2, (p[7]-p[0]).length/2, (p[2]-p[1]).length
    rng = random.Random(key)
    top = entry["height"]
    step = top/10
    span = 2*w - 10
    west = -w + 4
    # The west gallery links both wings. Leave the courtyard open to the east.
    f.box(WALL, -w+wing/2, 0, top/2, wing, (d-wing)*2, top)
    f.box("qs_slab", wing/2, 0, .07, w*2-wing, (d-wing)*2, .13)
    for level in range(10):
        z = step*level
        for j in range(-3,4):
            f.box(window(rng), -w-.035, 2.7*j, z+1.55, .09, 1.65, 1.96)
        f.box(TRIM, -w-.13, 0, z+.12, .33, 2*(d-wing), .24)
        f.box(PANE, -w+wing+.025, 0, z+1.65, .06, 14, 1.9)
        f.box(TRIM, -w+wing+.1, 0, z+.4, .24, 15, .8)
    for s in (-1,1):
        y = s*(d-wing/2)
        f.box(WALL, 0, y, top/2, 2*w, wing-2.8, top)
        for x in (-w+2,w-3):
            f.box(WALL, x, y, top/2, 4 if x<0 else 6, wing, top)
        for level in range(10):
            z = level*step
            for sign in (-1,1):
                side = sign*s
                face = y+side*(wing/2-1.4)
                outer = y+side*(wing/2-.11)
                f.box(TRIM, -1, outer-side*.67, z+.12, span, 1.82, .24)
                f.box(TRIM, -1, outer, z+.52, span, .21, .65 if sign==1 else .84)
                f.box(IRON, -1, outer, z+1.12, span, .08, .075)
                f.box("ls_reveal", -1, face+side*.03, z+1.46, span, .075, 2.55)
                for col in range(14):
                    x = west+(col+.5)*span/14
                    f.box(window(rng), x, face+side*.09, z+1.6, 2.42, .12, 2.19)
                    if sign==1:
                        f.box(TRIM, x-.38, face+side*.18, z+1.61, .085, .08, 2.21)
                        f.box("ls_plinth", x+1.32, outer-side*.36, z+.56, .71, .54, .71)
            for off in (-3.5,0,3.5):
                f.box(window(rng), w+.02, y+off, z+1.56, .075, 1.8, 1.88)
                f.box(PANE,-w-.02,y+off,z+1.53,.07,1.45,1.71)
            f.box(PANE, w-5.05, s*d, z+1.5, .96, .07, 2.42)
        for j in range(15):
            x = west+j*span/14
            f.box(TRIM, x, s*(d-.65), top/2, .34 if j%2==0 else .16, 1.55, top)
            f.box(TRIM, x, s*(d-wing+.69), top/2, .26, 1.47, top)
        # A low slate eave, raised white lantern and exposed paired roof services.
        f.box(TRIM, 0, y, top, 2*w+.42, wing+.46, .29)
        for side in (-1,1):
            rim = y+side*(wing/2-.18)
            f.box(BLUE, 0, rim, top+.55, 2*w, .42, .92)
            f.box(TRIM, 0, rim, top+1.05, 2*w+.3, .57, .12)
            f.box("ut_pipe" if side*s<0 else "ls_ridge", 0, rim-side*.61, top+.32, 2*w-2, .16, .19)
        x = w-3.1
        f.box(WALL,x,y,top+1.14,6.4,8.6,2.32)
        for z in (top+2.42,top+4.62):
            for side in (-1,1):
                f.box(TRIM,x+side*3.4,y,z,.85,9.25,.38)
                f.box(TRIM,x,y+side*4.2,z,6.1,.85,.38)
        for a in (-3,3):
            for b in (-3.85,0,3.85):
                f.box(WALL,x+a,y+b,top+3.5,.53,.53,2.11)
        x = -w+3.6
        f.box(TRIM,x,y,top+.19,8.5,wing+.61,.38)
        for a in (-1,1):
            f.face(BLUE, (x-a*4.2,y-a*6.7,top+.38),(x+a*4.2,y-a*6.7,top+.38),
                   (x+a*2.6,y-a*5,top+2),(x-a*2.6,y-a*5,top+2))
            f.face(BLUE,(x+a*4.2,y-a*6.7,top+.38),(x+a*4.2,y+a*6.7,top+.38),
                   (x+a*2.6,y+a*5,top+2),(x+a*2.6,y-a*5,top+2))
        f.box(TRIM,x,y,top+2.04,5.3,10,.12)
    for x in (-w+.22,-w+wing-.22):
        f.box(BLUE,x,0,top+.39,.35,2*d-wing,.78)
    f.box("ut_pipe",-w+wing-1,0,top+.31,.16,2*d-wing*2+1.6,.17)
    f.box(TRIM,w+.96,-d+wing/2,3.16,2.4,6,.26)
    node = finish(f,key)
    photo.stamp(node, "宿舍楼牌", "鹤\n鸣\n苑\n"+("①" if key=="R01" else "②"),
                f.pos(w-2,-d-.055,top-4.5),1.41,Vector((*f.axis,0)),Vector((0,0,1)),"qs_gold",font)
    record.update(description="两翼宿舍由西端的连廊相接。沿楼前阳台向东看，端部是架空的白色方形楼冠。",
                  evidence="竣工航拍参照",reference=entry["note"]+" 楼层分格、窗格和楼牌位置按比例估算。",
                  streetView=f.view((w+8,-3,1.75),(-w+6,2,9),"走进内院"),
                  approachView=f.view((w+10,-d-12,2.1),(0,-d,12),"看外廊和楼牌"),
                  panoramaView=dict(f.view((-81,-106,93),(10,0,13),"从西南俯瞰鹤鸣苑"),verticalFov=43,daylight=True))


def restaurant(entry, record, font):
    f,p = frame(entry,"梧桐餐厅 · 折角双翼")
    w, d = (p[1]-p[0]).length, (p[5]-p[0]).length
    north, west = (p[2]-p[1]).length, (p[4]-p[5]).length
    h = entry["height"]
    for x,y,a,b in ((w/2,-north/2,w,north),(west/2,-(north+d)/2,west,d-north)):
        f.box(WALL,x,y,h/2,a,b,h)
        f.box(TRIM,x,y,h+.13,a+.72,b+.67,.28)
    # Curtain wall bays follow the six edges, including the two plaza faces.
    rng = random.Random("wutong")
    for i,point in enumerate(p):
        edge = p[(i+1)%len(p)]-point
        section = photo.Frame("",point,math.atan2(edge.y,edge.x))
        section.geo = f.geo
        n = round(edge.length/4)
        bay = edge.length/n
        for j in range(n):
            for level in range(3):
                x = bay*(j+.5)
                z = 4.95*level+2.65
                section.box(window(rng),x,.085,z,bay-.24,.19,3.82)
                section.box(IRON,x,.2,z,.09,.09,3.84)
                section.box(IRON,x,.2,z+.97,bay-.21,.09,.09)
            section.box(TRIM,j*bay,.19,h/2,.33,.58,h)
        for z in (5,10,h+.65):
            section.box(TRIM,edge.length/2,.18,z,edge.length+.5,.66,.48 if z<h else 1.05)
    for x,y in ((4,-5),(w-6,-6),(5,-d+7)):
        f.box("ls_plinth",x,y,h+1,6,7,2)
        f.box(TRIM,x,y,h+2.1,6.5,7.5,.23)
    f.box("qs_slab",w*.62,-north-5.35,.062,19,10.7,.12)
    f.box("qs_slab",w*.62,-north-11.25,.065,4.5,2.2,.125)
    f.box(BLUE, w*.62,-north-1.55,4.52,17,3.6,.44)
    f.box(TRIM,w*.62,-north-1.55,4.78,17.2,3.69,.1)
    for dx in (-7.5,7.5):
        f.box(WALL,w*.62+dx,-north-3,2.3,.4,.4,4.6)
    node = finish(f,"P05")
    photo.stamp(node,"餐厅名","梧 桐 餐 厅",f.pos(w*.62,-north-.6,14.72),1.92,
                Vector((*f.axis,0)),Vector((0,0,1)),"qs_gold",font)
    record.update(name=entry["name"],aliases=["第四食堂","四食堂","鹤鸣餐厅","梧桐食堂"],
                  evidence="航拍估建",description="从鹤鸣苑往南，餐厅两翼围出面向球场的入口空间。",
                  reference=entry["note"]+" 层数、幕墙、雨棚及字牌为估建。",
                  approachView=f.view((w-3,-d+7,1.75),(w*.6,-north,6),"从球场走向餐厅"),
                  panoramaView=dict(f.view((w+25,-d-28,53),(w/2,-north,7),"俯瞰梧桐餐厅"),verticalFov=48))


def courts(records):
    key = "L09"
    for obj in list(bpy.data.objects):
        if obj.type=="MESH" and obj.active_material and obj.active_material.name in {"court_green","court_red"}:
            bpy.data.objects.remove(obj,do_unlink=True)
    f,_ = frame(layout["sports"][0],"弘毅文体馆西 · 篮排球场")
    paint = "ut_mark"
    def stripe(x,y,a,b):
        f.box(paint,x,y,.182,a,b,.012)
    def ring(x,y,r,start=0,end=math.tau):
        n = 32
        for j in range(n):
            a,b = (start+(end-start)*k/n for k in (j,j+1))
            f.face(paint,*[(x+t*math.cos(u),y+t*math.sin(u),.192)
                           for u,t in ((a,r-.05),(a,r+.05),(b,r+.05),(b,r-.05))])
    def court(x,y,basket):
        w,d = (15,28) if basket else (9,18)
        f.box("ut_green",x,y,.15,w,d,.05)
        for s in (-1,1):
            stripe(x+s*w/2,y,.095,d)
            stripe(x,y+s*d/2,w,.095)
        stripe(x,y,w,.105)
        if not basket:
            for s in (-1,1):
                stripe(x,y+s*3,w,.095)
                f.box(BLUE,x+s*5.5,y,1.45,.12,.12,2.65)
            for j in range(9):
                f.box(TRIM if j==8 else IRON,x,y,1.56+j*.125,11,.03,.057 if j==8 else .021)
            for j in range(54):
                f.box(IRON,x-5.3+.2*j,y,2.06,.021,.025,1)
            return
        ring(x,y,1.8)
        for s in (-1,1):
            hoop = y+s*12.42
            f.box("ut_key",x,y+s*11.1,.176,4.85,5.78,.006)
            for t in (-1,1):
                stripe(x+t*2.45,y+s*11.1,.087,5.8)
                stripe(x+t*6.75,y+s*13.21,.087,1.58)
            stripe(x,y+s*8.2,4.9,.1)
            ring(x,y+s*8.2,1.8)
            ring(x,hoop,6.75,math.pi if s==1 else 0,math.tau if s==1 else math.pi)
            f.box("ls_fence",x,y+s*14.72,1.92,.23,.29,3.54)
            f.box("ls_fence",x,y+s*13.8,3.51,.17,1.94,.21)
            f.box(TRIM,x,y+s*12.8,3.65,1.82,.095,1.07)
            f.box("ut_pipe",x,hoop+s*.26,3.19,.12,.19,.07)
            for j in range(12):
                a,b = (math.tau*k/12 for k in (j,j+1))
                f.face("ut_pipe",*[(x+t*math.cos(u),hoop+t*math.sin(u),3.19)
                                    for u,t in ((a,.19),(a,.25),(b,.25),(b,.19))])
                if j%2==0:
                    f.box(TRIM,x+.19*math.cos(a),hoop+.19*math.sin(a),3.02,.022,.022,.34)
    for x,y,w,d in ((18.5,-12.5,37,25),(.5,-55.5,73,61)):
        f.box("ut_clay",x,y,.075,w,d,.13)
    for x in (9,27.5):
        court(x,-12.5,False)
    for x in (-26.6,-8.6,9.4,27.4):
        for y in (-40.25,-70.75):
            court(x,y,True)
    for x in (-36,37):
        y0 = -25 if x<0 else 0
        for z in (.48,1.84,3.21):
            f.box("ls_fence",x,(y0-86)/2,z,.07,86+y0,.068)
        for j in range(17):
            f.box("ls_fence",x,y0-(86+y0)*j/16,1.68,.095,.095,3.23)
    finish(f,key)
    records[key] = dict(id=key,kind="sports",name="篮排球场",aliases=["篮球场","排球场","室外球场"],
                        evidence="卫星影像估建",description="在弘毅文体馆西侧，北端是排球区，南边是两排篮球场。",
                        reference="依据体育区卫星截图估算分区。场地数量、场线与器材位置待现场核对。",
                        approachView=f.view((33,-26,1.78),(12,-53,2.1),"站在篮球场边"),
                        panoramaView=f.view((50,-102,71),(0,-44,0),"俯瞰篮排球场"))


def west_landscape():
    # The old placeholder court shared a parent with the original site planting.
    # Remove complete connected tree components instead of clipping individual faces.
    import bmesh
    old = bpy.data.objects.get("校区绿化、沿河步道与球场")
    west = photo.aerial.ground([783,560]).x
    if old:
        for part in list(old.children):
            name = part.active_material.name
            if name == "white":
                bpy.data.objects.remove(part,do_unlink=True)
            elif name == "garden_paving":
                center = sum((part.matrix_world @ Vector(c) for c in part.bound_box),Vector())/8
                delta = photo.aerial.ground([781.68,648.45])-center.xy
                part.location += Vector((*delta,0))
            elif name.startswith("leaf_") or name=="trunk":
                bm = bmesh.new()
                bm.from_mesh(part.data)
                delete = []
                for vert in bm.verts:
                    if vert.tag:
                        continue
                    group = [vert]
                    vert.tag = True
                    for current in group:
                        for edge in current.link_edges:
                            other = edge.other_vert(current)
                            if not other.tag:
                                group.append(other)
                                other.tag = True
                    if (part.matrix_world @ group[0].co).x < west:
                        delete.extend(group)
                bmesh.ops.delete(bm,geom=delete,context="VERTS")
                bm.to_mesh(part.data)
                bm.free()
    for index,entry in enumerate(layout["nurseries"]):
        name = "鹤鸣苑北侧棚架"+str(index+1)
        if bpy.data.objects.get(name):
            photo.aerial.remove_building(bpy.data.objects[name])
        f,pts = frame(entry,name)
        w,d = (pts[1]-pts[0]).length,(pts[3]-pts[0]).length
        glass = "ls_guard" if index==0 else "ls_ridge"
        f.box("ls_fence",w/2,-d/2,.51,w,d,1.02)
        for i in range(4):
            bay = d/4
            y = -bay*(i+.5)
            for sign in (-1,1):
                edge = y+sign*bay/2
                f.face(glass,(0,y,5),(w,y,5),(w,edge,4.4),(0,edge,4.4)) if sign==1 else \
                    f.face(glass,(0,edge,4.4),(w,edge,4.4),(w,y,5),(0,y,5))
                f.box("ls_plinth",w/2,edge,4.42,w,.14,.11)
            for x in (0,w):
                f.box(glass,x,y,2.7,.08,bay,3.4)
                f.box("ls_plinth",x,y+bay/2,2.2,.12,.12,4.4)
            f.box("ls_plinth",w/2,y,5.01,w,.12,.09)
        for y in (0,-d):
            f.box(glass,w/2,y,2.7,w,.08,3.4)
            for i in range(15):
                f.box("ls_plinth",w*i/14,y,2.22,.13,.15,4.47)
        f.geo.make()


def apply(records):
    materials()
    for name,color in (("ut_pipe","A54939"),("ut_green","448675"),("ut_clay","A95748"),
                       ("ut_key","3D7280"),("ut_mark","FAF6E7")):
        if name not in g.materials:
            g.material(name,color,.83)
    roots = [n for n in bpy.data.objects if n.parent is None and
             n.get("campusId") in ("R01","R02","P05","L09")]
    for node in roots:
        photo.aerial.remove_building(node)
    font = bpy.data.fonts.load("C:/Windows/Fonts/simhei.ttf",check_existing=False)
    for entry in layout["buildings"]:
        key = entry["id"]
        if key in ("R01","R02"):
            residence(entry, records[key], font)
        elif key=="P05":
            restaurant(entry, records[key], font)
    bpy.data.fonts.remove(font,do_unlink=True)
    west_landscape()
    courts(records)
    statue = bpy.data.objects["青云桥东 · 孔子像与草坪"]
    statue["campusId"] = "L10"
    records["L10"] = dict(id="L10",kind="landmark",name="孔子像",aliases=["孔子雕像","孔子广场"],
                           description="孔子像立在东广场西侧草坪。正面望过去，大树后面是青云桥。",
                           evidence="实拍参照",reference="塑像、草坪和桥头的相对位置按实拍和高德截图估建。",
                           approachView=records["B03"]["approachView"],panoramaView=records["B03"]["panoramaView"])
    records["B03"]["aliases"] = ["Qingyun Bridge","青云桥桥面"]
    records["L06"].update(name="东广场",aliases=["图书馆东侧滨水广场","东侧滨水广场","图书馆前环岛","环岛"],
                          description="从博文图书馆前的环岛向东过青云桥，经过孔子像旁的石板路到达东广场。",
                          approachView=records["B03"]["panoramaView"])
    bpy.context.view_layer.update()


if __name__ == "__main__":
    catalog_path, output = (Path(arg).resolve() for arg in sys.argv[sys.argv.index("--")+1:])
    catalog = json.loads(catalog_path.read_text(encoding="utf-8"))
    # Standalone rebuild from a previously published scene, including its road mesh.
    network = json.loads((output/"network.json").read_text(encoding="utf-8"))
    digest = hashlib.sha256(Path(__file__).with_name("campus-layout.json").read_bytes()).hexdigest()
    if network["layout"] != digest:
        raise RuntimeError("Re-run compile-roads.py for the current layout")
    roads = next(node for node in bpy.data.objects if node.get("layoutHash"))
    if roads["layoutHash"] != digest:
        materials()
        photo.aerial.remove_building(roads)
        import_module("campus-roads").surface_network(network)
    records = {feature["id"]:feature for feature in catalog["features"]}
    apply(records)
    catalog["features"] = sorted(records.values(),key=lambda feature:feature["id"])
    photo.layout.save_scene(catalog,output)
