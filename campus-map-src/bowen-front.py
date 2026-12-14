"""Photo-derived front of Bowen Library. Local +y points towards the roundabout."""
from importlib import import_module
import math
from mathutils import Vector

q = import_module("refine-qingyun")
stone = "bowen_porch"
joint = "bowen_seam"
metal = "bowen_iron"


def stair(f):
    b=f.box
    b("entry_granite",0,1.04,1.91,13.42,10.30,3.82)
    b("bowen_pavers",0,14.2,.072,42,17.56,.354)
    for x in range(-20,21):
        b("aerial_joint",x,14.23,.252,.014,17.49,.008)
    for i in range(25):
        b("aerial_joint",0,5.57+i*.719,.252,41.99,.015,.008)
    for y in (16.43,21.8):
        b("entry_joint",0,y,.257,41.98,.18,.012)
    # Bottom riser sits above the paving. The two solid balustrades follow the rake.
    steps, run = 30, 9.60
    for j in range(steps):
        y=6.19+run*(j+.5)/steps
        top=.255+(3.82-.255)*(steps-j)/steps
        b("photo_inset",0,y,top/2,13.39,.323,top)
        b("photo_paver_joint",0,y+.162,top-.026,13.38,.016,.026)
        for x in (-4.48,-2.24,0,2.24,4.48):
            b("bowen_seam",x,y,top+.003,.015,.32,.006)
    for s in (-1,1):
        x=7.015*s
        pts=[f.pos(x+dx,y,z) for level in (0,1) for y,top in ((6.11,4.89),(15.89,1.20))
             for dx in (-.341,.341) for z in (.18 if level==0 else top,)]
        f.geo.add(stone,pts,[(0,2,3,1),(4,5,7,6),(0,1,5,4),(1,3,7,5),(3,2,6,7),(2,0,4,6)])
        for k in range(13):
            a=k/13
            y=6.11+a*9.78
            h=4.89-3.69*a
            f.line(joint,(x-.34,y,h),(x+.34,y,h),.011)
            f.line(joint,(x-s*.345,y,.25),(x-s*.345,y,h),.009)
        b(stone,10.92*s,2.76,3.46,8.39,7.27,.72)
        b(stone,11.18*s,6.19,3.98,7.75,.52,1.83)
        for i in range(9):
            b(joint,s*(7.36+i*.95),6.46,3.99,.016,.02,1.8)
        for z in (3.68,4.29):
            b(joint,s*11.18,6.46,z,7.7,.02,.018)
        b(metal,s*9.79,1.59,1.59,6.15,.35,3.12)
        b("entry_awning",s*9.6,1.78,2.83,5.62,.34,.17)
        f.line(stone,(s*12.33,5.40,.24),(s*12.33,5.40,3.35),.49,20)
        # Two small portrait silhouettes on plinths either side of the doors.
        b("photo_flagstone",s*9.41,5.54,4.29,.66,.55,.92)
        q.oval(f,"photo_flagstone",s*9.41,5.54,4.93,.29,.17,.24,n=10)
        q.oval(f,"photo_flagstone",s*9.41,5.54,5.23,.158,.145,.207,n=10)


def pylons(f):
    b=f.box
    for s in (-1,1):
        # The glass is a trapezoid: the outer edge is sloped, the inner one nearly plumb.
        cx=s*17.73
        b(stone,cx,-4.95,8.08,10.88,14.32,16.16)
        for z in (14.98,16.21):
            b(stone,cx,-4.95,z,11.34,14.8,.237)
            b(joint,cx,-4.95,z-.143,11.06,14.61,.071)
        for row in range(1,28):
            b(joint,cx,2.217,.58*row,10.88,.021,.015)
        for col in range(1,13):
            b(joint,s*(12.29+col*.834),2.217,8.04,.013,.02,16.06)
        def pane(t,u,y):
            return (s*(16.87+(2.68-1.16*t)*u),y,.86+t*12.52)
        def panel(mat,t0,t1,u0,u1,y):
            pts=[pane(t0,u0,y),pane(t1,u0,y),pane(t1,u1,y),pane(t0,u1,y)]
            f.face(mat,*(pts if s>0 else reversed(pts)))
        panel(metal,0,1,0,1,2.244)
        for h in range(12):
            for i in range(3):
                mat="entry_glass_shade" if h<4 else "entry_glass" if h<8 else "pond_glass"
                if h==6 and i==1:
                    mat="lab_glass_3"
                panel(mat,(h+.027)/12,(h+.973)/12,(i+.033)/3,(i+.967)/3,2.262)
        for i in range(12):
            b("entry_awning",s*18.17,2.286,.94+i*.076,.775,.041,.033)
        b(metal,s*13.79,2.288,1.28,1.42,.081,2.47)
        b("aerial_trim",s*13.79,2.34,1.29,1.31,.058,2.35)
        b("bowen_blue_sign",s*13.51,2.384,2.01,.497,.052,.326)


