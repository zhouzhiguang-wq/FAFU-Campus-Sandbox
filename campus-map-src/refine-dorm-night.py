"""Model the two photographed faces on the lane between Luming 7 and 8."""

from importlib import import_module
import math

from mathutils import Vector

photo = import_module("refine-photo-details")
night = import_module("refine-night")


def seven_front(frame, x, edge, width, floors):
    # Keep the grilles at ground level and clear the upper openings for full-depth balconies.
    bays = 4 if x == 0 else 3
    import_module("dorm-photo-balconies").add_galleries(
        frame, x, edge, width - .4, side=-1, first_floor=3.23, floors=floors - 1,
        bays=bays, depth=1.66, seed=37 + round(x))
    bay = (width - .4) / bays
    for i in range(bays):
        cx = x + (i - (bays - 1) / 2) * bay
        glass_width = .74 * bay
        frame.box("entry_glass_shade", cx, edge - .102, 1.58, glass_width, .14, 2.12)
        for n in range(8):
            frame.box("metal", cx + (n / 7 - .5) * glass_width, edge - .26, 1.58,
                      .038, .044, 2.15)
        for z in (.50, 1.22, 2.66):
            frame.box("mullion", cx, edge - .25, z, glass_width + .11, .066, .058)


def hatch(frame, cx, cy, width, depth):
    # Clip the two families of diagonal paint stripes at the edge of the marked bay.
    hw, hd = width / 2, depth / 2
    for slope in (-1, 1):
        for i in range(-math.ceil((hw + hd) / 2.8), math.ceil((hw + hd) / 2.8) + 1):
            intercept = i * 2.8
            left, right = sorted(((-hd - intercept) / slope, (hd - intercept) / slope))
            left, right = max(-hw, left), min(hw, right)
            if right - left < .08:
                continue
            a = Vector((left, slope * left + intercept))
            b = Vector((right, slope * right + intercept))
            normal = Vector((-slope, 1)).normalized() * .06
            points = (a - normal, b - normal, b + normal, a + normal)
            frame.face("entry_tactile", *((cx + p.x, cy + p.y, .230) for p in points))
    for sign in (-1, 1):
        frame.box("entry_tactile", cx, cy + sign * hd, .229, width, .12, .010)
        frame.box("entry_tactile", cx + sign * hw, cy, .229, .12, depth, .010)


def cone(frame, x, y):
    frame.box("dark_metal", x, y, .26, .42, .42, .075)
    for lower, upper, r1, r2, material in (
        (.295, .65, .175, .106, "entry_tactile"),
        (.65, .77, .106, .083, "white"),
        (.77, .97, .083, .045, "entry_tactile"),
    ):
        for i in range(8):
            a, b = i * math.tau / 8, (i + 1) * math.tau / 8
            frame.face(material, *((x + r * math.cos(t), y + r * math.sin(t), z)
                                   for t, r, z in ((a,r1,lower),(b,r1,lower),
                                                   (b,r2,upper),(a,r2,upper))))


def crosswalk():
    layout = photo.layout.LAYOUT
    start, end = (photo.aerial.ground(layout["nodes"][key]) for key in ("TD4", "SE8"))
    direction = (end - start).normalized()
    lane = photo.Frame("鹿鸣苑 · 楼间斑马线", start + direction * 10.3,
                       math.atan2(direction.y, direction.x))
    width = next(road["width"] for road in layout["roads"] if road["id"] == "RD43")
    width *= layout["metresPerPixel"]
    lane.box("bowen_road", 0, 0, .141, 10.8, width, .044)
    for i in range(8):
        lane.box("white", 0, (i - 3.5) * width / 8, .173, 3.55, width / 15.4, .015)
    lane.box("white", 2.54, 0, .173, .19, width - .22, .015)
    return lane


def frontage(frame, building, width, depth, number):
    # Meet the registered lane at its actual near edge, including the bend at SE8.
    nodes = photo.layout.LAYOUT["nodes"]
    road = []
    for key in ("TD4","SE8","EX8"):
        delta = photo.aerial.ground(nodes[key]) - building.center
        road.append((delta.dot(building.axis),delta.dot(building.side)))
    toward = 1 if number == 8 else -1
    stops = sorted({-width*.49, width*.49, -width*.23, width*.23,
                    *(x for x,_ in road if abs(x) < width*.49)})
    apron = photo.Frame(frame.geo.name, building.center, building.angle)
    apron.geo = frame.geo
    def lane_edge(x):
        (ax,ay),(bx,by) = road[:2] if x < road[1][0] else road[1:]
        return ay + (by-ay) * (x-ax)/(bx-ax) - toward*2.52
    for start, end in zip(stops,stops[1:]):
        mid = (start+end)/2
        if mid < -width*.23:
            wall = depth*(-.095 + toward*.335)
        elif mid > width*.23:
            wall = depth*(.09 + toward*.325)
        else:
            wall = toward*depth*.455
        a,b = lane_edge(start),lane_edge(end)
        ring = ((start,wall,.155),(end,wall,.155),(end,b,.155),(start,a,.155))
        apron.face("bowen_road",*(ring if toward > 0 else reversed(ring)))
        # Leave gaps at approaches and carry a low painted kerb around the verge.
        if mid < -width*.23:
            apron.line("entry_tactile",(start,a,.17),(end,b,.17),.069,6)
    if number == 7:
        available = abs(lane_edge(-width*.19) + depth*.455)
        if available > 3.85:
            hatch(apron,-width*.125,-depth*.455-available*.51, width*.48,available*.62)
    else:
        # The photographed corner includes a planted verge beside the yellow kerb.
        for i,(x,y,height) in enumerate(((-width*.44,depth*.34+2.5,4.9),
                                         (-width*.38,depth*.34+4.4,4.2))):
            p = building.pos(x,y,0)
            g = photo.g
            apron.box("grass_bank",x,y,.19,2.4,1.95,.09)
            g.tree_geo(apron.geo,p.x,p.y,height,511+i)
            for dx in (-.67,.67):
                apron.line("trunk",(x+dx,y,.22),(x,y,1.55),.035,6)


