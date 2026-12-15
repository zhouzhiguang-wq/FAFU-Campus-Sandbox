"""Model the photographed library entrance and dormitory exteriors."""

from importlib import import_module
from pathlib import Path
import json
import math
import sys

import bmesh
import bpy
from mathutils import Matrix, Vector

sys.path.insert(0, str(Path(__file__).resolve().parent))
photo = import_module("refine-photo-details")
teaching = import_module("refine-teaching-lab")
aerial = photo.aerial
g = photo.g
UP = photo.UP
HERE = Path(__file__).resolve().parent

DORM_TOWERS = {
    "R07": (5, "⑤", 9, 8, 1.66),
    "R08": (6, "⑥", 9, 8, 1.74),
    "R09": (7, "⑦", 9, 8, 1.60),
    "R10": (8, "⑧", 9, 8, 1.16),
}


def materials():
    photo.setup_materials()
    for name, color, roughness, metal in (
        ("entry_granite", "B3BDC1", .77, 0),
        ("entry_joint", "79868C", .87, 0),
        ("entry_glass", "33586C", .25, .23),
        ("entry_glass_shade", "293F4F", .32, .13),
        ("entry_awning", "5B666E", .56, .08),
        ("entry_tactile", "CA9A22", .76, 0),
        ("entry_sign_gold", "E0BB7A", .43, .30),
        ("entry_step_yellow", "DEC950", .77, 0),
        ("entry_step_red", "BA5850", .77, 0),
        ("entry_step_blue", "347A9E", .77, 0),
    ):
        if name not in g.materials:
            g.material(name, color, roughness, metal)
    if "entry_mosaic" not in g.materials:
        teaching.masonry("entry_mosaic", "D9D7C9", "A9A8A2", 12, 12, 0, 14, .72, .024)
    if "entry_tile_roof" not in g.materials:
        teaching.masonry("entry_tile_roof", "345873", "253A50", 9, 8, .5, 41, .95, .052)


def attach(frame, parent):
    node = frame.geo.make()
    if parent is not None:
        node.parent = parent
        node.matrix_parent_inverse = parent.matrix_world.inverted()
    return node


def hip(frame, x, y, z, width, depth, rise, *, cap=True):
    a, b = width/2, depth/2
    ridge = max(.1, a-b*.76)
    points = ((-a,-b,0),(a,-b,0),(a,b,0),(-a,b,0),(-ridge,0,rise),(ridge,0,rise))
    frame.geo.add("entry_tile_roof", [frame.pos(x+i,y+j,z+k) for i,j,k in points],
                  [(0,1,5,4),(1,2,5),(2,3,4,5),(3,0,4)])
    if cap:
        frame.box("aerial_trim", x, y, z+rise+.05, ridge*2+.14, .32, .14)


def glass(frame, x, y, low, high, width, bays):
    height = high-low
    frame.box("entry_glass", x, y, (low+high)/2, width, .11, height)
    for index in range(bays+1):
        mullion = x+(index/bays-.5)*width
        frame.box("mullion", mullion, y+.071, (high+low)/2, .061, .052, height)
    for z in (low+.045, low+height*.62, high-.046):
        frame.box("mullion", x, y+.074, z, width, .049, .065)


def library_plaque(parent, frame):
    reference = json.loads((HERE / "library-plaque.json").read_text(encoding="utf-8"))
    name = "圖書館 · 金字匾額"
    curve = bpy.data.curves.new(name, "CURVE")
    curve.dimensions = "2D"
    curve.fill_mode = "BOTH"
    curve.extrude = .027
    for ring in reference["contours"]:
        spline = curve.splines.new("POLY")
        spline.points.add(len(ring)-1)
        for point, (x, z) in zip(spline.points, ring):
            point.co = (x*4.45, z*4.45, 0, 1)
        spline.use_cyclic_u = True
    curve.materials.append(g.materials["entry_sign_gold"][0])
    sign = bpy.data.objects.new(name, curve)
    bpy.context.collection.objects.link(sign)
    sign.parent = parent
    sign.location = frame.pos(0, 2.548, 9.02)
    right = Vector((*-frame.axis, 0))
    sign.rotation_euler = Matrix((right, UP, right.cross(UP))).transposed().to_euler()
    sign["字形来源"] = reference["source"]
    bpy.ops.object.select_all(action="DESELECT")
    sign.select_set(True)
    bpy.context.view_layer.objects.active = sign
    bpy.ops.object.convert(target="MESH")
    sign.select_set(False)


