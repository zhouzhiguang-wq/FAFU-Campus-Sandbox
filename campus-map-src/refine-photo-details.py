"""Add the visible street and track-side details from the latest campus photos."""

from importlib import import_module
from pathlib import Path
import json
import math
import random
import sys

import bmesh
import bpy
from mathutils import Matrix, Vector

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
layout = import_module("refine-layout")
aerial = layout.aerial
g = layout.g
UP = Vector((0, 0, 1))


class Frame:
    def __init__(self, name, center, angle):
        self.geo = g.Geometry(name)
        self.center = Vector(center)
        self.angle = angle
        self.axis = Vector((math.cos(angle), math.sin(angle)))
        self.side = Vector((-self.axis.y, self.axis.x))

    def pos(self, x, y, z):
        p = self.center + x * self.axis + y * self.side
        return Vector((p.x, p.y, z))

    def box(self, mat, x, y, z, width, depth, height):
        self.geo.box(mat, self.pos(x, y, z), (width, depth, height), self.angle)

    def line(self, mat, a, b, radius, sides=6):
        self.geo.tube(mat, self.pos(*a), self.pos(*b), radius, sides=sides)

    def face(self, mat, *points):
        self.geo.add(mat, [self.pos(*p) for p in points], [tuple(range(len(points)))])

    def view(self, position, target, label):
        def web(p):
            x, y, z = self.pos(*p)
            return [round(x, 3), round(z, 3), round(-y, 3)]
        return {"label": label, "position": web(position), "target": web(target)}


def stamp(parent, name, text, at, size, right, up, material, font, depth=.004):
    curve = bpy.data.curves.new(name, "FONT")
    curve.body = text
    curve.font = font
    curve.size = size
    curve.align_x = "CENTER"
    curve.align_y = "CENTER"
    curve.extrude = depth
    curve.materials.append(g.materials[material][0])
    obj = bpy.data.objects.new(name, curve)
    bpy.context.collection.objects.link(obj)
    obj.parent = parent
    obj.location = at
    obj.rotation_euler = Matrix((right, up, right.cross(up))).transposed().to_euler()
    bpy.ops.object.select_all(action="DESELECT")
    obj.select_set(True)
    bpy.context.view_layer.objects.active = obj
    bpy.ops.object.convert(target="MESH")
    obj.select_set(False)


def setup_materials():
    aerial.materials()
    for key, tint, roughness in (
        ("photo_inset", "CAC5BB", .87),
        ("photo_roof_edge", "646B72", .79),
        ("photo_bronze_band", "9A6A48", .79),
        ("photo_tiles", "526678", .77),
        ("photo_parking", "998482", .9),
        ("photo_paver_joint", "7E7770", .93),
        ("photo_street_ink", "CA9C36", .9),
        ("photo_stake", "5B4C3E", .94),
        ("photo_palm_skirt", "8C7359", .93),
        ("photo_flagstone", "795B54", .86),
        ("photo_canopy_glass", "84939A", .56),
        ("photo_net", "3A5351", .84),
    ):
        g.material(key, tint, roughness)