def portico(f,hip):
    q.materials()
    stair(f)
    pylons(f)
    b=f.box
    for x in (-12.33,-6.12,-4.19,4.19,6.12,12.33):
        f.line(stone,(x,5.41,3.81),(x,5.41,11.32),.451,24)
        for z,r,h in ((3.83,.492,.18),(10.55,.5,.1),(11.09,.533,.144),(11.226,.586,.102)):
            f.line(stone,(x,5.41,z),(x,5.41,z+h),r,24)
        for i in range(11):
            z=4.15+i*.617
            f.line(joint,(x,5.41,z),(x,5.41,z+.014),.453,22)
    b(stone,0,-.92,12.55,24.8,3.84,2.31)
    for z in (11.51,11.91):
        b(stone,0,2.79,z,30.21,8.3,.42)
    for i in range(-15,16):
        b(joint,i,6.946,11.73,.013,.028,.78)
        b(joint,i,4.38,11.287,.019,5.1,.026)
    b(joint,0,6.951,11.7,30.22,.019,.044)
    for s in (-1,1):
        b(stone,2.11*s,2.37,10.79,.37,.36,.98)
    hip(f,0,4.14,12.13,30.46,5.75,1.67)
    b(stone,0,2.89,14.00,21.94,1.81,.81)
    b(joint,0,2.91,14.40,22.14,1.89,.09)
    for j in range(-10,11):
        b(joint,j,3.808,14.08,.018,.029,.63)


