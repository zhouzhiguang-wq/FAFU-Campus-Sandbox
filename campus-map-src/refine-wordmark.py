"""Install the official bilingual roof wordmark and correct the 鹿鸣苑② plaque."""

from importlib import import_module
from pathlib import Path
import json
import math
import sys

import bpy
from mathutils import Matrix, Vector

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
photo = import_module("refine-photo-details")
layout = photo.layout
g = photo.g
UP = photo.UP

ROOF_GROUP = "仁德楼 · 官方中英文校名"
ROOF_LABEL = "仁德楼 · 福建农林大学标准字"
TOWER_DESCRIPTION = "浅色立面和竖向玻璃幕墙。仁德楼屋顶采用校方标准校名字样，夜景可看红色发光字、亮窗和双桥灯光。"
TOWER_REFERENCE = "屋顶中英文组合取自校方视觉识别手册 B-001，支架和楼牌参考白天实拍，灯光参考双桥夜景实拍。"


def roof_frame(tower, name):
    roof = next(obj for obj in tower.children_recursive
                if obj.type == "MESH" and obj.data.materials and obj.data.materials[0].name == "roof")
    points = [roof.matrix_world @ vertex.co for vertex in roof.data.vertices]
    center = [(min(axis)+max(axis))/2 for axis in zip(*points)][:2]
    return photo.Frame(name, center, math.radians(-12))


def replace_roof_label(tower):
    mark = json.loads((HERE / "fafu-wordmark.json").read_text(encoding="utf-8"))
    old_group = bpy.data.objects.get(ROOF_GROUP)
    if old_group:
        for child in reversed(list(old_group.children_recursive)):
            bpy.data.objects.remove(child, do_unlink=True)
        bpy.data.objects.remove(old_group, do_unlink=True)

    # Remove the two independent front/back text layers and their old roof-only brackets.
    for obj in list(tower.children_recursive):
        materials = obj.data.materials if obj.type == "MESH" else []
        if (obj.name.startswith(("福建农林大学楼顶红字", "仁德楼楼顶英文校名"))
                or (obj.name.startswith("仁德楼 · 发光校名与窗灯 · ") and "dark_metal" in materials)
                or (obj.name.startswith("仁德楼 · 北侧入口、连廊及屋顶校名 · ") and "wall_letter" in materials)):
            bpy.data.objects.remove(obj, do_unlink=True)

    frame = roof_frame(tower, ROOF_GROUP)
    width = 14.2
    steel = "roof_sign_steel"
    if steel not in g.materials:
        g.material(steel, "4B262C", .79, metal=.34)
    for index in range(6):
        x = (index - 2.5) * width / 6
        for side in (-1, 1):
            frame.box(steel, x+side*.99, 14.47, 44.57, .065, .095, 4.24)
        for z in (42.51, 43.29, 44.03, 46.69):
            frame.box(steel, x, 14.47, z, 2.01, .091, .065)
        frame.box(steel, x, 14.46, 45.35, .045, .073, 2.65)
        frame.line(steel, (x-.87, 14.40, 46.48), (x+.85, 12.98, 42.54), .030, 5)
        frame.line(steel, (x+.91, 14.42, 44.03), (x+.91, 13.00, 42.53), .029, 5)
    frame.box(steel, 0, 14.49, 42.50, width+.12, .14, .105)
    group = frame.geo.make()
    group.parent = tower
    group.matrix_parent_inverse = tower.matrix_world.inverted()
    group["字形来源"] = mark["source"]

    # One solid, north-facing wordmark. Closed contours preserve the brush openings.
    curve = bpy.data.curves.new(ROOF_LABEL, "CURVE")
    curve.dimensions = "2D"
    curve.fill_mode = "BOTH"
    curve.extrude = .033
    for ring in mark["contours"]:
        spline = curve.splines.new("POLY")
        spline.points.add(len(ring)-1)
        for point, (x, z) in zip(spline.points, ring):
            point.co = (x*width, z*width, 0, 1)
        spline.use_cyclic_u = True
    curve.materials.append(g.materials["night_red_sign"][0])
    obj = bpy.data.objects.new(ROOF_LABEL, curve)
    bpy.context.collection.objects.link(obj)
    obj.parent = group
    obj.location = frame.pos(0, 14.73, 43.43)
    right = Vector((-frame.axis.x, -frame.axis.y, 0))
    obj.rotation_euler = Matrix((right, UP, right.cross(UP))).transposed().to_euler()
    bpy.ops.object.select_all(action="DESELECT")
    obj.select_set(True)
    bpy.context.view_layer.objects.active = obj
    bpy.ops.object.convert(target="MESH")
    obj = bpy.context.view_layer.objects.active
    obj.select_set(False)
    obj.data.materials.append(g.materials["dark_metal"][0])
    for polygon in obj.data.polygons:
        if polygon.normal.z < .9:
            polygon.material_index = 1
    return obj


