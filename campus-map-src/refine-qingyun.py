"""Qingyun Bridge and the two banks of Bowen Library's east approach.

Coordinates follow the aerial registration. The origin is the traffic island,
+x points to the big lawn and +y to the Minxue bank. Sizes are photo estimates.
"""
from importlib import import_module
import math
import random

import bpy
from mathutils import Vector

photo = import_module("refine-photo-details")
night = import_module("refine-night")
g, UP = photo.g, photo.UP
PI, TAU, cos, sin = math.pi, math.tau, math.cos, math.sin
GRANITE, PANEL = "qingyun_granite", "qingyun_infill"
HEDGE, PRIVET, WINE = "leaf_boxwood", "leaf_privet", "leaf_plum"
BAY_COUNT = 23


def materials():
    for name, color, rough, metal in (
        ("bowen_blue_sign","246398",.65,0),
        ("qingyun_vermilion","DA4139",.71,0), ("qingyun_silk","F26352",.59,0),
        ("qingyun_bronze","F4BB46",.33,.30), ("qingyun_rule","E6E2D9",.7,0),
        ("qingyun_tread","969597",.77,0), ("qingyun_gutter","434148",.75,0),
        ("bowen_porch","DCCFCA",.75,0), ("bowen_seam","AB9F9A",.83,0),
        ("bowen_handrail","674039",.47,0), ("bowen_iron","272C38",.47,.3),
        ("bowen_aluminum","C9CDD1",.37,.38), ("bowen_banner","913C74",.74,0),
        (HEDGE,"516F32",.93,0), (PRIVET,"334E2B",.93,0), (WINE,"573340",.91,0),
        ("leaf_camphor","355437",.9,0), ("leaf_laurel","49633A",.89,0),
        ("shore_life_ring","E76432",.7,0), ("shore_wood","B5844F",.87,0),
        ("pond_glass","618097",.22,.18), ("pond_shadow","253B4F",.32,.12),
    ):
        if name not in g.materials:
            g.material(name,color,rough,metal)
    for name, base, noise, seed in ((GRANITE,"ACAAAF",.09,47),(PANEL,"B9B7BB",.078,83)):
        if name not in g.materials:
            # Generated PNG pixels are stored as sRGB values by the glTF exporter.
            tint=tuple(int(base[k:k+2],16)/255 for k in (0,2,4))
            g.material(name,"FFFFFF",.69,uv_size=.64,image=g.grain_image(name,tint,noise,seed))


def fonts():
    return [bpy.data.fonts.load("C:/Windows/Fonts/"+name,check_existing=True)
            for name in ("STKAITI.TTF","times.ttf","simhei.ttf")]


def view(frame, start, end, label, fov=53):
    return {**frame.view(start,end,label),"daylight":True,"verticalFov":fov}


def ring(f, material, x, y, r0, r1, low, high, count=60):
    for i in range(count):
        a,b=TAU*i/count, TAU*(i+1)/count
        def point(r,t,z):
            return x+r*cos(t),y+r*sin(t),z
        f.face(material,point(r0,a,high),point(r1,a,high),point(r1,b,high),point(r0,b,high))
        for r,u,v in ((r1,a,b),(r0,b,a)):
            f.face(material,point(r,u,low),point(r,v,low),point(r,v,high),point(r,u,high))


def oval(f, material, x,y,z, a,b,c, seed=None, n=9):
    # Irregular outer branch tips on trees, regular latitudes on cut stone.
    rng=random.Random(seed)
    pts=[f.pos(x,y,z-c)]
    faces=[]
    for j,t in enumerate((-.70,-.2,.36,.78)):
        for i in range(n):
            th=TAU*i/n+.12*j
            reach=math.sqrt(1-t*t)*(rng.uniform(.83,1.11) if seed is not None else 1)
            pts.append(f.pos(x+a*reach*cos(th),y+b*reach*sin(th),z+c*t))
            u,v=1+j*n+i,1+j*n+(i+1)%n
            faces.append((0,v,u) if j==0 else (u-n,v-n,v,u))
            if j==3:
                faces.append((u,v,4*n+1))
    pts.append(f.pos(x,y,z+c))
    f.geo.add(material,pts,faces)


