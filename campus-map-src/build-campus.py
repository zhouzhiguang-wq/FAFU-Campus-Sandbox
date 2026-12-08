from pathlib import Path
import json
import math
import random
import sys

import bpy
from mathutils import Vector
from mathutils.geometry import delaunay_2d_cdt

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import geometry as g

PLAN = json.loads((HERE / "plan.json").read_text(encoding="utf-8"))
UNVERIFIED = {"T06", "T07", "T08", "T09", "T10"}
UPDATED = {"P01", "P02", "P03", "R01", "R02", "R03", "R04", "P06"}
OUT = HERE / "out"
OUT.mkdir(exist_ok=True)
FONT = bpy.data.fonts.load("C:/Windows/Fonts/simhei.ttf", check_existing=True)
CATALOG = {}

for material in bpy.data.materials:
    g.materials[material.name] = (material, {
        "stone": 1.7, "asphalt": 1.05, "sidewalk": 2.4, "grass": 2.7,
    }.get(material.name, 2.0))
for name, tint in {
    "gate_tile": "9E4D3C", "gate_tile_ridge": "70362C", "gate_relief": "96A2A4",
    "gate_paving": "C4C2B9", "campus_lane": "585961", "roof_terrace": "A29C90",
    "window_return": "6A7072", "planned_outline": "8A8066", "signal_red": "C92828",
    "yellow": "BFA24F", "field_path": "A7A897", "field_garden": "65774D",
    "court_green": "3C785D", "court_red": "996B54", "garden_paving": "B5AD96",
}.items():
    if name not in g.materials:
        g.material(name, tint)


def register(obj, key, name, kind, evidence, description):
    obj["campusId"] = key
    CATALOG[key] = {"id": key, "name": name, "kind": kind, "evidence": evidence,
                    "description": description}


def delete_tree(obj):
    for child in list(obj.children):
        delete_tree(child)
    bpy.data.objects.remove(obj, do_unlink=True)


def feature_group(name, parts):
    parent = bpy.data.objects.new(name, None)
    bpy.context.collection.objects.link(parent)
    for obj in tuple(bpy.data.objects):
        if any(obj.name.startswith(prefix) for prefix in parts):
            parent_name = obj.parent.name if obj.parent else ""
            if not any(parent_name.startswith(prefix) for prefix in parts):
                previous = obj.matrix_world.copy()
                obj.parent = parent
                obj.matrix_world = previous
    if not parent.children:
        raise ValueError(f"No geometry for {name}")
    return parent


def footprint_surface(geo, loops, mat, z):
    coords = [Vector(p) for ring in loops for p in ring]
    faces = []
    offset = 0
    for ring in loops:
        faces.append(list(range(offset, offset + len(ring))))
        offset += len(ring)
    points, _, triangles, *_ = delaunay_2d_cdt(coords, [], faces, 0, 0.00001)
    for triangle in triangles:
        p = sum((points[i] for i in triangle), Vector((0, 0))) / 3
        if g.contains(p, loops[0]) and not any(g.contains(p, ring) for ring in loops[1:]):
            geo.add(mat, [(*points[i], z) for i in triangle], [(0, 1, 2)])


def ring_orientation(ring):
    return math.copysign(1, sum(a[0]*b[1] - a[1]*b[0]
                                for a, b in zip(ring, ring[1:] + ring[:1])))