def replace_tower_plaque(tower, font):
    prefix = "仁德楼 · 正面金字楼牌"
    for obj in list(tower.children_recursive):
        if obj.name.startswith((prefix, "仁德楼立面竖牌")):
            bpy.data.objects.remove(obj, do_unlink=True)
    frame = roof_frame(tower, prefix)
    group = frame.geo.make()
    group.parent = tower
    group.matrix_parent_inverse = tower.matrix_world.inverted()
    right = Vector((-frame.axis.x, -frame.axis.y, 0))
    photo.stamp(group, prefix+" 中文", "仁\n德\n楼",
                frame.pos(-7.04, 20.128, 25.1),
                .94, right, UP, "gold", font, .012)
    photo.stamp(group, prefix+" 英文", "RENDE BUILDING",
                frame.pos(-6.53, 20.121, 25.10),
                .30, -UP, right, "gold", font, .005)


def mount_dorm_badge(building):
    prefix = "鹿鸣苑 2 号楼 · 两翼和中庭 · ②"
    label = bpy.data.objects.get(prefix)
    if label is None or label.parent != building:
        raise ValueError("Missing mounted tower plaque for 鹿鸣苑 2 号楼")
    for obj in list(bpy.data.objects):
        if obj != label and obj.name.startswith(prefix + ".") and obj.parent is None:
            bpy.data.objects.remove(obj, do_unlink=True)

    wall = next(obj for obj in building.children_recursive if obj.type == "MESH"
                and obj.data.materials and obj.data.materials[0].name == "dorm_wall")
    points = [label.matrix_world @ vertex.co for vertex in label.data.vertices]
    center = Vector(tuple((min(axis)+max(axis))/2 for axis in zip(*points)))
    normal = (label.matrix_world.to_3x3() @ Vector((0,0,1))).normalized()
    inverse = wall.matrix_world.inverted()
    hit, contact, _, _ = wall.ray_cast(inverse @ (center+normal*2),
                                        inverse.to_3x3() @ -normal, distance=4.0)
    if not hit:
        raise ValueError("Tower plaque sits away from the façade")
    front = wall.matrix_world @ contact
    back_depth = min((point-center).dot(normal) for point in points)
    correction = normal*((front-center).dot(normal)-back_depth+.018)
    label.location += building.matrix_world.to_3x3().inverted() @ correction
    print(f"鹿鸣苑②号牌贴墙调整 {correction.length:.3f} m")


def main():
    catalog_path, out = map(Path, sys.argv[sys.argv.index("--")+1:])
    catalog = json.loads(catalog_path.read_text(encoding="utf-8"))
    features = {record["id"]: record for record in catalog["features"]}
    objects = {obj["campusId"]: obj for obj in bpy.data.objects if "campusId" in obj}
    layout.aerial.materials()
    sign = replace_roof_label(objects["P03"])
    assert len(sign.data.polygons) and len(sign.data.materials) == 2
    font = bpy.data.fonts.load("C:/Windows/Fonts/simhei.ttf", check_existing=True)
    replace_tower_plaque(objects["P03"], font)
    mount_dorm_badge(objects["R04"])
    features["P03"].update(description=TOWER_DESCRIPTION, reference=TOWER_REFERENCE)
    layout.save_scene(catalog, out)


if __name__ == "__main__":
    main()