def add_approach(number, building, width, depth, parent, record, font):
    if number == 8:
        front = photo.Frame("鹿鸣苑⑧ · 坡顶门廊与夜间前场",
                            building.pos(-1.2, depth * .455, 0).to_2d(), building.angle)
        import_module("dorm-photo-entrance").hipped_portal(front)
        night.light("鹿鸣苑⑧ · 门廊照明", front.pos(.35,4.45,2.92), 0xffeed8, 13, 11)
        photo.stamp(parent, "鹿鸣苑⑧ · 门廊楼号", "8", front.pos(.18,4.128,3.65),
                    .225, -Vector((*front.axis,0)), photo.UP, "entry_sign_gold", font)
        camera = building.view((-25,depth * .455 + 23.3,1.9), (0,3,13.7), "查看⑧号楼坡顶门厅夜景")
        record.update(description="中央楼冠由短柱托起。两翼分布竖向高窗和横向窄窗，底层坡顶门厅前设台阶和金属扶手坡道。",
                      reference="拍摄者确认第4张为鹿鸣苑8号楼；门厅、屋檐和窗形按实拍重建，尺寸与拍摄机位为估算。")
        front.box("bowen_road", 0,7.37,.185,30.2,6.84,.062)
        hatch(front,0,8.59,27.6,4.18)
        for x in (-10.8,-5.1,2.6,7.1,11.2):
            cone(front,x,10.76)
        night.lantern(front, 11.9,8.0,5.7,name="鹿鸣苑⑧ · 门前路灯",power=42)
        night.light("鹿鸣苑⑧ · 楼前沿街余光", front.pos(-10.8,12.3,7.3), 0xf6e3c7, 65, 38)
    else:
        front = photo.Frame("鹿鸣苑⑦ · 宿舍阳台侧门廊与路面",
                            building.pos(width * .31,-depth * .235,0).to_2d(), building.angle + math.pi)
        b = front.box
        b("entry_granite",0,1.0,1.79,8.4,2.1,3.58)
        for i in range(5):
            b("night_glass_cool" if i != 3 else "entry_glass_shade", (i-2)*1.06,2.12,1.65,
              .98,.12,2.60)
        b("dorm_trim",0,1.35,3.63,8.95,3.35,.31)
        b("roof_band",0,1.31,3.83,8.96,3.44,.17)
        b("entry_granite",0,2.61,.24,8.45,1.05,.42)
        b("entry_granite",0,3.21,.15,8.46,.30,.22)
        b("bowen_road",4.0,6.36,.162,24.4,6.0,.11)
        hatch(front,4.0,6.42,22.8,4.66)
        for x in (-5.4,1.2,7.4,13.0):
            cone(front,x,8.87)
        night.light("鹿鸣苑⑦ · 底层门厅", front.pos(0,3.4,3.18), 0xe1f3ff, 17, 12)
        lantern = crosswalk()
        night.lantern(lantern,-3.9,4.4,5.6,name="鹿鸣苑 · 楼间路口",power=48)
        night.attach(lantern.geo,parent)
        camera = building.view((-15,-depth * .45 - 25.5,1.86), (1,-4,12.75), "查看⑦号楼阳台夜景")
        record.update(description="面向楼间道路的一侧设成排开敞阳台，浅色楼板与深色竖板交错，沿街首层可见格栅窗。门前有黄色网格和人行横道。",
                      reference="拍摄者确认第2张为鹿鸣苑7号楼；第3张参照路口标线，第5张参照同类阳台构造。各户灯光为示意。",
                      courtyardView=lantern.view((-4.4,-4.7,1.8),(15,4,3.0),"查看宿舍区斑马线"))
    frontage(front,building,width,depth,number)
    camera["verticalFov"] = 64
    record["nightView"] = camera
    night.attach(front.geo,parent)