def facade(geo, ring, outer, floor_count, h, residence, seed):
    orientation = ring_orientation(ring) * (1 if outer else -1)
    for edge_index, (a, b) in enumerate(zip(ring, ring[1:] + ring[:1])):
        dx, dy = b[0] - a[0], b[1] - a[1]
        length = math.hypot(dx, dy)
        ux, uy = dx / length, dy / length
        nx, ny = orientation * uy, -orientation * ux
        turn = math.atan2(uy, ux)

        def point(s, outward, z):
            return (a[0]+ux*s+nx*outward, a[1]+uy*s+ny*outward, z)

        def band(mat, z, depth, height, offset):
            geo.box(mat, point(length/2, offset, z), (length+.15, depth, height), turn)

        vertices = [(*a, .05), (*b, .05), (*b, h), (*a, h)]
        if orientation < 0:
            vertices.reverse()
        geo.quad(f"tile_{seed % 6}", *vertices)
        band("stone_dark", .32, .29, .65, .02)
        band("stone_light", 3.30, .40, .28, .04)
        band("roof_band", h-.24, .68, .48, .09)
        band("roof", h+.08, 1.07, .30, .16)
        band("stone_light", h+.38, .32, .36, .10)
        bays = max(1, round(length / (3.7 if residence else 4.65)))
        bay = length / bays
        pitch = (h - .8) / floor_count
        for column in range(bays):
            position = (column + .5) * bay
            portal = outer and edge_index % 2 == 0 and length > 16 and column == bays // 2
            for floor in range(floor_count):
                z = .43 + (floor + .55) * pitch
                balcony = residence and floor > 0 and column % 3 != 0
                width = min(bay*.65, 2.75 if balcony else 2.9)
                height = pitch * (.8 if balcony or (portal and not floor) else .57)
                glass = f"glass_{(seed+floor*3+column) % 8}"
                geo.box("window_return", point(position, .025, z),
                        (width+.21, .12, height+.16), turn)
                geo.box(glass, point(position, .101, z), (width, .052, height), turn)
                geo.box("mullion", point(position, .139, z), (.075, .077, height), turn)
                geo.box("mullion", point(position, .139, z+.12), (width, .077, .065), turn)
                geo.box("stone_light", point(position, .16, z-height/2-.055),
                        (width+.23, .33, .13), turn)
                if balcony:
                    slab = z - height/2
                    geo.box("stone", point(position, .63, slab), (width+.28, 1.27, .19), turn)
                    geo.box("glass_3", point(position, 1.22, slab+.51), (width+.18, .08, .91), turn)
                    geo.box("mullion", point(position, 1.24, slab+.99), (width+.18, .1, .075), turn)
                    for side in (-1, 1):
                        geo.box("stone_light", point(position+side*(width+.1)/2, .71, z+.04),
                                (.12, 1.04, height), turn)
            if portal:
                for side in (-1, 1):
                    geo.box("stone_light", point(position+side*width*.57, 1.44, 1.57),
                            (.31, .38, 3.04), turn)
                geo.box("roof_band", point(position, 1.14, 3.19), (width+1.11, 2.25, .28), turn)
                for step in range(3):
                    geo.box("stone_light", point(position, 1.07+step*.29, .27-step*.076),
                            (width+1.1+step*.19, 2.12, .12), turn)


def hip(geo, mat, center, dimensions, turn, top):
    x, y, z = center
    length, width = dimensions
    a, b = length/2, width/2
    ridge = max(a - b*.9, .1)
    coordinates = [(-a,-b,z), (a,-b,z), (a,b,z), (-a,b,z), (-ridge,0,z+top), (ridge,0,z+top)]
    c, s = math.cos(turn), math.sin(turn)
    geo.add(mat, [(x+a*c-b*s, y+a*s+b*c, h) for a,b,h in coordinates],
            [(0,1,5,4),(1,2,5),(2,3,4,5),(3,0,4)])


def detailed_building(item):
    key, name, kind = item["id"], item["name"], item["kind"]
    loops = [g.xy_path(item["outline"]), *[g.xy_path(h) for h in item["holes"]]]
    geo = g.Geometry(f"{key} {name}")
    h = item["displayHeight"]
    residence = kind == "residence"
    floors = round(h/(3.05 if residence else 3.65))
    seed = int(key[1:])
    for i, ring in enumerate(loops):
        facade(geo, ring, i == 0, floors, h, residence, seed)
    footprint_surface(geo, loops, "roof_terrace", h+.045)
    if len(loops) > 1:
        for court in loops[1:]:
            footprint_surface(geo, [court], "gate_paving", .075)
    for a, b in zip(loops[0], loops[0][1:] + loops[0][:1]):
        length = math.dist(a, b)
        if length < 20:
            continue
        ang = math.atan2(b[1]-a[1], b[0]-a[0])
        side = ring_orientation(loops[0])
        inset = 2.35
        center = ((a[0]+b[0])/2 - side*math.sin(ang)*-inset,
                  (a[1]+b[1])/2 + side*math.cos(ang)*inset, h+.28)
        hip(geo, "roof", center, (length-.8, 4.9), ang, .96)
    parent = geo.make()
    register(parent, key, name, kind, "外观估建",
             "按总平面和可辨影像布置外墙与楼间关系。窗格、入口及屋面细节为估建。")