def library_entry(library, record):
    roundabout = aerial.ground(aerial.REFERENCE["landscapes"]["eastPlaza"]["roundSatellite"])
    plaza = aerial.ground((1144, 598))
    outward = (plaza-roundabout).normalized()
    right = Vector((outward.y,-outward.x))
    bpy.context.view_layer.update()
    depsgraph = bpy.context.evaluated_depsgraph_get()
    hit, contact, _, _, wall, _ = bpy.context.scene.ray_cast(
        depsgraph, Vector((*roundabout, 7.50)), Vector((*-outward, 0)), distance=135
    )
    if not hit or wall not in library.children_recursive:
        raise ValueError("The library's east approach does not meet the main façade")
    frame = photo.Frame("博文图书馆 · 正门石阶、柱廊与匾额", contact.to_2d(),
                        math.atan2(right.y,right.x))
    b = frame.box
    bowen = import_module("bowen-front")
    bowen.portico(frame, hip)
    b("entry_granite", 0, -2.0, 8.0, 21.3, 7.0, 8.23)
    glass(frame, 0, 1.60, 3.84, 10.95, 17.45, 12)
    b("entry_awning", 0, 2.30, 6.64, 7.24, 1.22, .29)
    b("entry_joint", 0, 2.51, 6.79, 7.17, .85, .042)
    for x in (-2.67, -.89, .89, 2.67):
        b("entry_granite", x, 2.42, 6.48, .19, .33, .035)
    b("metal", 0, 2.16, 3.88, 6.29, .34, .063)
    glass(frame, 0, 1.94, 3.86, 6.49, 6.21, 4)
    for x in (-1.32,-.30,.30,1.32):
        frame.line("metal",(x,2.029,4.62),(x,2.029,5.43),.029,8)
    b("entry_granite", 0, 2.16, 9.03, 8.13, .72, 2.21)
    for z in (7.86,10.19):
        b("entry_granite", 0, 2.32, z, 15.4, .76, .40)
        b("entry_joint", 0, 2.705, z-.14, 15.36, .020, .032)
    for x in (-3.51, -2.76, 2.76, 3.51):
        b("entry_joint", x, 2.53, 9.03, .018, .023, 2.12)
    for z in (8.29, 8.90, 9.49, 9.88):
        for x in (-3.14, 3.14):
            b("entry_joint", x, 2.528, z, 1.79, .022, .017)
    for x in (-9.35, -7.73, 7.73, 9.35):
        b("entry_joint", x, 1.511, 8.08, .017, .028, 7.92)
    for side in (-1,1):
        frame.line("photo_flagstone",(side*3.97,2.87,3.84),(side*3.97,2.87,4.44),.31,12)
        plant = g.Geometry("入口盆栽")
        p = frame.pos(side*3.97,2.87,0)
        g.tree_geo(plant,p.x,p.y,2.15,251+side)
        for material,(vertices,faces) in plant.parts.items():
            frame.geo.add(material,[(x,y,z+4.37) for x,y,z in vertices],faces)
    node = attach(frame, library)
    library_plaque(node, frame)
    bowen.finish(frame, node, record)
    return frame


