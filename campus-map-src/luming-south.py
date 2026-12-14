"""South hall seen from Luming No. 2, floor nine. Local +x goes right in the photo."""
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
SITE = "鹿鸣苑南侧 · 楼前步道与幼树"
WALL = "ls_porcelain"
EDGE = "ls_limestone"
FRAME = "ls_steel"
TILE = "ls_slate"
FRONT = -10.25
FLOOR = 3.56


def materials():
    sizes = {"qs_slab":4.8, "qs_asphalt":4.8, "qs_turf":4.8, "qs_curb":1.1,
             "qs_band":2.4, "qs_terrace":3.6, "qs_stone":1.9}
    for m in bpy.data.materials:
        g.materials.setdefault(m.name, (m, sizes.get(m.name, 2)))
    for key, tint, rough in (
        (WALL, "E6DFD8", .85), (EDGE, "F4EEE4", .79), ("ls_plinth", "D1CCC6", .82),
        ("ls_joint", "A69F99", .86), ("ls_reveal", "787776", .84),
        (FRAME, "272C36", .47), ("ls_pane", "394961", .23), ("ls_sky", "506377", .26),
        ("ls_room", "263347", .39), ("ls_guard", "698890", .28), ("ls_door", "98442C", .73),
        (TILE, "435A73", .66), ("ls_tile_joint", "2D4056", .77), ("ls_ridge", "63788B", .68),
        ("ls_fence", "244B42", .87), ("ls_bark", "655341", .9),
        ("ls_leaf", "849441", .9), ("ls_sage", "697A39", .9), ("ls_tip", "AFAD56", .9),
    ):
        if key not in g.materials:
            g.material(key, tint, rough)
    glass = g.materials["ls_guard"][0]
    glass.surface_render_method = "DITHERED"
    glass.node_tree.nodes.get("Principled BSDF").inputs["Alpha"].default_value = .36
    glass.diffuse_color = (*glass.diffuse_color[:3], .36)


def glazing(f, x, y, z, width, height, glass, panes=3):
    # The window is set back behind a light reveal, facing local -y.
    b = f.box
    b("ls_reveal", x, y-.045, z, width+.2, .12, height+.16)
    b(FRAME, x, y-.112, z, width+.06, .052, height+.04)
    b(glass, x, y-.145, z, width-.1, .028, height-.12)
    for i in range(1, panes):
        b(FRAME, x+width*(i/panes-.5), y-.18, z, .056, .056, height)
    b(FRAME, x, y-.18, z+height*.246, width, .058, .072)
    b("ls_plinth", x, y-.108, z-height/2-.069, width+.28, .302, .085)


def compressor(f, x, y, z):
    b = f.box
    b("ls_plinth", x, y, z, .95, .46, .74)
    b(EDGE, x, y, z+.36, .98, .48, .06)
    f.line("ls_reveal", (x-.096,y-.226,z), (x-.096,y-.259,z), .29, 14)
    f.line("ls_joint", (x-.096,y-.26,z), (x-.096,y-.283,z), .072, 8)
    for h in (-.18, -.09, 0, .09, .18):
        b("ls_joint", x-.1, y-.267, z+h, .43, .016, .014)
    b("ls_joint", x+.337, y-.24, z, .082, .028, .46)


def balcony(f, x, z):
    b = f.box
    width = 11.05
    b(EDGE, x, FRONT-.8, z-.05, width, 1.73, .57)
    b("ls_joint", x, FRONT-.815, z+.25, width-.09, 1.68, .055)
    # Single panes with a three-sided rail and square posts.
    y = FRONT-1.56
    b("ls_guard", x, y, z+.82, width-.21, .024, 1.025)
    for i in range(9):
        b(FRAME, x+(i/8-.5)*(width-.2), y, z+.82, .045, .054, 1.11)
    b(FRAME, x, y, z+1.38, width-.09, .074, .073)
    for side in (-1, 1):
        u = x+side*(width/2-.1)
        b("ls_guard", u, FRONT-.82, z+.82, .028, 1.46, 1.025)
        b(FRAME, u, FRONT-.82, z+1.38, .075, 1.5, .072)
        compressor(f, x+side*4.59, FRONT-.73, z+.665)
    if x > 0:
        compressor(f, x-3.5, FRONT-.73, z+.665)