for old in tuple(obj.name for obj in bpy.data.objects
                 if obj.get("id") in UNVERIFIED.union({
                     item["id"] for item in PLAN["buildings"] if item["id"] not in UPDATED
                 })):
    if obj := bpy.data.objects.get(old):
        delete_tree(obj)

for item in PLAN["buildings"]:
    key = item["id"]
    if key in UPDATED or key == "P07":
        continue
    if key in UNVERIFIED:
        geo = g.Geometry(f"{key} {item['name']} · 总图轮廓")
        for plan_ring in [item["outline"], *item["holes"]]:
            ring = g.xy_path(plan_ring)
            g.road_strip(geo, ring + [ring[0]], .72, .19, "planned_outline")
        obj = geo.make()
        register(obj, key, item["name"], "planned", "总图待核", "卫星影像暂未确认楼体，只显示总平面位置。")
        continue
    detailed_building(item)

for extra in (
    {"id":"R11","name":"鹿鸣苑南端楼","kind":"residence","displayHeight":18,
     "outline":[[854,755],[947,777],[942,806],[848,783]],"holes":[]},
    {"id":"P09","name":"田径场东北侧配套楼","kind":"public","displayHeight":10,
     "outline":[[701,531],[723,535],[718,562],[696,558]],"holes":[]},
):
    detailed_building(extra)
    PLAN["buildings"].append(extra)

for key, name, kind, prefix, description in (
    ("P01", "博文图书馆", "public", ("博文图书馆 ·",), "蓝灰色屋面、弧形翼楼和逐层采光窗。"),
    ("P02", "观澜报告厅", "public", ("观澜报告厅 ·",), "入口台阶、立柱门廊及宽坡屋顶。"),
    ("P08", "汇智报告厅", "public", ("汇智报告厅 ·",), "竖向采光窗、挑檐和相邻连廊。"),
    ("P03", "仁德楼", "public", ("仁德楼 ·", "福建农林大学"), "石色立面、竖向玻璃幕墙、北入口和屋顶校名。"),
    ("P06", "弘毅文体馆", "sports", ("P06 弘毅文体馆",), "场馆的深色屋面、入口和看台。"),
    ("S01", "弘毅田径场", "sports", ("弘毅田径场",), "草坪分带、球门、跑道及照明。"),
    ("R01", "鹤鸣苑 1", "residence", ("鹤鸣苑 1 ·",), "回字形楼组、蓝灰屋顶和宿舍阳台。"),
    ("R02", "鹤鸣苑 2", "residence", ("鹤鸣苑 2 ·",), "回字形楼组、蓝灰屋顶和宿舍阳台。"),
    ("R03", "鹿鸣苑 1", "residence", ("鹿鸣苑 1 ·",), "回字形楼组、蓝灰屋顶和宿舍阳台。"),
    ("R04", "鹿鸣苑 2 号楼", "residence", ("R04 鹿鸣苑 2",), "照片中的端部坡顶、纵向百叶和宿舍阳台。"),
    ("B01", "安邦桥", "landmark", ("安邦桥 ·",), "石栏板、桥面起拱和一大两小的三孔石拱。"),
    ("B02", "济世桥", "landmark", ("济世桥 ·",), "石栏板、桥面起拱和一大两小的三孔石拱。"),
    ("L03", "水岸草亭", "landmark", ("水岸草亭 ·",), "水边的茅草坡顶、木柱、栏杆和园路。"),
):
    # Create a parent after selecting existing parts so it cannot parent itself.
    group = feature_group(f"校园 · {name}", prefix)
    evidence = "实拍参照" if key not in {"R01","R02","R03"} else "外观估建"
    register(group, key, name, kind, evidence, description)