def courtyard_railings(dorm):
    guard = next(obj for obj in dorm.children_recursive
                 if obj.type == "MESH" and "dorm_guard" in obj.data.materials)
    mesh = bmesh.new()
    mesh.from_mesh(guard.data)
    mesh.verts.ensure_lookup_table()
    geo = g.Geometry("鹿鸣苑④ · 内廊栏杆与居中石栏板")
    remove = []
    vertices = list(guard.data.vertices)
    for start in range(0,len(vertices),8):
        corners = [guard.matrix_world @ vertex.co for vertex in vertices[start:start+8]]
        a, b = max(zip(corners[:4],corners[1:4]+corners[:1]), key=lambda pair: (pair[1]-pair[0]).length)
        span = (b-a).length
        if span < 15:
            continue
        # Replace the long infill panels while retaining the separate outer balconies.
        remove.extend(mesh.verts[i] for i in range(start,start+8))
        c, d = [point for point in corners[:4] if point not in (a,b)]
        middle = (a+b+c+d)/4
        angle = math.atan2(b.y-a.y,b.x-a.x)
        frame = photo.Frame(geo.name, middle.to_2d(), angle)
        frame.geo = geo
        z = middle.z
        count = max(3,round(span/5.55))
        bay = span/count
        for rail in (.12,.33,.55):
            frame.box("court_metal",0,0,z+rail,span,.052,.037)
        for index in range(count):
            x = (index-(count-1)/2)*bay
            frame.box("dorm_trim",x,0,z+.37,bay*.39,.17,.75)
            frame.box("entry_mosaic",x,0,z+.749,bay*.39+.10,.23,.064)
    if not remove:
        mesh.free()
        raise ValueError("Missing the dormitory's long courtyard infill panels")
    bmesh.ops.delete(mesh, geom=remove, context="VERTS")
    mesh.to_mesh(guard.data)
    mesh.free()
    attach(frame, dorm)


def dorm_four(dorm, record, font):
    old_badge = next((o for o in dorm.children_recursive if o.name.endswith(" · ④")), None)
    if old_badge is None:
        raise ValueError("Missing the photographed dormitory entrance")
    points = [old_badge.matrix_world @ vertex.co for vertex in old_badge.data.vertices]
    center = Vector(tuple((min(axis)+max(axis))/2 for axis in zip(*points)))
    right = (old_badge.matrix_world.to_3x3() @ Vector((1,0,0))).normalized()
    frame = photo.Frame("鹿鸣苑4号楼 · 门厅、石材楼牌和坡道", center.to_2d(),
                        math.atan2(-right.y,-right.x))
    b = frame.box
    b("entry_granite",4.9,.45,2.49,12.08,.93,4.98)
    b("entry_granite",4.9,1.08,4.88,12.50,.61,.65)
    hip(frame,4.9,-.20,5.21,12.52,3.33,1.01,cap=False)
    b("entry_granite",4.9,-.25,6.22,4.71,1.44,.21)
    for x, width in ((8.92,2.0),(5.45,3.63),(.61,2.09)):
        glass(frame,x,1.01,.53,4.38,width,max(2,round(width/.94)))
    glass(frame,4.87,1.15,.16,2.53,3.58,4)
    for x in (4.67,5.07):
        frame.line("metal",(x,1.28,.91),(x,1.28,1.76),.025,8)
        for z in (1.03,1.64):
            frame.line("metal",(x,1.23,z),(x,1.29,z),.022,8)
    b("metal",4.9,2.57,.506,4.41,.12,.034)
    for x in (3.76,6.06):
        b("entry_glass_shade",x,.869,3.78,.44,.086,.32)
    for x in (2.83,7.38):
        b("entry_granite",x,3.78,.099,.32,.32,.12)
        frame.line("entry_tactile",(x,3.78,.145),(x,3.78,.83),.077,10)
        frame.line("photo_flagstone",(x,3.78,.41),(x,3.78,.46),.079,10)
    b("entry_granite",4.90,1.85,2.65,5.12,1.7,.48)
    b("entry_granite",4.91,1.94,.26,4.51,1.82,.52)
    for i in range(3):
        b("entry_granite",4.91,2.74+i*.26,(3-i)*.072,4.51,.279,(3-i)*.144)
    for i in range(4):
        z = .45+i*1.06
        for x in (7.82,2.04,-.58):
            b("entry_joint",x,.921,z,.57,.025,.017)
    for x in (2.48,-.18):
        frame.line("entry_granite",(x,1.91,.53),(x,5.20,.089),.078,8)
        for offset in (.49,.74,1.02):
            frame.line("metal",(x,1.91,.53+offset),(x,5.20,.089+offset),.031,8)
        for phase in range(5):
            mix=phase/4
            y=1.91+mix*3.29
            base=.53-mix*.441
            frame.line("metal",(x,y,base),(x,y,base+1.02),.027,8)
    frame.face("entry_granite",(-.18,1.94,.53),(2.48,1.94,.53),(2.48,5.2,.09),(-.18,5.2,.09))
    node = attach(frame, dorm)
    courtyard_railings(dorm)
    bpy.data.objects.remove(old_badge, do_unlink=True)
    photo.stamp(node, "鹿鸣苑④ · 吊檐右侧楼号", "④", frame.pos(2.05,.943,4.07),
                .72, Vector((*-frame.axis,0)), UP, "entry_joint", font, .020)
    record.update(evidence="实拍参照",
                  description="东侧低层门厅有蓝瓦坡屋顶、分格玻璃、石材门柱和④号牌，入口右侧带金属扶手的缓坡，中庭走廊由横杆和浅色石栏板围合。",
                  reference="④号入口近照校正号牌、坡屋顶、门窗和扶手，航拍核对宿舍围合。",
                  streetView=frame.view((7.8,18,2.15),(4.9,1.7,5.3),"查看鹿鸣苑④入口"))


