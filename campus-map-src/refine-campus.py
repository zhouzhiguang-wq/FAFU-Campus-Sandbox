from pathlib import Path
import json
import math
import random
import sys

import bpy
from mathutils import Vector

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import geometry as g

args = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
outputs = [arg for arg in args if arg != "--previews"]
OUT = Path(outputs[0]).resolve() if outputs else HERE / "out"
OUT.mkdir(parents=True, exist_ok=True)
PLAN = json.loads((HERE / "plan.json").read_text(encoding="utf-8"))
BUILDINGS = {item["id"]: item for item in PLAN["buildings"]}
catalog_path = OUT / "catalog.json"
if not catalog_path.is_file():
    catalog_path = HERE.parent / "assets" / "catalog.json"
CATALOG = json.loads(catalog_path.read_text(encoding="utf-8"))
FEATURES = {item["id"]: item for item in CATALOG["features"]}
FONT = bpy.data.fonts.load("C:/Windows/Fonts/simhei.ttf", check_existing=True)

for material in bpy.data.materials:
    g.materials[material.name] = (material, {"grass": 2.7, "sidewalk": 2.4}.get(material.name, 2.0))
for name, tint in {
    "dorm_wall": "D6D2C8", "dorm_base": "B2ABA1", "dorm_soffit": "706D63",
    "dorm_joint": "837D72", "dorm_recess": "50544F", "dorm_door": "81604D",
    "dorm_frame": "424A50", "dorm_louvre": "343A40", "dorm_louvre_edge": "6F7476",
    "dorm_glass": "5D7684", "dorm_glass_light": "8499A4", "dorm_guard": "A3C0C8",
    "dorm_roof": "3E5565", "dorm_lawn": "6B8350", "dorm_trim": "C8C4BA",
    "warm_curb": "C7A454", "walk_pavers": "B6AB9F", "paving_line": "91867B",
    "stadium_wall": "DDD5C8", "stadium_recess": "25292B", "stadium_copper": "925B42",
    "stand_red": "B22E29", "stand_riser": "224751", "shade_roof": "334B60",
    "track_surface": "9A5244", "track_pale": "CCB4A4", "track_drain": "A3A39B",
    "track_slot": "4A4D45", "turf_light": "7B9850", "turf_dark": "496C48",
    "turf_runoff": "46694E", "infield_kerb": "C3C4B9", "net_wire": "A9B4A6",
    "court_metal": "858F8F", "south_red_tile": "A95540",
}.items():
    if name not in g.materials:
        g.material(name, tint, .88)
guard = g.materials["dorm_guard"][0]
guard.node_tree.nodes.get("Principled BSDF").inputs["Alpha"].default_value = .36
guard.node_tree.nodes.get("Principled BSDF").inputs["Roughness"].default_value = .32


class Local:
    def __init__(self, name, center, angle):
        self.geo = g.Geometry(name)
        self.center = center
        self.angle = angle
        self.cos = math.cos(angle)
        self.sin = math.sin(angle)

    def pos(self, x, y, z):
        return (self.center[0]+self.cos*x-self.sin*y,
                self.center[1]+self.sin*x+self.cos*y, z)

    def box(self, mat, x, y, z, a, b, h, angle=0):
        self.geo.box(mat, self.pos(x,y,z), (a,b,h), self.angle+angle)

    def quad(self, mat, *points):
        self.geo.quad(mat, *(self.pos(*p) for p in points))

    def line(self, mat, a, b, radius, sides=5):
        self.geo.tube(mat, self.pos(*a), self.pos(*b), radius, sides=sides)

    def hip(self, mat, x, y, z, length, depth, rise):
        l, w = length/2, depth/2
        ridge = max(.1, l-w*.94)
        points = [(-l,-w,0),(l,-w,0),(l,w,0),(-l,w,0),(-ridge,0,rise),(ridge,0,rise)]
        self.geo.add(mat, [self.pos(x+a,y+b,z+h) for a,b,h in points],
                     [(0,1,5,4),(1,2,5),(2,3,4,5),(3,0,4)])

    def label(self, parent, text, x, y, z, size, angle=0, mat="gold"):
        name = parent.name + " · " + text.replace("\n", "")
        label = g.text_mesh(name,text,self.pos(x,y,z),size,mat,self.angle+angle,FONT)
        label.parent = parent