def north_gate():
    geo = g.Geometry("北门 · 门楼、铺地和路口")
    origin = g.xy(680, 104)
    bearing = math.radians(-12)
    c, s = math.cos(bearing), math.sin(bearing)

    def p(x, y, z):
        return (origin[0]+x*c-y*s, origin[1]+x*s+y*c, z)

    def box(mat, x, y, z, a, b, h, turn=0):
        geo.box(mat, p(x,y,z), (a,b,h), bearing+turn)

    def line(mat, a, b, radius, sides=8):
        geo.tube(mat, p(*a), p(*b), radius, sides=sides)

    def paving(mat, corners, z):
        geo.quad(mat, *(p(x,y,z) for x,y in corners))

    paving("asphalt", [(-110,8),(111,8),(111,33),(-110,33)], .172)
    paving("gate_paving", [(-91,-8),(86,-8),(86,10),(-91,10)], .178)
    paving("grass", [(-17,-9),(18,-9),(18,1),(-17,1)], .184)
    for x in range(-89, 88, 3):
        if -52 < x < -24 or 24 < x < 49:
            continue
        base_y = 7.9 - (1.8 * math.exp(-((abs(x)-36)/13)**2))
        box("stone", x,base_y,.28,.62,.62,.32)
        globe = [(0,0,.4)]
        for j in range(1,7):
            a = math.pi*j/7
            globe.extend((.39*math.sin(a)*math.cos(k*math.tau/12),
                          .39*math.sin(a)*math.sin(k*math.tau/12), .4*math.cos(a))
                         for k in range(12))
        globe.append((0,0,-.4))
        faces = [(0,1+i,1+(i+1)%12) for i in range(12)]
        faces.extend((1+j*12+i,13+j*12+i,13+j*12+(i+1)%12,1+j*12+(i+1)%12)
                     for j in range(5) for i in range(12))
        faces.extend((73,61+(i+1)%12,61+i) for i in range(12))
        geo.add("stone_light", [p(x+a,base_y+b,.77+z) for a,b,z in globe], faces)

    for x, direction, span in ((-21,-1,29), (21,1,26)):
        outer = x+direction*(span+1)
        mid = (x+outer)/2
        paving("asphalt", [(mid-7,-41),(mid+7,-41),(mid+7,10),(mid-7,10)], .187)
        for y in range(-37,6,8):
            box("white", mid,y,.195,.13,3.2,.021)
        box("tile_0",x,0,4.45,5.4,6.4,8.9)
        for h, width in ((.25,6.38),(.65,5.9),(7.65,5.94),(8.95,6.34),(9.35,7.4)):
            box("stone_light",x,0,h,width,width+.63,.42)
        geo.quad("glass_6", p(x-1.05,3.228,.94), p(x+1.05,3.228,.94),
                 p(x+.53,3.228,7.52), p(x-.45,3.228,7.52))
        line("mullion",(x-.14,3.25,1),(x-.02,3.25,7.5),.068)
        hip(geo,"gate_tile",p(x,0,9.6),(6.92,7.55),bearing,1.63)
        box("tile_0",outer,0,2.88,4.0,5.8,5.76)
        box("stone_light",(x+outer)/2,0,5.86,span+3.4,5.13,.79)
        hip(geo,"gate_tile",p(mid,0,6.35),(span+3.8,5.85),bearing,1.43)
        for i in range(round((span-2)/.58)):
            a = mid-(span-2)/2+i*.58
            for face in (-1,1):
                line("gate_tile_ridge",(a,0,7.79),(a,face*2.95,6.36),.023,5)
        box("glass_6",outer,2.92,2.52,2.1,.08,2.39)
        box("stone_light",outer,3.14,1.28,2.21,.53,.21)

    for direction, start, n in ((-1,-54,6),(1,52,3)):
        for segment in range(n):
            x = start+direction*(segment*7.2+3.6)
            box("stone",x,.48,1.24,6.97,.89,2.48)
            box("stone_light",x,.48,2.49,7.07,1.02,.22)
            box("stone_light",x+direction*3.54,.45,1.35,.38,1.02,2.7)
            box("gate_relief",x,.98,1.37,5.94,.19,1.57)
            for i in range(16):
                px = x-2.75+i*.34
                low = .85+.23*math.sin(i*2.4+segment)
                line("stone_dark",(px,1.095,low),(px+.29,1.11,low+.30+.31*abs(math.sin(i))),.038,5)
                line("stone_light",(px,1.111,low+.25),(px+.34,1.12,low+.31),.044,5)

    box("stone_dark",-3,2.48,.83,16.4,1.73,1.64)
    box("stone",-3,2.5,1.66,16.45,1.8,.17)
    for x in range(-15, 18):
        for direction in (-1,1):
            line("metal",(x,.9,.34),(x+direction*.55,.9,1.38),.034,5)
    for x in range(-41, 33, 5):
        for slope in (-1, 1):
            line("yellow",(x-6*slope,10,.201),(x+6*slope,31,.201),.071,6)
    for y in range(10, 32, 2):
        box("white",-55,y,.196,8.1,.98,.023)
    for x in (-49,56):
        line("metal",(x,10,.18),(x,10,5.8),.12)
        line("metal",(x,10,5.8),(x-5,10,5.8),.073)
        box("dark_metal",x-4.9,10,5.32,.49,.44,1.43)
        for i in range(3):
            box("signal_red" if i == 0 else "mullion",x-4.9,10.23,5.76-i*.43,.29,.085,.28)

    parent = geo.make()
    g.text_mesh("北门校名", "福建农林大学", p(-3,3.41,1.04), 1.07, "gold", bearing+math.pi, FONT)
    g.text_mesh("北门门牌", "旗山校区", p(21,3.29,2.09), .43, "gold", bearing+math.pi, FONT)
    for name in ("北门校名", "北门门牌"):
        if text := bpy.data.objects.get(name):
            text.parent = parent
    register(parent, "G01", "北门", "landmark", "实拍参照",
             "双门洞、红瓦门楼、玻璃竖窗、石浮雕墙、门前球形路桩和路口标线。")


