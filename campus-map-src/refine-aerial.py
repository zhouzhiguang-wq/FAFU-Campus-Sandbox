"""Apply roof and landscape observations to the current campus Blender scene."""
from pathlib import Path
import gzip
import json
import math
import shutil
import sys

import bpy
from mathutils import Vector
import numpy as np

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import geometry as g
from importlib import import_module

remove_building = import_module("refine-teaching-lab").remove_building
REFERENCE = json.loads((HERE / "aerial-reference.json").read_text(encoding="utf-8-sig"))
PLAN = json.loads((HERE / "plan.json").read_text(encoding="utf-8"))
PLAN_BUILDINGS = {item["id"]: item for item in PLAN["buildings"]}

# The base plan's existing control-point transformation is in tools/survey.mjs.
PLAN_ORIGIN = np.array([334.8317214667, 182.2041513812])
SATELLITE_TO_PLAN = np.linalg.inv([[.8953282031, -.0151347109], [.0151347110, .8953282032]])
ANGLE = math.radians(-12)
CAMPUS_CENTER_SHIFT_LIMIT = 8


def register_photo():
    rows, values = [], []
    for anchor in REFERENCE["anchors"]:
        x, y = (coordinate/1000 for coordinate in anchor["photo"])
        u, v = anchor["satellite"]
        rows.extend(((x,y,1,0,0,0,-x*u,-y*u), (0,0,0,x,y,1,-x*v,-y*v)))
        values.extend((u,v))
    matrix = np.r_[np.linalg.lstsq(rows, values, rcond=None)[0],1].reshape(3,3)

    def aligned(photo):
        point = matrix @ np.array([photo[0]/1000, photo[1]/1000, 1])
        return point[:2]/point[2]
    return aligned


def plan_point(pixel):
    return SATELLITE_TO_PLAN @ (np.array(pixel) - PLAN_ORIGIN)


def ground(pixel):
    return Vector(g.xy(*plan_point(pixel)))


def materials():
    for material in bpy.data.materials:
        g.materials[material.name] = (material, 2.0)
    for key, tint, rough in (
        ("aerial_wall","DBD6C8",.84), ("aerial_trim","C7C2B5",.79),
        ("aerial_roof","41637D",.52), ("aerial_roof_shadow","354758",.62),
        ("aerial_terrace","D9D5C8",.88), ("aerial_metal","4D5154",.61),
        ("aerial_window","52697B",.26), ("aerial_window_dark","42515D",.39),
        ("aerial_paver","BCB9AE",.87), ("aerial_joint","908E83",.91),
        ("aerial_lawn","748750",.95), ("aerial_plant","596D4B",.95),
        
    ):
        if key not in g.materials:
            g.material(key, tint, rough)


class Building:
    def __init__(self, name, center):
        self.center = center
        self.cos = math.cos(ANGLE)
        self.sin = math.sin(ANGLE)
        self.geo = g.Geometry(name)

    def point(self, x, y, z):
        return (self.center.x + x*self.cos-y*self.sin,
                self.center.y + x*self.sin+y*self.cos, z)

    def box(self, mat, x, y, z, length, width, height):
        self.geo.box(mat, self.point(x,y,z), (length,width,height), ANGLE)

    def roof(self, x, y, z, length, depth, rise):
        a, b = length/2, depth/2
        ridge = max(.35, a-b*.70)
        coords = ((-a,-b,0),(a,-b,0),(a,b,0),(-a,b,0),(-ridge,0,rise),(ridge,0,rise))
        self.geo.add("aerial_roof", [self.point(x+u,y+v,z+w) for u,v,w in coords],
                     ((0,1,5,4),(1,2,5),(2,3,4,5),(3,0,4)))

    def wing(self, x, y, length, depth, height, floors, glazing=True):
        self.box("aerial_wall", x,y,height/2,length,depth,height)
        self.box("aerial_trim",x,y,1.25,length+.18,depth+.18,2.5)
        self.box("aerial_terrace",x,y,height,length+.49,depth+.49,.36)
        if glazing:
            spacing = length/max(3, round(length/5.7))
            bays = round(length/spacing)
            storey = height/floors
            for side in (-1,1):
                edge = y+side*(depth/2+.064)
                for bay in range(bays):
                    u = x-length/2+(bay+.5)*spacing
                    self.box("aerial_trim",u-spacing*.45,edge,height/2,.32,.19,height-.42)
                    for floor in range(floors):
                        z = (floor+.56)*storey
                        panel = "aerial_window" if (bay+floor)%4 else "aerial_window_dark"
                        self.box(panel,u,edge,z,spacing*.63,.14,storey*.54)
                        self.box("aerial_metal",u,edge+side*.09,z,.072,.10,storey*.55)
                self.box("aerial_trim",x,edge,2.4,length,.37,.32)

    def stair_tower(self, x, y, main_top):
        top = main_top+1.72
        self.box("aerial_wall",x,y,top/2,7.1,8.2,top)
        self.box("aerial_trim",x,y,top,7.7,8.7,.33)
        for dx in (-2.9,0,2.9):
            for dy in (-3.49,3.49):
                self.box("aerial_trim",x+dx,y+dy,top+.87,.45,.45,1.66)
        self.box("aerial_terrace",x,y,top+1.77,8.8,9.9,.31)
        for floor in range(5):
            z = 2.02+floor*3.68
            for side in (-1,1):
                self.box("aerial_window_dark",x+1.6,y+side*4.19,z,1.08,.16,1.86)