def delete_tree(obj):
    for child in list(obj.children):
        delete_tree(child)
    bpy.data.objects.remove(obj, do_unlink=True)


def replace(key, new_parent, description, evidence, photos, name=None):
    matching = [obj for obj in bpy.data.objects if obj.get("campusId") == key]
    if len(matching) != 1:
        raise ValueError(f"{key} has {len(matching)} current objects")
    old = matching[0]
    previous = old.parent
    delete_tree(old)
    new_parent.parent = previous
    new_parent["campusId"] = key
    new_parent["参考照片"] = photos
    FEATURES[key].update(evidence=evidence, description=description, reference=photos)
    if name:
        FEATURES[key]["name"] = name


def frame_for(item):
    # Average the two long footprint edges and keep the registered centre.
    northeast, east, southeast, west = [Vector(g.xy(*p)) for p in item["outline"]]
    axis = ((east-northeast).normalized() + (southeast-west).normalized()).normalized()
    perp = Vector((-axis.y,axis.x))
    corners = (northeast,east,southeast,west)
    along = [p.dot(axis) for p in corners]
    across = [p.dot(perp) for p in corners]
    center = axis*((min(along)+max(along))/2)+perp*((min(across)+max(across))/2)
    return center, math.atan2(axis.y,axis.x), max(along)-min(along), max(across)-min(across)