def side_lane(f):
    # Curving north access road, following the shoreline outside the vehicle canopy.
    path=[(-9,20.38),(-18,20.44),(-25,19.30),(-31,16.51),(-37,12.85),
          (-43,8.43),(-49,2.89),(-54,-4.51),(-58,-11.96),(-61,-21.52)]
    sections=[]
    for i,(x,y) in enumerate(path):
        d=(Vector(path[min(i+1,len(path)-1)])-Vector(path[max(0,i-1)])).normalized()
        sections.append((x,y,-d.y,d.x))
    def pt(i,s,z):
        x,y,u,v=sections[i]
        return (x+u*s,y+v*s,z)
    for i in range(len(path)-1):
        for a,b,z,mat in ((-4.32,4.32,.212,"aerial_trim"),(-4.04,4.04,.266,"bowen_road"),
                          (-3.79,-3.71,.275,"campus_marking"),(3.71,3.79,.275,"campus_marking")):
            f.face(mat,pt(i,a,z),pt(i+1,a,z),pt(i+1,b,z),pt(i,b,z))
        if i>0:
            f.line("campus_marking",pt(i,0,.276),
                   tuple(Vector(pt(i,0,.276)).lerp(Vector(pt(i+1,0,.276)),.33)),.043)
    for s in (-1,1):
        def arrow(x,y):
            return (-22.18+s*x,20.01+s*y-.17*s*x,.287)
        f.face("campus_marking",arrow(-1.73,1.76),arrow(.49,1.76),arrow(.49,2.06),arrow(-1.73,2.06))
        f.face("campus_marking",arrow(.49,1.33),arrow(1.61,1.91),arrow(.49,2.49))
    for i in range(2,10):
        for sign in (-1,1):
            x,y,_=pt(i,sign*(6.31+.59*math.cos(i)),0)
            if i>3 or sign==-1:
                f.box("grass_bank",x,y,.119,4.83,5.22,.203)
                q.tree(f,x,y,7.81+math.cos(i*1.87),4.66,i*147+sign,.17,stakes=True)
    for i in (2,5,8):
        x,y,_=pt(i,-4.32,0)
        q.night.lantern(f,x,y,7.05,solar=True,name="博文图书馆侧路 · 太阳能灯")
        for j in range(15):
            def arc(t):
                a=math.pi*t/15
                return x,y-.52*math.sin(a),6.10+.52*math.cos(a)
            f.line("white",arc(j),arc(j+1),.026)
        if i==2:
            for s in (-1,1):
                f.box("entry_awning",x+s*.28,y,.636,.52,.46,.87)
                f.box("entry_granite",x+s*.28,y+.24,.61,.439,.029,.59)
                f.box(metal,x+s*.28,y+.26,.99,.322,.031,.121)
    # Covered garage exit with a descending ramp and traffic bollards.
    b=f.box
    for x in (-27.51,-22.75):
        for i in range(5):
            b("entry_awning",x,10.63-3.14*i,1.71,.19,.24,3.02)
        b("entry_awning",x,4.35,3.17,.23,12.98,.287)
        b("entry_granite",x,4.35,.593,.21,12.81,.91)
        f.line("bowen_aluminum",(x,-2,1.12),(x,10.8,1.12),.045)
    b("entry_awning",-25.12,4.33,3.284,5.08,13.2,.136)
    b(metal,-25.12,-1.86,1.61,4.72,.23,3.16)
    f.face("bowen_road",(-27.38,10.83,.251),(-22.87,10.83,.251),
           (-22.87,-1.84,-1.96),(-27.38,-1.84,-1.96))
    b("bowen_blue_sign",-27.43,10.83,1.84,1.22,.14,.77)
    b("entry_awning",-27.43,10.81,1.04,.062,.065,1.65)
    b("bowen_road",-25.13,13.71,.132,4.9,6.05,.214)
    b("bowen_iron",-25.14,5.48,.097,4.47,10.65,.068)
    for x in (-27.97,-22.29):
        b(q.PRIVET,x,4.32,.55,.62,13.04,.95)
    for j in range(7):
        x=-22.38+j*.88
        f.line("qingyun_vermilion",(x,9.96,.25),(x,9.96,1),.051)
        f.line("white",(x,9.96,.82),(x,9.96,.91),.055)
    for x,y in ((-31,10.42),(-36,5.6),(27,9),(34,3)):
        q.tree(f,x,y,8.75,4.69,int(abs(x)*53),.12,stakes=True)


def finish(f,node,record):
    kai,serif,sans=q.fonts()
    right=Vector((*-f.axis,0))
    def lettering(label,text,x,y,z,h,font,mat="qingyun_bronze"):
        q.photo.stamp(node,label,text,f.pos(x,y,z),h,right,q.UP,mat,font,.014)
    lettering("图书馆 · 门额英文","LIBRARY",0,2.745,7.93,.386,serif,"entry_sign_gold")
    lettering("博文图书馆 · 右塔竖排馆名","博\n文\n图\n书\n馆",-15.82,2.29,9.77,1.255,kai)
    q.photo.stamp(node,"博文图书馆 · 竖排英文","BOWEN LIBRARY",f.pos(-14.96,2.27,9.77),
                  .393,-q.UP,right,"qingyun_bronze",serif,.012)
    lettering("车库出口 · 蓝底指示牌","车库出口",-27.43,10.932,1.84,.252,sans,"white")
    record.update(description="正门的宽石阶通向六柱门廊，右塔有竖排金色馆名。沿灯栏走到环岛，可从三楼视角看桥和水中倒影。",
        reference="东侧入口和侧路按正面、斜侧和桥上实拍校对。匾额字形按近照轮廓描摹，尺寸与坡度为估算。",
        aliases=["圖書館","Bowen Library","车库出口"],
        streetView=q.view(f,(0,42,2.16),(0,3.21,6.59),"查看图书馆正门",58),
        courtyardView=q.view(f,(-1.23,24.95,2.52),(0,3.85,7.92),"近看石阶和六柱门廊",60),
        reverseView=q.view(f,(-12.73,28.15,2.17),(-24.9,6.54,5.85),"查看右侧馆名与林荫路",56))