def tree(f,x,y,h,spread,seed,base=.14,stakes=False,dense=False):
    rng=random.Random(seed)
    fork=(x+.12,y,base+.36*h)
    f.geo.tube("trunk",f.pos(x,y,base-.1),f.pos(*fork),h*.033,.68,9)
    if stakes:
        for i in range(3):
            a=i*TAU/3
            f.line("photo_stake",(x+.84*cos(a),y+.84*sin(a),base),(x+.08,y,base+1.85),.037)
    count=24 if dense else 9
    for i in range(count):
        a=i*2.39996
        r=spread*rng.uniform(.28,.81)
        u,v=r*cos(a),r*sin(a)
        w=base+h*(.99-.30*r/spread+rng.uniform(-.10,.07))
        mid=(x+.48*u,y+.48*v,base+h*.56)
        f.geo.tube("trunk",f.pos(*fork),f.pos(*mid),.014*h,.64,7)
        f.geo.tube("trunk",f.pos(*mid),f.pos(x+u,y+v,w),.009*h,.26,6)
        for k in range(5 if dense else 2):
            rad=spread*rng.uniform(.285,.481)
            shade=("leaf_camphor","leaf_laurel","leaf_3","leaf_0","leaf_5")[(i+k)%5]
            oval(f,shade,x+u+rad*.57*cos(k*2.1),y+v+rad*.57*sin(k*2.1),
                 w+(k-1)*.043*h,rad,rad*.93,h*rng.uniform(.10,.173),i*77+seed+k)
            if dense:
                oval(f,shade,x+u+rad*.92*cos(k*1.32),y+v+rad*.92*sin(k*1.32),
                     w+(k-1)*.069*h,rad*.52,rad*.49,h*.115,i*11+seed+k)


def ribbon(f,material,x0,x1,y0,y1,z0,z1,thickness):
    verts=[f.pos(x,y,z-d) for d in (thickness,0)
           for x,y,z in ((x0,y0,z0),(x1,y0,z1),(x1,y1,z1),(x0,y1,z0))]
    f.geo.add(material,verts,[(0,3,2,1),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)])


def finial(f,x,y,z,side):
    b=f.box
    b(GRANITE,x,y,z+.64,.305,.33,1.18)
    b(PANEL,x,y,z+.14,.368,.38,.24)
    b(GRANITE,x,y,z+1.22,.33,.362,.088)
    for start,end,r in ((1.26,1.30,.157),(1.30,1.35,.133),(1.35,1.64,.146),(1.64,1.68,.153)):
        f.line(PANEL,(x,y,z+start),(x,y,z+end),r,12)
    # Two interlocking cloud scrolls carved into the inward face of the drum.
    for s in (-1,1):
        pts=[]
        for k in range(14):
            a=k*.40
            r=.012+.0055*k
            u=s*(.043+r*cos(a))
            pts.append((x+u,y-side*math.sqrt(.148**2-u*u),z+1.495+s*(.039+r*sin(a))))
        for p,q in zip(pts,pts[1:]):
            f.line("entry_joint",p,q,.009,4)
    f.line("bowen_aluminum",(x,y,z+1.66),(x,y,z+2.74),.019,7)
    # Folded vertical pennants. A shared breeze, with a different phase at each post.
    def cloth(i,k):
        s,t=i/5,k/6
        phase=6.2*s+3*t+x*1.8
        d=s*(.10+.45*t+.06*sin(phase))
        return (x-d,y+side*s*(.05+.09*sin(phase)+.2*t),z+2.70-.91*t-.16*s+.048*s*cos(phase))
    pts=[f.pos(*cloth(i,k)) for k in range(7) for i in range(6)]
    for i in range(5):
        faces=[]
        for k in range(6):
            p=k*6+i
            faces.append((p,p+1,p+7,p+6))
        f.geo.add("qingyun_vermilion" if i!=3 else "qingyun_silk",pts,faces)


def stone_panel(f,side,x0,x1,h0,h1,half_width=8.83):
    y=side*half_width
    def point(t,d):
        return x0+(x1-x0)*t,y-side*.093,h0+(h1-h0)*t+d
    for width,top,thick in ((.38,.24,.24),(.17,.87,.657),(.217,1.166,.157)):
        ribbon(f,GRANITE if width!=.17 else PANEL,x0,x1,y-width/2,y+width/2,h0+top,h1+top,thick)
    for t in (.12,.88):
        x,_,z=point(t,.932)
        f.box(GRANITE,x,y,z,.31,.17,.163)
    path=[(.105,.41),(.135,.33),(.865,.33),(.895,.41),(.895,.72),
          (.865,.794),(.135,.794),(.105,.72),(.105,.41)]
    for a,b in zip(path,path[1:]):
        f.line("qingyun_rule",point(*a),point(*b),.006,4)


