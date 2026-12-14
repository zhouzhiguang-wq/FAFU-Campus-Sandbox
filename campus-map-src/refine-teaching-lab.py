from pathlib import Path
import gzip
import json
import math
import shutil
import sys

import bmesh
import bpy
from mathutils import Vector
import numpy as np

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import geometry as g

BUILDING_ID = "T11"
NAME = "敏学园⑤（教学实验楼）"
PITCH = 3.76
STOREYS = 5
EAVE = PITCH * STOREYS
WALL = "lab_tile"
METAL = "lab_metal"


def masonry(name, color, mortar, rows, columns, stagger, seed, scale, variation):
    rng = np.random.default_rng(seed)
    height = width = 256
    y, x = np.indices((height, width))
    course = y * rows / height
    unit = x * columns / width + (course.astype(int) % 2) * stagger
    variation = rng.normal(0, variation, (rows, columns))
    base_rgb = np.array(tuple(int(color[i:i+2], 16) / 255 for i in (0, 2, 4)))
    grout_rgb = tuple(int(mortar[i:i+2], 16) / 255 for i in (0, 2, 4))
    colors = base_rgb * (
        1 + variation[course.astype(int), unit.astype(int) % columns, None]
    )
    joints = (course % 1 < .06) | (unit % 1 < .06)
    pixels = np.ones((height, width, 4), dtype=np.float32)
    pixels[:, :, :3] = np.where(joints[:, :, None], grout_rgb, colors).clip(0, 1)
    image = bpy.data.images.new(name, width=width, height=height)
    image.pixels.foreach_set(pixels.ravel())
    image.pack()
    g.material(name, color, .84, uv_size=scale, image=image)


def add_materials():
    for material in bpy.data.materials:
        g.materials[material.name] = (material, 2.0)
    for name, color, roughness in (
        ("lab_trim", "D6D0C2", .79), ("lab_base", "B8B1A4", .83),
        ("lab_shadow", "777268", .91), (METAL, "363D41", .53),
        ("lab_louvre", "57636A", .73), ("lab_roof", "344C60", .69),
        ("lab_lawn", "657747", .94), ("lab_marking", "D6AB46", .8),
        ("lab_glass_0", "566977", .28), ("lab_glass_1", "688299", .23),
        ("lab_glass_2", "4B5C6A", .25), ("lab_glass_3", "8199AA", .26),
    ):
        if name not in g.materials:
            g.material(name, color, roughness)
    for args in (
        (WALL, "E3DDD2", "D4CEC3", 8, 8, 0, 21, .58, .02),
        ("lab_roof_tiles", "435A71", "344A5D", 17, 6, .5, 80, 1.7, .058),
        ("lab_brick", "82544A", "604740", 16, 8, .5, 47, 1.6, .085),
    ):
        if args[0] not in g.materials:
            masonry(*args)


def building_frame(outline):
    points = [Vector(g.xy(*point)) for point in outline]
    east = (points[1] - points[0]).normalized()
    north = Vector((-east.y, east.x))
    along = [point.dot(east) for point in points]
    across = [point.dot(north) for point in points]
    return (
        east * ((min(along) + max(along)) / 2) + north * ((min(across) + max(across)) / 2),
        math.atan2(east.y, east.x),
    )


def remove_building(obj):
    for child in obj.children:
        remove_building(child)
    mesh = obj.data if obj.type == "MESH" else None
    bpy.data.objects.remove(obj, do_unlink=True)
    if mesh and mesh.users == 0:
        bpy.data.meshes.remove(mesh)