def entrance(f, x, y):
    b = f.box
    b("ls_plinth", x, y-.81, 3.59, 4.3, 1.87, .45)
    b(EDGE, x, y-.86, 3.86, 4.59, 2, .15)
    b("ls_reveal", x, y-.81, 3.96, 4.07, 1.69, .072)
    for s in (-1, 1):
        b(WALL, x+1.69*s, y-.57, 1.73, .45, 1.2, 3.34)
    b("night_lamp", x, y-.94, 3.341, .85, .24, .04)


def facade(f):
    b = f.box
    rng = random.Random(114)
    b(WALL, 0, 0, 12.98, 82, 20.5, 17.96)
    b("ls_plinth", 0, 0, 2.5, 82.22, 20.72, 5)
    for z in (.32, .98, 1.64, 2.3, 2.96, 3.62, 4.28):
        b("ls_joint", 0, 0, z, 82.25, 20.75, .03)
    for h, depth, height, mat in (
        (4.02, .31, .15, EDGE), (4.48, .23, .83, WALL), (4.96, .39, .14, EDGE),
        (18.1, .26, .19, EDGE), (18.7, .21, 1.07, WALL), (19.28, .4, .16, EDGE)
    ):
        b(mat, 0, 0, h, 82+depth*2, 20.5+depth*2, height)

    def pane():
        return rng.choices(("ls_pane", "ls_room", "ls_sky", "night_glass_warm",
                            "night_glass_cool"), weights=(38, 16, 20, 19, 7))[0]

    for i in range(51):
        b("ls_joint", -40+i*1.6, FRONT-.12, 2.02, .028, .02, 3.83)
    for x in (-32, -25.4, 5, 14.9, 32):
        b(FRAME, x, FRONT-.16, 1.72, 1.66, .21, 3.15)
        b("ls_door" if x != 14.9 else "ls_reveal", x, FRONT-.29, 1.7, 1.51, .061, 2.96)
        b(EDGE, x+.55, FRONT-.34, 1.56, .055, .058, .32)
        b("ls_joint", x, FRONT-.52, .19, 2.19, .94, .18)
    for x in (-39,-36,-21,-17,-13,-9,-5,-1,9,19,23,27,36,39):
        glazing(f, x, FRONT-.12, 2, 1.53, 2.73, pane(), 2)

    balconies = (-15.3, 19.45)
    # The long central slot windows alternate with full-depth vertical fins.
    bays = [(-38.9,1.75),(-35.7,1.6),(-27.5,2.7),(-23.8,2.7),
            (-19.15,2.85),(-15.3,2.45),(-11.45,2.85)]
    bays += [(x, 1.5) for x in (-7.5,-3.6,.3,4.2,8.1,12)]
    bays += [(15.98,2.48),(19.45,2.54),(22.92,2.48),(26.65,2.51),
             (29.58,1.71),(35.65,1.63),(38.86,1.63)]
    for x in (-9.5,-5.55,-1.65,2.25,6.15,10.05,13.96,30.95,34.22,37.3):
        b(WALL, x, FRONT-.19, 11.53, .91, .46, 13)
    for level in range(5):
        top = level == 4
        z = 20.59 if top else 6.63+level*FLOOR
        for x, width in bays:
            door = level in (1,2,3) and any(abs(x-c)<.1 for c in balconies)
            stub = x < -34
            h = (1.57 if top else 2.74) if not stub else .93
            glazing(f, x, FRONT, z-(.12 if door else 0), width, h+(.28 if door else 0),
                    pane(), 2 if width < 2 else 4)
        if level in (1,2,3):
            for x in balconies:
                balcony(f, x, z-1.73)
    for x in (-32,32):
        entrance(f, x, FRONT)
        for side in (-1,1):
            b(EDGE, x+side*1.2, FRONT-.55, 14.49, .96, 1.33, 21.11)
        for i in range(6):
            glazing(f, x, FRONT-.2, 6.15+i*3.37, 1.4, 3.13, pane(), 2)
        b(EDGE, x, FRONT-.52, 18.57, 3.82, 1.69, 1.21)
        b(EDGE, x, FRONT-.55, 19.27, 3.94, 1.86, .19)
        b(EDGE, x, FRONT-.52, 4.45, 3.85, 1.64, .91)
    for x in (-22.03,-10.15,14.27,21.15,32.2):
        y = FRONT-(1.31 if x>30 else .58)
        b("ls_plinth", x, y, 19.36, 2.32, .83, .12)
        compressor(f, x-.51, y, 19.81)
        compressor(f, x+.51, y, 19.81)
        f.line("ls_joint", (x,y+.22,20.11), (x,y+.22,21.94), .042)
    for x in (-31.7, 32.12, 33.19, 31.02, -18.22,-9.1,11.51,35.16):
        compressor(f, x, FRONT-.83, 4.36 if abs(abs(x)-32)<1.4 else .56)
    for x in (-33.84,-9.9,13.96,33.84):
        f.line("ls_joint", (x,FRONT-.42,.19), (x,FRONT-.42,21.92), .056)

    # A single vertical run is visible on the west gable. The far side is inferred.
    for sign in (-1,1):
        gable = photo.Frame("", f.center, f.angle+sign*math.pi/2)
        gable.geo = f.geo
        for i in range(1,6):
            glazing(gable, .2, -41, 3.07+i*FLOOR, 1.96, 1.61 if i==5 else 2.59, pane())
        gable.box("ls_reveal", .2, -41.16, 1.6, 1.97, .37, 3.1)
        entrance(gable, .2, -41.1)
    rear = photo.Frame("", f.center, f.angle+math.pi)
    rear.geo = f.geo
    for i in range(6):
        for j in range(-9,10):
            glazing(rear, j*4.2, FRONT-(.13 if not i else 0), 1.92 if not i else 3.07+i*FLOOR,
                    2.26, 1.61 if i==5 else 2.52, pane())


