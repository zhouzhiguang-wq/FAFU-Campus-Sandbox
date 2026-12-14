"""Reconstruct Minxue 1 from its entrance and courtyard photographs."""
from importlib import import_module
import math

import bmesh
from mathutils import Vector

photo = import_module("refine-photo-details")
WALL = "entry_mosaic"
TRIM = "aerial_terrace"
FRAME = "lab_metal"
PITCH = 3.48
HEIGHT = 6 * PITCH
gallery = import_module("minxue-gallery")


def window(f, x, y, z, width, height, out):
    f.box(FRAME, x, y, z, width, .13, height)
    for i in (-1, 1):
        for j in (-1, 1):
            f.box("lab_glass_0", x+i*width*.245, y+out*.08, z+j*height*.245,
                  width*.475, .045, height*.47)


def railing(f, x, y, z, span):
    f.box(WALL, x, y, z+.20, span, .24, .40)
    for edge in (-1, 1):
        f.box(WALL, x+edge*span*.43, y, z+.57, span*.14, .25, .35)
    for h in (.54, .74, .97):
        f.box("lab_trim", x, y, z+h, span, .043, .045)
    for fraction in (-.3, 0, .3):
        f.box("lab_trim", x+fraction*span, y, z+.69, .043, .048, .58)


def condenser(f, x, y, z, out, double):
    height = 1.37 if double else .78
    f.box("lab_trim", x, y, z, .9, .46, height)
    front = y+out*.24
    for offset in ((-.325, .325) if double else (0,)):
        f.line("lab_louvre", (x, front, z+offset), (x, front+out*.035, z+offset), .285, 16)
        f.line("lab_base", (x, front+out*.035, z+offset), (x, front+out*.06, z+offset), .066, 10)
    f.box(FRAME, x, y-out*.09, z-height/2-.035, 1.02, .74, .07)
    for dx in (-.36,.36):
        f.line(FRAME, (x+dx,y-out*.38,z-height/2-.26),
               (x+dx,y+out*.19,z-height/2-.04), .025)


def wing(f, start, end, inner, outer, side):
    b = f.box
    run = end-start
    center = (end+start)/2
    back = inner+side*2.65
    # The screenshot looks west with the south wing on the left. Recess the
    # lift and open doorways on this side only, retaining the upper storeys.
    lift_wing = side == 1
    bottom = PITCH if lift_wing else 0
    b(WALL, center, (back+outer)/2, (HEIGHT+bottom)/2, run, abs(outer-back), HEIGHT-bottom)
    bays = 10
    span = run/bays
    for k in range(bays+1):
        x = start+k*span
        b(WALL, x, inner, (HEIGHT+bottom)/2, .48, .48, HEIGHT-bottom)
    for floor in range(6):
        z = floor*PITCH+.21
        b(TRIM, center, (inner+back)/2, z-.11, run, abs(back-inner)+.55, .32)
        for k in range(bays):
            mid = start+(k+.5)*span
            if lift_wing and floor == 0:
                window(f, mid, outer+side*.08, z+1.76, span*.65, 1.95, side)
                continue
            if floor:
                railing(f, mid, inner, z+.05, span)
            else:
                b("entry_granite", mid, inner, .64, span-.30, .43, .14)
                b("entry_granite", mid, inner, .43, .28, .39, .40)
            door = mid-span*.26
            b("minxue_wood",door,back-side*.075,z+1.08,1.11,.17,2.16)
            b("entry_glass_shade",door+.23,back-side*.17,z+1.44,.25,.03,.95)
            b("lab_trim",door-.32,back-side*.19,z+.99,.13,.05,.043)
            window(f, mid+span*.17, back-side*.09, z+1.65, span*.34, 1.60, -side)
            window(f, mid, outer+side*.08, z+1.76, span*.65, 1.95, side)
            if floor and k % 2 and k < bays-1:
                for dx in (-.65, .65):
                    condenser(f, start+k*span+dx, inner-side*.46, z+.68, -side,
                              side==1 or (k+floor)%3==0)
    b(TRIM, center, (inner+outer)/2, HEIGHT+.09, run+.78, abs(outer-inner)+1.14, .34)