north_gate()


def campus_routes():
    geo = g.Geometry("全校车行道和步道")
    water = [g.xy_path(ring) for ring in PLAN["waters"]]
    footprints = [g.xy_path(building["outline"]) for building in PLAN["buildings"]
                  if building["id"] not in UNVERIFIED | {"P07"}]
    water_and_buildings = water + footprints
    interpolated = [
        (road["size"]*g.S, road["path"], True) for road in PLAN["roads"][2:]
    ]
    interpolated.extend((width,path,False) for width,path in (
        (12,[(647,137),(641,176),(630,220),(627,249)]),
        (12,[(716,140),(705,173),(695,208),(688,228)]),
        (10,[(397,126),(460,114),(534,123),(643,141)]),
        (10,[(715,146),(801,165),(897,183),(998,209)]),
        (11,[(492,113),(466,207),(429,326),(372,505)]),
        (10,[(457,199),(541,224),(626,247)]),
        (9,[(699,230),(795,255),(893,281),(1009,315)]),
        (9,[(718,398),(767,423),(860,438),(975,461)]),
        (13,[(418,472),(465,526),(500,526),(560,552),(645,563),(707,575),(832,611),(958,648)]),
        (8,[(751,763),(755,712),(786,643),(825,586)]),
        (8,[(419,581),(466,534),(482,512),(510,505),(533,524),(559,556)]),
        (9,[(741,780),(752,799),(740,811)]),
    ))

    def draw_road(points, width, priority):
        if len(points) < 2:
            return
        edges = [(b-a).normalized() for a,b in zip(points,points[1:])]
        normals = [Vector((-e.y,e.x)) for e in edges]
        centers = []
        for before, after, point in zip([normals[0],*normals], [*normals,normals[-1]], points):
            normal = (before+after).normalized()
            centers.append((point, normal/max(.6,after.dot(normal))))
        for material, offset, level in (("sidewalk", width/2+1.4, .096), ("campus_lane", width/2, .128)):
            ring = [(center+normal*offset,center-normal*offset) for center,normal in centers]
            height = level+priority*.00085
            for (al,ar),(bl,br) in zip(ring,ring[1:]):
                geo.quad(material,(*al,height),(*ar,height),(*br,height),(*bl,height))

    for priority, (width,path,avoid_center) in enumerate(interpolated):
        points = [Vector(p) for p in g.xy_path(path)]
        dry = []
        for a,b in zip(points,points[1:]):
            count = max(1, math.ceil((b-a).length/4))
            for i in range(count):
                first,last = a.lerp(b,i/count),a.lerp(b,(i+1)/count)
                mid = (first+last)/2
                central = avoid_center and -145 < mid.x < 158 and 25 < mid.y < 370
                if central or any(g.contains(mid, ring) for ring in water_and_buildings):
                    draw_road(dry,width,priority)
                    dry.clear()
                else:
                    if not dry:
                        dry.append(first)
                    dry.append(last)
        draw_road(dry,width,priority)
    for x, y in ((-49, 22), (34, 22), (-43, 45), (38, 53)):
        target = g.xy(680+x, 104+y)
        g.tree_geo(geo, *target, 6.0, 815 + x + y)
    geo.make()