def model_lab(item, opposite=False):
    center, angle = building_frame(item["outline"])
    cosine, sine = math.cos(angle), math.sin(angle)
    side = -1 if opposite else 1
    width_scale, depth_scale = (1.13, 1.24) if opposite else (1.0, 1.0)
    geo = g.Geometry(item["name"])

    def xyz(x, y, z):
        x *= side * width_scale
        y *= depth_scale
        return center.x + x * cosine - y * sine, center.y + x * sine + y * cosine, z

    def box(material, x, y, z, length, depth, height, rotation=0):
        dims = (length * width_scale, depth * depth_scale, height)
        geo.box(material, xyz(x, y, z), dims, angle + side * rotation)

    def surface(material, points, faces):
        if opposite:
            faces = [tuple(reversed(face)) for face in faces]
        geo.add(material, [xyz(*point) for point in points], faces)

    def tiled_roof(x0, x1, y0, y1, ridge_y, eave, rise):
        # The asymmetric ridge keeps the courtyard parapet visually flat.
        surface("lab_roof_tiles", (
            (x0,y0,eave), (x1,y0,eave), (x1,y1,eave), (x0,y1,eave),
            (x0+1.6,ridge_y,eave+rise), (x1-1.6,ridge_y,eave+rise),
        ), ((0,1,5,4),(1,2,5),(2,3,4,5),(3,0,4)))

    def between(material, start, end, z, width):
        x, y = (a + b for a, b in zip(start, end))
        dx, dy = end[0] - start[0], end[1] - start[1]
        box(material, x / 2, y / 2, z, math.hypot(dx, dy), width, .023, math.atan2(dy, dx))

    def glazed_wall(x0, x1, y, side, bays, tall, exterior=False):
        # The tiled piers continue past the deep ribbons of individual panes.
        run = x1 - x0
        module = run / bays
        exposed_y = y + side * .075
        box(WALL, (x0+x1)/2, y-side*.1, EAVE/2, run, .22, EAVE)
        for bay in range(bays):
            x = x0 + (bay + .5) * module
            pier = x0 + bay * module
            box(WALL, pier, y+side*.3, EAVE/2, .63, .66, EAVE)
            if tall and bay in (1, 4, 8, 11):
                louvre_x = x - module * .32
                box(METAL, louvre_x, exposed_y, 9.5, .61, .12, 13.2)
                for slat in range(48):
                    box("lab_louvre", louvre_x, exposed_y+side*.09, 3.02+slat*.273,
                        .58, .16, .052)
            split = ((.92, 2.56, 3), (3.48, 11.05, 9), (11.82, 14.72, 3),
                     (15.48, 18.05, 3)) if tall else (
                (floor*PITCH + .95, floor*PITCH + 3.02, 3) for floor in range(STOREYS)
            )
            inset = .82 if tall and bay in (1, 4, 8, 11) else .24
            left = x - module/2 + .46 + inset
            right = x + module/2 - .5
            if exterior and tall:
                left += .43
                right -= .66
            for bottom, top, rows in split:
                glass_width = right - left
                pane_width = glass_width / 3
                pane_height = (top-bottom) / rows
                box(METAL, (left+right)/2, exposed_y+side*.025, (bottom+top)/2,
                    glass_width+.10, .13, top-bottom+.10)
                for row in range(rows):
                    z = bottom + (row+.5)*pane_height
                    for column in range(3):
                        shade = (bay*11 + row*7 + column*13 + int(bottom)) % 12
                        glass = (0, 1, 0, 2, 2, 1, 3, 0, 2, 1, 0, 2)[shade]
                        box(f"lab_glass_{glass}", left+(column+.5)*pane_width,
                            exposed_y+side*.11, z, pane_width-.046, .044, pane_height-.052)
        box(WALL, x1, y+side*.3, EAVE/2, .63, .66, EAVE)
        bands = (3.17, 11.37, 15.14, EAVE) if tall else tuple(
            floor * PITCH for floor in range(1, STOREYS+1)
        )
        for z in bands:
            box("lab_base" if z < 4 else "lab_trim", (x0+x1)/2, y+side*.3,
                z, run+.7, .75, .29)

    def gallery(start, end, deck_width, bays, bridge=False):
        dx, dy = end[0]-start[0], end[1]-start[1]
        length = math.hypot(dx, dy)
        turn = math.atan2(dy, dx)
        c, s = math.cos(turn), math.sin(turn)

        def member(mat, u, v, z, a, b, h):
            box(mat, start[0] + c*u-s*v, start[1]+s*u+c*v, z, a, b, h, turn)

        module = length / bays
        for floor in range(1, STOREYS+1):
            z = floor * PITCH
            member("lab_trim", length/2, 0, z-.12, length+.62, deck_width+.16, .37)
            if floor == STOREYS:
                continue
            for bay in range(bays):
                u = (bay+.5)*module
                for edge in (-1, 1) if bridge else (1,):
                    v = edge * (deck_width/2-.15)
                    member(WALL, u, v, z+.32, module*.4, .26, .63)
                    for railing in (.19, .40, .63, .85, 1.04):
                        member(METAL, u, v, z+railing, module-.62, .032, .032)
                    for post in (-.28, .28):
                        member(METAL, u+post*module, v, z+.53, .058, .06, 1.04)
        for bay in range(bays+1):
            for edge in (-1, 1) if bridge else (1,):
                v = edge*(deck_width/2-.34)
                member(WALL, bay*module, v, EAVE/2, .69, .7, EAVE)

    def wing(x0, x1, south, north, principal=False):
        x = (x0+x1)/2
        run = x1-x0
        span = north-south
        box(WALL, x, (south+north)/2, EAVE-.37, run+.5, span+.37, .83)
        box("lab_shadow", x0, (south+north)/2, EAVE/2, .35, span, EAVE)
        box(WALL, x1, (south+north)/2, EAVE/2, .35, span, EAVE)
        glazed_wall(x0, x1, north, 1, 12, principal, exterior=principal)
        glazed_wall(x0, x1, south, -1, 12, principal)
        box("lab_base", x, (south+north)/2, .14, run, span, .28)

    wing(-38.5, 37.5, 17.0, 29.9, principal=True)
    tiled_roof(-37.9, 37.9, 21.1, 30.28, 23.7, EAVE+.13, 2.28)
    wing(-38.5, 33.8, -6.8, -.8)
    wing(-35.5, 34.8, -30.1, -20.3)
    tiled_roof(-35.8, 35.2, -30.33, -23.3, -26.0, EAVE+.13, 1.85)
    gallery((-36.0, .95), (30.4, .95), 3.4, 11)
    gallery((33.8, 17.0), (33.8, -.8), 9.0, 4, bridge=True)
    gallery((31.0, -6.8), (31.0, -20.3), 8.5, 3, bridge=True)

    # The western end of the photographed court has a low blue tile roof.
    box(WALL, -31.2, 8.1, 5.56, 9.7, 17.6, 3.0)
    box("lab_trim", -31.2, 8.1, 4.05, 10.3, 17.9, .32)
    for y in (1.1, 5.7, 10.3, 15.0):
        box(WALL, -27.3, y, 2.02, .65, .67, 4.04)
        box(WALL, -35.8, y, 2.02, .65, .67, 4.04)
    for y in (1.9, 5.0, 8.1, 11.2, 14.3):
        box(METAL, -26.27, y, 5.72, .12, 1.39, 1.59)
        box("lab_glass_2", -26.17, y, 5.72, .1, 1.19, 1.40)
    tiled_roof(-36.8, -25.6, -1, 17.2, 8.1, 7.05, 1.65)

    # Three stair towers face the north–south campus road.
    for x, y in ((-35.4, 24.3), (-35.4, -3.7), (-33.9, -25.1)):
        tower_depth = 7.25
        tower_width = 6.3
        face = x-tower_width/2
        box(WALL, x, y, (EAVE+2.5)/2, tower_width, tower_depth, EAVE+2.5)
        box("lab_base", x, y, 1.2, tower_width+.25, tower_depth+.28, 2.4)
        box("lab_trim", x, y, EAVE+2.45, tower_width+.73, tower_depth+.80, .26)
        for px in (-2.75, 0, 2.75):
            for py in (-3.0, 3.0):
                box(WALL, x+px, y+py, EAVE+3.16, .42, .42, 1.42)
        for offset in (-3.0, 3.0):
            box("lab_trim", x, y+offset, EAVE+3.68, 6.4, .36, .27)
            box("lab_trim", x+offset*.91, y, EAVE+3.68, .36, 7.1, .27)
        box("lab_trim", x, y, EAVE+3.97, 8.55, 9.2, .40)
        for floor in range(STOREYS):
            z = 2.00 + floor*PITCH
            for window_y in (y-2.43, y+2.43):
                box(METAL, face-.10, window_y, z, .20, 1.1, 2.08)
                box("lab_glass_2", face-.22, window_y, z, .058, .98, 1.94)
                box(METAL, face-.258, window_y, z+.28, .06, .99, .048)
            box(METAL, face+1.5, y+tower_depth/2+.075, z, 1.15, .16, 2.0)
            box("lab_glass_1", face+1.5, y+tower_depth/2+.168, z, 1.03, .06, 1.86)
    # Entry canopy, columns and broad shallow steps beneath the blue roof.
    for y in (7.8, -14.2):
        box(WALL, -32.0, y, 5.57, 9.0, 12.3, 3.02)
        tiled_roof(-37.4, -27.0, y-6.65, y+6.65, y, 7.12, 1.43)
        box("lab_trim", -38.1, y, 3.46, 5.7, 10.3, .40)
        for cy in (y-4.35, y+4.35):
            box(WALL, -40.12, cy, 1.62, .62, .69, 3.18)
        for step in range(5):
            rise = (step+1)*.135
            box("lab_base", -41.0+step*.34, y, rise/2, .76, 8.10, rise)
    if opposite:
        box("lab_lawn", -1, 8.2, .091, 60, 17.6, .16)
        box("lab_lawn", -1, -13.5, .091, 57, 13.7, .16)
        return geo.make(), None

    # Both courtyards are open to the sky. Keep the south court approximate.
    box("lab_lawn", -1, 8.2, .091, 60, 17.6, .16)
    box("lab_lawn", -1, -13.5, .091, 57, 13.7, .16)
    box("lab_brick", -5.4, 5.2, .173, 43.0, 8, .074)
    box("lab_brick", 26.0, 2.3, .173, 19.8, 5.1, .074)
    box("lab_brick", -1, -9.2, .173, 53.0, 3.8, .074)
    for left, right, lower, upper in ((-15.5, 8.5, 2.58, 7.78), (-14.7, 7.7, 3.14, 7.22)):
        edges = ((left, lower), (right, lower), (right, upper), (left, upper))
        for start, end in zip(edges, edges[1:]+edges[:1]):
            between("lab_marking", start, end, .225, .09)
    for x in range(-15, 8, 2):
        between("lab_marking", (x, 2.6), (x+1, 3.13), .225, .085)
        between("lab_marking", (x, 7.23), (x+1, 7.76), .225, .085)

    for index, (x, y) in enumerate((
        (-20, 11), (-12, 13.1), (-6, 11.8), (2.6, 13.4), (10, 12.2), (18.5, 13.9),
        (22.4, 9.2), (-16, -16.7), (-7, -15.2), (3, -16.9), (12, -15.5),
    )):
        wx, wy, _ = xyz(x, y, 0)
        g.tree_geo(geo, wx, wy, 2.95 + (index % 4)*.36, 7139+index)
        for stake in (0, 2.0944, 4.1888):
            foot = xyz(x+.52*math.cos(stake), y+.52*math.sin(stake), .16)
            geo.tube("trunk", foot, xyz(x, y, 1.12), .033, sides=5)

    def web_position(x, y, z):
        x, y, z = xyz(x, y, z)
        return [round(x, 3), round(z, 3), round(-y, 3)]

    return geo.make(), {
        "position": web_position(-20, 9.7, 1.82),
        "target": web_position(20.5, 8.6, 9.7),
    }