def roof(f):
    def corners(cx, cy, w, d, z):
        return [(cx+sx*w/2, cy+sy*d/2, z) for sx,sy in ((-1,-1),(1,-1),(1,1),(-1,1))]

    def hip(cx, cy, w, d, z, run, rise):
        def course(v):
            return corners(cx,cy,w-2*run*v,d-2*run*v,z+v*rise)
        low, high = course(0), course(1)
        f.box(EDGE, cx, cy, z-.205, w+.17, d+.17, .41)
        f.box("ls_joint", cx, cy, z-.445, w-.13, d-.13, .074)
        for i in range(4):
            j = (i+1)%4
            f.face(TILE, low[i],low[j],high[j],high[i])
            f.line("ls_ridge",low[i],high[i],.072)
            for k in range(1,11):
                row = course(k/11)
                f.line("ls_tile_joint",row[i],row[j],.023,4)
            # Occasional standing seams on the long tiled stretches.
            count = math.ceil(math.dist(low[i],low[j])/12)
            for k in range(1,count):
                a, b = [Vector(p[i]).lerp(Vector(p[j]), k/count) for p in (low,high)]
                f.line("ls_ridge",a,b,.046)
        f.box(EDGE,cx,cy,z+rise+.125,w-2*run+.24,d-2*run+.24,.29)

    hip(0, 0, 84.32, 22.78, 22.12, 2.41, 1.58)
    f.box("qs_terrace", 0, 0, 23.993, 78.6, 17.2, .04)
    for sign in (-1,1):
        f.box(EDGE, 0, sign*8.94, 24.15, 79.41, .32, .52)
        f.box(EDGE, sign*39.53, 0, 24.15, .32, 17.72, .52)
    for x in (-32,.4,32):
        mid = abs(x)<1
        y = -6.48 if mid else -6.97
        w = 8.3 if mid else 7.9
        f.box(WALL, x, y, 23.45, w, 7.24, 3.48)
        if mid:
            f.box(EDGE,x,y-3.7,23.94,3.17,.65,2.57)
            f.box("ls_reveal",x+2.7,y-3.7,24.53,1.42,.22,1.37)
        else:
            glazing(f, x, y-3.71, 23.7, 1.45, 2.28, "ls_room", 2)
        hip(x, y, w+2.32, 9.32, 25.34, 2.82, 2.1)
    # Offset behind the middle stair: five open bays under a flared white slab.
    x, y = 4.3, 4.03
    f.box(WALL,x,y,24.62,19,7.74,1.28)
    f.box(EDGE,x,y,25.25,20.17,8.82,.31)
    for i in range(6):
        for s in (-1,1):
            u, v = x+(i-2.5)*3.61, y+3.68*s
            f.box(WALL,u,v,26.33,.66,.69,2.03)
            f.box(EDGE,u,v,27.22,.82,.9,.28)
    a, b = corners(x,y,19.87,8.71,27.29), corners(x,y,23.38,11.23,28.45)
    f.face("ls_plinth",*reversed(a))
    for i in range(4):
        j=(i+1)%4
        f.face(WALL,a[i],a[j],b[j],b[i])
    f.box(EDGE,x,y,28.54,23.41,11.26,.22)