def dormitory(parent, record, font):
    item = next(item for item in layout.LAYOUT["buildings"] if item["id"] == "R05")
    points = [aerial.ground(p) for p in item["outline"]]
    center = sum(points, Vector((0, 0))) / len(points)
    axis = (points[1] - points[0]).normalized()
    d = Frame("鹿鸣苑3号楼 · 东侧楼牌与开敞楼冠", center, math.atan2(axis.y, axis.x))
    b = d.box
    # The asymmetric end wall has a narrow stair window and a broad, recessed sign panel.
    b("dorm_frame", 34.02, 15.09, 18.04, .13, 1.95, 24.8)
    for row in range(13):
        z = 6.32 + row * 1.86
        for col in range(3):
            b("dorm_glass" if (row + col) % 7 else "dorm_glass_light",
              34.115, 15.09 + (col - 1) * .589, z, .065, .544, 1.76)
    for bottom, top in ((5.40, 24.72), (25.0, 31.00)):
        b("photo_inset", 34.025, 19.66, (bottom + top) / 2, .108, 5.13, top - bottom)
        for y in (17.07, 22.26):
            b("dorm_trim", 34.16, y, (bottom + top) / 2, .25, .15, top - bottom)
        b("photo_roof_edge", 34.18, 19.66, top, .27, 5.2, .20)
    for z in (4.91, 5.24, 24.8, 31.2):
        b("dorm_trim", 34.19, 17.77, z, .46, 9.62, .17)
    for z in (.95, 1.89, 2.83, 3.77):
        b("dorm_joint", 34.20, 17.78, z, .042, 9.72, .034)
    for column in range(7):
        b("dorm_joint", 34.205, 13.5 + 1.43 * column, 2.47, .042, .032, 4.78)
    for x in (25.64, 29.6, 33.49):
        b("dorm_trim", x, 17.78, 33.13, .31, 9.32, .19)
        for y in (13.38, 22.03):
            b("dorm_trim", x, y, 32.47, .31, .39, 1.22)
    b("dorm_soffit", 29.83, 17.78, 33.25, 10.35, 11.18, .17)
    for y in (12.23, 23.34):
        b("dorm_trim", 29.83, y, 33.31, 10.46, .117, .155)

    details = d.geo.make()
    details.parent = parent
    details.matrix_parent_inverse = parent.matrix_world.inverted()
    for mark in parent.children:
        if mark.type == "MESH" and mark.data.materials[0].name == "gold":
            # Bring the existing gold lettering forward to the inset wall face.
            mark.location += Vector((d.axis.x, d.axis.y, 0)) * .41
    right = Vector((*d.side, 0))
    stamp(details, "鹿鸣苑英文楼牌", "LUMING STUDENT DORMITORY",
          d.pos(34.24, 17.66, 18.64), .265, -UP, right, "gold", font)

    record.update(
        description="东侧楼端有开敞楼冠、通高窄窗和金色「鹿鸣苑③」楼牌。楼前保留砖铺停车带、绿化和沿街标线。",
        reference="本批实拍第1、3张。楼牌、窄窗、楼冠和停车带按照片比例建模。",
        streetView=d.view((68, 35.0, 1.68), (4, 17.5, 24.6), "查看鹿鸣苑③街景"),
    )
    remove_misaligned_curbs(d)
    dorm_street(font)


def remove_misaligned_curbs(dorm):
    curb = next(
        obj for obj in bpy.data.objects
        if obj.name.endswith("warm_curb") and obj.type == "MESH" and "warm_curb" in obj.data.materials
    )
    mesh = bmesh.new()
    mesh.from_mesh(curb.data)
    matrix = curb.matrix_world
    pending = set(mesh.verts)
    remove = []
    while pending:
        first = pending.pop()
        section = [first]
        for vertex in section:
            for edge in vertex.link_edges:
                adjacent = edge.other_vert(vertex)
                if adjacent in pending:
                    pending.remove(adjacent)
                    section.append(adjacent)
        coordinates = [(matrix @ vertex.co).to_2d() - dorm.center for vertex in section]
        center = sum(coordinates, Vector((0, 0))) / len(coordinates)
        if -65 < center.dot(dorm.axis) < 65 and 18 < center.dot(dorm.side) < 62:
            remove.extend(section)
    bmesh.ops.delete(mesh, geom=remove, context="VERTS")
    mesh.to_mesh(curb.data)
    mesh.free()
    curb.data.update()