def teaching_roof(name, data):
    d = Building(name, ground(data["satellite"]))
    w, h = data["length"], data["depth"]
    tall = PLAN_BUILDINGS[data["id"]]["displayHeight"]
    short = 11.5
    west = -w/2
    east = w/2
    if data["roof"] == "hall":
        hall = 25
        east -= hall
        d.wing(east+hall/2,0,hall,h,tall,5,glazing=False)
        d.roof(east+hall/2,0,tall+.22,hall+1.1,h+1,3.3)
    body = east-west
    center = (east+west)/2
    bank = 12.8
    for sign in (-1,1):
        y = sign*(h/2-bank/2)
        d.wing(center,y,body,bank,tall,5)
        d.roof(center,y+sign*1.8,tall+.24,body+.31,bank*.76,1.73)
        d.stair_tower(west+4,y,tall)
    court = h-2*bank
    d.wing(west+4,0,8.3,court,short,3,glazing=False)
    d.roof(west+4,0,short+.21,8.71,court+.34,1.15)
    if data["roof"] == "courtyard":
        d.wing(east-5.1,0,10.2,court,15.1,4,glazing=False)
        d.roof(east-5.1,0,15.31,10.6,court+.36,1.22)
    d.box("aerial_paver",center,0,.087,body,court,.15)
    d.box("aerial_lawn",center+1,0,.18,body-24,court-4,.038)
    d.box("aerial_paver",west-3.6,0,.092,5.5,h*.78,.12)
    return d.geo.make()


def residence_tower(name, data):
    d = Building(name, ground(data["satellite"]))
    width, depth = data["length"], data["depth"]
    height = PLAN_BUILDINGS[data["id"]]["displayHeight"]
    # A stepped pinwheel plan is visible across all four small buildings.
    for x,y,w,h in (
        (0,0,width*.48,depth),
        (-width*.34,-depth*.10,width*.32,depth*.66),
        (width*.34,depth*.10,width*.32,depth*.66),
        (0,depth*.13,width*.65,depth*.45),
    ):
        d.wing(x,y,w,h,height,6)
        d.box("aerial_roof",x,y,height+.27,w+.25,h+.30,.26)
        d.box("aerial_terrace",x,y,height+.45,w-2.4,h-2.1,.19)
    d.box("aerial_trim",-2.4,1.4,height+.93,9.8,6.8,1.08)
    d.box("aerial_roof",3.55,1.4,height+.73,1.95,6.1,.40)
    d.box("aerial_paver",0,-depth/2-1.2,.14,width*.73,4.1,.15)
    return d.geo.make()


def dining_roof(name, data):
    d = Building(name, ground(data["satellite"]))
    width, depth = data["length"], data["depth"]
    height = 15.5
    d.wing(0,0,width,depth-8,height,4)
    d.box("aerial_terrace",0,-1,height+.30,width-4,depth-12,.50)
    d.box("aerial_roof_shadow",0,-depth/2+7,height+.60,width-3,8,1.15)
    d.box("aerial_roof",0,-depth/2+7,height+1.22,width-2,9,.37)
    d.box("aerial_terrace",0,-depth/2+7,height+1.48,width-8,5.9,.18)
    for side in (-1,1):
        d.box("aerial_roof",side*(width/2-1.7),3,height+.4,2.45,depth-15,.75)
    arch=[d.point(math.cos(i*math.pi/28)*width*.45,
                  depth/2-4+math.sin(i*math.pi/28)*7.1,5.36) for i in range(29)]
    d.geo.add("aerial_terrace",arch,[tuple(range(29))])
    for a,b in zip(arch,arch[1:]):
        d.geo.quad("aerial_roof", a,b,(b[0],b[1],b[2]-.65),(a[0],a[1],a[2]-.65))
    for x in (-19,-10,0,10,19):
        d.box("aerial_trim",x,depth/2-1,2.54,.62,.63,5.1)
    return d.geo.make()