def grounds(f):
    rng = random.Random(9211)
    b = f.box
    b("qs_turf", -.51, -26.94, .035, 86, 21.97, .067)
    b("qs_slab", -1, -14.48, .126, 90, 2.18, .105)
    for x in (-32, -25.4, 5, 14.9, 32):
        b("qs_slab", x, -11.93, .124, 3.6, 3.25, .106)
    for s in (-1,1):
        b("qs_slab", s*42.19, -6.74, .116, 2.29, 13.72, .105)
    for x in range(-44,43,2):
        b("ls_joint", x, -14.48, .18, .019, 2.16, .006)

    def sapling(x, y, scale, mature=False):
        def point(u,v,z):
            return x+u*scale,y+v*scale,z*scale
        f.line("ls_bark",point(0,0,.02),point(.13,0,3.3),.039*scale)
        for j in range(3):
            a = j*math.tau/3
            f.line("ls_bark",point(math.cos(a)*.79,math.sin(a)*.79,0),
                   point(.05,0,1.83),.024*scale)
        for j in range(8):
            a = j*2.4
            u,v,h = math.cos(a)*.78,math.sin(a)*.78,2.51+j*.3
            f.line("ls_bark",point(.11,0,h-.95),point(u,v,h),.019*scale)
            # Broken leaf clusters leave the fine open structure of the young trees visible.
            for k in range(7 if mature else 4):
                t = a+k*2.4
                radius = rng.uniform(.19,.39) if mature else rng.uniform(.09,.24)
                du, dv = math.cos(t)*radius, math.sin(t)*radius
                x1, y1, z1 = u+du, v+dv, h+rng.uniform(-.18,.4)
                tips = [(x1-du,y1-dv,z1-.12),(x1+du,y1+dv,z1+radius),
                        (x1-dv,y1+du,z1),(x1+dv,y1-du,z1),(x1,y1,z1+.21)]
                mat = rng.choice(("ls_sage","ls_leaf","leaf_laurel") if mature else ("ls_leaf","ls_tip","ls_sage"))
                f.geo.add(mat,[f.pos(*point(*xyz)) for xyz in tips],
                          [(0,3,4),(3,1,4),(1,2,4),(2,0,4),(0,2,1,3)])
    for x in (-39,-29,-21,-11,1.8,9.1,21.3,28,37.4):
        sapling(x,-12.59,rng.uniform(.9,1.37),True)
    for i in range(8):
        for j in range(5):
            sapling(-35+5.7*i+rng.uniform(-.7,.7), -19-4.5*j+rng.uniform(-.8,.8),
                    rng.uniform(.82,1.21))
    for x, y in ((37,-17),(41,-23),(40,-34)):
        sapling(x,y,1.34,True)
    for i in range(8):
        b("ls_plinth",19.2,-21.3-2*i,.126,1.12,1.98,.05)
        f.line("ls_reveal",(20.41,-21.3-2*i,.03),(20.41,-21.3-2*i,.148),.31,12)
    # The fence ends at the south access drive. Leave the path to gate 1 open.
    for left,right in ((-58,25.5),(36.5,49.7)):
        b("ls_fence",(left+right)/2,41.4,1.15,right-left,.14,2.3)
        for i in range(math.ceil((right-left)/2)):
            b("ls_sage",left+2*i,41.31,1.15,.055,.053,2.3)
    b("qs_slab",43,39.52,.062,13.25,3.42,.076)
    for i in range(10):
        x, y = 37.21+i*1.21, 39.58+rng.uniform(-.24,.24)
        for sign in (-1,1):
            f.line(FRAME,(x-.09,y+sign*.61,.37),(x+.09,y+sign*.61,.37),.266,10)
            f.line("ls_joint",(x-.1,y+sign*.61,.37),(x+.1,y+sign*.61,.37),.116,8)
        b(rng.choice((EDGE,"ls_door","ls_sky",FRAME)),x,y,.61,.49,1.37,.37)
        b(FRAME,x,y+.21,.88,.48,.76,.14)
        f.line(FRAME,(x,y-.61,.46),(x,y-.46,1.19),.05)
        f.line(FRAME,(x-.34,y-.46,1.19),(x+.34,y-.46,1.19),.039)
    # Vegetation visible beyond the fence, with a gap on both sides of the gate.
    tree = import_module("refine-qingyun").tree
    for i in range(25):
        x = -72+i*7.4
        if abs(x-32)<9:
            continue
        tree(f,x,rng.uniform(58,73),rng.uniform(7,13),rng.uniform(3.1,5.3),790+i)
    for i in range(5):
        sapling(57+i*2.8,-3+i*5,1.58,True)
    for i in range(9):
        sapling(-48,-19+4.6*i,1.81,True)