def bridge(origin,angle,end,records):
    f=photo.Frame("青云桥 · 石栏、双向桥面与中央花带",origin,angle)
    kai,serif,_=fonts()
    start=10.0
    length=end-start
    step=length/BAY_COUNT
    def height(x):
        t=max(0,min(1,(x-start)/length))
        return .27+.96*sin(PI*t)**2
    for j in range(BAY_COUNT):
        x0,x1=start+j*step,start+(j+1)*step
        h0,h1=height(x0),height(x1)
        ribbon(f,"bowen_road",x0,x1,-8.98,8.98,h0,h1,.61)
        for s in (-1,1):
            def strip(material,a,b,offset,depth):
                ribbon(f,material,x0,x1,*sorted((s*a,s*b)),h0+offset,h1+offset,depth)
            strip("campus_marking",6.04,6.15,.016,.012)
            strip("campus_marking",1.48,1.56,.016,.012)
            strip("qingyun_gutter",6.27,8.86,.118,.126)
            for row in range(4):
                for col in range(4):
                    u0=x0+step*col/4+.006
                    u1=x0+step*(col+1)/4-.006
                    ya,yb=sorted((s*(6.48+.544*row),s*(7.01+.544*row)))
                    za=h0+(h1-h0)*(u0-x0)/step+.141
                    zb=h0+(h1-h0)*(u1-x0)/step+.141
                    f.face("qingyun_tread",(u0,ya,za),(u1,ya,zb),(u1,yb,zb),(u0,yb,za))
            stone_panel(f,s,x0,x1,h0+.14,h1+.14)
            finial(f,x0,s*8.83,h0+.14,s)
            if j==BAY_COUNT-1:
                finial(f,x1,s*8.83,h1+.14,s)
        if 1<=j<BAY_COUNT-1:
            ribbon(f,PANEL,x0,x1,-1.29,1.29,h0+.45,h1+.45,.48)
            ribbon(f,"qingyun_gutter",x0,x1,-1.31,1.31,h0+.49,h1+.49,.058)
            ribbon(f,WINE,x0,x1,-1.16,1.16,h0+1.02,h1+1.02,.56)
            if j%2==0:
                oval(f,PRIVET,x0,0,h0+1.23,.80,.76,.64,73+j,12)
        if j in (3,10,17):
            for y in (-5.4,5.4):
                f.line("bridge_stone",(x0,y,-1.45),(x0,y,h0-.48),.78,12)
    # Seam between the road and the paved, crosswise lane at the lawn.
    f.box("bowen_road",end+4.37,0,.196,8.75,21.8,.092)
    for i in range(8):
        f.box("campus_marking",end+.82,(i-3.5)*1.41,.249,1.36,.71,.014)
    node=f.geo.make()
    node["campusId"]="B03"
    node["桥名出处"]="桥中段内侧石栏金字。桥面宽度、坡度与旗杆间距按照片推算。"
    mid=(start+end)/2
    for s in (-1,1):
        right=Vector((*s*f.axis,0))
        point=f.pos(mid,s*8.72,height(mid-step*.5)+.14)
        photo.stamp(node,"青云桥 · 金字桥名","青 云 桥",point+UP*.596,.339,
                    right,UP,"qingyun_bronze",kai,.009)
        photo.stamp(node,"青云桥 · 英文桥名","Qingyun Bridge",point+UP*.39,.079,
                    right,UP,"qingyun_bronze",serif,.004)
    records["B03"]=dict(id="B03",name="青云桥",kind="landmark",aliases=["Qingyun Bridge","青云桥桥面"],
        evidence="实拍与航拍参照",description="从博文图书馆前的环岛过桥，可到东侧滨水广场。两侧石栏刻有金色桥名，桥面中央是一条红叶绿篱。",
        reference="桥名按石栏近照辨认。桥宽、起拱、栏板数量和红旗间距按照片估算。",
        streetView=view(f,(mid+2.62,-7.19,height(mid)+1.69),(mid-15,-14.25,height(mid)+.25),"沿桥望向图书馆",61),
        courtyardView=view(f,(mid+.66,-6.28,height(mid)+1.68),(mid-.25,-9.5,height(mid)+1.34),"看桥名与对岸子衿餐厅",60),
        reverseView=view(f,(mid-5,-6.97,height(mid)+1.72),(mid+18,6.36,2.96),"回望广场与敏学园",61))