def refine_street():
    name = "敏学园 · 天演路街景"
    if existing := bpy.data.objects.get(name):
        remove_building(existing)

    # Remove the estimated local strips that cut across the teaching buildings.
    for material in ("campus_lane", "sidewalk"):
        old_mesh = bpy.data.objects.get("全校车行道和步道 · " + material)
        if not old_mesh:
            continue
        editable = bmesh.new()
        editable.from_mesh(old_mesh.data)
        faces = []
        for face in editable.faces:
            x, y, _ = face.calc_center_median()
            u, v = x/g.S+672, 437-y/g.S
            if 827 < u < 1008 and 244 < v < 391:
                # Retain the loop road at the eastern edge of this area.
                if u < 992 or v < 330:
                    faces.append(face)
        bmesh.ops.delete(editable, geom=faces, context="FACES")
        editable.to_mesh(old_mesh.data)
        editable.free()
        old_mesh.data.update()

    for key, color, rough in (
        ("teaching_asphalt", "44474D", .84),
        ("teaching_pond", "455746", .26),
        ("teaching_shore", "7B7952", .95),
        ("teaching_rock", "5E5750", .88),
    ):
        if key not in g.materials:
            g.material(key, color, rough)
    street = g.Geometry(name)
    lane = [(926,244),(919,258),(912,274),(910,286),(907,316),(903,345),(897,376),(893,398),(887,431),(884,446),(903,456)]
    cross = [(822,279),(851,272),(874,272),(910,280),(946,287),(977,299),(1012,315)]
    for route, width in ((lane, 8), (cross, 7.2)):
        path = g.xy_path(route)
        g.road_strip(street, path, width+3.8, .133, "sidewalk")
        g.road_strip(street, path, width, .163, "teaching_asphalt")
        for a, b in zip(path, path[1:]):
            tangent = (Vector(b)-Vector(a)).normalized()
            normal = Vector((-tangent.y, tangent.x))*(width/2+.09)
            for side in (-1, 1):
                g.road_strip(street, [Vector(a)+side*normal, Vector(b)+side*normal],
                             .116, .169, "lab_marking")

    crossing = g.xy_path([(893,398),(887,431)])
    g.road_strip(street, crossing, 10.1, .151, "lab_base")
    g.road_strip(street, crossing, 8, .165, "teaching_asphalt")

    def aligned(center, along, across, color, length, width, z=.19):
        g0 = Vector(g.xy(*center))
        heading = math.atan2(along[1], along[0])
        point = g0 + Vector(along)*across[0] + Vector((-along[1],along[0]))*across[1]
        street.box(color, (*point,z), (length,width,.02), heading)

    along = Vector(g.xy(910,290)) - Vector(g.xy(912,274))
    along.normalize()
    for crossing in ((910,288),(917,268)):
        for stripe in range(9):
            aligned(crossing, along, (0,(stripe-4)*.81), "white", 2.65, .38)
    cross_heading = (Vector(g.xy(946,287))-Vector(g.xy(910,280))).normalized()
    for stripe in range(8):
        aligned((923,282.6), cross_heading, (0,(stripe-3.5)*.86), "white", 2.48, .40)
    for center, heading in (((905.5,330), along), ((902.5,354), along),
                            ((937,285),cross_heading), ((948,288),cross_heading)):
        aligned(center, heading, (0, 0), "lab_marking", 3.2, .12)
    grid_center = Vector(g.xy(949,288))
    vertical = Vector((-cross_heading.y,cross_heading.x))

    def grid_point(x, y):
        return grid_center + cross_heading*x + vertical*y

    rectangle = [(-6,-2.5),(6,-2.5),(6,2.5),(-6,2.5),(-6,-2.5)]
    g.road_strip(street, [grid_point(x,y) for x,y in rectangle], .11, .19, "lab_marking")
    for offset in range(-12, 13, 2):
        for side in (-1, 1):
            x0, x1 = max(-6,offset-2.5), min(6,offset+2.5)
            if x0 < x1:
                path = [grid_point(x,side*(x-offset)) for x in (x0,x1)]
                g.road_strip(street, path, .087, .19, "lab_marking")

    # Foreground swale and stones seen beside the intersection.
    pond = ((872,258),(879,255),(886,258),(891,258),(899,261),(899,264),
            (895,267),(890,266),(886,264),(878,264),(872,262))
    pond = [(u,v+4) for u,v in pond]
    center = sum((Vector(p) for p in pond), Vector((0,0)))/len(pond)
    uv = [Vector(p) for p in pond]
    shore = [center+(point-center)*1.19 for point in uv]
    g.flat(street, "teaching_shore", g.xy_path(reversed(shore)), .044)
    g.flat(street, "teaching_pond", g.xy_path(reversed(uv)), .056)
    for i, (u,v) in enumerate(shore[::2]):
        x, y = g.xy(u,v)
        street.box("teaching_rock", (x,y,.15+i*.025), (1.15+i*.16,.79,.32+i*.051), i*1.31)
    for i, (u,v) in enumerate(((868,258),(875,252),(884,266),(900,266),(899,292),
                               (896,306),(894,331),(890,354),(887,369),(922,306),
                               (918,342),(913,358),(910,375),(879,284))):
        x,y = g.xy(u,v)
        if i in (5,6,7,8):
            g.palm_geo(street, x,y, 5.4+(i%3)*.57, 9071+i)
        else:
            g.tree_geo(street, x,y, 3.45+(i%4)*.44, 6211+i)

    for u,v,flip in ((899,280,1),(920,285,-1),(898,314,1),(916,322,-1),
                      (892,350,1),(909,353,-1),(887,378,1),(905,380,-1)):
        x,y = g.xy(u,v)
        pole = ((x,y,.14),(x,y,4.42),(x+flip*.22,y,5.0),(x+flip*.72,y,5.23))
        for a,b in zip(pole,pole[1:]):
            street.tube("white",a,b,.052,.98,7)
        street.box("lab_metal",(x+flip*.93,y,5.24),(.49,.19,.082),.0)

    street.make()
    def web_position(u, v, z):
        x, y = g.xy(u,v)
        return [round(x,3), z, round(-y,3)]
    return {
        "position": web_position(920, 232, 17.8),
        "target": web_position(900, 365, 1.7),
    }


