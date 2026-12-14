"""Street-facing entrance details, drawn in metres with the street along +Y."""

from importlib import import_module
import math

import bmesh
from mathutils import Vector


def _glazed_lobby(frame, center, front, half_width, floor, head):
    """Model the front framing and the shallow interior visible through the glazing."""
    box = frame.box
    height = head - floor
    midpoint = (head + floor) / 2
    back = front - .95
    door = 1.1
    box("entry_mosaic", center, back, midpoint, half_width * 2, .14, height)
    box("entry_granite", center, front - .47, floor, half_width * 2, 1.04, .08)
    box("white", center, front - .47, head, half_width * 2, 1.04, .09)
    box("night_glass_warm", center, back + .085, head - .32, half_width * 1.83, .04, .50)
    for sign in (-1, 1):
        side = center + sign * half_width
        box("entry_granite", side, front - .47, midpoint, .13, 1.06, height + .09)
        bay = (half_width - door) / 2
        for i in range(2):
            x = center + sign * (door + (i + .5) * bay)
            mat = "night_glass_cool" if i == 0 else "entry_glass_shade"
            box(mat, x, back + .10, midpoint - .12, bay - .14, .06, height * .73)
        for x in (center + sign * door, center + sign * (door + bay), side):
            box("mullion", x, front, midpoint, .079, .09, height)
        side_width = half_width - door
        side_x = center + sign * (door + side_width / 2)
        for z in (floor + .72, head - .49):
            box("mullion", side_x, front, z, side_width, .078, .058)
        box("entry_granite", side_x, front + .012, floor + .65, side_width - .08, .028, .12)
        box("night_lamp", center + sign * half_width * .57, front - .42, head - .061,
            .76, .15, .027)
        x = center + sign * .065
        box("metal", x, front, midpoint, .038, .048, height - .08)
        box("metal", x + sign * .083, front + .061, floor + 1.12, .034, .055, .54)
    for z in (floor + .045, head - .045):
        box("mullion", center, front, z, 2 * half_width, .11, .084)


def _stone_panels(frame, center, front, width, height, columns, rows):
    """Fine vertical joints stop at alternating horizontal courses."""
    for row in range(rows):
        z = row * height / rows
        if row:
            frame.box("entry_joint", center, front, z, width, .018, .018)
        joint = -width / 2 + width / columns * (.5 if row % 2 else 1)
        while joint < width / 2 - .02:
            frame.box("entry_joint", center + joint, front, z + height / (2 * rows),
                      .016, .018, height / rows)
            joint += width / columns


def _medallion(frame, x, y, z, radius):
    for i in range(18):
        a, b = i * math.tau / 18, (i + 1) * math.tau / 18
        frame.line("entry_sign_gold", (x + radius * math.cos(a), y, z + radius * math.sin(a)),
                   (x + radius * math.cos(b), y, z + radius * math.sin(b)), .018, 5)