def dormitory(key, number, stories, open_crown, evidence, refs):
    center, turn, width, depth = frame_for(BUILDINGS[key])
    d = Local(f"鹿鸣苑 {number} 号楼 · 两翼和中庭", center, turn)
    b = d.box
    east, north = width/2, depth/2
    wing = 10.45
    court = north-wing
    pitch = 2.93
    eave = .31+stories*pitch
    rng = random.Random(number+131)

    # The two long wings face one another across the open courtyard.
    for side in (-1,1):
        center_y = side*(north-wing/2)
        b("dorm_wall", -1, center_y+side*1.06, eave/2, width-2, wing-2.12, eave)
        b("dorm_base", -1, side*(north-.041), 2.46, width-2, .15, 4.92)
        b("dorm_trim", -1, side*(north+.1), 5.28, width-1.6, .44, .28)
        b("dorm_trim", -1, side*(north+.16), eave-.30, width-.85, .53, .31)
        b("dorm_trim", -1, center_y, eave, width-.45, wing+1.85, .34)
        d.hip("dorm_roof",-1,center_y,eave+.18,width-.43,wing+1.73,1.18)

        for bay in range(10):
            x = -east+3.6+(bay+.5)*(width-13.6)/10
            for floor in range(stories):
                z = .31+floor*pitch
                out = side*north
                b("dorm_recess", x-1.00,out+side*.062,z+1.45,1.79,.07,2.53)
                b("dorm_glass" if (bay+floor)%4 else "dorm_glass_light",
                  x-1.00,out+side*.112,z+1.43,1.51,.075,2.27)
                b("dorm_frame", x-1.00,out+side*.166,z+1.43,.053,.085,2.28)
                b("dorm_trim", x-1.00,out+side*.34,z+.21,1.96,.73,.17)
                b("dorm_guard", x-1.00,out+side*.675,z+.79,1.73,.05,.94)
                b("dorm_frame", x-1.00,out+side*.707,z+1.27,1.8,.052,.045)
                for n in (-.82,0,.82):
                    b("court_metal",x-1+n,out+side*.708,z+.79,.046,.048,.92)
                b("dorm_glass",x+1.04,out+side*.118,z+1.65,1.36,.055,.69)
                b("dorm_frame",x+1.06,out+side*.154,z+1.65,.057,.053,.71)
                if bay%2 == 0:
                    louvre_x = x+.06
                    b("dorm_louvre",louvre_x,out+side*.29,z+1.57,.66,.41,2.48)
                    for j in range(12):
                        b("dorm_louvre_edge",louvre_x,out+side*.514,z+.51+j*.188,.61,.043,.026)

        # Recess the room wall behind the circulation slab and leave open space above each railing.
        inner_y = side*court
        back_y = side*(court+2.12)
        corridor(d, -east+wing, east-8.25, inner_y, back_y, stories, pitch, rng)
        for x in (-east+.19, east-.26):
            b("dorm_trim",x,inner_y, eave/2,.48,.58,eave)

        tower_y = center_y
        tower_w = 8.3
        tower_top = eave+(2.3 if open_crown else 2.55)
        tower_x = east-tower_w/2+.16
        front = tower_x+tower_w/2
        b("dorm_wall",tower_x,tower_y,tower_top/2,tower_w,wing+.36,tower_top)
        b("dorm_base",tower_x,tower_y,2.41,tower_w+.28,wing+.60,4.82)
        for z in (1.02,4.96,5.35,eave-2.31,tower_top-.13):
            b("dorm_trim",tower_x,tower_y,z,tower_w+.71,wing+.83,.18)
        window_y = tower_y-side*2.63
        b("dorm_frame",front+.045,window_y,(5.55+tower_top-1.34)/2,
          .12,1.91,tower_top-6.89)
        for row in range(math.floor((tower_top-6.85)/1.02)):
            for col in range(3):
                z=6.04+row*1.02
                b("dorm_glass_light" if rng.random()>.58 else "dorm_glass",
                  front+.130,window_y+(col-1)*.595,z,.052,.547,.968)
        for floor in range(stories):
            z = .31+floor*pitch
            outer_y = tower_y+side*(wing+.36)/2
            b("dorm_glass",tower_x+.64,outer_y+side*.065,z+1.78,1.76,.098,.83)
        if open_crown:
            for x in (-3.28,0,3.28):
                for y in (-4.37,4.37):
                    b("dorm_trim",tower_x+x,tower_y+y,tower_top+.52,.43,.49,1.10)
            b("dorm_trim",tower_x,tower_y,tower_top+.27,tower_w+.30,wing+.47,.18)
            b("dorm_trim",tower_x,tower_y,tower_top+1.13,tower_w+1.82,wing+1.89,.22)
            d.hip("dorm_roof",tower_x,tower_y,tower_top+1.25,tower_w+1.78,wing+1.87,.45)
        else:
            b("dorm_trim",tower_x,tower_y,tower_top+.18,tower_w+1.76,wing+1.72,.39)
            d.hip("dorm_roof",tower_x,tower_y,tower_top+.40,tower_w+1.73,wing+1.7,1.34)

    # The west wing closes the courtyard. The east side stays open above the entrance.
    back_x = -east+wing/2
    b("dorm_wall",back_x-1.05,0,eave/2,wing-2.1,depth,eave)
    b("dorm_trim",back_x,0,eave,wing+1.22,depth+.74,.35)
    d.hip("dorm_roof",back_x,0,eave+.18,wing+1.21,depth+.68,1.23)
    back = Local(d.geo.name, d.pos(-east+wing,0,0), turn+math.pi/2)
    back.geo = d.geo
    corridor(back, -court, court, 0, 2.07, stories, pitch, rng)
    for bay in range(8):
        y = -north+(bay+.5)*depth/8
        for floor in range(stories):
            b("dorm_glass",-east-.065,y,.31+floor*pitch+1.68,.11,2.14,1.58)
            b("dorm_frame",-east-.133,y,.31+floor*pitch+1.68,.045,.052,1.59)
    b("walk_pavers",-.9,0,.081,width-2,2*court,.14)
    b("dorm_lawn",.5,0,.164,width-17.5,max(3,2*court-4.6),.046)
    for side in (-1,1):
        b("dorm_trim",.7,side*(court-2.3),.197,width-17.9,.13,.062)

    # Low glass entrance across the courtyard, with a smaller passage beside it.
    entry_y = -.82
    entry_w = min(12.6,2*court-2.25)
    vestibule_x = east-2.37
    entrance(d, vestibule_x, entry_y, front=east+.60, width=entry_w)
    for sy in (-1,1):
        gap_center = sy*(entry_w/2+.65)+entry_y
        b("dorm_trim",vestibule_x-.65,gap_center,4.47,5.35,1.74,.22)
    b("walk_pavers",east+2.07,0,.112,5.4,2*court+.8,.15)
    parent = d.geo.make()
    if number <= 3:
        sl = north-wing+7.12
        d.label(parent,"鹿\n鸣\n苑",east+.245,sl,eave*.63,1.37,math.pi/2)
        d.label(parent,{1:"①",2:"②",3:"③"}[number],
                east+.245,sl,eave*.63-3.14,1.25,math.pi/2)
    if number != 2:
        d.label(parent,{1:"①",2:"②",3:"③",4:"④"}[number], east+.65,entry_y+entry_w*.38,3.65,.52,math.pi/2)
    replace(key,parent,
            "两翼围绕草坪中庭，东侧为低层入口。重建门厅台阶、内廊柱梁与栏板、外侧百叶和楼端通高玻璃。"
            if number != 4 else "参照宿舍组相邻楼栋和高德轮廓，重建朝东院落、连廊、端部楼梯塔及低层入口。",
            evidence, refs, f"鹿鸣苑 {number} 号楼")