def road_details(site):
    # Use the actual road centreline and follow its slight angle to the building.
    nodes = photo.layout.LAYOUT["nodes"]
    a, b = (photo.aerial.ground(nodes[key]) for key in ("TD5","TD6"))
    d = (b-a).normalized()
    lane = photo.Frame("",a,math.atan2(d.y,d.x))
    lane.geo = site.geo
    roads = import_module("campus-roads")
    for x, y in ((9,-3.92),(32,3.95),(52,-3.95),(67,3.89)):
        roads.lamps(lane,x,y,sign=-1 if y>0 else 1)
    for x in (15.03, 62.8):
        for sign in (-1,1):
            lane.box("qs_gold",x+sign*1.81,0,.14,.103,3.84,.012)
            lane.box("qs_gold",x,sign*1.88,.14,3.65,.103,.012)
    for dx in (-.51,.51):
        x, y = 8.6+dx,-5.74
        lane.line("ls_door",(x,y,.08),(x,y,.87),.117,9)
        lane.line("ls_door",(x,y-.26,.62),(x,y+.26,.62),.086,9)
    return lane


def apply(records):
    materials()
    entry = next(item for item in photo.layout.LAYOUT["buildings"] if item["id"]=="R11")
    corners = [photo.aerial.ground(i) for i in entry["outline"]]
    center = sum(corners,Vector((0,0)))/4
    axis = corners[0]-corners[1]
    angle = math.atan2(axis.y,axis.x)
    old = next(node for node in bpy.data.objects if node.get("campusId")=="R11")
    photo.aerial.remove_building(old)
    if bpy.data.objects.get(SITE):
        photo.aerial.remove_building(bpy.data.objects[SITE])
    f = photo.Frame("鹿鸣苑南侧长楼 · 六层与三座坡顶",center,angle)
    facade(f)
    roof(f)
    node = f.geo.make()
    node["campusId"] = "R11"
    site = photo.Frame(SITE, center,angle)
    grounds(site)
    lane = road_details(site)
    site_root = site.geo.make()
    # Use a private, temporary font datablock. The road lettering is converted to meshes.
    font = bpy.data.fonts.load("C:/Windows/Fonts/simhei.ttf",check_existing=False)
    for x in (15.03,62.8):
        for label, delta in (("消防通道",.62),("禁止占用",-.62)):
            photo.stamp(site_root,"长楼西侧路面标线",label,lane.pos(x+delta,0,.152),
                        .79, Vector((*-lane.side,0)), Vector((*lane.axis,0)), "qs_gold",font)
    bpy.data.fonts.remove(font,do_unlink=True)

    eye = (74.6,-64,26.55)
    def ninth(target,label):
        return dict(f.view(eye,target,label),verticalFov=42.8,frameAspect=4/3,daylight=True)
    front = ninth((7,9,16.5),"从②号楼九楼看长楼")
    road = ninth((24,22,8.8),"九楼看西侧路口")
    records["R11"].update(
        evidence="实拍参照", aliases=["鹿鸣苑长楼","南侧长楼","鹿鸣苑南端楼"],
        description="从鹿鸣苑 2 号楼九楼向南看，长楼的两组玻璃阳台各跨三层。蓝灰坡檐上方有三座小坡顶，后排是白色架空顶棚。",
        reference=entry["note"]+" 拍摄位置按九楼高度和画面透视估算。",
        approachView=front, panoramaView=road,
        streetView=f.view((39,-29,1.75),(16,-10,8.85),"走到楼前步道"))
    records["R04"]["approachView"] = dict(front,label="九楼看南侧长楼")
    records["R04"]["panoramaView"] = road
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
    apply({feature["id"]:feature for feature in catalog["features"]})
    photo.layout.save_scene(catalog,output)