def island(f):
    # Broad grey apron with a dropped edge at the foot of the bridge.
    f.line("bowen_pavers",(0,0,-.45),(0,0,.264),13.38,84)
    ring(f,"qingyun_gutter",0,0,4.53,4.90,.257,.273)
    ring(f,PANEL,0,0,4.40,4.55,.27,.421)
    f.line("grass_bank",(0,0,.26),(0,0,.41),4.4,64)
    ring(f,HEDGE,0,0,3.52,4.38,.41,1.03)
    ring(f,PRIVET,0,0,2.69,3.52,.41,1.27)
    ring(f,WINE,0,0,2.09,2.69,.41,1.35)
    tree(f,.02,.18,9.3,5.83,731,.41,dense=True)
    for i in range(6):
        a=TAU*i/6
        f.line("photo_stake",(1.84*cos(a),1.84*sin(a),.35),(.1,.18,3.38),.064)
        oval(f,HEDGE,1.93*cos(a),1.93*sin(a),1.18,.68,.71,.61,22+i)
    for s in (-1,1):
        x,y=3.68*s,-2.42
        f.line("bowen_iron",(x,y,.38),(x,y,2.19),.045,8)
        f.line("white",(x-.046,y,2.01),(x+.046,y,2.01),.506,36)
        f.line("bowen_blue_sign",(x,y,2.01),(x+s*.057,y,2.01),.486,36)
        def at(radius,a):
            return x+s*.064, y+s*radius*cos(a), 2.01+radius*sin(a)
        for j in range(3):
            a=j*TAU/3+.22
            for k in range(8):
                b=a+k*.135
                f.face("white",at(.261,b),at(.334,b),at(.334,b+.135),at(.261,b+.135))
            f.face("white",at(.16,a+.97),at(.428,a+.97),at(.29,a+1.52))
    for x,y in ((-6,11.79),(9.1,-9.16),(-11.25,-6.17)):
        night.lantern(f,x,y,6.32,name="图书馆东侧滨水路灯")
        for s in (-1,1):
            f.box("bowen_banner",x,y+s*.376,3.59,.038,.655,1.17)
            for k in range(3):
                f.box("white",x+.022,y+s*.376+.119*(k-1),3.59,.008,.032,.61-.11*k)


def approach(f):
    b=f.box
    b("bowen_pavers",-23.55,0,-.12,24.8,12.70,.751)
    for i in range(30):
        b("aerial_joint",-35.7+i*.81,0,.259,.017,12.62,.007)
    for s in (-1,1):
        for j in range(1,7):
            b("aerial_joint",-23.55,j*.94*s,.260,24.7,.017,.008)
        for off in (3.52,5.17):
            b("entry_joint",-23.55,s*off,.263,24.72,.146,.011)
        y=6.13*s
        for i in range(7):
            x=-35.25+i*3.88
            b("entry_granite",x,y,.818,.47,.47,1.15)
            b("bowen_iron",x,y,1.405,.485,.485,.060)
            b("night_lamp",x,y,1.583,.373,.373,.30)
            b("bowen_iron",x,y,1.759,.474,.474,.062)
            for t in (-1,1):
                for edge in (-1,1):
                    b("bowen_iron",x+.19*t,y+.19*edge,1.58,.029,.029,.328)
                    b("bowen_iron",x+.15*t,y+.192*edge,1.58,.092,.022,.023)
                    b("bowen_iron",x+.192*t,y+.15*edge,1.58,.022,.092,.023)
                b("bowen_iron",x+.111*t,y,1.58,.023,.398,.155)
                b("bowen_iron",x,y+.111*t,1.58,.398,.023,.155)
                for k in (-1,1):
                    b("bowen_iron",x+.197*t,y,1.58+k*.072,.016,.237,.025)
                    b("bowen_iron",x,y+.197*t,1.58+k*.072,.237,.016,.025)
            if i<6:
                b("bowen_handrail",x+1.94,y,1.218,3.88,.132,.105)
                for j in range(5):
                    f.line("bowen_aluminum",(x,y,.41+j*.153),(x+3.88,y,.41+j*.153),.021)
                for a in (1.29,2.58):
                    f.line("bowen_aluminum",(x+a,y,.30),(x+a,y,1.19),.042)
        b("aerial_trim",-23.7,y+.82*s,.40,20.3,1.49,.35)
        b(HEDGE,-23.7,y+.82*s,.669,20.26,1.44,.25)
        b(WINE,-23.7,y+.74*s,.82,20.24,.81,.24)
        for j in range(8):
            t=PI*(.29+j*.066)
            oval(f,"entry_granite",13.06*cos(t),s*13.06*sin(t),.526,.262,.262,.262,n=12)


