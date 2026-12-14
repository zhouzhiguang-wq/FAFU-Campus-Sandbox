"""Model the photographed bridge lamps and entrances on the registered campus scene."""
from importlib import import_module
from pathlib import Path
import json
import math
import random
import sys

import bpy
from mathutils import Vector

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
photo = import_module("refine-photo-details")
wordmark = import_module("refine-wordmark")
layout = photo.layout
g = photo.g
UP = photo.UP
Frame = photo.Frame


def world(pixel, height=0):
    return Vector((*layout.aerial.ground(pixel), height))


def camera(position, target, label):
    def web(point):
        return [round(point[0], 3), round(point[2], 3), round(-point[1], 3)]
    return {"label": label, "position": web(position), "target": web(target)}


def light(name, location, color, power, reach, glow=0):
    marker = bpy.data.objects.new(name, None)
    bpy.context.collection.objects.link(marker)
    marker.location = location
    marker["nightColor"] = color
    marker["nightPower"] = power
    marker["nightRange"] = reach
    marker["nightGlow"] = glow


def attach(geometry, parent):
    group = geometry.make()
    group.parent = parent
    group.matrix_parent_inverse = parent.matrix_world.inverted()
    return group


def lit_windows(parent, center, rate, seed, cold=False):
    """Trace selected existing panes in place so lit windows share the daytime mullions."""
    rng = random.Random(seed)
    geo = g.Geometry(parent.name + " · 夜间亮窗")
    for mesh in parent.children_recursive:
        if mesh.type != "MESH" or not mesh.data.materials:
            continue
        if not mesh.data.materials[0].name.startswith("glass_"):
            continue
        for face in mesh.data.polygons:
            vertices = [mesh.matrix_world @ mesh.data.vertices[i].co for i in face.vertices]
            if len(vertices) != 4 or max(v.z for v in vertices) - min(v.z for v in vertices) < 1.14:
                continue
            a, b, c, _ = vertices
            direction = (b-a).cross(c-a).normalized()
            middle = sum(vertices, Vector((0, 0, 0))) / 4
            if abs(direction.z) > .05 or (middle.to_2d() - center).dot(direction.to_2d()) < 5:
                continue
            if face.area < .7 or rng.random() >= rate:
                continue
            material = "night_glass_cool" if cold and rng.random() > .25 else "night_glass_warm"
            panel = [middle.lerp(v, .96) + direction * .015 for v in vertices]
            geo.add(material, panel, [(0, 1, 2, 3)])
    attach(geo, parent)


def lantern(frame, x, y, height=6, *, double=False, solar=False, name="路灯", power=None):
    foundation = (x, y, .17)
    frame.line("white", foundation, (x, y, height-.83), .086, 8)
    frame.box("metal", x, y, .31, .27, .27, .46)
    for sign in (-1, 1) if double else (1,):
        arm = [(x, y, height-.92), (x, y+sign*.38, height-.41),
               (x, y+sign*.86, height-.12), (x, y+sign*1.59, height)]
        for a, b in zip(arm, arm[1:]):
            frame.line("white", a, b, .046, 7)
        frame.box("dark_metal", x, y+sign*1.70, height, .24, .54, .115)
        frame.box("night_lamp", x, y+sign*1.75, height-.069, .19, .39, .036)
        strength = power if power is not None else (530 if double else 690)
        light(name, frame.pos(x, y+sign*1.75, height-.23), 0xe2efff, strength, 24, 2.9)
    if solar:
        frame.line("metal", (x, y, height-.9), (x, y, height+.61), .052)
        frame.geo.box("roof_band", frame.pos(x, y-.17, height+.40), (1.48, .94, .081), frame.angle)
        roof = frame.pos(x, y-.17, height+.45)
        frame.geo.box("dorm_glass", roof, (1.38, .84, .025), frame.angle)