def corridor(d, start, end, edge, wall, levels, pitch, rng):
    b = d.box
    outward = math.copysign(1, edge-wall)
    span = end-start
    bays = max(3,round(span/5.45))
    step = span/bays
    for level in range(levels):
        z = .29+level*pitch
        b("dorm_soffit",(start+end)/2,(edge+wall)/2,z,span,abs(edge-wall)+.08,.23)
        b("dorm_trim",(start+end)/2,edge,z+.115,span,.35,.46)
        if level:
            b("dorm_guard",(start+end)/2,edge+outward*.13,z+.67,span,.047,.77)
            b("court_metal",(start+end)/2,edge+outward*.166,z+1.07,span,.064,.049)
        for bay in range(bays):
            x = start+(bay+.5)*step
            if level:
                for q in (-.33,0,.33):
                    b("court_metal",x+q*step,edge+outward*.17,z+.647,.043,.045,.81)
            for dx in (-.25,.25):
                door_x=x+dx*step
                b("dorm_door",door_x,wall+outward*.062,z+1.18,.90,.10,2.11)
                b("dorm_glass_light" if rng.random()>.7 else "dorm_recess",
                  door_x+.557,wall+outward*.064,z+1.83,.22,.071,.35)
            b("dorm_trim",start+bay*step,edge,z+1.51,.44,.45,pitch)
    b("dorm_trim",end,edge,(levels*pitch+.29)/2,.43,.45,levels*pitch)


def entrance(d, x, y, front, width):
    b = d.box
    span = front-x+.72
    b("dorm_base",x-.38,y,2.35,1.5,width,4.70)
    b("dorm_trim",front-.02,y,4.45,span,width+.4,.39)
    d.hip("dorm_roof",front-.28,y,4.68,span+.3,width+.55,.88)
    for edge in (-1,1):
        b("dorm_base",front-.55,y+edge*(width/2-.29),2.22,1.29,.62,4.44)
    for i in range(8):
        q=y-width/2+.66+(i+.5)*(width-1.32)/8
        b("dorm_glass",front-.12,q,1.48,.085,(width-1.32)/8-.070,2.21)
        b("dorm_glass_light",front-.12,q,3.42,.085,(width-1.32)/8-.070,1.05)
        b("dorm_frame",front-.05,q,1.26,.072,(width-1.32)/8,.056)
    b("dorm_trim",front+.08,y,2.85,.91,width-.56,.31)
    for i in range(4):
        b("dorm_base",front+.59+i*.25,y,.55-i*.117,1.09,width-1.3+i*.16,.16)
    rail_y=y-width/2+.80
    for q in (-.57,.57):
        d.line("court_metal",(front+.31,rail_y+q,1.52),
               (front+3.19,rail_y+q,1.02),.027)
        for i in range(4):
            u=i/3
            d.line("court_metal",(front+.31+2.88*u,rail_y+q,.57-.40*u),
                   (front+.31+2.88*u,rail_y+q,1.52-.50*u),.024)