def clear_old_stones(f):
    import bmesh
    # The previous shoreline crossed the newly reconstructed access lane.
    # Limit the edit to the old landscaping meshes, never the library or road.
    for group in ("滨水卵石边","图书馆至子衿餐厅 · 水道与植栽岸线"):
        for part in bpy.data.objects[group].children_recursive:
            if part.type!="MESH" or not part.data.materials[0].name.startswith(("rock_","leaf_","trunk")):
                continue
            mesh=bmesh.new()
            mesh.from_mesh(part.data)
            def old_landscape(v):
                p=(part.matrix_world@v.co).xy-f.center
                x,y=p.dot(f.axis),p.dot(f.side)
                if group=="滨水卵石边":
                    return (-59<x<-25 and 5<y<38) or (-52<x<7 and -8.5<y<8.5)
                return -62<x<-40 and -10<y<22
            remove=[v for v in mesh.verts if old_landscape(v)]
            if remove:
                bmesh.ops.delete(mesh,geom=remove,context="VERTS")
                mesh.to_mesh(part.data)
            mesh.free()


def river(f):
    # Join the blue strip under the north bank to the reflective canal surface.
    shore=bpy.data.objects.get("图书馆至子衿餐厅 · 水道与植栽岸线")
    water=next(o for o in shore.children_recursive
               if o.type=="MESH" and "water" in o.data.materials)
    bend=[photo.aerial.ground(q) for q in photo.aerial.REFERENCE["centralShoreline"]["bend"]]
    edge=[(-40,32),(-26,39)]
    east=[photo.aerial.ground(p) for p in ((1028,540.2),(1077.5,550.2),(1176.5,562.8),
          (1259.8,577.5),(1257.2,590),(1255,590.2),(1080,557.2))]
    points=[f.pos(x,y,.026).xy for x,y in edge]+east+bend[5:]
    mesh=water.data
    mesh.clear_geometry()
    mesh.from_pydata([water.matrix_world.inverted()@Vector((*v,.026)) for v in reversed(points)],[],
                     [tuple(range(len(points)))])
    mesh.update()
    # The old road map had a second, offset deck drawn over the same water.
    paths=bpy.data.objects.get("校区路网 · 高德底图和航拍对照")
    if paths:
        for part in list(paths.children_recursive):
            if part.type=="MESH" and "bridge_stone" in part.data.materials:
                import bmesh
                bm=bmesh.new()
                bm.from_mesh(part.data)
                def over_crossing(v):
                    p=(part.matrix_world@v.co).xy-f.center
                    return -35<p.dot(f.axis)<22 and -3<p.dot(f.side)<14
                bmesh.ops.delete(bm,geom=[v for v in bm.verts if over_crossing(v)],context="VERTS")
                bm.to_mesh(part.data)
                bm.free()
    # The timber landing opposite the bridge, with grass steps behind it.
    b=f.box
    b("shore_wood",24,-43.28,.266,12.5,2.52,.255)
    for j in range(32):
        b("photo_bronze_band",17.85+j*.394,-43.28,.399,.017,2.5,.01)
        b("shore_wood",17.85+j*.394,-42.10,.822,.063,.072,.89)
    for i in range(6):
        x=17.85+i*2.443
        b("shore_wood",x,-42.10,.423,.148,.16,1.93)
        b("shore_wood",x,-42.10,1.395,.207,.207,.07)
    for h in (.594,1.228):
        b("shore_wood",24,-42.10,h,12.47,.116,.108)
    for j in range(3):
        b("aerial_trim",22,-47.2-2.48*j,.113+j*.101,28-4*j,.41,.31+j*.21)
        b("grass_bank",22,-48.54-2.48*j,.114+j*.101,28-4*j,2.31,.308+j*.21)
    # Low paved crescent next to the bridge abutment, between planted tiers and water.
    def curve(t,d,z):
        return 2.55+(10.35+d)*cos(t),1.85+(9.92+d)*sin(t),z
    for j in range(42):
        a=.49+j*.044
        c=a+.044
        for u,v,z,mat in ((-.45,.62,1.19,WINE),(.62,.81,.86,"entry_granite"),
                          (.81,3.94,.188,"qingyun_tread"),(3.94,4.65,.148,"grass_bank")):
            f.face(mat,curve(a,u,z),curve(a,v,z),curve(c,v,z),curve(c,u,z))
            f.face(mat,curve(a,v,-.14),curve(c,v,-.14),curve(c,v,z),curve(a,v,z))
        if j%2==0:
            f.line("entry_joint",curve(a,.84,.195),curve(a,3.93,.195),.012,4)
        if j%9==2:
            oval(f,"stone_dark",*curve(a,3.40,.292),.48,.29,.28,33+j)
    for a in (.84,1.29,1.84):
        x,y,_=curve(a,-.26,0)
        f.line("trunk",(x,y,.44),(x,y,2.1),.083)
        for i in range(2):
            oval(f,HEDGE,x,y,1.52+i*.6,.83-.23*i,.87-.25*i,.44,18+i)
    # Saplings, stones and a life buoy at the filmed waterline.
    for j in range(21):
        x=-4+j*4.79
        y=45.10-.046*x if x<59 else 42.39+.018*(x-59)
        if j%3!=0:
            oval(f,"stone_dark",x,y-.27,.14,.83,.58,.40,77+j)
        if j%2==1:
            tree(f,x,y+3.57,4.75+sin(j*.71),1.71+.4*cos(j),618+j,stakes=True)
        tree(f,x+1.6,y+7.79,6.13+cos(j*.66),2.18+.48*sin(j),927+j,stakes=True)
        if 9<=j<=18:
            b(PRIVET,x,y+1.26,.37,4.86,1.87,.66)
    for x,y in ((15.8,57.9),(112.1,68.5),(119,66.2)):
        g.palm_geo(f.geo,*f.pos(x,y,0).xy,9.33,int(310+x))
    x,y=42.12,43.04
    f.line("aerial_metal",(x,y,.06),(x,y,1.02),.047)
    for i in range(24):
        def point(k):
            return x+.304*cos(TAU*k/24),y-.117,.71+.304*sin(TAU*k/24)
        f.line("white" if i%6==0 else "shore_life_ring",point(i),point(i+1),.076,7)