def dorm_street(font):
    road = next(road for road in layout.LAYOUT["roads"] if road["id"] == "RD79")
    start, end = [aerial.ground(p) for p in road["via"]]
    axis = (end - start).normalized()
    street = Frame("鹿鸣苑3号楼 · 停车带和地面标线", (start + end) / 2, math.atan2(axis.y, axis.x))
    b = street.box
    width = road["width"] * layout.LAYOUT["metresPerPixel"]
    edge = width / 2
    for side in (-1, 1):
        b("photo_street_ink", 0, side * (edge + .07), .181, 30, .16, .13)
        b("white", 0, side * (edge - .14), .123, 28, .085, .011)
    for x in (-11, -4, 3, 10):
        b("white", x, 0, .124, 2.65, .09, .012)

    b("photo_parking", 0, -edge - 2.68, .119, 28.8, 5.1, .17)
    for row in range(10):
        y = -edge - .32 - row * .51
        b("photo_paver_joint", 0, y, .206, 28.75, .012, .005)
        for col in range(40):
            x = -14 + (col + (row % 2) * .5) * .71
            b("photo_paver_joint", x, y - .24, .206, .012, .48, .005)
    for group in (-10.5, -4.5, 2.9, 9.5):
        y = -edge - 1.25
        street.line("court_metal", (group - 2.55, y, .63), (group + 2.55, y, .63), .035)
        street.line("court_metal", (group - 2.55, y, .24), (group + 2.55, y, .24), .036)
        for i in range(10):
            x = group + (i - 4.5) * .55
            street.line("court_metal", (x, y, .23), (x, y, .65), .026)
        for x in (group - 2.55, group + 2.55):
            street.line("court_metal", (x, y, .20), (x, y, .69), .042)

    for index, x in enumerate((-12.1, -10.25, -6.0, -3.9, 1.2, 2.96, 4.4, 8.2, 10.3)):
        bicycle(street, x, -edge - 2.1, ("photo_net", "photo_roof_edge", "photo_flagstone")[index % 3])
    sign_x = 8.4
    for y in (-edge + .30, edge - .30):
        b("photo_street_ink", sign_x, y, .126, 5.35, .153, .014)
    for dx in (-2.60, 2.60):
        b("photo_street_ink", sign_x + dx, 0, .126, .15, width - .6, .014)
    for x, side in ((-8.4, 1), (12.7, -1)):
        lamp(street, x, side * (edge + 5.3), side)
    scene = street.geo.make()
    right = Vector((*street.side, 0))
    up = Vector((-street.axis.x, -street.axis.y, 0))
    stamp(scene, "消防通道标线", "消 防 通 道", street.pos(sign_x - .88, 0, .134),
          .75, right, up, "photo_street_ink", font, .0005)
    stamp(scene, "禁止占用标线", "禁 止 占 用", street.pos(sign_x + .76, 0, .134),
          .74, right, up, "photo_street_ink", font, .0005)


def lamp(d, x, y, side):
    points = [
        (x, y, .09), (x, y, 5.72), (x, y - side * .34, 6.13),
        (x, y - side * 1.09, 6.46), (x, y - side * 1.89, 6.61),
    ]
    for start, end in zip(points, points[1:]):
        d.line("white", start, end, .057, 8)
    d.box("photo_roof_edge", x, y - side * 2.0, 6.59, .24, .73, .11)


def bicycle(frame, x, y, color):
    # Profile lies in the depth direction so the front wheel meets the rack.
    for wheel in (y - .49, y + .53):
        points = [(x, wheel + .315 * math.cos(i * math.tau / 14),
                   .53 + .315 * math.sin(i * math.tau / 14)) for i in range(14)]
        for a, b in zip(points, points[1:] + points[:1]):
            frame.line("dorm_recess", a, b, .027, 5)
    hub, seat, head, crank = ((x, y - .49, .53), (x, y - .24, 1.01),
                               (x, y + .39, .99), (x, y - .02, .56))
    for a, b in ((hub, seat), (seat, head), (head, crank), (crank, hub), (crank, seat),
                 (head, (x, y + .53, .53))):
        frame.line(color, a, b, .025)
    frame.box("dorm_recess", x, y - .24, 1.056, .16, .24, .054)
    frame.line("court_metal", (x, y + .39, .99), (x, y + .38, 1.19), .027)
    frame.line("court_metal", (x - .21, y + .38, 1.19), (x + .21, y + .38, 1.19), .023)