def hall():
    data = BUILDINGS["P06"]
    center = g.xy(sum(p[0] for p in data["outline"])/5, sum(p[1] for p in data["outline"])/5)
    d = Local("弘毅文体馆 · 东看台与文体馆",center,math.radians(-12))
    b = d.box
    east, width = 24.75, 81.5
    b("stadium_wall", -3.42,0,7.20,43.7,width,14.38)
    b("stadium_wall", 23.0,0,8.55,4.6,width,11.67)
    for start,end in ((-40.8,-23.05),(-17.7,17.7),(23.05,40.8)):
        b("stadium_wall",23.0,(start+end)/2,1.37,4.6,end-start,2.74)
    # Recessed passageways on both sides of the central platform.
    for y in (-20.36,20.36):
        b("stadium_recess",18.53,y,1.46,.18,5.33,2.87)
        for sy in (-1,1):
            b("dorm_base",23.2,y+sy*2.72,1.6,4.4,.30,3.10)
    b("stadium_copper",0,0,14.65,52.1,width,3.4)
    for y in (-40.95,40.95):
        for index in range(14):
            x=-24.1+(index+.5)*48.2/14
            b("dorm_glass",x,y,14.88,2.6,.11,1.8)
    for x in (-26.18,26.18):
        for index in range(24):
            y=-40+(index+.5)*80/24
            b("stadium_recess",x,y,14.79,.14,2.85,1.94)
            b("dorm_glass",x+math.copysign(.12,x),y,14.95,.09,2.67,1.65)
            for c in (-.88,-.44,0,.44,.88):
                b("dorm_frame",x+math.copysign(.171,x),y+c,14.95,.048,.045,1.68)
    for mat,z,w,l,h in (("stadium_copper",12.98,53.35,82.7,.52),
                        ("dorm_trim",13.37,53.64,83.1,.22),
                        ("dorm_soffit",16.36,55.5,85.3,.36),
                        ("dorm_trim",16.64,56.9,86.4,.31),
                        ("dorm_trim",16.91,57.6,87.6,.22)):
        b(mat,0,0,z,w,l,h)
    # Rotate the pitch so its ridge follows the long axis of the hall.
    roof = Local(d.geo.name,center,d.angle+math.pi/2)
    roof.geo = d.geo
    roof.hip("shade_roof",0,0,17.01,86.8,56.9,3.25)
    for y in (-36.4,-32.3,-28,-25,25,28,32.3,36.4):
        for z in (4.11,6.88,9.35,11.18):
            b("dorm_glass",east+.66,y,z,.108,1.17 if abs(y)<33 else .73,1.33 if abs(y)<33 else .56)
    for y in range(-14,16,4):
        b("dorm_glass_light",east+.65,y,11.31,.105,2.81,1.36)
    b("stadium_recess",east+.62,0,6.92,.18,24.4,4.70)
    b("dorm_glass",east+.75,0,7.03,.13,21.96,3.9)
    for i in range(25):
        b("dorm_frame",east+.842,(i-12)*.872,7.02,.082,.094,3.91)
    b("dorm_trim",east+1.61,0,9.47,3.14,33.4,.27)
    for y in (-12.4,-4.15,4.15,12.4):
        d.line("court_metal",(east+.66,y,11.67),(east+2.84,y,9.57),.042)

    for y, length, rows in ((-32,17.75,10),(0,34.2,5),(32,17.75,10)):
        for row in range(rows):
            x = 33.7-row*.83
            z = .35+row*.443
            b("stand_riser",x,y,z,.87,length,.48)
            b("stand_red",x+.15,y,z+.26,.54,length,.146)
        for side in (-1,1):
            cut_y = y+side*(length/2+.51)
            for step in range(rows*2):
                x = 34.04-step*.415
                z = .175+step*.221
                b("dorm_base",x,cut_y,z,.44,1.07,.296)
            d.line("court_metal",(34.18,cut_y,.97),(34.18-(rows-.2)*.83,cut_y,.97+(rows-.2)*.443),.036)
    b("dorm_base",25.7,0,3.98,1.3,32.76,3.18)
    b("stadium_recess",26.37,0,3.79,.14,6.69,2.7)
    for i in range(23):
        b("dorm_joint",26.382,(i-11)*1.41,3.99,.016,.037,3.06)
    b("walk_pavers",34.7,0,.094,2.1,85.8,.185)
    replace("P06",d.geo.make(),
            "东立面蓝灰瓦屋面、暖红色高窗带、挑雨棚和三段红座看台。左右看台各有阶梯和下方通道。"
            ,"实拍参照","本批图 1、16、19")