def main():
    args = sys.argv[sys.argv.index("--") + 1:]
    catalog_path, output = map(Path, args)
    output.mkdir(parents=True, exist_ok=True)
    plan = json.loads((HERE / "plan.json").read_text(encoding="utf-8"))
    catalog = json.loads(catalog_path.read_text(encoding="utf-8"))
    buildings = {item["id"]:item for item in plan["buildings"]}
    features = {item["id"]:item for item in catalog["features"]}
    add_materials()
    street_view = refine_street()
    for key in ("T04", BUILDING_ID):
        record = features[key]
        item = {**buildings[key], "name": record["name"]}
        old, = [obj for obj in bpy.data.objects if obj.get("campusId") == key]
        parent = old.parent
        remove_building(old)
        model, courtyard_view = model_lab(item, opposite=key=="T04")
        model.parent = parent
        model["campusId"] = key
        model["参考"] = "教学区街景外拍；院落细节按已有资料与可见程度重建。"
        record.update(evidence="实拍参照", streetView=street_view)
        if courtyard_view:
            record.update(
                name=NAME,
                description="外侧还原蓝瓦坡顶、开敞楼冠和入口雨棚。北侧内院按近照重建，南侧内院按总平面估建。",
                courtyardView=courtyard_view,
            )
        else:
            record["description"] = "沿天演路还原蓝瓦坡顶、开敞楼冠和入口台阶。内院和未拍立面按总平面估建。"
    (output / "catalog.json").write_text(
        json.dumps(catalog, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8", newline="\n"
    )
    bpy.context.preferences.filepaths.save_version = 0
    bpy.ops.wm.save_as_mainfile(
        filepath=str(output / "qishan-campus.blend"), compress=True, relative_remap=False
    )
    glb = output / "校园沙盘.glb"
    bpy.ops.export_scene.gltf(
        filepath=str(glb), export_format="GLB", export_extras=True,
        export_cameras=False, export_lights=False,
    )
    with glb.open("rb") as source, (output / "campus-model.glb.gz").open("wb") as target:
        with gzip.GzipFile(filename="", mode="wb", fileobj=target, mtime=0) as zipped:
            shutil.copyfileobj(source, zipped)


if __name__ == "__main__":
    main()

