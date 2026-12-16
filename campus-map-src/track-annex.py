"""Rebuild the small tiled annex west of Zijin Dining Hall from field photos."""
from importlib import import_module
from pathlib import Path
import hashlib
import json
import math
import random
import sys

import bpy
from mathutils import Vector

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
photo = import_module("refine-photo-details")
g = photo.g
qing = import_module("refine-qingyun")
MOSAIC, BASE = "entry_mosaic", "care_ashlar"
FRAME, PANE, PAINT = "annex_frame", "annex_glass", "annex_white"
STEEL, EDGE, BLUE = "annex_metal", "annex_edge", "annex_tile"
BANK = "子衿餐厅西侧 · 配楼小池"


def materials():
    photo.aerial.materials()
    for name, tint, rough in (
        (FRAME, "30343A", .57), (PANE, "374658", .24), (PAINT, "F4F2E9", .69),
        (STEEL, "92948F", .62), (EDGE, "C3BCAC", .83), (BLUE, "507297", .47),
        ("annex_sign", "2376AB", .67), ("annex_rock", "665B51", .96),
        ("annex_reed", "526636", .98)
    ):
        if name not in g.materials:
            g.material(name, tint, rough)
    # Restored Blender materials have no stored real-world UV scale.
    for name, repeat in ((MOSAIC, .72), (BASE, 1.42), ("entry_tile_roof", 1.45)):
        g.materials[name] = (g.materials[name][0], repeat)


def elevation(f, angle, offset):
    # x goes right when standing outside the wall. Negative y projects outward.
    turn = f.angle + angle
    wall = photo.Frame("", f.center + Vector((math.sin(turn), -math.cos(turn))) * offset, turn)
    wall.geo = f.geo
    return wall


def window(w, x, width=1.34, vent=False):
    b = w.box
    z = 2.24
    b(EDGE, x, -.025, z, width+.13, .07, 1.71)
    b(FRAME, x, -.068, z, width, .065, 1.61)
    for s in (-1, 1):
        b(PANE, x+s*(width-.06)/4, -.106, z, width/2-.09, .026, 1.49)
    b(FRAME, x, -.127, z, .045, .036, 1.54)
    b(BASE, x, -.101, 1.41, width+.14, .22, .064)
    if vent:
        w.line(STEEL, (x, 0, 3.54), (x, -.07, 3.54), .227, 24)
        w.line(FRAME, (x, -.07, 3.54), (x, -.084, 3.54), .193, 24)
        for i in range(-2, 3):
            b(STEEL, x, -.095, 3.54+i*.061, .332-abs(i)*.04, .024, .014)


def door(w, x, vents=False):
    b = w.box
    b(STEEL, x, -.051, 1.655, 1.93, .12, 2.43)
    for s in (-1, 1):
        b(PAINT, x+s*.463, -.116, 1.64, .912, .04, 2.35)
        if vents:
            for k in range(5):
                b(STEEL, x+s*(.102+.143*k), -.142, 1.89, .118, .023, .22)
                for j in (-1, 0, 1):
                    b(FRAME, x+s*(.102+.143*k), -.16, 1.89+.051*j, .106, .018, .015)
        for z in (.81, 2.45):
            b(STEEL, x+s*.91, -.151, z, .046, .037, .13)
    b(FRAME, x, -.174, 1.57, .47, .063, .052)
    b(FRAME, x+.063, -.176, 1.49, .056, .06, .158)
    b("annex_sign", x-1.16, -.041, 2.14, .31, .063, .12)
    b(PAINT, x-1.16, -.078, 2.14, .228, .012, .022)


def condenser(w, x, z, size=1):
    b = w.box
    for s in (-1, 1):
        b(STEEL, x+s*.36*size, -.274, z-.381*size, .044, .54, .051)
        w.line(STEEL, (x+s*.36*size, -.5, z-.39*size),
               (x+s*.36*size, -.05, z-.60*size), .021)
    b(PAINT, x, -.293, z, 1.05*size, .44, .716*size)
    cx = x-.129*size
    w.line(FRAME, (cx, -.505, z), (cx, -.535, z), .302*size, 24)
    for j in range(-6, 7):
        b(STEEL, cx, -.547, z+.043*j*size, 2*size*math.sqrt(.3**2-(.043*j)**2), .019, .018)
    for j in (-1, 0, 1):
        b(STEEL, cx+j*.125*size, -.56, z, .014, .018, .53*size)
    b("annex_sign", x+.342*size, -.526, z+.185*size, .17*size, .019, .061)
    w.line(STEEL, (x+.48*size, -.25, z+.08), (x+.55*size, -.076, z+.9), .026)


def steps(w, x, span):
    for i in range(3):
        depth = 1.55-.326*i
        w.box(EDGE, x, -depth/2, .075+i*.15, span, depth, .15)
        w.box("qs_stone", x, -depth+.03, .132+i*.15, span+.047, .118, .036)