def entrance(f, front, inner, outer, hip):
    b = f.box
    top = HEIGHT+1.05
    tower = (inner+outer)/2
    wide = outer-inner
    for side in (-1, 1):
        x = side*tower
        b(WALL, x, front+3.3, top/2, wide, 6.6, top)
        for h in (3.9, 15.8, top-.1):
            b(TRIM, x, front+3.3, h, wide+.38, 6.97, .24)
        panel = wide*.39
        for i in range(5):
            for row in range(12):
                pane_x = x+(i-2)*panel/5
                pane_z = .60+(row+.5)*1.5
                b(("lab_glass_0","lab_glass_1")[(i+row//3)%2],pane_x,
                  front-.065,pane_z,panel/5-.038,.09,1.46)
                if i==3 and row in (6,10):
                    a = panel/10-.025
                    f.face("lab_glass_1",(pane_x-a,front-.46,pane_z-.32),
                           (pane_x+a,front-.46,pane_z-.32),(pane_x+a,front-.12,pane_z+.49),
                           (pane_x-a,front-.12,pane_z+.49))
                    b(FRAME,pane_x,front-.46,pane_z-.32,2*a,.05,.055)
        for dx in (-.40, -.15, .15, .40):
            for dy in (.46, 6.12):
                b(TRIM, x+dx*wide, front+dy, top+.70, .32, .37, 1.4)
        for dy in (.46, 6.12):
            b(TRIM, x, front+dy, top+1.12, wide-.58, .33, .25)
        b(TRIM, x, front+3.30, top+1.60, wide+1.75, 8.47, .34)
    # Two upper storeys bridge an open ground-floor passage.
    front_y = front+.82
    b(WALL, 0, front+4, 2*PITCH+.27, inner*2+.3, 6.35, 2*PITCH)
    for floor in (1, 2):
        for i in range(5):
            window(f, (i-2)*inner*.38, front_y-.085, (floor+.57)*PITCH+.27,
                   inner*.19, 2.55, -1)
    b(TRIM, 0, front+3.95, 3*PITCH+.44, 2*inner+1.27, 7.46, .40)
    b(TRIM,0,front+8.53,3*PITCH+.44,2*inner+.75,2.32,.40)
    hip(f,0,front+6.80,3*PITCH+.65,2*inner+.75,5.72,1.38)
    for floor in range(3):
        z = floor*PITCH+.22
        b(TRIM, 0, front+8.02, z, 2*inner+.3, 2.25, .26)
        for k in range(3):
            if floor:
                railing(f, (k-1)*inner*2/3, front+8.92, z+.14, inner*2/3)
                window(f, (k-1)*inner*.67, front+7.26, z+1.53, 1.46, 1.55, 1)
    for x in (-inner, -inner/3, inner/3, inner):
        b(WALL, x, front+8.85, 1.5*PITCH+.13, .47, .47, 3*PITCH+.26)
    for k in range(4):
        b("entry_granite", 0, front-1.62-k*.27, .10+(3-k)*.072,
          inner*1.63, 3.65+k*.45, .20+(3-k)*.144)
    for x in (-.69, -.49, .49, .69):
        f.line("entry_granite", (x*inner, front-2.18, .58), (x*inner, front-2.18, 4.12), .49, 20)
        for z in (.67, 3.82):
            f.line(TRIM, (x*inner, front-2.18, z), (x*inner, front-2.18, z+.13), .54, 20)
    b("entry_granite", 0, front-.85, 4.33, inner*1.67, 4.75, .79)
    for h in (3.94,4.74):
        b(TRIM,0,front-.85,h,inner*1.71,4.95,.16)
    for i in range(-5,6):
        b("entry_joint",i*inner*.15,front-3.24,4.33,.022,.032,.73)
    b("aerial_paver",0,front+3.45,.15,2*inner,7.15,.29)
    for side in (-1, 1):
        window(f, side*inner*.70, front_y+.12, 1.99, inner*.45, 3.17, -1)
    for x in (-.44,-.22,0,.22,.44):
        b(FRAME, x*inner, front_y, 1.96, .06, .10, 3.30)
    b(FRAME, 0, front_y, 3.60, inner, .12, .12)


def footprint_frame(key, name, entrance_east=False):
    item = next(i for i in photo.layout.LAYOUT["buildings"] if i["id"]==key)
    corners = [photo.aerial.ground(p) for p in item["outline"]]
    axis = (corners[1]-corners[0]).normalized()
    if entrance_east:
        axis = -axis
    side = Vector((-axis.y,axis.x))
    xs, ys = [[p.dot(a) for p in corners] for a in (axis,side)]
    center = axis*((min(xs)+max(xs))/2)+side*((min(ys)+max(ys))/2)
    end, outer = (max(xs)-min(xs))/2, (max(ys)-min(ys))/2
    return photo.Frame(name,center,math.atan2(axis.y,axis.x)), end, outer


def apply(old, record, attach, hip, font, calligraphy):
    teaching = import_module("refine-teaching-lab")
    teaching.add_materials()
    if "minxue_wood" not in photo.g.materials:
        photo.g.material("minxue_wood","97603A",.71)
    main, end, outer = footprint_frame("T01","旗山教学楼 · 敏学园①",entrance_east=True)
    inner = outer*.53
    center = main.center
    cross = photo.Frame("敏学园①横向连接", center, main.angle-math.pi/2)
    cross.geo = main.geo
    for sign in (-1, 1):
        wing(main, -end+6.5, end, sign*inner, sign*outer, sign)
    entrance(cross, -end, inner, outer, hip)
    cross.box("aerial_paver",0,-end-5.4,.10,inner*1.75,5.1,.17)
    for sign in (-1,1):
        pos = cross.pos(sign*(inner+3),-end-4.8,0)
        photo.g.tree_geo(main.geo,pos.x,pos.y,7.4,2021+sign)
    # At the opposite end the two lowest levels have rooms behind the gallery.
    cross.box(WALL, 0, end-1.12, PITCH, inner*2, 2.25, PITCH*2)
    for floor in range(6):
        z = floor*PITCH+.19
        cross.box(TRIM, 0, end-2.18, z, inner*2+.5, 3.88, .38)
        for k in range(3):
            x = (k-1)*inner*2/3
            if floor:
                railing(cross, x, end-4.02, z+.18, inner*2/3)
            if floor < 2:
                for off in (-1,1):
                    window(cross,x+off*inner*.14,end-2.28,z+1.65,1.45,1.55,-1)
    for x in (-inner,-inner/3,inner/3,inner):
        for y in (end-4.02,end-.35):
            cross.box(WALL, x, y, (5*PITCH+1.35)/2, .52,.55,5*PITCH+1.35)
    main.box("lab_lawn", 2.5, 0, .13, 2*end-14, inner*2-.65, .13)
    owner = old.parent
    teaching.remove_building(old)
    node = attach(main,owner)
    node["campusId"] = "T01"
    right = Vector((*cross.axis,0))
    sign_x = -(outer+inner)/2-(outer-inner)*.32
    for i, letter in enumerate("敏学园①"):
        photo.stamp(node,"敏学园① · "+letter,letter,cross.pos(sign_x,-end-.17,14.8-i*1.47),
                    1.33,right,photo.UP,"entry_sign_gold",calligraphy if i<3 else font,.02)
    photo.stamp(node,"敏学园① · 英文楼牌","MINXUE BUILDING",cross.pos(sign_x-.85,-end-.17,12.65),
                .40,-photo.UP,right,"entry_sign_gold",font)
    record.update(evidence="实拍与校园平面参照",
                  aliases=["旗山教学楼","敏学园①","旗山教学楼电梯厅"],
                  description="旗山教学楼东门朝向敏学园②。由东门进入草坪中庭，左侧一层敞廊通向内凹的电梯厅和一排教室。",
                  reference="依据中庭截图方向和一层实拍，将电梯厅放在南翼靠东段。具体开间、尺度及遮挡处为估算，室内为外观示意。",
                  streetView={**cross.view((-1,-end-24,2.45),(0,-end+1,10.3),"查看旗山教学楼东门"),"daylight":True,"verticalFov":64},
                  courtyardView={**main.view((end-6,0,1.80),(-end+8,0,8.9),"进入敏学园①草坪中庭"),"daylight":True,"verticalFov":65},
                  reverseView={**main.view((-end+19,0,1.75),(end-4,0,9.8),"从草坪看西侧连廊"),"daylight":True,"verticalFov":62})
    gallery.build(main,node,record,-end+6.5,end,inner,outer,PITCH,attach,font)
    return cross.view((0,-end-5,2.0),(0,-end-40,10.2),"从教学楼东门看②号楼西面")


def west_facade(old, record, attach, viewpoint):
    main, end, outer = footprint_frame("T02","敏学园② · 西立面")
    f = photo.Frame(main.geo.name,main.center,main.angle-math.pi/2)
    west = -end
    cut = west+10.5
    normal = Vector((*main.axis,0))
    # Replace only the west-facing strip of the previously registered building.
    for obj in old.children_recursive:
        if obj.type != "MESH":
            continue
        mesh = bmesh.new()
        mesh.from_mesh(obj.data)
        transform = obj.matrix_world
        bmesh.ops.bisect_plane(mesh,geom=[*mesh.verts,*mesh.edges,*mesh.faces],
                               plane_co=transform.inverted()@main.pos(cut,0,0),
                               plane_no=transform.to_3x3().transposed()@normal,
                               clear_inner=True,dist=.0001)
        mesh.to_mesh(obj.data)
        mesh.free()
        obj.data.update()
    inner = outer*.48
    wide = outer-inner
    b = f.box
    top = 18.9
    for sign in (-1,1):
        x = sign*(inner+wide*.5)
        b(WALL,x,west+1.02,top/2,wide,2.04,top)
        b(WALL,x+sign*1.05,west+6.08,top*.5,wide-2.10,8.86,top)
        for z in (2.9,3.22,12.2,14.55,14.88):
            b(TRIM,x,west+1.05,z,wide+.21,2.40,.18)
        b(TRIM,x,west+5.0,top+.07,wide+.95,11.20,.35)
        for floor in range(5):
            z = floor*top/5+.21
            b(TRIM,sign*(inner+.92),west+5.63,z,2.48,9.73,.32)
            if floor:
                b(WALL,sign*inner,west+5.75,z+.48,.20,9.47,.83)
    # Four gallery openings, with narrower outer bays.
    edges = [-inner,-inner*.66,0,inner*.66,inner]
    for x in edges:
        b(WALL,x,west+3.8,7.55,.42,.47,15.1)
    for z in (4.35,7.80,11.25,14.70):
        b(TRIM,0,west+6.95,z,2*inner,6.72,.36)
        if z<14:
            b(WALL,0,west+3.72,z+.68,2*inner,.31,1.11)
    base_width = 2*inner+.85
    b("lab_trim",0,west+.75,2.55,base_width,5.65,5.1)
    b("entry_granite",0,west+.75,5.16,base_width+.65,6.20,.39)
    for k in range(4):
        x = (k-1.5)*base_width*.23
        window(f,x,west-2.16,2.45,1.85,3.00,-1)
        for i in range(7):
            b(FRAME,x+(i-3)*.245,west-2.29,2.45,.026,.043,3)
    for k in range(1,6):
        b("entry_joint",0,west-2.09,k*.88,base_width,.036,.025)
    for k,(frac,height) in enumerate(((-.81,6.8),(-.39,6.1),(.03,5.65),(.46,6.8),(.85,6.2))):
        pos = f.pos(frac*outer,west-3.95,0)
        photo.g.tree_geo(f.geo,pos.x,pos.y,height,2100+k)
    layout = photo.layout.LAYOUT
    road = next(r for r in layout["roads"] if r["id"]=="RD22")
    points = [layout["nodes"][road["from"]],*road["via"]]
    width = road["width"]*layout["metresPerPixel"]
    # Intersect each walk edge with the near kerb of the bent campus road.
    local = [photo.aerial.ground(p)-f.center for p in points]
    coords = [(p.dot(f.axis),p.dot(f.side)) for p in local]
    def kerb(x):
        for (u,v),(u2,v2) in zip(coords,coords[1:]):
            if min(u,u2)<=x<=max(u,u2):
                slope = (v2-v)/(u2-u)
                return v+slope*(x-u)+width*.5*math.hypot(1,slope)
        raise ValueError("Walk falls outside RD22")

    for sign in (-1,1):
        x = sign*(base_width/2+1.35)
        left,right = x-.92,x+.92
        f.face("lab_brick",(left,kerb(left),.14),(right,kerb(right),.14),
               (right,west+1.40,.14),(left,west+1.40,.14))
        b("aerial_plant",sign*(inner+wide*.65),west-1.25,.42,wide*.63,1.15,.79)
    for a,bp in zip(points[:2],points[1:3]):
        a,bp = photo.aerial.ground(a),photo.aerial.ground(bp)
        delta = bp-a
        marking = photo.Frame("两楼之间的道路标线",(a+bp)/2,math.atan2(delta.y,delta.x))
        marking.geo = f.geo
        for side in (-1,1):
            marking.box("campus_marking",0,side*(width/2-.19),.132,delta.length,.095,.013)
        for i in range(2,int(delta.length)-1,5):
            marking.box("lab_marking",i-delta.length/2,0,.132,2.35,.095,.013)
    attach(f,old)
    # Aim the view from the confirmed entrance directly at the photographed façade.
    viewpoint["target"] = f.view((0,0,0),(-.65,west+2,8.15),"")["target"]
    record.update(aliases=["敏学园②"],evidence="西面实拍与校园平面参照",
                  description="西面隔路正对旗山教学楼东门，两侧是白色实墙与宽平檐，中部为内退的敞廊，底层向路面凸出。",
                  reference="西立面按实拍重建，拍摄方向由现场确认。其余立面沿用航拍推定。",
                  streetView={**viewpoint,"daylight":True,"verticalFov":75})
