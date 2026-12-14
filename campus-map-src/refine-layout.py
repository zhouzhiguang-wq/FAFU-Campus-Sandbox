"""Apply the shared campus footprint and road data to the reference Blender scene."""
from importlib import import_module
from pathlib import Path
import gzip
import json
import math
import shutil
import sys

import bpy
from mathutils import Vector

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
aerial = import_module("refine-aerial")
guanlan = import_module("refine-guanlan")
g = aerial.g

LAYOUT = json.loads((HERE / "campus-layout.json").read_text(encoding="utf-8"))
SURFACE_MATERIALS = {
    "双桥南北接线及楼前路面": {"asphalt", "sidewalk", "sidewalk_edge", "white"},
    "全校车行道和步道": {"campus_lane", "sidewalk"},
    "敏学园 · 天演路街景": {"teaching_asphalt", "sidewalk", "white", "lab_marking"},
    "鹿鸣苑街道 · 路缘、步道与树带": {
        "campus_lane", "walk_pavers", "sidewalk_edge", "white", "yellow", "dorm_joint",
    },
}
WALLS = {
    "P06": {"stadium_wall"},
    "S01": {"track_surface", "turf_runoff"},
}


def midpoint(points):
    return Vector(tuple((min(values) + max(values)) / 2 for values in zip(*points)))


def footprint(obj, materials=None):
    points = []
    for part in obj.children_recursive:
        if part.type != "MESH" or not part.data.materials:
            continue
        material = part.data.materials[0].name
        if (material in materials if materials else
                material in {"aerial_wall", "dorm_wall", "lab_tile"} or material.startswith("tile_")):
            matrix = part.matrix_world
            points.extend((matrix @ vertex.co).to_2d() for vertex in part.data.vertices)
    return points


def align_building(obj, actual, outline, world_axis, record):
    side_axis = Vector((-world_axis.y, world_axis.x))
    axes = (world_axis, side_axis)
    previous = [[point.dot(axis) for point in actual] for axis in axes]
    proposed = [[point.dot(axis) for point in outline] for axis in axes]
    ratios = []
    for before, after in zip(previous, proposed):
        ratio = (max(after) - min(after)) / (max(before) - min(before))
        ratios.append(min(1.32, max(.75, ratio)))
    origin = Vector(tuple((max(values) + min(values)) / 2 for values in previous))
    target = Vector(tuple((max(values) + min(values)) / 2 for values in proposed))

    def aligned(point):
        local = Vector(tuple(point.to_2d().dot(axis) for axis in axes))
        x, y = [(value - start) * ratio + end for value, start, ratio, end in zip(local, origin, ratios, target)]
        result = x * world_axis + y * side_axis
        return Vector((result.x, result.y, point.z))

    for part in obj.children_recursive:
        if part.type != "MESH":
            continue
        if part.data.users > 1:
            part.data = part.data.copy()
        matrix = part.matrix_world
        inverse = matrix.inverted()
        for vertex in part.data.vertices:
            vertex.co = inverse @ aligned(matrix @ vertex.co)
        part.data.update()
    if view := record.get("courtyardView"):
        for point in view.values():
            position = aligned(Vector((point[0], -point[2], point[1])))
            point[0] = round(position.x, 3)
            point[2] = round(-position.y, 3)


def move_building(obj, entry, record):
    outline = [aerial.ground(point) for point in entry["outline"]]
    actual = footprint(obj, WALLS.get(entry["id"]))
    if not actual:
        raise RuntimeError(f"No façade geometry for {entry['id']}")
    target, center = midpoint(outline), midpoint(actual)
    shift = target - center
    old_size = Vector(tuple(max(values) - min(values) for values in zip(*actual)))
    new_size = Vector(tuple(max(values) - min(values) for values in zip(*outline)))
    print(f"{entry['id']} delta ({shift.x:.2f}, {shift.y:.2f}) m "
          f"size {tuple(round(v) for v in old_size)} -> {tuple(round(v) for v in new_size)}")
    if shift.length > 55:
        raise ValueError(f"{entry['id']} is more than 55 m from the existing registered model")
    if entry["id"] not in {"P06", "S01"}:
        align_building(obj, actual, outline, (outline[1] - outline[0]).normalized(), record)
    record["name"] = entry["name"]
    if entry.get("note"):
        record["reference"] = entry["note"]


def box_between(geo, kind, a, b, width, height, z):
    direction = b - a
    mid = (a + b) / 2
    geo.box(kind, (*mid, z), (direction.length, width, height), math.atan2(direction.y, direction.x))