def south_front(obj):
    # Use the actual southernmost long ledge after the two plan transformations.
    mesh=next(m for m in obj.children_recursive if m.type=="MESH" and "lab_base" in m.data.materials)
    verts=[(mesh.matrix_world@v.co) for v in mesh.data.vertices]
    ledges=[]
    for k in range(0,len(verts),8):
        a,b,c,d=verts[k:k+4]
        if (a-b).length>50 and 2.95<a.z<3.70:
            ledges.append((a,b,c,d))
    assert len(ledges)==6
    a,b,c,d=min(ledges,key=lambda pts:sum(p.y for p in pts))
    if a.x>b.x:
        a,b=b,a
    axis=(b-a).xy.normalized()
    side=Vector((-axis.y,axis.x))
    center=(a+b).xy*.5
    center+=side*min((v.xy-center).dot(side) for v in (c,d,a,b))
    return photo.Frame("敏学园 · 临水立面",center,math.atan2(axis.y,axis.x)), (a-b).length


def east_wing(f,width,parent):
    # The bay beside the gold tower plaque has a deep white screen and
    # continuous floor bands. Leave the existing rooms behind the screen.
    f.geo.name="敏学园⑤ · 临水白色窗间墙与蓝瓦挑檐"
    b=f.box
    x0,x1=-width/2+.36,width/2-.29
    mid=(x0+x1)*.5
    for z in (3.69,11.26,15.02,18.77):
        b("lab_trim",mid,-.41,z,x1-x0+.47,1.77,.24)
    b("lab_trim",mid,-.58,18.96,x1-x0+.44,1.81,.19)
    f.face("entry_tile_roof",(x0,-1.46,19.03),(x1,-1.46,19.03),
           (x1-3.6,2.51,21.18),(x0+3.6,2.51,21.18))
    b("lab_trim",mid,2.55,21.23,x1-x0-7.06,.51,.26)
    pitch=(x1-x0)/12
    for j in range(12):
        x=x0+j*pitch
        b("aerial_wall",x,-.32,9.42,.86,1.33,18.78)
        b("lab_shadow",x+pitch*.5,-.044,9.32,pitch-.70,.107,18.42)
        for row in range(5):
            z=row*3.76+1.88
            for k in range(5):
                u=x+pitch*(.187+.156*k)
                b("lab_glass_2" if (k+j+row)%4 else "lab_glass_0",u,-.129,z,pitch*.15,.062,2.77)
            b("lab_metal",x+.5*pitch,-.181,z+.62,pitch*.8,.04,.067)
        for u in (.33,.67):
            b("aerial_wall",x+pitch*u,-.52,9.38,.67,1.01,11.12)
    night.attach(f.geo,parent)