campus_routes()


def landscape():
    geo = g.Geometry("校区绿化、沿河步道与球场")
    water = [g.xy_path(ring) for ring in PLAN["waters"]]
    buildings = [g.xy_path(item["outline"]) for item in PLAN["buildings"]
                 if item["id"] not in UNVERIFIED | {"P07"}]
    roads = [(road["size"], g.xy_path(road["path"])) for road in PLAN["roads"]]
    rng = random.Random(361)
    accepted = []
    for u, v, a, b in PLAN["treePatches"]:
        for _ in range(min(30, max(5, round(a*b/100)))):
            theta = rng.uniform(0,math.tau)
            radius = math.sqrt(rng.random())
            x, y = g.xy(u+a*radius*math.cos(theta)*.75, v+b*radius*math.sin(theta)*.75)
            pos = Vector((x,y))
            if any(g.contains(pos, ring) for ring in water+buildings):
                continue
            if 520 < u < 740 and 95 < v < 405:
                continue
            if any(math.dist(pos, prev) < 6 for prev in accepted):
                continue
            near_road = False
            for width, points in roads:
                for start, end in zip(points,points[1:]):
                    diff = Vector(end)-Vector(start)
                    if diff.length < .01:
                        continue
                    projection = g.clip((pos-Vector(start)).dot(diff)/diff.length_squared,0,1)
                    if (pos-Vector(start)-projection*diff).length < width*.51+2.1:
                        near_road = True
                        break
                if near_road:
                    break
            if not near_road:
                accepted.append(pos)
                g.tree_geo(geo,x,y,rng.uniform(4.2,8.6),rng.randrange(200000))
    for ring in (
        [(410,157),(446,163),(430,225),(391,214)],
        [(451,165),(515,181),(499,230),(443,220)],
        [(382,224),(431,238),(416,284),(362,272)],
        [(440,242),(494,251),(484,297),(424,286)],
        [(506,175),(544,189),(526,247),(491,237)],
    ):
        g.flat(geo,"field_garden",g.xy_path(ring),.079)
        for i in range(1,9):
            t=i/9
            a,b,c,d=[Vector(p) for p in g.xy_path(ring)]
            g.road_strip(geo,[a.lerp(b,t),d.lerp(c,t)],.47,.08,"field_path")
    u,v = g.xy(499,513)
    for radius,width in ((25,2.15),(17,1.1),(8,1.25)):
        path=[(u+radius*math.cos(i*math.tau/80),v+radius*math.sin(i*math.tau/80))
              for i in range(81)]
        g.road_strip(geo,path,width,.126,"garden_paving")
    for i in range(8):
        a=i*math.tau/8
        g.road_strip(geo,[(u+8*math.cos(a),v+8*math.sin(a)),
                          (u+27*math.cos(a),v+27*math.sin(a))],1.6,.128,"garden_paving")
    turn=math.radians(-13)
    c,s=math.cos(turn),math.sin(turn)
    for row in range(4):
        for col in range(2):
            x, y = g.xy(461+col*20-row*5.8,577+row*22+col*4.7)
            geo.box("court_red",(x,y,.099),(18.8,21.4,.11),turn)
            geo.box("court_green",(x,y,.161),(17.1,19.6,.03),turn)
            for dx,dy,a,b in ((0,8.7,15,.10),(0,-8.7,15,.10),(7.5,0,.1,17.4),
                              (-7.5,0,.1,17.4),(0,0,15,.1)):
                geo.box("white",(x+c*dx-s*dy,y+s*dx+c*dy,.184),(a,b,.026),turn)
    geo.make()