def capsule(radius, tangent, z, sample=52):
    north = [(radius*math.cos(i*math.pi/sample),tangent+radius*math.sin(i*math.pi/sample),z)
             for i in range(sample+1)]
    south = [(-x,-y,z) for x,y,z in north]
    return north+south


def ring(d, mat, inner, outer):
    for i in range(len(inner)):
        j = (i+1)%len(inner)
        d.quad(mat, outer[i], outer[j], inner[j], inner[i])


def stadium():
    item = PLAN["sports"]
    d = Local("弘毅田径场 · 跑道、足球场及灯杆",g.xy(item["x"],item["y"]),math.radians(-item["angle"]))
    b = d.box
    tangent = (item["length"]-item["width"])*g.S/2
    radius = item["width"]*g.S/2
    inner = radius-8*1.22
    ring(d,"track_surface",capsule(inner,tangent,.177),capsule(radius,tangent,.177))
    ring(d,"track_drain",capsule(inner-.93,tangent,.180),capsule(inner,tangent,.180))
    ring(d,"infield_kerb",capsule(inner-.96,tangent,.188),capsule(inner-.904,tangent,.188))
    for i in range(9):
        r = inner+i*1.22
        ring(d,"track_pale",capsule(r-.029,tangent,.182),capsule(r+.029,tangent,.182))
    for side in (-1,1):
        for i in range(27):
            b("track_slot",side*(inner-.47),-tangent+(i+.5)*2*tangent/27,.185,.088,.29,.012)
        for x,y,z in capsule(inner-.46,tangent-1.5,.186,19)[2:18]:
            angle = math.atan2(y-tangent, x)+math.pi/2
            b("track_slot",x*side,y*side,z,.25,.069,.013,angle)
        for lane in range(8):
            b("track_pale",side*(inner+(lane+.5)*1.22),-15+1.08*lane,.184,1.16,.067,.014)
    infield = capsule(inner-.94,tangent,.174)
    d.geo.add("turf_runoff",[d.pos(0,0,.174),*[d.pos(*p) for p in infield]],
              [(0,i+1,(i+1)%len(infield)+1) for i in range(len(infield))])
    width, length = 67.8,104.6
    for i in range(14):
        y=(i+.5)*length/14-length/2
        b("turf_light" if i%2 else "turf_dark",0,y,.183,width,length/14+.012,.024)
    for x in (-width/2,width/2):
        b("white",x,0,.201,.102,length,.018)
    for y in (-length/2,0,length/2):
        b("white",0,y,.201,width,.102,.018)
    for line_radius,cx,cy in ((9.15,0,0),(.11,0,0)):
        steps=76 if line_radius>1 else 14
        for i in range(steps):
            a,beta=i*math.tau/steps,(i+1)*math.tau/steps
            d.quad("white", *((cx+r*math.cos(t),cy+r*math.sin(t),.211)
                              for r,t in ((line_radius+.049,a),(line_radius+.049,beta),
                                          (line_radius-.049,beta),(line_radius-.049,a))))
    for side in (-1,1):
        y=side*length/2
        for half,deep in ((20.16,16.5),(9.16,5.5)):
            for x in (-half,half):
                b("white",x,y-side*deep/2,.201,.10,deep,.017)
            b("white",0,y-side*deep,.201,2*half,.105,.017)
        b("white",0,y-side*11.0,.204,.16,.16,.018)
        goal(d,y,side)
    for x,y in ((-radius-4,-59),(-radius-4,59),(radius+3,-55),(radius+3,55)):
        d.line("court_metal",(x,y,.13),(x,y,19.8),.134,8)
        for z in (19.13,19.64,20.15):
            b("court_metal",x,y,z,.23,1.53,.09)
            for row in (-.54,0,.54):
                b("dorm_frame",x+math.copysign(-.052,x),y+row,z,.25,.31,.21)
                b("dorm_glass_light",x+math.copysign(-.20,x),y+row,z,.072,.24,.157)
    d.line("court_metal",(-radius-4,-39,.12),(-radius-4,-39,13.25),.09,8)
    d.quad("flag",(-radius-4,-39,13.06),(-radius-3.93,-36.20,12.79),
           (-radius-4.17,-36.16,11.37),(-radius-4,-39,11.59))
    replace("S01",d.geo.make(),
            "露天足球场的双色草坪、禁区和中圈，环形分道线、内沿排水槽、带球网的门架及成组灯杆。",
            "实拍参照","本批图 1、16–19")