def move_existing(obj, key, data, feature):
    item = PLAN_BUILDINGS[key]
    if key.startswith("R"):
        points = [Vector(g.xy(*point)) for point in item["outline"]]
        axis = ((points[1]-points[0]).normalized()+(points[2]-points[3]).normalized()).normalized()
        perp = Vector((-axis.y, axis.x))
        limits = [point.dot(axis) for point in points]
        widths = [point.dot(perp) for point in points]
        center = axis*(min(limits)+max(limits))/2+perp*(min(widths)+max(widths))/2
    else:
        points = [Vector(g.xy(*pt)) for pt in item["outline"]]
        axis = (points[1]-points[0]).normalized()
        perp = Vector((-axis.y,axis.x))
        along = [p.dot(axis) for p in points]
        across = [p.dot(perp) for p in points]
        center = axis*(min(along)+max(along))/2+perp*(min(across)+max(across))/2
    dx, dy = ground(data["satellite"])-center
    if math.hypot(dx,dy) > CAMPUS_CENTER_SHIFT_LIMIT:
        raise ValueError(f"{key} exceeds the local alignment tolerance: {dx:.1f}, {dy:.1f}")
    desired = Vector((dx,dy,0))
    previous = Vector(obj.get("历史航拍平移", (0,0,0)))
    change = desired - previous
    if obj.parent:
        obj.location += obj.parent.matrix_world.to_3x3().inverted() @ change
    else:
        obj.location += change
    obj["历史航拍平移"] = tuple(desired)
    if view := feature.get("courtyardView"):
        for position in view.values():
            position[0] = round(position[0]+change.x,3)
            position[2] = round(position[2]-change.y,3)
    print(f"{key}: roof center adjusted by {math.hypot(dx,dy):.1f} m")


def flat(geo, material, ring, z):
    points = [Vector(point) for point in ring]
    area = sum(a.x*b.y-a.y*b.x for a,b in zip(points, points[1:]+points[:1]))
    g.flat(geo, material, points if area>0 else list(reversed(points)), z)


def closed(ring):
    return [*ring,ring[0]]


def ring_points(center, radius, count=48):
    return [center+Vector((math.cos(i*math.tau/count),math.sin(i*math.tau/count)))*radius
            for i in range(count)]


def shoreline_rail(geo, path, width):
    ground_level = .25
    for a,b in zip(path,path[1:]):
        tangent = (b-a).normalized()
        normal = Vector((-tangent.y,tangent.x))
        count = max(1,math.ceil((b-a).length/5.2))
        for side in (-1,1):
            start,end = a+side*normal*width/2,b+side*normal*width/2
            geo.tube("aerial_trim",(*start,1.15),(*end,1.15),.09,sides=5)
            for n in range(count+1):
                p = start.lerp(end,n/count)
                geo.tube("aerial_trim",(*p,ground_level),(*p,1.15),.072,sides=5)