def build_service_building(entry):
    ident = entry["id"]
    name = entry["name"]
    outline = [aerial.ground(point) for point in entry["outline"]]
    center = sum(outline, Vector((0, 0))) / len(outline)
    # Blender's XY coordinates invert the map Y axis.
    outline.reverse()
    height = entry["height"]
    material = "facility_market" if ident == "P10" else "facility_clinic"
    geo = g.Geometry(name)
    for start, end in zip(outline, outline[1:] + outline[:1]):
        geo.quad("aerial_wall", (*start, 0), (*end, 0), (*end, height - .28), (*start, height - .28))
        box_between(geo, "aerial_trim", start, end, .13, .6, .3)
        direction = (end - start).normalized()
        normal = Vector((direction.y, -direction.x))
        bays = max(2, round((end - start).length / 3.5))
        for index in range(bays):
            mid = start.lerp(end, (index + .5) / bays) + normal * .045
            span = 1.93 if index == bays // 2 and start == outline[-1] else 1.68
            geo.box("aerial_window", (*mid, 1.8), (span, .1, 1.5),
                    math.atan2(direction.y, direction.x))
    deck = [center + (point - center) * 1.047 for point in outline]
    aerial.flat(geo, "aerial_terrace", deck, height)
    for start, end in zip(deck, deck[1:] + deck[:1]):
        box_between(geo, "aerial_trim", start, end, .19, .43, height - .13)

    west_a, west_b = outline[-1], outline[0]
    axis = (west_b - west_a).normalized()
    front = (west_a + west_b) / 2 + Vector((axis.y, -axis.x)) * .28
    angle = math.atan2(axis.y, axis.x)
    geo.box("aerial_window_dark", (*front, 1.3), (2.4, .13, 2.6), angle)
    geo.box(material, (*front, 2.83), (4.4, .57, .34), angle)
    if ident == "P11":
        cross = front + Vector((axis.y, -axis.x)) * .31
        geo.box("white", (*cross, 2.83), (.24, .06, .04), angle)
        geo.box("white", (*cross, 2.83), (.04, .06, .23), angle)
    obj = geo.make()
    obj["campusId"] = ident
    obj["参考"] = entry["note"]


def remove_previous_surfaces():
    for name, materials in SURFACE_MATERIALS.items():
        group = bpy.data.objects.get(name)
        if group is None:
            raise RuntimeError(f"Previous road collection not found: {name}")
        for part in list(group.children):
            if part.type == "MESH" and any(mat.name in materials for mat in part.data.materials):
                bpy.data.objects.remove(part, do_unlink=True)


def road_surface(geo, line, width, material, z):
    g.road_strip(geo, line, width, z, material)
    for x, y in line:
        ring = [(x + math.cos(angle * math.tau / 12) * width / 2,
                 y + math.sin(angle * math.tau / 12) * width / 2) for angle in range(12)]
        aerial.flat(geo, material, ring, z)


def build_roads():
    geo = g.Geometry("校区路网 · 高德底图和航拍对照")
    nodes = LAYOUT["nodes"]
    for road in LAYOUT["roads"]:
        if road["name"] in {"济世桥", "安邦桥", "青云桥"}:
            continue
        points = [nodes[road["from"]], *road["via"], nodes[road["to"]]]
        line = [aerial.ground(point) for point in points]
        width = road["width"] * LAYOUT["metresPerPixel"]
        kind = road["kind"]
        if road["approx"]:
            if kind != "external":
                continue
        if kind == "bridge":
            road_surface(geo, line, width, "bridge_stone", .38)
            continue
        material = "campus_lane" if kind in {"main", "local"} else "asphalt"
        if kind == "walk":
            material = "aerial_paver"
        if kind == "main":
            road_surface(geo, line, width + 1.45, "sidewalk", .081)
        z = {"external": .068, "main": .119, "local": .104, "walk": .135}[kind]
        road_surface(geo, line, width, material, z)
    geo.make()


def save_scene(catalog, output):
    bpy.context.preferences.filepaths.save_version = 0
    bpy.ops.wm.save_as_mainfile(filepath=str(output / "qishan-campus.blend"), compress=True, relative_remap=False)
    glb = output / "campus.glb"
    bpy.ops.export_scene.gltf(filepath=str(glb), export_format="GLB",
                              export_extras=True, export_cameras=False, export_lights=False)
    with glb.open("rb") as source, (output / "campus-model.glb.gz").open("wb") as target:
        with gzip.GzipFile(filename="", mode="wb", fileobj=target, mtime=0) as archive:
            shutil.copyfileobj(source, archive)
    (output / "catalog.json").write_text(
        json.dumps(catalog, ensure_ascii=False, separators=(",", ":")) + "\n",
        encoding="utf-8", newline="\n",
    )


def main():
    catalog_path, output, *options = sys.argv[sys.argv.index("--") + 1:]
    output = Path(output)
    catalog = json.loads(Path(catalog_path).read_text(encoding="utf-8"))
    records = {record["id"]: record for record in catalog["features"]}
    objects = {obj["campusId"]: obj for obj in bpy.data.objects if obj.get("campusId")}
    for entry in LAYOUT["buildings"]:
        ident = entry["id"]
        if ident in objects:
            move_building(objects[ident], entry, records[ident])
    guanlan.mount_signage(objects["P02"])
    if "--audit" in options:
        return
    aerial.materials()
    g.material("facility_market", "426B50", .65)
    g.material("facility_clinic", "A75A49", .69)
    for entry in LAYOUT["buildings"]:
        ident = entry["id"]
        if ident not in objects:
            build_service_building(entry)
            catalog["features"].append({
                "id": ident, "name": entry["name"], "kind": "public",
                "evidence": "现场位置与高德参照", "description": entry["note"],
            })
    bpy.context.view_layer.update()
    remove_previous_surfaces()
    build_roads()
    catalog["features"].sort(key=lambda item: item["id"])
    output.mkdir(parents=True, exist_ok=True)
    save_scene(catalog, output)


if __name__ == "__main__":
    main()