def fan_palm(grove, x, y, height, seed):
    rng = random.Random(seed)
    for i in range(13):
        z = height * i / 13
        radius = .32 - i * .011
        grove.line("trunk", (x, y, z), (x, y, z + height / 13 + .015), radius, 10)
        grove.line("photo_palm_skirt", (x, y, z + .026), (x, y, z + .057), radius + .027, 10)
    for i in range(3):
        angle = i * math.tau / 3 + .20
        base = (x + 1.50 * math.cos(angle), y + 1.50 * math.sin(angle), .03)
        top = (x + .16 * math.cos(angle), y + .16 * math.sin(angle), height * .48)
        grove.line("photo_stake", base, top, .066)
    for i in range(23):
        angle = i * 2.399963
        direction = Vector((math.cos(angle), math.sin(angle)))
        normal = Vector((-direction.y, direction.x))
        base = Vector((x, y, height - rng.uniform(.25, .60)))
        end = base + Vector((*direction, -1.62)) * rng.uniform(.6, 1.0)
        grove.face("photo_palm_skirt", base, end + Vector((*normal, 0)) * .07, end,
                   end - Vector((*normal, 0)) * .07)
    for i in range(18):
        angle = i * 2.399963
        facing = Vector((math.cos(angle), math.sin(angle), 0))
        side = Vector((-facing.y, facing.x, 0))
        crown = Vector((x, y, height - .17))
        spread = rng.uniform(.69, 1.10)
        tip = crown + facing * rng.uniform(1.1, 1.7) + UP * rng.uniform(-.48, .95)
        grove.line("leaf_4", crown, tip, .029)
        for ray in range(15):
            theta = (ray - 7) * .116
            direction = facing * math.cos(theta) + side * math.sin(theta)
            length = spread * (1.15 - abs(theta) * .34)
            blade = tip + direction * length + UP * (.17 - .41 * abs(theta))
            ridge = tip.lerp(blade, .59) + UP * .066
            width = side * (.057 * spread)
            grove.face(f"leaf_{2 + (ray + i) % 4}", tip, ridge - width, blade, ridge + width)