def goal(d, y, side):
    half, height = 3.66, 2.44
    for x in (-half,half):
        d.line("white",(x,y,.19),(x,y,height+.19),.058,8)
        d.line("white",(x,y,height+.19),(x,y+side*1.90,.20),.041,8)
    d.line("white",(-half,y,height+.19),(half,y,height+.19),.058,8)
    d.line("court_metal",(-half,y+side*1.90,.20),(half,y+side*1.90,.20),.042,8)
    for i in range(38):
        x=-half+i*half*2/37
        d.line("net_wire",(x,y,height+.17),(x,y+side*1.87,.206),.006,4)
    for i in range(1,14):
        t=i/14
        d.line("net_wire",(-half,y+side*1.87*t,height*(1-t)+.21),
               (half,y+side*1.87*t,height*(1-t)+.21),.006,4)


def south_gate():
    # Amap POI 119.182093, 26.053157 projected into the existing registered plan.
    d = Local("南门 · 红瓦门楼",g.xy(747.35,775.89),math.radians(-13))
    b = d.box
    b("asphalt",0,-6.25,.099,13.85,22.3,.19)
    b("walk_pavers",0,1.35,.11,34.38,8.5,.20)
    b("asphalt",0,2.15,.137,15.96,11.6,.21)
    for side in (-1,1):
        x=side*10.33
        b("dorm_base",x,0,4.04,4.11,4.34,8.08)
        b("dorm_trim",x,0,.40,4.57,4.59,.37)
        b("dorm_trim",x,0,7.66,4.51,4.78,.31)
        b("dorm_trim",x,0,8.21,5.52,5.68,.35)
        d.hip("south_red_tile",x,0,8.39,5.14,5.34,1.26)
        for face in (-1,1):
            y=face*2.208
            d.quad("dorm_frame",(x-1.16,y,.88),(x+1.16,y,.88),
                   (x+.72,y,7.51),(x-.72,y,7.51))
            for row in range(10):
                z=1.00+row*.62
                cut=1.12-.040*row
                for col in (-1,0,1):
                    b("dorm_glass",x+col*cut*.655,y+face*.043,z,.628*cut,.07,.536)
        b("dorm_base",side*14.79,0,1.0,5.07,.82,2.0)
        b("dorm_trim",side*14.79,0,2.06,5.18,1.05,.17)
    b("dorm_base",0,0,5.48,18.6,3.02,.76)
    b("dorm_trim",0,0,5.89,19.06,3.62,.29)
    d.hip("south_red_tile",0,0,6.03,19.09,3.78,1.025)
    for i in range(33):
        x=(i-16)*.51
        for side in (-1,1):
            d.line("gate_tile_ridge",(x,0,7.071),(x,side*1.92,6.035),.014)
    for y in (-11,4,12):
        b("yellow",0,y,.254,.103,2.32,.018)
    for i in range(10):
        b("white",(i-4.5)*1.28,10.41,.248,.65,2.94,.018)
    replace("G02",d.geo.make(),
            "参照宿舍街道远景和高德点位，重建双门柱、竖向玻璃、红瓦门廊和门前车道。",
            "远景实拍参照","本批图 11", "南门")