def rende(objects, records, font):
    tower = objects["P03"]
    legacy_names = (
        "仁德楼楼顶校名", "仁德楼东向楼顶校名", "仁德楼北向校名",
        "仁德楼立面金字", "仁德楼东立面金字", "仁德楼北面金字",
    )
    for obj in list(bpy.data.objects):
        if obj.name.startswith(legacy_names):
            bpy.data.objects.remove(obj, do_unlink=True)
    front = wordmark.roof_frame(tower, "仁德楼 · 立面楼牌")
    wordmark.replace_roof_label(tower)
    wordmark.replace_tower_plaque(tower, font)
    lit_windows(tower, front.center, .145, 907, cold=True)
    light("仁德楼 · 校名光晕", front.pos(0, 19.85, 45.30), 0xff1617, 1700, 36, 29)
    light("仁德楼 · 北立面红色漫射", front.pos(-1, 25.5, 35.1), 0xe62e3c, 2480, 63, 0)
    light("仁德楼 · 北入口", front.pos(0, 22.8, 3.9), 0xffdec9, 435, 22, 2.6)
    records["P03"].update(
        description=wordmark.TOWER_DESCRIPTION,
        reference=wordmark.TOWER_REFERENCE,
        nightView=camera(world([947, 403], 1.72), world([873, 466], 14.5), "从双桥看仁德楼夜景"),
    )


def bridge_lamps(objects, records):
    for ident in ("B01", "B02"):
        bridge = objects[ident]
        deck = next(obj for obj in bridge.children_recursive
                    if obj.type == "MESH" and obj.data.materials and obj.data.materials[0].name == "asphalt")
        points = [deck.matrix_world @ vertex.co for vertex in deck.data.vertices]
        termini = [(points[0]+points[3])/2, (points[-3]+points[-2])/2]
        north, south = sorted((p.to_2d() for p in termini), key=lambda p:-p.y)
        axis = (south-north).normalized()
        length = (south-north).length
        inner = (points[0]-points[3]).length/2
        lamp_frame = Frame(records[ident]["name"] + " · 桥面地灯", (north+south)/2, math.atan2(axis.y,axis.x))
        for fraction in (-.43, -.30, -.17, 0, .17, .30, .43):
            x = fraction*length
            z = g.bridge_height(x,length)
            for side in (-1,1):
                lamp_frame.box("metal", x, (inner+.43)*side, z+.103, .24, .20, .12)
                lamp_frame.box("night_lamp", x, (inner+.42)*side, z+.176, .165, .125, .031)
                light("石桥地灯光晕", lamp_frame.pos(x, (inner+.36)*side, z+.24), 0xd9edff, 0, 0, 1.29)
        light("石桥 · 桥面补光", lamp_frame.pos(-.15*length,0,7.8), 0xd6e7ff, 430, 30)
        attach(lamp_frame.geo, bridge)
        records[ident]["description"] += "夜景补上两侧步道地灯。"
        records[ident]["nightView"] = {**records["P03"]["nightView"], "label":"查看双桥夜景"}

    entry = Frame("双桥北岸 · 太阳能路灯", world([933, 413]).to_2d(), math.pi * .48)
    lantern(entry, 0, -7.0, solar=True, name="桥头太阳能路灯")
    entry.geo.make()
    light("双桥北岸 · 路面余光", world([947, 414], 4.7), 0xe53849, 145, 27)