def build_landscapes(catalog):
    featured = {record["id"]:record for record in catalog["features"]}
    for key,data in REFERENCE["landscapes"].items():
        ident = data["id"]
        if old := next((obj for obj in bpy.data.objects if obj.get("campusId")==ident),None):
            remove_building(old)
        geo = g.Geometry(data["name"])
        if key == "northLawn":
            outline = [ground(point) for point in data["ring"]]
            center = sum(outline,Vector((0,0)))/4
            flat(geo,"aerial_paver",outline,.200)
            inner = [center+(point-center)*.86 for point in outline]
            flat(geo,"aerial_lawn",inner,.213)
            for a,b in zip(outline,outline[1:]+outline[:1]):
                for k in range(1,9):
                    p = center+(a.lerp(b,k/9)-center)*.90
                    g.tree_geo(geo,*p,3.5+(k%4)*.56,3217+k+int(p.x))
            description="北门与双桥之间的长矩形草坪，四周铺装及树列按航拍和卫星图估算。"
        elif key == "bridgeGarden":
            outline = [ground(point) for point in data["ring"]]
            center = sum(outline,Vector((0,0)))/len(outline)
            flat(geo,"aerial_lawn",outline,.104)
            path = [center+(point-center)*.77 for point in outline]
            g.road_strip(geo,closed(path),2.3,.159,"aerial_paver")
            central = center.lerp(path[-1],.17)
            flat(geo,"aerial_paver",ring_points(central,4.65),.162)
            for point in (path[1],path[3],path[-1]):
                g.road_strip(geo,[central,central.lerp(point,.61)+Vector((-2,.75)),point],
                             1.45,.162,"aerial_paver")
            for i,p in enumerate(outline):
                q=p.lerp(center,.17)
                g.tree_geo(geo,*q,4.3+i%4*.45,8652+i)
            description="两桥东侧、敏学园西侧的滨水园路与绿地。路径按航拍可辨的围合关系估算。"
        elif key == "eastPlaza":
            outline = [ground(point) for point in data["ring"]]
            center = sum(outline,Vector((0,0)))/4
            flat(geo,"aerial_paver",outline,.192)
            lawn = [center+(point-center)*.73 for point in outline]
            flat(geo,"aerial_lawn",lawn,.205)
            for a,b in ((outline[0],outline[1]),(outline[3],outline[2])):
                for i in range(1,13):
                    p,q=a.lerp(b,i/13),a.lerp(b,i/13).lerp(center,.14)
                    g.road_strip(geo,[p,q],.12,.208,"aerial_joint")
            roundabout = ground(data["roundSatellite"])
            flat(geo,"aerial_paver",ring_points(roundabout,13.3),.248)
            flat(geo,"aerial_plant",ring_points(roundabout,4.4),.265)
            g.tree_geo(geo,*roundabout,5.5,7304)
            axis = (center-roundabout).normalized()
            bridge_start = roundabout+axis*8.2
            bridge_end = outline[0].lerp(outline[3],.50)
            g.road_strip(geo,[bridge_start,bridge_end],9.5,.231,"aerial_paver")
            g.road_strip(geo,[bridge_start,bridge_end],2.3,.241,"aerial_plant")
            shoreline_rail(geo,[bridge_start,bridge_end],9.2)
            g.road_strip(geo,[roundabout-axis*8,roundabout-axis*32],8.8,.232,"aerial_paver")
            description="从博文图书馆东侧圆台跨水到矩形广场的步行轴。保留中心植栽和两侧铺装。"
        else:
            center = ground(data["centerSatellite"])
            flat(geo,"aerial_paver",ring_points(center,11.3),.199)
            flat(geo,"aerial_plant",ring_points(center,2.9),.207)
            g.tree_geo(geo,*center,4.1,425)
            path = [ground(point) for point in ((891,604),(886,615),(884,632),(885,647),
                                               (881,656),(869,665))]
            g.road_strip(geo,path,3.45,.172,"aerial_paver")
            g.road_strip(geo,[center,ground((871,627)),ground((859,618))],2.3,.177,"aerial_paver")
            description="靠弘毅田径场一侧的圆形节点、沿岸弯路和树池，按航拍与卫星影像对位。"
        parent = geo.make()
        parent["campusId"] = ident
        parent["参考"] = "第一张历史航拍与现有卫星图"
        record = dict(id=ident,name=data["name"],kind="landmark",
                      evidence="航拍与卫星参照",description=description)
        if ident in featured:
            featured[ident].update(record)
        else:
            catalog["features"].append(record)


def build_central_shoreline():
    name = "图书馆至子衿餐厅 · 水道与植栽岸线"
    if old := bpy.data.objects.get(name):
        remove_building(old)
    shoreline = REFERENCE["centralShoreline"]
    waters = g.Geometry(name)
    bank = [ground(pixel) for pixel in shoreline["bend"]]
    flat(waters, "water", bank, .026)
    for index, pixel in enumerate(shoreline["trees"]):
        x, y = ground(pixel)
        g.tree_geo(waters, x, y, 3.9+(index%4)*.62, 6738+index)
    waters.make()