def street():
    name = "鹿鸣苑街道 · 路缘、步道与树带"
    previous = bpy.data.objects.get(name)
    if previous is not None:
        delete_tree(previous)
    d = Local(name,g.xy(755,675),math.radians(-13))
    b = d.box
    # Public street between the two rows, continuing towards the south gate.
    for x,y,long in ((14.6,-62,66),(8,31,68),(102,-22,117)):
        b("campus_lane",x,y,.176,8.3,long,.085)
        for side in (-1,1):
            b("walk_pavers",x+side*5.54,y,.197,2.68,long,.09)
            b("warm_curb",x+side*4.33,y,.242,.31,long,.19)
            b("white",x+side*3.96,y,.229,.111,long,.019)
        for i in range(round(long/8)):
            b("yellow",x,y-long/2+(i+.5)*8,.229,.12,3.2,.018)
    for y in range(-27,-6):
        x = 8+(14.6-8)*(-6-y)/21
        b("campus_lane",x,y,.179,8.3,1.16,.084,math.radians(17.4))
    for x,y in ((58,-15.25),(-34,-1.3),(58,-89),(-31,-84)):
        b("campus_lane",x,y,.181,72.,7.75,.082)
        for side in (-1,1):
            b("walk_pavers",x,y+side*5.12,.204,72,2.4,.10)
            b("warm_curb",x,y+side*4.02,.251,72,.27,.185)
        cross_x=x-30 if x>0 else x+30
        for i in range(7):
            b("white",cross_x,y+(i-3)*.95,.231,2.74,.54,.022)
    x,y=-65,10.9
    b("walk_pavers",x,y,.154,13.1,13.6,.21)
    b("dorm_recess",x,y,1.26,5.18,2.9,2.5)
    d.hip("shade_roof",x,y,2.51,5.45,3.22,.48)
    for y in (-56,-41,-26,-11):
        b("walk_pavers",5.6,y,.257,1.2,1.2,.063)
    for j in range(10):
        x=(j-4.5)*7.9
        p=d.pos(x+58,-23,.04)
        g.tree_geo(d.geo,p[0],p[1],6.3+(j%3)*.37,11100+j)
    for j in range(14):
        # Trees line the outside of the east straight, clear of the track lanes.
        t = math.radians(-13)
        x,y=g.xy(622,639)
        a,b_ = 58.8,(j-6.5)*7.6
        p=(x+a*math.cos(t)-b_*math.sin(t),y+a*math.sin(t)+b_*math.cos(t))
        g.tree_geo(d.geo,*p,10.0+(j%4)*.72,30550+j)
    d.geo.make()["参考照片"] = "本批图 5、7、8、11–15、17、18"


for args in (
    ("R03",1,9,True,"外观参照与估建","本批图 1、18、19 的宿舍区背景及高德影像"),
    ("R04",2,9,False,"实拍参照","本批图 2–4、8、11–15 及前批楼号近照"),
    ("R05",3,10,True,"实拍参照","本批图 9、10 与街道邻接角度"),
    ("R06",4,10,True,"外观参照与估建","本批宿舍区街景及高德影像"),
):
    dormitory(*args)
hall()
stadium()
south_gate()
street()

scene = bpy.context.scene
scene["实拍补充"] = "鹿鸣苑1–4号楼、弘毅文体馆与田径场、南门，以及对应的街道和绿化。各局部构件为照片比例估算。"
scene.render.image_settings.file_format = "JPEG"
scene.render.image_settings.quality = 93
scene.render.use_compositing = False
scene.render.filepath = str(OUT / "campus-poster.jpg")
scene.cycles.samples = 14
scene.cycles.use_denoising = True
for item in CATALOG["features"]:
    if item["kind"] != "planned":
        continue
    for obj in bpy.data.objects:
        if obj.get("campusId") == item["id"]:
            for mesh in obj.children_recursive:
                mesh.hide_render = True
(OUT / "catalog.json").write_text(json.dumps(CATALOG,ensure_ascii=False,indent=2),encoding="utf-8")
bpy.context.preferences.filepaths.save_version = 0
bpy.ops.wm.save_as_mainfile(filepath=str(OUT / "旗山校区实景地图.blend"), compress=True)
bpy.ops.export_scene.gltf(filepath=str(OUT / "旗山校区实景沙盘.glb"),
                          export_format="GLB",export_extras=True,export_cameras=False,export_lights=False)
bpy.ops.render.render(write_still=True)

if "--previews" in args:
    camera = scene.camera
    camera.data.type = "PERSP"
    camera.data.lens = 36
    scene.render.resolution_x = 1440
    scene.render.resolution_y = 930
    for name, eye, look in [
        ("鹿鸣苑近看", (*g.xy(889,660),19), (*g.xy(813,651),13)),
        ("弘毅田径场近看", (*g.xy(670,652),27), (*g.xy(546,623),6)),
    ]:
        camera.location = eye
        g.aim(camera,look)
        scene.render.filepath = str(OUT / (name + ".jpg"))
        bpy.ops.render.render(write_still=True)