def glazed_portal(frame):
    """Photo 1. Origin is the center of the supporting wall at ground level."""
    box = frame.box
    box("entry_granite", 0, 1.74, .20, 11.82, 3.44, .40)
    for i in range(3):
        top = .32 - .09 * i
        box("entry_granite", 0, 3.61 + i * .30, top / 2, 11.65, .305, top)
    _glazed_lobby(frame, 0, 1.86, 3.56, .40, 2.94)
    # Model the shadowed hall and a few silhouettes visible behind the glass.
    box("entry_glass_shade", 0,1.027,1.35,3.08,.07,1.79)
    box("entry_joint", 0,1.087,1.84,3.08,.045,.053)
    for x in (-1.12,0,1.12):
        box("entry_glass",x,1.42,1.035,.19,.38,1.21)
        box("metal",x,1.61,.96,.18,.04,1.04)
        box("dorm_green_glass",x,1.623,1.54,.11,.037,.063)

    for side in (-1, 1):
        x = side * 4.85
        box("entry_granite", x, 1.12, 2.93, 2.53, 2.20, 5.86)
        _stone_panels(frame, x, 2.227, 2.52, 5.86, 2, 7)
        for z in (.61, .97):
            box("entry_granite", x, 2.22, z, 2.65, .46, .13)
    box("entry_granite", 0, 1.55, 3.14, 7.24, 1.78, .38)
    _medallion(frame, 0, 2.451, 3.13, .126)
    box("entry_granite", 0, 1.47, 3.87, 12.36, 2.85, 1.12)
    for index in range(1, 10):
        box("entry_joint", (index - 5) * 1.22, 2.906, 3.87, .021, .016, 1.10)
    transom_width = 7.10
    bay = transom_width / 7
    for index in range(7):
        x = (index - 3) * bay
        mat = "night_glass_warm" if index in (2, 4) else "night_glass_cool"
        box(mat, x, 1.85, 4.94, bay - .066, .095, .67)
    for index in range(8):
        box("mullion", (index - 3.5) * bay, 1.91, 4.94, .055, .062, .72)
    for z in (4.56, 5.31):
        box("entry_granite", 0, 1.4, z, 12.49, 2.77, .17)
    box("entry_granite", 0, 1.34, 5.61, 12.27, 2.60, .46)
    for y in (2.86, 3.43, 4.18):
        box("metal", -5.63, y, .75, .055, .055, 1.10)
    box("metal", -5.63, 3.52, 1.30, .066, 1.43, .06)


def hipped_portal(frame):
    """Photo 4. Applies a single-storey annex to the wall behind local Y=0."""
    box = frame.box
    width = 15.5
    depth = 3.62
    front = depth - .30
    box("entry_granite", 0, depth / 2, .23, width, depth, .46)
    _glazed_lobby(frame, .18, front, 3.22, .46, 3.01)
    for center, span in ((-5.40, 4.72), (5.60, 4.30)):
        box("entry_granite", center, depth / 2, 1.91, span, depth, 3.82)
        _stone_panels(frame, center, depth + .006, span, 3.82, 3, 4)
    # The annex has its own flanking windows below the hipped roof.
    for x, span in ((-4.68, 1.32), (4.68, .92)):
        box("entry_glass_shade", x, depth + .031, 1.93, span, .05, 2.05)
        box("metal", x, depth + .065, 1.93, .056, .035, 2.08)
        box("metal", x, depth + .065, 2.45, span, .035, .055)
    box("entry_granite", 0, 2.01, 3.64, width + .52, 4.16, .69)
    box("entry_joint", 0, 2.02, 3.95, width + .61, 4.29, .095)
    import_module("refine-library-dorms").hip(frame, 0, 1.99, 4.02, width + .61, 4.43, 1.09,
                                              cap=False)
    _medallion(frame, .18, 4.103, 3.65, .15)
    for x in (-5.70, -3.31, -.95, 1.43, 3.80, 6.12):
        box("night_lamp", x, 3.89, 3.284, .23, .16, .042)
    box("entry_granite", .56, 4.01, .23, 7.88, .88, .46)
    for i in range(3):
        top = .34 - .10 * i
        box("entry_granite", .56, 4.60 + i * .31, top / 2, 7.88, .315, top)

    # Ramp descends along the frontage, on the observer's right.
    high_x, low_x = -3.24, -7.68
    near_y, far_y = 3.65, 5.07
    frame.face("entry_granite", (low_x, near_y, .115), (high_x, near_y, .46),
               (high_x, far_y, .46), (low_x, far_y, .115))
    for y in (near_y, far_y):
        for rise in (.43, .72, .96):
            frame.line("metal", (low_x, y, .115 + rise), (high_x, y, .46 + rise), .032, 8)
        for index in range(5):
            fraction = index / 4
            x = low_x + fraction * (high_x - low_x)
            z = .115 + fraction * .345
            frame.line("metal", (x, y, z), (x, y, z + .96), .025, 8)