def elevations(f, a, b):
    n = elevation(f, math.pi, b)
    s = elevation(f, 0, b)
    e = elevation(f, math.pi/2, a)
    w = elevation(f, -math.pi/2, a)
    # Pond elevation, including the wide three-bay air intake.
    n.box(FRAME, -4.68, -.061, 2.33, 3.48, .126, 1.64)
    for j in range(18):
        n.box("aerial_metal", -4.68, -.143, 1.57+.089*j, 3.39, .078, .044)
    for x in (-5.25, -4.11):
        n.box(FRAME, x, -.196, 2.33, .052, .057, 1.64)
    for x in (.86, 9.03):
        window(n, x, 1.41, True)
    for x in (3.65, 6.63):
        door(n, x, True)
    steps(n, 5.09, 10.81)
    condenser(n, -.96, .68, 1.21)
    condenser(n, 2.04, 1.17, .76)
    for x in (-8.64, 8.64):
        door(s, x)
    for x in (-4.42, -1.97, 1.97, 4.42):
        window(s, x, 1.46)
    steps(s, 0, 2*a-.13)
    for x in (-6.35, -3.96, -1.56, 1.1):
        window(e, x, 1.21)
    door(e, 4.8)
    steps(e, 4.72, 4.81)
    for x in (-6.23, -2.09, -.19, 2.21, 4.07, 6.33):
        window(w, x, 1.16)
    condenser(w, -6.19, .902, .81)
    condenser(w, -3.71, .883, .78)
    for wall, length in ((w, b), (e, b), (n, a), (s, a)):
        for sign in (-1, 1):
            x = sign*(length-.274)
            wall.line(PAINT, (x, -.151, 4.16), (x, -.151, .23), .062, 10)
            wall.line(PAINT, (x, -.151, .23), (x, -.386, .132), .061, 10)
            for z in (.53, 2.08, 3.58):
                wall.box(EDGE, x, -.106, z, .15, .247, .039)
        for i in range(-2, 3):
            wall.box(MOSAIC, i*length*.395, -.477, 3.97, .18, .96, .19)
    w.box(FRAME, 0, -.55, .035, 2*b, .224, .061)
    for i in range(-80, 81):
        w.box(STEEL, i*.097, -.55, .071, .039, .228, .014)
    for x, radius in ((-.38, .063), (.07, .049)):
        e.line(STEEL, (x, -.79, .1), (x, -.79, .48), radius)
        e.line(STEEL, (x, -.79, .48), (x, 0, .48), radius)


def tiled_roof(f, a, b):
    for z, over, h, mat in ((4.13, .95, .22, MOSAIC), (4.26, 1.01, .057, EDGE),
                            (4.345, 1.05, .116, MOSAIC)):
        f.box(mat, 0, 0, z, 2*(a+over), 2*(b+over), h)
    rise, run = 1.11, 2.35
    a += .88
    b += .88
    f.box("aerial_terrace", 0, 0, 5.456, 2*(a-run), 2*(b-run), .11)
    for j, length in enumerate((a, b, a, b)):
        w = elevation(f, j*math.pi/2, b if j%2 == 0 else a)
        t = length-run
        w.face("entry_tile_roof", (-length, 0, 4.4), (length, 0, 4.4),
               (t, run, 5.51), (-t, run, 5.51))
        w.box(MOSAIC, 0, run, 5.545, 2*t+.17, .17, .111)
        # Individual convex rolls end on the diagonal hip, even at the corners.
        for k in range(-int(length/.185), int(length/.185)+1):
            x = k*.185
            dy = min(run, length-abs(x))
            w.line(BLUE, (x, 0, 4.4), (x, dy, 4.4+rise*dy/run), .041, 6)
        for k in range(1, 9):
            y = run*k/9
            w.box("aerial_roof_shadow", 0, y, 4.425+rise*k/9,
                  2*(length-y), .025, .023)
        w.line(BLUE, (-length, 0, 4.44), (-t, run, 5.56), .089, 10)