def detail_library(records):
    library = next(obj for obj in bpy.data.objects if obj.get("campusId")=="P01")
    if old := bpy.data.objects.get("博文图书馆 · 白色主屋面与采光带"):
        remove_building(old)
    geo = g.Geometry("博文图书馆 · 白色主屋面与采光带")
    bpy.context.view_layer.update()
    depsgraph = bpy.context.evaluated_depsgraph_get()
    for u in (665.5,673,680.5):
        for v in range(370,462,6):
            x,y = g.xy(u,v)
            hit, place, _, _, obj, _ = bpy.context.scene.ray_cast(
                depsgraph,Vector((x,y,80)),Vector((0,0,-1)),distance=78
            )
            if hit and place.z>=13 and obj in library.children_recursive:
                geo.box("aerial_terrace",(x,y,place.z+.23),(5.4,4.88,.37),ANGLE)
                geo.box("aerial_window_dark",(x,y,place.z+.432),(2.4,4.15,.09),ANGLE)
    geo.make().parent=library
    records["P01"]["description"]="曲形主体与连续蓝灰檐口，主屋面采光带按历史航拍细化。"
    records["S01"]["reference"]="第一张航拍核对跑道、足球场及与文体馆、鹿鸣苑的相对位置。"
    records["P06"]["reference"]="现状建成的文体馆与东看台，位置用第一张历史航拍的施工区及现有卫星图交叉核对。"


def main():
    catalog_path, output = map(Path,sys.argv[sys.argv.index("--")+1:])
    output.mkdir(parents=True,exist_ok=True)
    catalog = json.loads(catalog_path.read_text(encoding="utf-8"))
    records = {item["id"]:item for item in catalog["features"]}
    image_point = register_photo()
    errors = [np.linalg.norm(image_point(row["photo"])-row["satellite"]) for row in REFERENCE["anchors"]]
    print(f"Aerial registration: {len(errors)} controls, RMS {np.sqrt(np.mean(np.square(errors))):.1f} satellite pixels")
    materials()
    for key, data in REFERENCE["buildings"].items():
        obj, = [o for o in bpy.data.objects if o.get("campusId")==key]
        record = records[key]
        data = {**data,"id":key}
        reference_error = np.linalg.norm(image_point(data["roofPhoto"])-data["satellite"])
        print(f"{key}: historic roof versus satellite center {reference_error:.1f} px")
        if "length" in data:
            old_parent = obj.parent
            remove_building(obj)
            if key.startswith("T"):
                new = teaching_roof(record["name"],data)
                description = ("蓝瓦大屋面位于东端，西侧保留开敞内院。主楼窗口和未见细部为估算。"
                               if data["roof"]=="hall" else
                               "两列教学楼围合开敞内院，重建蓝瓦坡顶、低层连接和端部梯塔。")
            elif key=="P04":
                new = dining_roof(record["name"],data)
                description = "白色主屋面、蓝色边带与露台、朝中央水系的弧形入口。"
            else:
                new = residence_tower(record["name"],data)
                description = "按航拍重建错台外轮廓、侧翼和蓝边浅色屋面。楼高沿用原模型估计。"
            new.parent = old_parent
            new["campusId"] = key
            new["参考"] = "第一张历史航拍核对屋面，卫星图补足建筑落位。"
            record.update(evidence="航拍与卫星参照",description=description)
        else:
            move_existing(obj,key,data,record)
            record["reference"]="第一张历史航拍核对内院、屋面和相邻位置，局部落位与卫星图对照。"

    detail_library(records)
    build_central_shoreline()
    build_landscapes(catalog)
    catalog["features"].sort(key=lambda item:item["id"])
    (output/"catalog.json").write_text(
        json.dumps(catalog,ensure_ascii=False,separators=(",",":"))+"\n",encoding="utf-8",newline="\n"
    )
    bpy.context.preferences.filepaths.save_version=0
    bpy.ops.wm.save_as_mainfile(filepath=str(output/"qishan-campus.blend"),compress=True,relative_remap=False)
    glb = output/"校园沙盘.glb"
    bpy.ops.export_scene.gltf(filepath=str(glb),export_format="GLB",
                              export_extras=True,export_cameras=False,export_lights=False)
    with glb.open("rb") as source, (output/"campus-model.glb.gz").open("wb") as target:
        with gzip.GzipFile(filename="",mode="wb",fileobj=target,mtime=0) as archive:
            shutil.copyfileobj(source,archive)


if __name__=="__main__":
    main()