def _remove_old_portal(parent, center, across, outward, half_width):
    portal_materials = {"dorm_base", "dorm_trim", "dorm_roof", "dorm_frame",
                        "dorm_glass", "dorm_glass_light", "court_metal"}
    for part in parent.children:
        if part.type != "MESH" or not part.data.materials or part.data.materials[0].name not in portal_materials:
            continue
        mesh = bmesh.new()
        mesh.from_mesh(part.data)
        pending = set(mesh.verts)
        remove = []
        while pending:
            first = pending.pop()
            section = [first]
            for vertex in section:
                for edge in vertex.link_edges:
                    other = edge.other_vert(vertex)
                    if other in pending:
                        pending.remove(other)
                        section.append(other)
            xyz = [part.matrix_world @ vertex.co for vertex in section]
            if max(p.z for p in xyz) > 6:
                continue
            relative = [p.to_2d() - center for p in xyz]
            if (max(abs(p.dot(across)) for p in relative) < half_width + 1.1 and
                    all(-6.7 < p.dot(outward) < 5.5 for p in relative)):
                remove.extend(section)
        if remove:
            bmesh.ops.delete(mesh, geom=remove, context="VERTS")
            mesh.to_mesh(part.data)
            part.data.update()
        mesh.free()


def apply_dorm_two(parent, record, font):
    if parent.get("dormNightReference") == 2:
        return
    photo = import_module("refine-photo-details")
    night = import_module("refine-night")
    high_windows = next(p for p in parent.children if p.type == "MESH" and p.data.materials
                        and p.data.materials[0].name == "dorm_glass_light")
    centers = []
    vertices = high_windows.data.vertices
    for start in range(0, len(vertices), 8):
        coords = [high_windows.matrix_world @ p.co for p in vertices[start:start+8]]
        if (len(coords) == 8 and abs(min(p.z for p in coords) - 2.895) < .04 and
                abs(max(p.z for p in coords) - 3.945) < .04):
            centers.append(sum((p.to_2d() for p in coords), Vector((0, 0))) / 8)
    if len(centers) != 8:
        raise ValueError(f"Expected the eight original east entrance panes, found {len(centers)}")
    center = sum(centers, Vector((0, 0))) / len(centers)
    tangent = (centers[-1] - centers[0]).normalized()
    outward = Vector((tangent.y, -tangent.x))
    if outward.x < 0:
        outward.negate()
    across = Vector((outward.y, -outward.x))
    half_width = (centers[-1] - centers[0]).length * 4 / 7 + .66
    _remove_old_portal(parent, center, across, outward, half_width)
    frame = photo.Frame("鹿鸣苑② · 石材挑檐与玻璃门厅", center - outward * 1.86,
                        math.atan2(across.y, across.x))
    glazed_portal(frame)
    frame.box("bowen_pavers",0,5.2,.13,13.24,2.35,.14)
    node = night.attach(frame.geo,parent)
    photo.stamp(node, "鹿鸣苑② · 门廊石柱号牌", "②", frame.pos(-4.98,2.249,5.02),
                .53, -Vector((*across,0)), photo.UP, "entry_joint", font)
    night.light("鹿鸣苑② · 玻璃门厅", frame.pos(0,2.1,2.42), 0xfff1d9, 7, 7.8)
    night.light("鹿鸣苑② · 台阶余光", frame.pos(-4.5,6.9,4.35), 0xd8edff, 14, 14)
    parent["dormNightReference"] = 2
    record["description"] += " 东侧玻璃门厅上方是七格横窗和宽石材挑檐，前方有三级台阶。"
    record["reference"] += " 拍摄者确认第1张为鹿鸣苑2号楼；玻璃门框、横窗和入口台阶据此细化。"
    record["nightView"] = frame.view((0,12.9,1.76),(0,1.6,2.96),"查看②号楼玻璃门厅夜景")