def pond(f):
    # Use the same shallow water level as the channel just north of the footpath.
    bank = photo.Frame(BANK, f.center, f.angle)
    # Select the small pool next to the building even if the water layer is reordered.
    probe = f.pos(4, 16, 0).xy
    loops = ([photo.aerial.ground(p) for p in shore] for shore in photo.layout.LAYOUT["waters"])
    ring = next(loop for loop in loops if g.contains(probe, loop))
    photo.aerial.flat(bank.geo, "water", ring, .026)
    rng = random.Random(958)
    def outer(i, width, z):
        p = ring[i]
        dx, dy = (ring[(i+1) % len(ring)]-ring[i-1]).normalized()
        return Vector((p.x+dy*width, p.y-dx*width, z))
    for i in range(len(ring)):
        j = (i+1) % len(ring)
        for lo, hi, z0, z1, mat in ((-.052, .13, .008, .113, "soil_bank"),
                                     (.13, .48, .113, .18, "grass_bank"),
                                     (.48, 1.32, .18, -.014, "grass_bank")):
            bank.geo.quad(mat, outer(i,lo,z0), outer(i,hi,z1), outer(j,hi,z1), outer(j,lo,z0))
        for k in range(rng.randrange(3, 12)):
            root = outer(i,.062,.055).lerp(outer(j,.062,.055), rng.random())
            for sign in (-1, 1):
                bank.geo.add("annex_reed", [root,root+Vector((.024,.013*sign,0)),
                              root+Vector((sign*.066,rng.uniform(-.09,.09),rng.uniform(.12,.32)))],
                             [(0,1,2)])
    for i in (1, 4, 6, 9, 16, 21, 25, 30):
        p = outer(i, .19, .084).xy-f.center
        qing.oval(bank, "annex_rock", p.dot(f.axis), p.dot(f.side), .135,
                  rng.uniform(.38,.71), .43, rng.uniform(.22,.41), i*86)
    # A small sign on the footpath side, facing the observer across the pond.
    sign = photo.Frame("", f.pos(13.3,20.38,0).xy, f.angle+2.51)
    sign.geo = bank.geo
    sign.line(STEEL, (0,0,0), (0,0,1.15), .032)
    sign.box("annex_sign", 0, 0, .951, 1.018, .046, .667)
    sign.box(PAINT, 0, -.026, .666, 1.018, .012, .081)
    for i, (x,y,h,r) in enumerate(((-16,-8,12.4,3.15),(-19.2,9.5,13,3.24),(-7,-13,7,2.65),
                                  (8,-14,8.7,2.86),(22,8,7,2.8),(21,17,6,2.35),
                                  (-22,-4,12,3.05),(-21,2,14.6,3.42),(-17,-18,12.7,3))):
        qing.tree(bank, x,y,h,r,2026+i,.036)
    for i, (x,y) in enumerate(((-3,-12), (7,-12.7), (-16,1), (-12.8,10))):
        qing.oval(bank, "annex_rock", x,y,.134,.71,.45,.48,i+24)
    node = bank.geo.make()
    font = bpy.data.fonts.load("C:/Windows/Fonts/simhei.ttf", check_existing=False)
    for k, label in enumerate(("水深危险", "请勿靠近")):
        photo.stamp(node, "池边提示 · "+label, label, sign.pos(0,-.029,1.133-k*.262),
                    .224, sign.axis.to_3d(), photo.UP, PAINT, font, .002)
    bpy.data.fonts.remove(font, do_unlink=True)


def apply(record):
    materials()
    roots = [n for n in bpy.data.objects if n.get("campusId") == "P09" or n.name == BANK]
    for node in roots:
        photo.aerial.remove_building(node)
    entry = next(b for b in photo.layout.LAYOUT["buildings"] if b["id"]=="P09")
    nw, ne, se, sw = [photo.aerial.ground(p) for p in entry["outline"]]
    axis = ne-nw
    f = photo.Frame("P09 · 田径场东北侧单层配楼", (nw+se)/2, math.atan2(axis.y,axis.x))
    a, b = axis.length/2, (sw-nw).length/2
    f.box(BASE, 0,0,.45, 2*a+.04,2*b+.04,.92)
    f.box(MOSAIC, 0,0,2.49, 2*a,2*b,3.16)
    elevations(f, a, b)
    tiled_roof(f, a, b)
    node = f.geo.make()
    node["campusId"] = "P09"
    for child in node.children:
        if child.active_material.name not in (MOSAIC, BASE, "entry_tile_roof", "qs_stone"):
            child.data.uv_layers.remove(child.data.uv_layers[0])
    pond(f)
    def camera(where, at, label, angle):
        return dict(f.view(where, at, label), verticalFov=angle, frameAspect=1.4, daylight=True)
    record.update(aliases=entry["aliases"], evidence="实拍参照",
                  description="子衿餐厅西侧、弘毅田径场东北角的单层配楼。蓝瓦宽檐下，临水一侧有一排百叶窗和两组白色双开门。",
                  reference="外墙、门窗、台阶与池岸参照现场照片。建筑尺寸、屋顶内侧、树木和水岸轮廓为估建。",
                  approachView=camera((20.4,25.4,2.16), (1.9,5.1,2.06), "隔池看蓝瓦配楼", 46),
                  streetView=camera((-18.5,12.4,1.85), (-10.1,4.14,2.13), "从路口看配楼西墙", 56),
                  reverseView=camera((-14.4,-24.2,2.07), (0,-5.6,2.08), "南侧台阶与双开门", 47),
                  courtyardView=camera((-30,66,21), (25,7,4.8), "俯瞰配楼与子衿餐厅", 45))
    bpy.context.view_layer.update()


if __name__ == "__main__":
    source, output = (Path(arg).resolve() for arg in sys.argv[sys.argv.index("--")+1:])
    catalog = json.loads(source.read_text(encoding="utf-8"))
    network = json.loads((output/"network.json").read_text(encoding="utf-8"))
    digest = hashlib.sha256((HERE/"campus-layout.json").read_bytes()).hexdigest()
    if network["layout"] != digest:
        raise RuntimeError("Re-run compile-roads.py for the current layout")
    roads = next(o for o in bpy.data.objects if o.get("layoutHash"))
    if roads["layoutHash"] != digest:
        photo.aerial.materials()
        photo.aerial.remove_building(roads)
        import_module("campus-roads").surface_network(network)
    apply(next(rec for rec in catalog["features"] if rec["id"] == "P09"))
    photo.layout.save_scene(catalog, output)