def hall_and_track(hall, field, records):
    item = aerial.PLAN_BUILDINGS["P06"]
    center = g.xy(*(sum(point[axis] for point in item["outline"]) / len(item["outline"]) for axis in range(2)))
    d = Frame("弘毅文体馆 · 看台、雨棚与南侧立面", center, math.radians(-12))
    b = d.box

    # Taller grouped windows are visible on the short, palm-lined façade.
    for group in (-17.4, -8.8, -.2, 8.4, 17.0):
        b("stadium_recess", group, -40.90, 8.65, 5.38, .17, 5.55)
        for col in range(7):
            x = group + (col - 3) * .72
            for z, height in ((7.55, 3.05), (10.17, 1.92)):
                b("dorm_glass" if col % 3 else "dorm_glass_light",
                  x, -41.006, z, .659, .072, height)
        for z in (5.86, 9.15, 11.31):
            b("dorm_frame", group, -41.07, z, 5.31, .090, .084)
    b("dorm_base", -2.3, -42.48, 3.52, 43.5, 3.32, .38)
    for i in range(8):
        x = -22.4 + 5.74 * i
        b("dorm_base", x, -43.47, 1.71, .68, .81, 3.42)
        if i < 7:
            b("stadium_recess", x + 2.70, -40.92, 1.33, 2.37, .17, 2.66)
    b("dorm_trim", -2.3, -44.14, 3.71, 43.6, .17, .15)
    for x in (-23.8, -18.2, -12.6, -7.0, -1.4, 4.2, 9.8, 15.4, 19.2):
        d.line("court_metal", (x, -43.91, 3.71), (x, -43.91, 4.72), .031)
    for z in (4.04, 4.71):
        d.line("court_metal", (-23.8, -43.91, z), (19.2, -43.91, z), .034)

    # Long field-facing eave and the visible tied-back canopy frame.
    for x in (-25.9, 25.9):
        b("photo_bronze_band", x, 0, 13.30, .21, 81.5, .26)
    for y in (-41.18, 41.18):
        b("photo_bronze_band", 0, y, 13.30, 52.2, .23, .26)
    b("photo_canopy_glass", 27.934, 0, 9.585, 5.24, 33.50, .118)
    b("dorm_base", 30.50, 0, 9.44, .29, 33.62, .28)
    for y in (-16.66, -12.4, -8.27, -4.15, 0, 4.15, 8.27, 12.4, 16.66):
        b("photo_roof_edge", 28.15, y, 9.449, 4.74, .115, .151)
    for y in (-14.6, -7.3, 0, 7.3, 14.6):
        d.line("court_metal", (25.45, y, 11.89), (30.38, y, 9.67), .049)
    for y in (-16.69, 16.69):
        b("dorm_trim", 27.95, y, 9.50, 5.44, .17, .22)

    # Solid sloping cheeks and silver handrail posts at the red-and-blue seating.
    for y in (-41.25, -22.57, 22.57, 41.25):
        near, far = 25.5, 34.18
        top = 4.69
        d.face("dorm_base", (near, y, .22), (far, y, .22), (near, y, top))
        for index in range(1, 7):
            t = index / 7
            x, z = far - t * (far-near), .23 + t * (top-.23)
            d.line("court_metal", (x, y, z), (x, y, z + .94), .029)
        d.line("court_metal", (far, y, .78), (near, y, top + .53), .027)
    # Narrow raised rows follow the slope of the blue hipped roof.
    for side in (-1, 1):
        for row in range(1, 53):
            ratio = row / 54
            x = side * 28.45 * (1 - ratio)
            span = 43.4 - ratio * 26.72
            z = 17.04 + 3.25 * ratio
            d.line("photo_tiles", (x, -span, z), (x, span, z), .026, 4)
    detail = d.geo.make()
    detail.parent = hall

    grove = Frame("弘毅文体馆南侧 · 扇叶棕榈与支撑", center, d.angle)
    for row, (y, offset) in enumerate(((-47.2, 0), (-53.5, 2.5))):
        for i in range(8):
            x = -25.3 + i * 5.75 + offset
            fan_palm(grove, x, y, 4.6 + .31 * ((i + row * 2) % 5), 1560 + row * 61 + i)
    grove.geo.make()

    sport = aerial.PLAN["sports"]
    track = Frame("弘毅田径场 · 旗杆座与训练低网", g.xy(sport["x"], sport["y"]), math.radians(-sport["angle"]))
    x = -sport["width"] * g.S / 2 - 4
    for level, (w, length) in enumerate(((4.85, 4.37), (4.14, 3.80), (3.32, 3.14))):
        track.box("photo_flagstone", x, -39, .11 + .20 * level, w, length, .22)
    net(track, -5.5, -62.5)
    track.geo.make().parent = field

    records["P06"].update(
        description="面向田径场的三段红座看台、银色扶手、拉杆雨棚及蓝灰瓦屋顶。南侧补上成组高窗、架空廊道与两列扇叶棕榈。",
        reference="本批实拍第2、4、5、6张。看台和南侧建筑细部按照片比例建模。",
        streetView=d.view((48, -67, 1.71), (5, -19, 7.8), "从跑道看文体馆"),
    )
    target = d.pos(15, -8, 8.1) - Vector((*track.center, 0))
    records["S01"].update(
        description="双色足球草坪、红色环形跑道与排水槽。实拍补充了场边旗座和训练低网。",
        reference="本批实拍第2、4、5、6张，场地平面沿用已校对的航拍位置。",
        streetView=track.view((15, -68, 1.69),
                              (target.to_2d().dot(track.axis), target.to_2d().dot(track.side), target.z),
                              "查看田径场实景视角"),
    )


def net(d, x, y):
    width, low, high = 12, .24, .98
    for dx in (-width / 2, width / 2):
        d.line("photo_net", (x + dx, y, .19), (x + dx, y, high + .04), .037)
        d.line("photo_net", (x + dx, y - .59, .21), (x + dx, y + .59, .21), .044)
    for i in range(9):
        z = low + (high - low) * i / 8
        d.line("photo_net", (x - width / 2, y, z), (x + width / 2, y, z), .008, 4)
    for i in range(65):
        line = x + width * (i / 64 - .5)
        d.line("photo_net", (line, y, low), (line, y, high), .008, 4)


def main():
    catalog_path, out = map(Path, sys.argv[sys.argv.index("--") + 1:])
    catalog = json.loads(catalog_path.read_text(encoding="utf-8"))
    records = {feature["id"]: feature for feature in catalog["features"]}
    objects = {obj["campusId"]: obj for obj in bpy.data.objects if obj.get("campusId")}
    setup_materials()
    font = bpy.data.fonts.load("C:/Windows/Fonts/simhei.ttf", check_existing=True)
    dormitory(objects["R05"], records["R05"], font)
    hall_and_track(objects["P06"], objects["S01"], records)
    layout.save_scene(catalog, out)


if __name__ == "__main__":
    main()