landscape()
south = g.Geometry("校园南侧入口")
x,y = g.xy(743,794)
south.box("gate_paving",(x,y,.079),(23,15,.14),math.radians(-13))
for side in (-1,1):
    south.box("stone_light",(x+side*9,y,.6),(.75,.75,1.2),math.radians(-13))
register(south.make(),"G02","南门","landmark","地图参照",
         "依据高德位置和总平面保留南侧入口，门区构造待实拍补充。")

scene = bpy.context.scene
scene["地图精度"] = "总平面、高德卫星影像与实拍参考。外观尺寸为估算。"
scene["平面参照"] = "高德配准比例约0.96米/像素。控制点拟合残差约4.3米。"
scene["模型入口"] = "旗山校区三维沙盘.html"
scene.unit_settings.system = "METRIC"
camera = scene.camera
camera.name = "全校俯瞰"
camera.location = (254, -780, 925)
g.aim(camera, (-32,4,1))
camera.data.type = "ORTHO"
camera.data.ortho_scale = 1170
camera.data.clip_end = 12000
scene.render.resolution_x = 1680
scene.render.resolution_y = 1050
scene.render.resolution_percentage = 100
scene.render.image_settings.file_format = "JPEG"
scene.render.image_settings.quality = 91
scene.render.filepath = str(OUT / "campus-poster.jpg")
scene.render.use_compositing = False
if hasattr(scene, "cycles"):
    scene.cycles.samples = 12
    scene.cycles.use_denoising = True
for obj in bpy.data.objects:
    if obj.type == "LIGHT":
        obj.hide_render = True
    elif obj.type == "MESH" and any(
        material and material.use_nodes and any(node.type == "PRINCIPLED_VOLUME" for node in material.node_tree.nodes)
        for material in obj.data.materials
    ):
        obj.hide_render = True
        obj.hide_set(True)
daylight = bpy.data.lights.new("全校日光","SUN")
daylight.energy = 2.7
daylight.angle = math.radians(12)
light = bpy.data.objects.new("全校日光",daylight)
bpy.context.collection.objects.link(light)
light.location = (-350,-390,620)
g.aim(light,(0,0,0))
scene.view_settings.look = "AgX - Medium High Contrast"
scene.view_settings.exposure = .10
for area in (area for screen in bpy.data.screens for area in screen.areas if area.type == "VIEW_3D"):
    area.spaces.active.region_3d.view_perspective = "CAMERA"
    area.spaces.active.clip_end = 12000

(OUT / "catalog.json").write_text(json.dumps(
    {"features": sorted(CATALOG.values(), key=lambda item: item["id"])},
    ensure_ascii=False, indent=2), encoding="utf-8")
bpy.ops.wm.save_as_mainfile(filepath=str(OUT / "旗山校区实景地图.blend"), compress=True)
bpy.ops.export_scene.gltf(filepath=str(OUT / "旗山校区实景沙盘.glb"), export_format="GLB",
                          export_extras=True, export_cameras=False, export_lights=False)
for obj in bpy.data.objects:
    if obj.get("campusId") in UNVERIFIED:
        for mesh in obj.children_recursive:
            mesh.hide_render = True
bpy.ops.render.render(write_still=True)