def dorm_tower(old, record, font, calligraphy):
    key = record["id"]
    number, badge, crown_floors, wing_floors, roof_rise = DORM_TOWERS[key]
    night_detail = import_module("refine-dorm-night")
    item = next(item for item in photo.layout.LAYOUT["buildings"] if item["id"] == key)
    corners = [aerial.ground(p) for p in item["outline"]]
    axis = ((corners[1]-corners[0]).normalized()+(corners[2]-corners[3]).normalized()).normalized()
    side = Vector((-axis.y,axis.x))
    xs, ys = [p.dot(axis) for p in corners], [p.dot(side) for p in corners]
    center = ((min(xs)+max(xs))/2)*axis+((min(ys)+max(ys))/2)*side
    frame = photo.Frame(f"鹿鸣苑{number}号楼 · 错台楼体与开敞楼冠", center, math.atan2(axis.y,axis.x))
    b = frame.box
    width, depth = max(xs)-min(xs), max(ys)-min(ys)
    for x,y,w,d,floors in (
        (0,0,width*.46,depth*.91,crown_floors),
        (-width*.33,-depth*.095,width*.34,depth*.67,wing_floors),
        (width*.33,depth*.09,width*.34,depth*.65,wing_floors),
    ):
        h=.48+floors*2.96
        b("entry_mosaic",x,y,h/2,w,d,h)
        b("entry_granite",x,y,1.52,w+.12,d+.12,3.04)
        for z in (3.24,h-2.46,h-.31):
            b("aerial_trim",x,y,z,w+.31,d+.31,.19)
        for face in (-1,1):
            edge=y+face*d/2
            if number == 7 and face == -1:
                night_detail.seven_front(frame, x, edge, w, floors)
            if number == 8 and face == 1:
                import_module("dorm-eight-front").front_elevation(
                    frame, x, edge, w, floors, tower=(x == 0), outer_side=1 if x >= 0 else -1)
            custom_face = (number == 7 and face == -1) or (number == 8 and face == 1)
            for col in range(0 if custom_face else 4):
                win=x+(col-1.5)*w*.214
                for floor in range(floors):
                    z=1.92+floor*2.96
                    if (number+floor*3+col*7+face)%11 == 0:
                        glass_material = "night_glass_cool" if floor%3 == 0 else "night_glass_warm"
                    else:
                        glass_material = "entry_glass_shade" if (number+col+floor)%4 == 0 else "entry_glass"
                    b(glass_material,win,edge+face*.056,z,1.41,.148,1.61)
                    b("mullion",win,edge+face*.142,z-.38,1.39,.039,.052)
                    b("entry_glass_shade",win+1.08,edge+face*.062,z+.38,.51,.12,.57)
                    b("mullion",win+1.08,edge+face*.135,z+.37,.46,.033,.044)
                    b("mullion",win,edge+face*.14,z,.052,.05,1.61)
                    b("aerial_trim",win,edge+face*.15,z-.84,1.52,.22,.082)
                    if x and col in (0,3):
                        balcony=edge+face*.56
                        b("entry_mosaic",win,balcony,z-.97,1.9,1.12,.17)
                        b("dorm_guard",win,edge+face*1.08,z-.57,1.85,.065,.78)
                        b("mullion",win,edge+face*1.12,z-.18,1.96,.065,.06)
                        for dx in (-.91,.91):
                            b("mullion",win+dx,edge+face*.58,z-.18,.061,1.10,.055)
                            b("mullion",win+dx,edge+face*.80,z-.54,.047,.047,.75)
            cap_x=x+face*w/2
            for col in (-.31,.29):
                if face==-1 and x<0 and col<0:
                    continue
                for floor in range(floors):
                    z=1.92+floor*2.96
                    b("entry_glass",cap_x+face*.065,y+d*col,z,.16,1.28,1.68)
                    b("mullion",cap_x+face*.15,y+d*col,z-.39,.043,1.26,.054)
                    b("aerial_trim",cap_x+face*.18,y+d*col,z-.89,.37,1.46,.11)
        b("entry_granite",x,y,h+.05,w+.58,d+.63,.22)
        if x:
            hip(frame,x,y,h+.16,w+.68,d+.73,roof_rise)
        else:
            for u in (-w*.42,0,w*.42):
                for v in (-d*.43,d*.43):
                    b("entry_mosaic",x+u,y+v,h+1.03,.53,.62,1.82)
            for side_sign in (-1,1):
                b("entry_granite",x,y+side_sign*d*.43,h+.42,w+.11,.30,.43)
            for u in (-w*.42,0,w*.42):
                b("aerial_trim",x+u,y,h+1.83,.40,d*.88,.20)
            b("entry_granite",x,y,h+2.05,w+1.47,d+1.57,.32)
    parent = old.parent
    teaching.remove_building(old)
    node = attach(frame,parent)
    node["campusId"] = key
    side_out = Vector((*-frame.axis, 0))
    stamp_right = UP.cross(side_out)
    face_x, face_y = -width*.50-.045, -depth*.21
    if number == 5:
        photo.stamp(node, "鹿鸣苑⑤ · 正面金字竖牌", "鹿\n鳴\n苑", frame.pos(face_x,face_y,16.6),
                    1.12, stamp_right, UP, "entry_sign_gold", calligraphy, .021)
        photo.stamp(node, "鹿鸣苑⑤ · 河道一侧楼号", badge, frame.pos(face_x,face_y,13.75),
                    1.13, stamp_right, UP, "entry_sign_gold", font, .019)
    else:
        photo.stamp(node, f"鹿鸣苑{badge} · 正面金字竖牌", "鹿\n鳴\n苑", frame.pos(face_x,face_y,16.6),
                    1.12, stamp_right, UP, "entry_sign_gold", calligraphy, .021)
        photo.stamp(node, f"鹿鸣苑{badge} · 圈形楼号", badge, frame.pos(face_x,face_y,13.75),
                    1.13, stamp_right, UP, "entry_sign_gold", font, .019)
        if number in (6,7):
            photo.stamp(node, f"鹿鸣苑{badge} · 英文竖牌", "LUMING STUDENT DORMITORY",
                        frame.pos(face_x,face_y+.80,16.61), .263, -UP, stamp_right, "entry_sign_gold", font, .008)
    camera = {5: (-63,-24,11), 6: (-48,-42,3.9), 7: (-55,-18,2.8), 8: (-49,27,3)}[number]
    record.update(evidence="实拍与航拍参照",
                  description=f"中央楼梯塔设开敞楼冠，两翼是有浅色屋脊的蓝瓦坡顶。外墙带窄窗、金属阳台栏杆和{badge}号牌。",
                  reference="平面和朝向取自航拍对位，楼层、立面构件与招牌按地面实拍估算。",
                  streetView=frame.view(camera,(-8,-1,14.1),f"查看鹿鸣苑{badge}竖牌与楼冠"))
    if number in (7,8):
        night_detail.add_approach(number, frame, width, depth, node, record, font)
        node["dormNightReference"] = number