def residence(objects, records, font):
    item = next(b for b in layout.LAYOUT["buildings"] if b["id"] == "R01")
    corners = [world(point).to_2d() for point in item["outline"]]
    center = sum(corners, Vector((0, 0))) / len(corners)
    axis = ((corners[1]-corners[0]).normalized() + (corners[2]-corners[3]).normalized()).normalized()
    side = Vector((-axis.y, axis.x))
    across = [p.dot(side) for p in corners]
    along = [p.dot(axis) for p in corners]
    wx, wy = (max(along)-min(along))/2, (max(across)-min(across))/2
    d = Frame("鹤鸣苑1号楼 · 楼冠与楼牌", center, math.atan2(axis.y,axis.x))
    for sign in (-1,1):
        x, y = wx-4.35, sign*(wy-5.64)
        d.box("dorm_wall", x, y, 27.61, 8.0, 9.5, 2.28)
        d.box("dorm_trim", x, y, 28.79, 8.4, 9.85, .28)
        for dx in (-3.18, 0, 3.18):
            for dy in (-3.94, 3.94):
                d.box("dorm_trim", x+dx, y+dy, 29.53, .34, .37, 1.34)
        d.box("dorm_soffit", x, y, 30.31, 9.98, 11.12, .22)
        d.box("dorm_trim", x, y, 30.49, 10.18, 11.3, .20)
        d.box("dorm_roof", x, y, 30.615, 10.2, 11.32, .05)
    current = objects["R01"]
    node = attach(d.geo, current)
    photo.stamp(node, "鹤鸣苑1号楼立面竖牌", "鹤\n鸣\n苑\n①", d.pos(wx+.24, -wy+3.8, 18.3), 1.10,
                Vector((*d.side, 0)), UP, "wall_letter", font, .011)
    lit_windows(current, center, .36, 701)
    light("鹤鸣苑1号楼 · 楼前环境光", d.pos(wx+4.6,-5,8.5), 0xffb978, 980, 36)
    records["R01"].update(
        evidence="实拍参照",
        description="宿舍两翼及内院一侧设开敞走廊。参照夜景补上端部开敞楼冠、竖向楼牌和暖色亮窗。",
        reference="以本批第2张夜景照片为参照。",
    )


def forecourt():
    geo = g.Geometry("弘毅文体馆北侧 · 铺装与路口")
    paving = [
        [[788, 675], [803, 669], [824, 670], [847, 680], [840, 700], [779, 689]],
        [[833, 682], [856, 679], [877, 675], [880, 682], [854, 688], [840, 698]],
    ]
    for ring in paving:
        layout.aerial.flat(geo, "walk_pavers", [world(p).to_2d() for p in ring], .072)
    road = next(item for item in layout.LAYOUT["roads"] if item["id"] == "RD64")
    nodes = layout.LAYOUT["nodes"]
    path = [world(p).to_2d() for p in (*road["via"], nodes[road["to"]])]
    width = road["width"] * layout.LAYOUT["metresPerPixel"]
    layout.road_surface(geo, path, width+1.1, "sidewalk", .081)
    layout.road_surface(geo, path, width, "campus_lane", .115)
    for a,b in zip(path, path[1:]):
        axis = (b-a).normalized()
        side = Vector((-axis.y, axis.x))
        turn = math.atan2(axis.y, axis.x)
        length = (b-a).length
        for sign in (-1,1):
            p = (a+b)/2 + sign*side*(width/2-.12)
            geo.box("white", (*p, .119), (length, .09, .009), turn)
        for stripe in range(int(length/6)):
            p = a+axis*(3.0+stripe*6)
            geo.box("yellow", (*p, .120), (2.34, .10, .01), turn)
    geo.make()