def waterside_labs(nodes,records,shore):
    frame,width=south_front(nodes["T04"])
    frame.geo.name="敏学园④ · 南翼蓝玻璃长窗和屋檐"
    b=frame.box
    left=-width/2
    right=width/2
    wall="aerial_wall"
    b(wall,0,.031,9.38,width,.24,18.76)
    b("lab_base",0,-.081,1.60,width,.12,3.2)
    # The photographed elevation shows thirteen long lights, with two rows
    # of shorter classroom windows above them and a stairwell at the east end.
    for z,h in ((.51,.10),(3.02,.16),(3.36,.19),(12.48,.16),(15.39,.206),(18.65,.31)):
        b("lab_trim",0,-.168,z,width+.43,.36,h)
    for z in (1,1.51,2.02,2.53):
        b("entry_joint",0,-.15,z,width,.016,.014)
    for x in (left+2.69,right-9.54):
        b(wall,x,-.12,10.96,5.34,.185,15.22)
        for z in (12.48,15.39):
            b("lab_trim",x,-.29,z,5.62,.34,.17)
    def window(x,z1,z2,w,rows,k,kind=""):
        height=z2-z1
        cy=-.254
        b("lab_metal",x,cy,(z1+z2)/2,w+.081,.086,height+.08)
        for row in range(rows):
            for i in range(2):
                xx=x+w*(i-.5)*.5
                z=z1+(row+.5)*height/rows
                if kind=="high":
                    mat=("pond_shadow","lab_glass_2","lab_glass_1","pond_shadow")[(k+row//2)%4]
                elif kind=="base":
                    mat="pond_shadow"
                else:
                    mat="pond_shadow" if z<5.45 else "pond_glass" if z>8.35 else "lab_glass_0"
                b(mat,xx,cy-.056,z,w*.5-.038,.048,height/rows-.033)
                if kind=="" and (k,row,i) in ((0,10,1),(6,2,0),(11,9,0),(12,3,1),(13,4,0)):
                    b("lab_glass_3",xx,cy-.13,z,w*.5-.049,.14,height/rows-.074)
        if kind=="base":
            for j in range(10):
                b("lab_metal",x+w*(j-4.5)/11,cy-.108,(z1+z2)/2,.021,.05,height)
        if kind=="high":
            for j in range(4):
                b("lab_metal",x,cy-.106,z1+.13+j*.112,w,.039,.025)
    step=(width-12.32)/13
    for k in range(13):
        x=left+(k+.5)*step
        w=step*.455
        window(x,.64,2.73,w,2,k,"base")
        window(x,3.57,12.34,w,12,k)
        for z in (12.69,15.76):
            window(x,z,z+2.36,w,3,k,"high")
    window(right-9.5,3.57,17.71,1.89,18,13)
    for i in range(5):
        window(right-4.72,.89+i*3.77,3.24+i*3.77,1.55,3,i,"high")
    b(wall,right-3.24,.05,19.79,7.44,.31,2.21)
    b("lab_trim",right-3.24,-.09,20.93,7.81,.57,.24)
    b("lab_trim",-3.30,-.22,18.92,width-5.71,1.24,.29)
    # Project a blue tiled hip beyond the old shallow roof so it is visible from the water.
    x0,x1=left-.48,right-6.75
    f=frame
    f.face("entry_tile_roof",(x0,-.84,19.074),(x1,-.84,19.074),
           (x1-4.1,2.63,21.17),(x0+4.1,2.63,21.17))
    for s,x in ((1,x0),(-1,x1)):
        f.face("entry_tile_roof",(x,-.84,19.074),(x+s*4.1,2.63,21.17),(x,5.94,19.074))
    b("lab_trim",(x0+x1)/2,2.63,21.19,x1-x0-8.07,.4,.268)
    b("lab_trim",(x0+x1)/2,-.83,18.949,x1-x0,.24,.256)
    night.attach(frame.geo,nodes["T04"])
    records["T04"].update(aliases=["敏学园④","敏学园4号楼","敏学园四号楼"],evidence="实拍与航拍参照",
        description="南翼面向水道。底层窗上是十三列通高玻璃，最上方两排为独立窗。沿岸向东能看到敏学园⑤的楼号和屋顶。",
        reference="由桥上前后向照片、对岸楼号和航拍位置判断为敏学园④南翼，开间和层高按图估算。",
        courtyardView=view(shore,(25,9.64,3.04),(40.3,69.6,4.13),"隔水看敏学园④",62),
        reverseView=view(shore,(17.3,9.52,2.91),(75.3,63.5,3.74),"沿岸望向敏学园⑤",51))
    # Locate the real western face of the southern stair tower on number five.
    fifth,total=south_front(nodes["T11"])
    east_wing(fifth,total,nodes["T11"])
    walls=next(m for m in nodes["T11"].children_recursive if m.type=="MESH" and "lab_tile" in m.data.materials)
    caps=[(walls.matrix_world@v.co).xy for v in walls.data.vertices if abs(v.co.z-21.3)<.02]
    caps=sorted(caps,key=lambda p:(p-fifth.center).dot(fifth.side))[:4]
    assert len(caps)==4
    edge=sorted(caps,key=lambda p:(p-fifth.center).dot(fifth.axis))[:2]
    at=(edge[0]+edge[1])*.5-fifth.axis*.044
    kai,serif,sans=fonts()
    sign=photo.Frame("敏学园⑤ · 临水端楼号",at,fifth.angle)
    node=night.attach(sign.geo,nodes["T11"])
    right=Vector((*-fifth.side,0))
    photo.stamp(node,"敏学园⑤ · 金字","敏\n学\n园",sign.pos(0,0,16.28),1.32,
                right,UP,"qingyun_bronze",kai,.019)
    photo.stamp(node,"敏学园⑤ · 楼号","⑤",sign.pos(0,0,13.48),1.38,
                right,UP,"qingyun_bronze",sans,.016)
    photo.stamp(node,"敏学园⑤ · 英文","MINXUE BUILDING",sign.pos(0,1.02,16.25),.285,
                -UP,right,"qingyun_bronze",serif,.008)
    records["T11"]["aliases"]=["敏学园5号楼","敏学园五号楼"]
    records["T11"]["reverseView"]=view(shore,(98,66.2,6.7),(127.5,83,12.4),"看临水端的金色楼号",45)


def waterfront(f, corners, nodes, records):
    materials()
    end=((corners[0]+corners[3])*.5-f.center).dot(f.axis)
    bridge(f.center,f.angle,end,records)
    clear_old_stones(f)
    island(f)
    approach(f)
    bank=photo.Frame("图书馆两岸 · 亲水平台、岸石与支撑树阵",f.center,f.angle)
    river(bank)
    waterside_labs(nodes,records,f)
    bank.geo.make()
    records["L06"].update(aliases=["图书馆前环岛","环岛","东侧滨水广场"],evidence="航拍与实拍参照",
        description="环岛中央是两圈修剪过的绿篱和一棵大树。沿石灯栏杆走向图书馆，另一侧通往跨水车道与草坪。",
        streetView=view(f,(12.76,6.73,2.13),(-26.8,-3.74,5.45),"从环岛望向图书馆",53),
        courtyardView=view(f,(19.5,9.36,3.20),(-4.4,31.5,3.52),"查看弧形亲水平台",61))