def main():
    catalog_path, output = map(Path, sys.argv[sys.argv.index("--")+1:])
    catalog = json.loads(catalog_path.read_text(encoding="utf-8"))
    records = {record["id"]:record for record in catalog["features"]}
    nodes = {node["campusId"]:node for node in bpy.data.objects if node.get("campusId")}
    materials()
    for name, tint in (("bowen_road", "555760"), ("bowen_pavers", "AEACA4")):
        if name not in g.materials:
            g.material(name, tint, .84)
    if "dorm_green_glass" not in g.materials:
        g.material("dorm_green_glass", "5B786A", .43)
    font = bpy.data.fonts.load("C:/Windows/Fonts/simhei.ttf", check_existing=True)
    front = None
    if not bpy.data.objects.get("圖書館 · 金字匾額"):
        front = library_entry(nodes["P01"],records["P01"])
    if not bpy.data.objects.get("鹿鸣苑④ · 吊檐右侧楼号"):
        dorm_four(nodes["R06"],records["R06"],font)
    calligraphy = bpy.data.fonts.load("C:/Windows/Fonts/STKAITI.TTF", check_existing=True)
    for key, (number, *_unused) in DORM_TOWERS.items():
        existing = bpy.data.objects.get(f"鹿鸣苑{number}号楼 · 错台楼体与开敞楼冠")
        if not existing or (number in (7,8) and not existing.get("dormNightReference")):
            dorm_tower(nodes[key], records[key], font, calligraphy)
    dining = import_module("zijin-dining")
    if nodes["P04"].name != dining.NAME:
        dining.build(nodes["P04"],records["P04"],attach,teaching.remove_building)
    import_module("refine-campus-streets").apply(nodes, records)
    if front:
        side = photo.Frame("博文图书馆 · 林荫弯道与车库出口",front.center,front.angle)
        import_module("bowen-front").side_lane(side)
        side.geo.make()
    bpy.context.view_layer.update()
    current = {node["campusId"]:node for node in bpy.data.objects if node.get("campusId")}
    import_module("dorm-photo-entrance").apply_dorm_two(current["R04"],records["R04"],font)
    import_module("refine-library-night").apply(current,records)
    minxue = import_module("refine-minxue-one")
    across_street = minxue.apply(current["T01"],records["T01"],attach,hip,font,calligraphy)
    minxue.west_facade(current["T02"],records["T02"],attach,across_street)
    bpy.context.view_layer.update()
    import_module("refine-community").apply(current,records,attach,teaching)
    import_module("refine-anbang").apply(current,records,attach)
    import_module("campus-roads").apply(current,records,output,attach,font,calligraphy)
    import_module("luming-south").apply(records)
    import_module("university-town").apply(records)
    catalog["features"] = sorted(records.values(),key=lambda record:record["id"])
    photo.layout.save_scene(catalog,output)


if __name__ == "__main__":
    main()