def gym(objects, records, font):
    item = layout.aerial.PLAN_BUILDINGS["P06"]
    center = g.xy(*(sum(v[i] for v in item["outline"]) / len(item["outline"]) for i in range(2)))
    d = Frame("弘毅文体馆 · 场馆入口与门前广场", center, math.radians(-12))
    b = d.box
    forecourt()
    b("dorm_base", 1, 43.29, 1.62, 44.0, 5.05, 3.24)
    b("dorm_trim", 1, 44.8, 3.22, 43.9, 7.6, .38)
    for sign in (-1,1):
        edge = sign*8.06 + 1
        for step in range(18):
            b("dorm_base", edge + sign*step*.68, 47.55, 3.12-step*.167, .72, 4.58, .23)
        for y in (45.34, 49.80):
            a, end = (edge, y, 4.12), (edge+sign*11.56, y, 1.18)
            d.line("court_metal", a, end, .035)
            for j in range(10):
                t = j/9
                x = a[0]+t*(end[0]-a[0])
                z = a[2]+t*(end[2]-a[2])
                d.line("court_metal", (x,y,z-.93), (x,y,z), .026)
    for x in (-8.5, -2.2, 4.1, 10.4):
        b("dorm_base", x, 46.49, 5.52, .76, .77, 4.95)
        b("night_lamp", x+1.39, 45.06, 7.84, .32, .32, .077)
    for i in range(15):
        x = -8.5 + i*1.25
        b("night_glass_warm", x, 41.0, 5.56, 1.16, .195, 3.11)
        b("dorm_frame", x-.60, 41.13, 5.54, .084, .098, 3.22)
    b("dorm_trim", .96, 44.5, 8.13, 24.9, 8.52, .34)
    for x in (-10.8,-7.1,-3.4,.3,4,7.7,11.6):
        b("roof_band", x, 44.7, 7.964, .16, 8.42, .16)
    b("night_red_panel", 1.02, 47.467, 2.86, 15.15, .175, 1.03)
    for x in (-4.6, -.8, 3, 6.9):
        b("dorm_glass", x, 46.07, 1.24, 3.49, .17, 2.0)
    approach = attach(d.geo, objects["P06"])
    photo.stamp(approach, "文体馆入口红字", "弘　毅　文　体　馆", d.pos(1, 47.575, 2.90), .70,
                Vector((-d.axis.x, -d.axis.y, 0)), UP, "night_red_sign", font)
    light("文体馆 · 红色入口面板", d.pos(.8, 51.7, 3.95), 0xff162f, 1580, 36, 9)
    light("文体馆 · 门廊暖光", d.pos(.8, 46.2, 6.48), 0xffd7af, 560, 21)
    fixtures = Frame("文体馆及鹤鸣苑 · 广场路灯", world([844, 659]).to_2d(), math.radians(-12))
    lantern(fixtures, 0, 0, 6.5, double=True, name="文体馆广场双臂路灯")
    lantern(fixtures, -62, 12, 6.1, double=True, name="鹤鸣苑双臂路灯")
    fixtures.geo.make()

    sport = layout.aerial.PLAN["sports"]
    field = Frame("田径场 · 泛光灯组", g.xy(sport["x"],sport["y"]), math.radians(-sport["angle"]))
    radius = sport["width"]*g.S/2
    # The luminaire lenses sit inside the original upper metalwork.
    for x,y in ((-radius-4,59),(radius+3,55),(-radius-4,-59),(radius+3,-55)):
        field_side = -math.copysign(1,x)
        for z in (19.13, 19.64, 20.15):
            for delta in (-.46,.46):
                field.box("night_lamp", x+field_side*.282, y+delta, z, .051,.24,.144)
        light("田径场灯光", field.pos(x+field_side*.67,y,19.7), 0xdcecff, 1350, 46, 5.15)
    attach(field.geo, objects["S01"])
    position = world([886,678],1.72) - Vector((0,7.0,0))
    vista = camera(position, Vector((-160,-110,10.9)), "查看文体馆入口夜景")
    records["P06"]["description"] += "夜景补充入口雨棚、台阶与红色灯牌。"
    records["P06"]["nightView"] = vista
    records["R01"]["nightView"] = {**vista, "label":"查看鹤鸣苑夜景"}
    records["S01"]["nightView"] = {**vista, "label":"查看场边夜景"}


def main():
    catalog_path, out = map(Path, sys.argv[sys.argv.index("--")+1:])
    catalog = json.loads(catalog_path.read_text(encoding="utf-8"))
    records = {record["id"]:record for record in catalog["features"]}
    objects = {obj["campusId"]:obj for obj in bpy.data.objects if "campusId" in obj}
    layout.aerial.materials()
    for name,tint,rough in (
        ("night_red_panel", "652831", .65),
        ("night_red_sign", "A9312A", .56),
        ("night_glass_warm", "777364", .55),
        ("night_glass_cool", "65848D", .49),
        ("night_lamp", "C7CDD0", .43),
    ):
        g.material(name,tint,rough)
    font = bpy.data.fonts.load("C:/Windows/Fonts/simhei.ttf", check_existing=True)
    rende(objects, records, font)
    bridge_lamps(objects, records)
    residence(objects, records, font)
    gym(objects, records, font)
    layout.save_scene(catalog, out)


if __name__=="__main__":
    main()

