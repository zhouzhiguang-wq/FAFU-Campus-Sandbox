"""Incremental photo survey, 16 December. Apply to the Hongyi / Lingyun scene."""
from importlib import import_module
from pathlib import Path
from math import atan2, sin, cos, pi, tau, radians
import hashlib
import sys
import json
import random

import bpy
from mathutils import Vector

HERE = Path(__file__).resolve().parent
sys.path.insert(0,str(HERE))
h=import_module("hongyi-west")
photo,g,q=h.photo,h.g,h.q
foot=import_module("refine-minxue-one").footprint_frame
hip=import_module("refine-library-dorms").hip
view=h.view
M,S,W,D,G,B="entry_mosaic",h.STONE,h.TRIM,h.SHADE,h.GLASS,"survey_blue"
J,A,T,L="hy_reveal","hy_steel","survey_wood","entry_sign_gold"
F=photo.Frame
survey="十二月实拍 · "


def turn(f,x,y,a):
    r=F("",f.pos(x,y,0).xy,f.angle+a)
    r.geo=f.geo
    return r


def label(node,f,txt,x,y,z,size,mat=L,face=None):
    photo.stamp(node,"题字 · "+txt.replace("\n",""),txt,f.pos(x,y,z),size,
                f.axis.to_3d(),photo.UP,mat,face or font,min(.012,size*.044))


def sign(f,x,y,w,d,z):
    for i in range(5):
        f.box(S,x,y-.32*i,z-(i+.5)*.12,w,d+.01,.12)


def window(f,x,y,z,w,hgt,n=2,m=2,pane=G,bar=False):
    # y is the surface of the glazing, outward normal -Y.
    b=f.box
    b(D,x,y+.017,z,w+.11,.11,hgt+.12)
    b(pane,x,y-.042,z,w,.025,hgt)
    for k in range(1,n):
        b(D,x-w/2+k*w/n,y-.069,z,.053,.045,hgt)
    for k in range(1,m):
        b(D,x,y-.071,z-hgt/2+hgt*k/m,w,.042,.048)
    if bar:
        for k in range(11):
            b("hy_sill",x-w*.48+k*w*.096,y-.15,z,.022,.05,hgt+.06)
    b(J,x,y-.05,z-hgt/2-.08,w+.22,.24,.088)


def lantern(f,x,y,w,d,z):
    b=f.box
    for s in (-1,1):
        b(M,x+s*(w/2-.24),y,z+.49,.48,d,.98)
        b(M,x,y+s*(d/2-.24),z+.49,w-.96,.48,.98)
        for k in range(4):
            b(M,x+(k/3-.5)*(w-.76),y+s*(d/2-.37),z+1.85,.46,.52,1.86)
    for dz,off in ((1,.58),(2.79,1.57)):
        b(J,x,y,z+dz-.14,w+off,d+off,.14)
        b(W,x,y,z+dz,w+off+.14,d+off+.14,.19)


def portrait(root,r,sg):
    # The entrance frame is reconstructed from two original stair viewpoints.
    eye,aim=(r["streetView"][k] for k in ("position","target"))
    side=Vector((eye[0]-aim[0],aim[2]-eye[2])).normalized()
    axis=Vector((side.y,-side.x))
    center=Vector((eye[0],-eye[2]))-42*side+sg*9.38*axis+4.19*side
    jiang=sg==1
    name,latin=("江一真","Jiang Yizhen") if jiang else ("林景润","Lin Jingrun")
    f=F(survey+name,center,atan2(side.y,side.x)-pi/2-sg*pi/2)
    b=f.box
    b(S,0,0,4.495,.91,.72,1.35)
    b("qs_stone",0,0,3.858,.95,.76,.075)
    b(S,0,0,5.183,.884,.698,.031)
    bronze,patina,edge="survey_bronze","survey_patina","survey_polish"

    def sweep(mat,levels,n=28):
        verts=[]
        for z,w,d,y in levels:
            for j in range(n):
                a=tau*j/n
                verts.append(f.pos(w*sin(a),y-d*cos(a),5.2+z))
        faces=[tuple(reversed(range(n))),tuple(range(len(verts)-n,len(verts)))]
        for k in range(len(levels)-1):
            for j in range(n):
                a,c=k*n+j,k*n+(j+1)%n
                faces.append((a,c,c+n,a+n))
        f.geo.add(mat,verts,faces)

    def bead(mat,x,y,z,a,c,d):
        q.oval(f,mat,x,y,z+5.2,a,c,d,n=14)

    def line(mat,pts,rad=.006):
        for a,c in zip(pts,pts[1:]):
            f.line(mat,(*a[:2],a[2]+5.2),(*c[:2],c[2]+5.2),rad)

    sweep(bronze,[(0,.355,.18,0),(.114,.383,.221,0),(.211,.50,.233,0),
                  (.359,.423,.218,.007),(.423,.373,.193,.013),(.502,.134,.116,.021),
                  (.601,.112,.11,.025),(.69,.11,.118,.01)])
    sweep(edge,[(.478,.147,.135,.008),(.495,.148,.132,.01),(.563,.119,.114,.014)])
    line(patina,[(0,-.18,.005),(0,-.237,.21),(0,-.216,.36),(0,-.12,.49)])
    for s in (-1,1):
        line(edge,[(s*.305,-.134,.391),(s*.334,-.154,.25),(s*.342,-.133,.13)])
        if jiang:
            line(edge,[(s*.128,-.073,.496),(s*.079,-.168,.424),(0,-.134,.491)],.012)
            b(bronze,s*.211,-.199,5.458,.157,.023,.053)
            bead(edge,s*.211,-.217,.261,.011,.009,.011)
    for z,y in ((.219,-.238),(.359,-.215),(.454,-.162)):
        if jiang:
            bead(edge,0,y,z,.013,.01,.013)
        else:
            line(edge,[(-.059,y,z),(.059,y,z)],.009)
    w=.159 if jiang else .15
    sweep(bronze,[(.556,.048,.078,-.07),(.59,.091,.124,-.032),(.637,.128,.14,-.016),
                  (.702,w*.94,.156,-.007),(.759,w,.16,0),(.806,w*.98,.158,.011),
                  (.843,w,.172,.012),(.892,w,.163,.016),(.934,w*.91,.15,.019),
                  (.967,w*.69,.113,.013),(.993,.048,.061,.014),(.999,.001,.001,.015)])
    if not jiang:
        for s in (-1,1):
            bead(patina,.067*s,.01,.94,.105,.159,.071)
            for k in range(6):
                line(edge,[(0,-.079,.995-k*.006),(.098*s,-.123,.976-.009*k),(.15*s,-.062,.913-.008*k)],.004)
    else:
        bead(patina,0,.065,.889,.161,.131,.103)
    for s in (-1,1):
        bead(bronze,.155*s,.008,.737,.028,.032,.067)
        bead(patina,.17*s,-.012,.736,.011,.018,.039)
        bead(patina,.064*s,-.14,.787,.032,.011,.009)
        bead(bronze,.064*s,-.139,.798,.038,.012,.009)
        line(edge,[(.021*s,-.16,.809),(.064*s,-.158,.822),(.108*s,-.115,.812)],.008)
        # Round wire frames and a broader square pair.
        def lens(i):
            a=tau*i/24
            e=.47 if jiang else 1
            def v(t):return abs(t)**e*(1 if t>0 else -1)
            return (s*(.07+.055*v(cos(a))),-.18+.017*cos(a),.787+(.036 if jiang else .049)*v(sin(a)))
        line(patina,[lens(i) for i in range(25)],.0055)
        line(patina,[lens(0),(.149*s,-.096,.8),(.162*s,.009,.793)],.005)
        bead(bronze,.026*s,-.164,.712,.018,.02,.013)
        line(edge,[(.034*s,-.158,.706),(.066*s,-.146,.656),(.063*s,-.132,.623)],.004)
    line(patina,[(-.017,-.197,.795),(0,-.205,.804),(.017,-.197,.795)],.005)
    line(bronze,[(0,-.153,.808),(0,-.173,.752),(0,-.19,.721)],.018)
    bead(bronze,0,-.187,.717,.028,.026,.021)
    bead(edge,0,-.158,.647,.044,.009,.009)
    line(patina,[(-.05,-.152,.656),(0,-.168,.661),(.05,-.152,.656)],.0035)
    for i in range(5):
        x=(i-2)*.217
        f.geo.tube(T,f.pos(x,-.507,3.82),f.pos(x,-.507,4.015),.078,1.29,10)
        for k in range(10):
            a=k*2.4
            q.oval(f,"leaf_3" if k<5 else "survey_red",x+.079*sin(a),-.51+.093*cos(a),
                   4.01+k*.019,.064,.064,.058,i*31+k,n=6)
    node=h.finish(f,root)
    for obj in node.children:
        if obj.active_material.name in (bronze,edge,patina):
            for poly in obj.data.polygons:poly.use_smooth=True
    label(node,f,name,0,-.364,5.043,.108,"survey_ink",kai)
    label(node,f,latin,0,-.364,4.913,.058,"survey_ink")
    bkey="approachView" if jiang else "panoramaView"
    r[bkey]=view(f,(sg*.23,-3.39,5.245),(0,0,5.011),("南侧 · " if jiang else "北侧 · ")+name+"像",49)
    return name


def arcade(f,width,count,entries=(),upper=True):
    # Repeat the two-storey stone grid on every exposed edge of the L.
    b=f.box
    step=width/count
    for i in range(count):
        x=step*(i+.5)
        entry=i in entries
        for k in range(2):
            window(f,x,-.09,2.2+4.31*k,step-.69,3.86 if entry else 3.49,6,3)
        if entry:
            b(S,x,-.58,4.66,step,1.25,1.18)
            b(J,x,-.87,4.03,step,1.94,.14)
        else:
            for k in range(28):
                b(T,x+(k-13.5)*(step-.79)/27,-.38,4.49,.106,.43,1.81)
        if not upper:continue
        for s in (-1,1):
            u=x+s*step/4
            for j in range(2):
                window(f,u,-.06,10.93+3.58*j,step*.283,2.36,2,2)
            b(M,u-step/4,-.32,12.79,.45,.97,7.5)
            for k in range(12):
                b(T,u+(k-5.5)*(step/2-.44)/11,-.72,12.69,.087,.26,.92)
        window(f,x,-.063,17.98,step-.49,2.37,5,2)
        b(M,step*i,-.172,18.22,.48,.6,3.77)
    for i in range(count+1):
        b(S,i*step,-.34,4.44,.88,.9,8.88)
        for j in range(11):
            b(J,i*step,-.794,.76*j+.59,.88,.018,.018)
    for z in (.29,8.89,16.61,19.59):
        if z>9 and not upper:continue
        b(S,step*count/2,-.37,z,width+.87,1.42,.43)
        b(J,width/2,-.44,z+.23,width+.94,1.48,.062)


def wutong(r):
    f,p=import_module("university-town").frame(entry("P05"),"梧桐楼 · 第四食堂与人工智能学院")
    b=f.box
    north=turn(f,60,0,pi)
    tip=turn(f,0,-57,0)
    b(M,10.72,-28.5,9.94,21.44,57,19.88)
    b(M,40.72,-10.2,9.94,38.56,20.4,19.88)
    for x,y,w,d in ((10.72,-28.5,21.44,57),(40.72,-10.2,38.56,20.4)):
        for z,e,mat in ((19.93,2.34,J),(20.14,3.9,W),(20.33,4.04,D),(20.44,4.15,J)):
            b(mat,x,y,z,w+e,d+e,.18)
    arcade(north,60,8,(2,6,7))
    arcade(tip,21.44,3,(1,))
    arcade(turn(f,21.44,-20.4,0),38.56,5,(1,))
    arcade(turn(f,21.44,-57,pi/2),36.6,5,(3,))
    arcade(turn(f,0,0,-pi/2),57,8)
    arcade(turn(f,60,-20.4,pi/2),20.4,3)
    b(S,62,-10.2,4.45,4.01,20.42,8.9)
    arcade(turn(f,64,-20.4,pi/2),20.4,3,upper=False)
    for i in range(21):
        b(A,63.88,-i,9.36,.062,.067,1.05)
    b(A,63.88,-10.1,9.87,.083,20.45,.068)
    b(h.SLAB,30,3.59,.113,61,7.14,.22)
    b(h.SLAB,10.72,-58.4,.128,8.25,2.78,.246)
    tip.box(M,21.31,-.468,13.01,1.83,.862,7.13)
    labels=[]
    for a,x in ((north,18.75),(north,48.75),(tip,10.72)):
        a.box("survey_ink",x,-1.26,4.83,6.45,.159,1.36)
        a.line("survey_red",(x-2.71,-1.35,4.83),(x-2.71,-1.441,4.83),.63,24)
        a.line(W,(x-2.71,-1.445,4.83),(x-2.71,-1.46,4.83),.33,18)
        labels.extend([(a,"第 四 食 堂",x+.38,-1.37,4.99,.667,"white"),
                       (a,"FOURTH CANTEEN",x+.38,-1.37,4.48,.218,"white")])
    x=56.25
    north.box(W,x,-1.28,5.02,7.28,.22,1.71)
    labels.extend([(north,"人工智能学院",x,-1.413,5.18,.761,"survey_ink",kai),
                   (north,"College of Artificial Intelligence",x,-1.413,4.64,.25,D),
                   (tip,"梧\n桐\n楼",21.32,-.912,13.84,1.22,L,kai)])
    for i in range(3):
        for j in range(3):
            north.box("survey_brass",x+1.11+i*.956,-.33,1.48+j*.607,.921,.22,.56)
    # Concave colonnade, with a continuous outer fascia and an open slatted top.
    origin=(46.1,-44.77)
    def arc(a,radius):return (origin[0]+radius*cos(a),origin[1]+radius*sin(a))
    for i in range(41):
        a=pi/2+i*pi/80
        if i%8==0:
            b(S,*arc(a,14),4.4,.81,.81,8.8)
        if i==40:break
        t=turn(f,*arc(a+pi/160,14),a+pi/160)
        for x in (-1.69,1.69):t.box(S,x,0,8.72,.46,.68,.57)
        t.box(J,0,0,8.69,3.12,.18,.28)
    b(h.SLAB,38.7,-38,.1,34,35.3,.187)
    for i in range(8):
        b(J,38.7,-22.1-i*4.45,.197,33.99,.39,.008)
    for x,y in ((27,-46),(45,-40),(52,-26),(48,-50)):
        b("qs_turf",x,y,.204,5.82,6.48,.11)
        q.tree(f,x,y,7,1.77,int(x*39),base=.24,stakes=True)
    for i in range(5):
        q.tree(f,(12,25,33,48,57)[i],6.89,5.97,1.28,694+i,stakes=True)
    node=h.finish(f,None)
    node["campusId"]="P05"
    for args in labels:label(node,*args)
    r.update(aliases=entry("P05")["aliases"],description="梧桐楼北面并列第四食堂和人工智能学院入口。南侧有竖排金字，两翼之间是弧形花架和铺石庭院。",
        evidence="实拍与航拍参照",reference="按梧桐餐厅七张实拍补建门面、格栅和院内花架，开间及院落尺度为估算。",
        streetView=view(north,(61,-18.62,1.84),(44,0,8.12),"第四食堂与人工智能学院",58),
        reverseView=view(north,(51,-9.22,1.86),(55.4,0,3.55),"近看学院入口",49),
        courtyardView=view(f,(42,-47,1.78),(31,-26,7.74),"走进弧形花架庭院",56),
        approachView=view(tip,(14,-21,2.05),(11,0,8.9),"梧桐楼南面",59))


def heming(root,r):
    f,p=import_module("university-town").frame(entry(r["id"]),survey+r["id"]+"鹤鸣苑东门",6)
    w,d,wing=(p[1]-p[0]).length/2,(p[7]-p[0]).length/2,(p[2]-p[1]).length
    a=turn(f,w,0,pi/2)
    b=a.box
    for s in (-1,1):
        x=s*(d-wing/2)
        b(M,x,-.17,15,wing,.28,30)
        for k in range(10):
            z=k*3+1.57
            window(a,x-.26*s,-.346,z,2.69,1.53,4,1)
            window(a,x-4.56*s,-.346,z,1.15,1.74,2,1)
            b(G,x-2.31*s,-.34,z+.68,.74,.09,.47)
        for z in (6.3,24.41,30.12):
            b(W,x,-.413,z,wing+.36,.93,.24)
            b(J,x,-.59,z-.17,wing+.33,.67,.09)
    span=2*(d-wing)
    b(S,0,4.9,6.55,span,7.62,3.82)
    window(a,0,1.04,6.39,span-1.01,2.9,14,2)
    for k in range(57):
        b(T,(k-28)*.256,.78,6.39,.113,.41,2.88)
    for s in (-1,1):
        for x in (4.79,7.33,8.74):
            b(S,x*s,.34,4.26,.64,.88,8.52)
        b(G,7.44*s,2.6,2.29,6.45,.18,4.55)
    b(S,0,4.59,8.61,span+.91,10.7,.42)
    hip(a,0,4.59,8.82,span+1.2,10.86,1.7)
    b(h.SLAB,0,-1.91,.076,12,9,.127)
    for s in (-1,1):
        q.tree(a,11*s,-3,6,1.96,823+s,stakes=True)
    if r["id"]=="R02":
        b(G,0,1.36,2.25,9.81,.18,4.48)
        for i in range(8):b(D,i*1.24-4.34,1.2,2.28,.09,.19,4.51)
        for x in (-5.34,5.34):
            b(S,x,1.15,2.3,2.12,.74,4.54)
        b(h.SLAB,0,-4.5,.112,2*d,9.07,.155)
        for i in range(4):q.oval(a,"survey_rock",i*1.34-1.76,-6.43,.28,1.13,.71,.86-.14*i,193+i)
        for s in (-1,1):
            for k in range(10):
                z=1.77+3*k
                for i in range(9):
                    x=-w+10+i*6.31
                    f.box(W,x,d*s,z,.85,.49,.78)
                    f.line(J,(x,s*(d+.25),z),(x,s*(d+.29),z),.281,10)
        node=h.finish(f,root)
        label(node,a,"鹤\n鸣\n苑\n②",d-2.05,-.359,18.63,1.81,L,kai)
        r.update(aliases=entry("R02")["aliases"],evidence="实拍与航拍参照",
            description="东门上方有蓝瓦顶和木色格栅。两翼外廊通向西面，北塔外墙有竖排金色楼名。",
            reference="按东门和转角两张实拍校正，楼高及未拍到的翼楼细节为估算。",
            streetView=view(a,(.42,-18.33,1.89),(0,0,11.08),"鹤鸣苑②门厅与楼牌",79),
            reverseView=view(a,(-32.66,-13.51,2.01),(-21,16,12.1),"沿南翼看阳台与楼冠",62),
            courtyardView=view(a,(0,9,1.91),(0,48,9),"走进二号楼内院",62))
        return
    node=h.finish(f,root)
    label(node,a,"鹤\n鸣\n苑\n①",d-2.07,-.362,18.04,1.74,L,kai)
    r.update(aliases=entry("R01")["aliases"],description="从凌云桥西望，鹤鸣苑①两端的白色楼冠之间是蓝瓦门厅，北塔有金色楼名。",
        courtyardView=view(a,(0,9.31,1.79),(0,47,10),"走进内院",58),
        streetView=view(a,(2,-29.62,1.85),(1,0,11.4),"东门与蓝瓦门厅",61),
        reverseView=dict(view(a,(0,-40,2.97),(0,0,15.1),"从凌云桥看鹤鸣苑①",16),
                         position=[-51.98,3.41,65.84]),
        evidence="实拍与航拍参照",reference="从凌云桥拍摄的两张照片用于校对东门、楼牌与端墙。楼高、院深及拍摄焦距为估算。")


def teaching(key,r):
    two=key=="T02"
    f,e,d=foot(key,r["name"]+" · 外廊与中庭")
    b=f.box
    c=d-10.7
    pitch=3.57
    high=6*pitch
    ac=import_module("refine-minxue-one").condenser
    a=turn(f,-e,0,-pi/2)
    # Side wings. The upper open corridors have actual floors, rails and ceiling soffits.
    for s in (-1,1):
        u=turn(f,0,s*c,0 if s==1 else pi)
        box=u.box
        box(M,0,6.58,high/2,2*e,8.24,high)
        box(M,0,1.23,1.91,2*e,2.47,3.82)
        for j in range(11):
            x=(j-5)*2*e/11
            window(u,x,-.052,1.96,2.18,2.37,3,2,bar=True)
            for k in range(6):
                z=pitch*k
                box(G,x,10.74,z+1.92,3.63,.12,1.94)
                box(D,x,10.81,z+1.92,.09,.06,1.97)
                if not k:continue
                window(u,x+.88,2.393,z+1.94,2.21,1.67,3,2)
                box(T,x-1.53,2.407,z+1.35,1.25,.14,2.36)
                box(G,x-1.56,2.321,z+1.96,.74,.03,.6)
                box(A,x-1.09,2.293,z+1.19,.17,.08,.05)
                box(W,x,.98,z+3.38,1.41,.2,.08)
            if j%2:
                box(W,x-.54,-.162,high/2,.17,.28,high)
                for k in range(6):
                    ac(u,x,-.398,k*pitch+.964,-1,True)
                    if k in (1,3,4):ac(u,x-1.12,-.398,k*pitch+.964,-1,True)
        for k in range(1,7):
            z=pitch*k
            box(S,0,1.2,z,2*e,3,.32)
            box(M,0,.025,z+.59,2*e,.24,.986)
            box(W,0,.025,z+1.1,2*e,.35,.079)
            box(J,0,.025,z+1.185,2*e,.22,.084)
            box(A,0,2.24,z-.31,2*e,.081,.08)
        for j in range(12):
            box(M,(j/11-.5)*(2*e-.46),0,high/2,.46,.56,high)
        box(W,0,5.25,high+.4,2*e+1.59,12.23,.46)
        hip(u,0,5.25,high+.63,2*e+1.59,12.23,1.91)
        # Stair towers on the west end, with open caps over the stair head.
        x=s*(d-5.36)
        a.box(M,x,4.67,12.52,10.76,9.64,25.04)
        a.box(S,x,4.59,1.98,10.92,9.99,3.96)
        for k in range(7):
            for dx in (-3.31,3.31):
                window(a,x+dx,-.496,2.02+pitch*k,1.79,2.46,2,3,bar=k==0)
            box(G,(4.44-e)*s,10.819,2.02+pitch*k,2.14,.13,2.25)
        for z in (4.07,22.08,25.11):
            a.box(S,x,4.59,z,11.3,10.58,.34)
        lantern(a,x,4.59,10.76,9.64,25.16)
        if two:
            box(M,(e-3.45)*s,4.7,12.21,6.9,9.48,24.42)
            lantern(u,(e-3.45)*s,4.7,6.9,9.48,24.43)
        photo.fan_palm(a,x*.83,-6.19,8.76 if s==1 else 10.41,681+s)
    # Open cross gallery at the far end.
    far=turn(f,-e+10.36,0,pi/2) if two else turn(f,e-11.6,0,-pi/2)
    width=2*c
    for k in range(7):
        z=k*pitch
        far.box(S,0,1.88,z+.156,width,4.4,.311)
        if k:
            far.box(M,0,0,z+.733,width,.25,.891)
            far.box(J,0,-.03,z+1.194,width,.3,.087)
    for k in range(5):
        far.box(M,(k/4-.5)*width,0,high/2,.5,.62,high)
    if two:
        b("qs_turf",0,0,.095,2*e,width,.178)
        for j in range(58):
            x=-e+10.88+j*.92
            for i in (0,1):
                b(S,x+.13*i,6.49+2*sin(j*.126)+i*.99,.193,.56,.87,.055)
        for s in (-1,1):
            h.bench(f,e-10,6.4*s,5.34,True)
        b(M,-e+4.17,0,5.55,8.34,width,11.1)
        a.box(S,0,-.78,2.049,width,1.67,4.08)
        a.box(M,0,-.8,7.561,width,1.61,7.02)
        for k in range(3):
            for j in range(7):
                window(a,(j-3)*3.52,-1.735,k*pitch+2.02,2.01,2.25,2,2)
        a.box(S,0,2.97,11.286,width+1.14,12.44,.437)
        a.box(G,0,-1.93,2.4,8,.267,3.9)
        b(S,e-4.3,0,5.49,8.63,width,3.97)
        b(G,e-8.65,0,5.61,.18,width-.54,2.17)
        for i in range(9):
            b(M,e-8.77,(i-4)*3,5.56,.29,.37,2.57)
        for s in (-1,1):
            b(S,e-4.3,10.4*s,1.8,8.59,5.1,3.6)
        top=turn(f,e-4.3,0,pi/2)
        top.box(W,0,0,7.48,width+1,9.8,.31)
        hip(top,0,0,7.64,width+1,9.8,1.72)
        b(h.SLAB,e-4.3,0,.119,15.45,width,.218)
        b(J,e-4.3,0,9.336,4.41,width-.78,.19)
        for s in (-1,1):
            b(W,e-4.3+s*2.22,0,9.616,.21,width,.59)
            for j in range(44):
                b(A,e-4.3+s*2.22,(j/44-.5)*width,10.209,.048,.048,.67)
            b(A,e-4.3+s*2.22,0,10.54,.063,width,.058)
    else:
        b(M,e-4.88,0,high/2,9.78,width,high)
        for k in range(6):
            for j in range(7):
                window(far,(j-3)*3.89,1.747,2.02+k*pitch,2.19,1.93)
        b(S,1.78,0,3.68,2*e-18.2,width,7.36)
        b(h.SLAB,1.78,0,7.439,2*e-18.2,width,.156)
        for i in range(-6,7):b(J,1.78,i*2,7.527,2*e-18.2,.024,.02)
        a.box(M,0,3.83,3.72,width,10.39,7.44)
        for j in range(9):
            window(a,j*3.04-12.16,-1.431,5.91,1.71,2.09)
        a.box(G,0,-1.44,2.44,12,.24,3.75)
        a.box(W,0,4.14,7.631,width+.68,12.62,.39)
        hip(a,0,4.14,7.84,width+.77,12.63,2.06)
        for j in range(23):
            a.box(A,j*1.23-13.53,10.45,8.09,.06,.06,1.16)
        a.box(A,0,10.45,8.66,width,.08,.08)
    a.box(S,0,-3.74,4.56,17.34,5.07,.69)
    a.box(J,0,-3.74,4.16,17.36,5.09,.111)
    for s in (-1,1):
        for x in (4.44,6.84):
            a.line(S,(x*s,-5.33,.38),(x*s,-5.33,4.25),.51,18)
    a.box(h.SLAB,0,-3.97,.365,17.36,5.06,.729)
    sign(a,0,-6.63,17.36,.33,.73)
    node=h.finish(f,None)
    node["campusId"]=key
    label(node,a,"敏\n学\n园\n"+("②" if two else "③"),(d-5.36)*(-1 if two else 1),-.189,17.3,2.1,L,kai)
    r.update(aliases=entry(key)["aliases"],evidence="实拍与平面参照",
             reference="依据楼间对景、庭院及六楼实拍建模，开间、屋顶高度和未拍到的立面为估算。")
    if two:
        r.update(description="西门与旗山教学楼相对。两侧外廊围合草坪，沿踏石可走到蓝瓦东门。六楼向东可见敏学园③。",
            streetView=view(a,(-20.6,-20.04,2.04),(-6,0,9.92),"西门与敏学园②楼牌",70),
            courtyardView=view(f,(25.82,1,1.89),(-22,0,6.93),"从东门看草坪与外廊",64),
            approachView=view(f,(22.45,14.12,19.64),(-2,14.04,19.16),"走进二号楼六楼外廊",68),
            panoramaView=view(f,(26.27,11.77,19.68),(26.37,-8.7,9.39),"六楼俯看中庭和蓝瓦屋面",68),
            reverseView=view(f,(28.43,11.88,19.71),(60,1.23,12.87),"从二号楼六楼看三号楼",49))
    else:
        r.update(description="西侧蓝瓦门厅上方是开敞平台。南塔金色楼牌朝向敏学园②，三面外廊围合平台。",
            streetView=view(a,(-2.08,-19.87,2.03),(0,0,9.87),"从楼间路看三号楼西面",73),
            courtyardView=view(f,(-23,0,9.24),(19,0,13.67),"走上三号楼平台",68),
            panoramaView=view(a,(13,-46.13,26.5),(-1,1.5,11.68),"俯看三号楼西面",50))


def south(root,r):
    f,e,d=foot("T01",survey+"旗山教学楼南面")
    a=turn(f,0,-d,0)
    b=a.box
    b(S,0,-3.24,4.935,24.51,6.48,9.87)
    for z in (4.62,9.61,9.97):
        b(J,0,-3.36,z,24.89,6.74,.112)
        b(S,0,-3.39,z+.12,25.03,6.83,.151)
    for j in range(21):
        b(J,(j-10)*1.2,-6.502,4.85,.018,.026,9.56)
    for k in range(12):
        b(J,0,-6.511,.42+k*.79,24.51,.018,.018)
    for i in range(6):
        for j in range(2):
            window(a,(i-2.5)*4.06,-6.59,2.49+j*4.52,1.81,3.44,2,4,bar=j==0)
    b(M,0,-3.3,10.61,24.49,6.49,1.12)
    b(S,0,-3.29,11.24,24.98,6.94,.22)
    for s in (-1,1):
        x=19.52*s
        b(M,x,-1.47,13.46,11.06,2.94,18.52)
        for z in (4.16,19.11,19.61,22.75):
            b(S,x,-1.82,z,11.89,3.96,.3)
            b(J,x,-1.79,z-.19,11.89,3.86,.095)
        b(S,x+2.41*s,-1.47,2.06,6.31,2.94,4.12)
        b(S,x-5.1*s,-1.47,2.06,.86,2.94,4.12)
        b("zijin_lightglass",s*14.71,-3.84,5.86,5.27,4.27,.174)
        b("survey_brick",s*16.74,-12.81,.104,2.94,25.51,.142)
        for i in range(63):
            b(J,s*16.74,-.23-i*.4,.178,2.94,.026,.011)
        for k in range(5):
            q.oval(a,"leaf_3",s*(2+2.68*k),-8.23,.917,1.15,1.03,.87,673+k)
        q.tree(a,s*22.04,-12,11.39,4.851,172+s)
        a.line("survey_lamp",(s*18.8,-12,.15),(s*18.8,-12,5.24),.06)
        a.line(D,(s*18.8,-12,4.8),(s*17.66,-12,4.89),.058)
    for k in range(4):
        b(S,0,-.294,11.51+3.14*k,27.98,1.69,.31)
        b(M,0,-.441,12.19+3.14*k,27.98,1.36,1.07)
    b("survey_red",0,-1.49,16.36,26.33,.29,1.88)
    rng=random.Random(1325)
    def point(i,s):return (i, -13.8+1.72*sin(i*.24)+s*1.64,.133)
    for i in range(-15,15):
        a.face("survey_stream",point(i,-1),point(i+1,-1),point(i+1,1),point(i,1))
        for s in (-1,1):
            x,y,z=point(i,s)
            q.oval(a,rng.choice(["hy_sill",J,"photo_flagstone"]),x,y,z,.71,.65,
                   rng.uniform(.36,1.02),101+i)
    node=h.finish(f,root)
    label(node,a,"牢记嘱托  感恩奋进  立德树人  强农兴农",0,-1.65,16.37,1.151,"white")
    r["description"]+=" 南面两座塔楼之间是六开间石材立面，前方有浅溪与步道。"
    r["southView"]=view(a,(-1.61,-25.37,2.74),(0,-4.89,9.14),"从溪边看教学楼南面",64)


def rende(root,r):
    f=import_module("refine-wordmark").roof_frame(root,survey+"仁德楼西翼与后路")
    for o in root.children_recursive:
        if o.type=="MESH" and o.active_material.name=="sidewalk":
            for v in o.data.vertices:v.co.z*=.81
    # Clear only the displaced pebble clusters from the old shoreline.
    import bmesh
    for o in bpy.data.objects:
        if o.type!="MESH" or not o.name.startswith("滨水卵石边"):continue
        bm=bmesh.new()
        bm.from_mesh(o.data)
        def old_bank(v):
            p=(o.matrix_world@v.co).xy-f.center
            return -14<p.dot(f.axis)<49 and -39<p.dot(f.side)<-26
        debris={v for v in bm.verts if old_bank(v)}
        while True:
            whole=debris|{e.other_vert(v) for v in debris for e in v.link_edges}
            if whole==debris:break
            debris=whole
        if debris:
            bmesh.ops.delete(bm,geom=list(debris),context="VERTS")
            bm.to_mesh(o.data)
        bm.free()
    a=turn(f,-14.6,0,-pi/2)
    b=a.box
    b(S,0,-1.56,4.72,39.85,3.45,9.44)
    b(W,0,-1.81,9.51,40.68,4.41,.395)
    b(J,0,-1.77,9.22,40.61,4.33,.182)
    for i in range(11):
        x=(i-5)*3.53
        if i%3==1:
            for z in (2.45,6.68):window(a,x,-3.365,z,1.71,2.04,2,2,B)
        else:window(a,x,-3.365,4.61,2.33,7.83,3,6,B)
        b(J,x-1.77,-3.307,4.52,.023,.055,8.91)
    for j in range(12):
        b(J,0,-3.318,.29+.745*j,39.87,.048,.021)
    for face,width,base in ((a,40.64,9.69),(turn(f,0,-20.37,0),29.15,7.48)):
        box=face.box
        box(S,0,.16,(37.55+base)/2,width,.52,37.55-base)
        for x in (-width*.392,0,width*.392):
            window(face,x,-.196,(base+36.62)/2,6.52 if x==0 else 2.58,36.62-base,8 if x==0 else 3,20,B)
        for s in (-1,1):
            for j in range(9):
                for u in (4.54,6.38):
                    window(face,u*s,-.178,base+1.31+j*(36.6-base)/9,1.19,1.57,1,2,B)
            for u in (3.62,7.26):
                box(S,s*u,-.37,(37.29+base)/2,.412,.802,37.29-base)
        for z in (base,36.89,37.47):
            box(S,0,-.38,z,width+.41,1.61,.361)
            box(J,0,-.44,z-.24,width+.44,1.64,.12)
        for j in range(29):
            box(J,0,-.116,base+j*.918,width,.031,.024)
    f.box(S,0,-20.86,3.73,28.91,1.44,7.46)
    for s in (-1,1):
        window(f,11.37*s,-21.68,3.85,2.62,6.12,3,6,B)
    window(f,0,-21.71,3.76,6.43,6.45,7,4,B)
    f.box(S,0,-22.89,7.41,17.26,5.43,.435)
    for s in (-1,1):
        f.box(S,6.32*s,-24.4,3.89,1.13,1.04,7.1)
    rng=random.Random(18)
    for j in range(13):
        q.oval(f,"leaf_3",j*2.41-14.51,-26.93,.65,1.36,.7,.71,324+j)
    for j in range(19):
        x=rng.uniform(-8,44)
        y=rng.uniform(-55,-39)
        q.oval(f,"hy_sill",x,y,.18,1.07,.84,rng.uniform(.35,.98),731+j)
    # Use the surveyed road alignment rather than a second strip of asphalt.
    road=next(i for i in photo.layout.LAYOUT["roads"] if i["id"]=="RD122")
    pts=[photo.aerial.ground(p)-f.center for p in [photo.layout.LAYOUT["nodes"]["LibW"],*road["via"],photo.layout.LAYOUT["nodes"]["LS"]]]
    for i,(p,t) in enumerate(zip(pts,pts[1:])):
        if i<2:continue
        v=t-p
        a=turn(f,p.dot(f.axis),p.dot(f.side),atan2(v.y,v.x)-f.angle)
        for j in range(max(1,int(v.length/17))):
            x=(j+.32)*v.length/max(1,int(v.length/17))
            y=2.43 if i%2 else -2.43
            a.line(W,(x,y,.07),(x,y,5.32),.071)
            a.line(W,(x,y,5.32),(x,y*.54,5.88),.064)
            a.box(D,x,y*.51,5.88,.32,.71,.12)
            if j==0:
                for s in (-1,1):
                    a.box("hy_banner",x,y+s*.391,3.68,.055,.646,1.11)
                    a.box(W,x,y+s*.391,4.27,.081,.76,.069)
                q.tree(a,x+1.62,-y*2.57,7.75,2.47,145+i,stakes=True)
        x=v.length*.51
        a.box("qs_white",x,0,.13,2.48,.175,.01)
        a.face("qs_white",(x+1.2,-.44,.136),(x+2.27,0,.136),(x+1.2,.44,.136))
    h.finish(f,root)
    r.update(aliases=entry("P03")["aliases"],description=r["description"]+" 沿西翼转入楼后小路，穿过草坪可到凌云桥北端。",
        streetView=view(f,(-31,-2,1.81),(-15,3,5.17),"西面玻璃窗与石材分格",52),
        courtyardView=view(f,(13,-55.4,1.88),(1,-20,16.17),"从草坪看仁德楼背面",61),
        approachView=view(f,(2.68,-31.61,1.79),(31,-30.21,3.85),"沿楼后小路走向凌云桥",58),
        reverseView=view(f,(77.98,-61.8,1.81),(62,-39,4.11),"沿弯道回望仁德楼",54))



def garage(root,r):
    eye,aim=(r["streetView"][k] for k in ("position","target"))
    side=Vector((eye[0]-aim[0],aim[2]-eye[2])).normalized()
    f=F(survey+"图书馆南侧车库",Vector((eye[0],-eye[2]))-42*side,atan2(side.y,side.x)-pi/2)
    # Shift both original southern trees, including stakes and crowns, off the drive.
    grove=bpy.data.objects["博文图书馆 · 林荫弯道与车库出口"]
    for obj in grove.children_recursive:
        if obj.type!="MESH" or not obj.active_material.name.startswith(("leaf_","trunk","photo_stake")):
            continue
        move=obj.matrix_world.inverted().to_3x3()@(7.68*f.axis+.72*f.side).to_3d()
        for vertex in obj.data.vertices:
            if ((obj.matrix_world@vertex.co).xy-f.center).dot(f.axis)>18:
                vertex.co+=move
    a=turn(f,26.18,10.61,pi/2)
    # The gate is reached by turning left off the south access lane.
    b=a.box
    b(h.SLAB,0,-5.15,.138,10.71,10.34,.254)
    b(h.SLAB,0,-8.62,.082,6.94,14.71,.203)
    f.box(h.SLAB,20.14,18.81,.081,9.15,7.88,.188)
    f.box("qs_asphalt",40,19.72,.088,35.02,6.71,.209)
    for i in range(7):f.box("qs_gold",27+4.6*i,19.72,.204,2.23,.137,.011)
    b(D,0,6.88,.163,5.42,13.79,.241)
    b(D,0,13.62,1.63,5.41,.14,3.07)
    for s in (-1,1):
        x=2.79*s
        b(S,x,6.75,.641,.24,13.57,1.09)
        b("leaf_3",3.42*s,6.75,.61,.94,13.51,.93)
        for j in range(6):
            b("hy_sill",x,j*2.69,1.89,.166,.17,3.38)
        b("hy_sill",x,6.75,3.49,.23,13.85,.32)
        for j in range(4):
            b("survey_red",2.36*s,1.75*j,.578,.081,.081,.69)
            b(W,2.36*s,1.75*j,.814,.092,.092,.12)
    b(J,0,6.75,3.63,5.92,13.97,.199)
    for j in range(9):
        b("hy_sill",0,1.62*j,3.44,5.66,.13,.24)
    b("survey_red",0,.87,1.04,4.72,.132,.101)
    for j in range(8):
        b(W,-2.22+j*.59,.791,1.04,.311,.031,.105)
    b("bowen_blue_sign",-2.82,-.25,1.93,1.19,.14,1.17)
    for j in range(6):
        x=-4.92+j*.64
        a.geo.tube("survey_red",a.pos(x,-1.46,.265),a.pos(x,-1.46,.92),.17,.19,8)
        b("hy_stencil",x,-1.46,.268,.41,.41,.069)
    a.line(A,(3.85,-5.41,.16),(3.85,-5.41,4.54),.063)
    b("bowen_blue_sign",3.85,-5.41,3.22,.92,.084,1.31)
    for j in range(9):
        photo.bicycle(f,33.63+j*1.39,15.21,(D,A,T)[j%3])
    for j in range(4):
        q.tree(f,35.53+4.74*j,13.52,8.73,3.52,41+j,stakes=True)
    for j in range(8):
        q.oval(f,"leaf_3",8.13,6.47+j*1.11,.88,.61,.54,.551,625+j)
    node=h.finish(f,root)
    label(node,a,"车库入口",-2.82,-.33,2.15,.247,"white")
    label(node,a,"↓",-2.82,-.33,1.73,.236,"white")
    label(node,a,"车 库\n入 口\n←",3.85,-5.46,3.22,.31,"white")
    r.update(southView=view(F("",(0,0),0),(43.42,-22.54,1.91),(44.16,-15.43,1.84),"南侧车库入口",53),
             exitView=view(f,(-18.91,16.7,1.99),(-23.94,5.79,3.29),"馆名前的车库出口",61))
    r["description"]+=" 南侧为车库入口，北侧金色馆名旁为出口。"


def zijin(root,r):
    mesh=next(o for o in root.children_recursive if o.type=="MESH" and o.active_material.name=="zijin_stone")
    a,c=[(mesh.matrix_world@mesh.data.vertices[i].co).xy for i in (3,2)]
    f=F(survey+"子衿北面水院",(a+c)*.5,atan2(c.y-a.y,c.x-a.x))
    # Short tangent bays form the shallow bow visible from the fountain.
    for j in range(-9,10):
        ang=j*.034
        t=turn(f,62*sin(ang),62*cos(ang)-58.71,pi-ang)
        for z,height,depth,mat in ((3.86,7.67,.87,M),(3.58,.38,1.44,S),(7.66,.38,1.98,S),
                                   (7.92,.12,2.07,J),(8.32,.68,1.58,"entry_tile_roof"),(8.71,.11,1.72,W)):
            t.box(mat,0,0,z,2.18,depth,height)
        for z in (1.87,5.61):
            window(t,0,-.514,z,1.43,2.54,2,3,"zijin_lightglass")
        if j%4==2:t.line(S,(0,-.73,.14),(0,-.73,3.56),.255,12)
    b=f.box
    for j in range(34):
        q.oval(f,"survey_wine",-19.8+j*1.2,5.77,.81,.988,.664,.74,j)
    b(h.SLAB,0,13.42,.247,19.13,9.25,.424)
    b("survey_stream",0,13.42,.49,9.11,5.51,.073)
    for s in (-1,1):
        b("hy_sill",4.59*s,13.42,.527,.29,5.96,.207)
        b("hy_sill",0,13.42+2.84*s,.527,9.21,.29,.207)
    for i,(x,y,size) in enumerate(((-2.36,14.21,1.16),(-1.44,12.79,.83),(2.51,12.39,1.27),(1.71,12.97,.51))):
        q.oval(f,"survey_rock",x,y,.544,.79,.65,size,i+45)
    for j in range(7):
        def jet(k):return (-3.63+1.21*j,10.87+.129*k,.52+.024*k*(9-k))
        for k in range(9):f.line("survey_foam",jet(k),jet(k+1),.018,5)
    for j in range(13):
        b(S,8.31+j*.89,18.77,.408,.673,2.87,.29)
        if j%2:q.oval(f,"hy_sill",8+j*.89,17.22,.46,.71,.552,.454,66+j)
    h.finish(f,root)
    r["aliases"]=entry("P04")["aliases"]
    r["description"]+=" 北侧弧形窗带和小喷泉正对青云桥。"
    r["southView"]=view(f,(-.48,20.61,2.56),(0,4.11,3.79),"北侧喷泉与弧形窗带",64)
    r["exitView"]=view(f,(-5.8,20.61,2.26),(16.7,64.21,4.41),"从餐厅北面望青云桥",43)


def plaza(roots,records):
    t,w=q.south_front(roots["T11"])
    f=F(survey+"天演路与池岸",t.center,t.angle)
    b=f.box
    rng=random.Random(128)
    for i in range(26):
        x=-40.4+i*3.14
        y=-26.32-.063*x+1.1*sin(i*.38)
        for j in range(2):
            q.oval(f,"survey_rock",x+1.43*j,y+.2*j,.069,1.21,.82,rng.uniform(.26,.51),i+j)
        if i%3==1 and i>3:q.tree(f,x,y+3.94,7.15,3.13,902+i)
    for i in range(11):
        photo.bicycle(f,-29.21+i*1.44,-6.91,(A,G,D)[i%3])
    u=turn(f,-42.32,-21.74,pi/2)
    u.line(A,(0,0,.032),(0,0,2.43),.051)
    u.box("survey_ink",0,0,2.082,2.66,.096,.792)
    u.box(W,0,-.008,1.755,2.65,.104,.192)
    node=h.finish(f,roots["T11"])
    label(node,u,"天 演 路",0,-.055,2.11,.366,"white")
    label(node,u,"Tianyan Road",0,-.067,1.749,.145,D)
    label(node,u,"南",-.99,-.06,2.092,.147,"white")
    label(node,u,"北",.99,-.06,2.092,.147,"white")
    r=records["T11"]
    r["aliases"]=entry("T11")["aliases"]+["敏学园⑤"]
    r["southView"]=view(F("",(0,0),0),(224.91,34.86,2.04),(223.92,52.18,4.7),"从天演路看五号楼南面",64)
    r["description"]+=" 南侧沿池岸可见天演路牌和自行车。"
    t,w=q.south_front(roots["T04"])
    shore=F(survey+"四号楼南岸",t.center,t.angle)
    for j in range(18):
        x=-32+j*3.73
        q.oval(shore,"survey_rock",x,-23.55+.026*x,.092,1.56,.98,.31+j%3*.079,239+j)
    h.finish(shore,roots["T04"])
    r=records["T04"]
    r["southView"]=view(F("",(0,0),0),(126.41,29.29,2.34),(172.12,27.12,4.29),"沿水道看四号楼南面",54)
    f=F(survey+"孔子像对面的草坪",photo.aerial.ground((1163,608)),radians(-10))
    for j in range(7):
        q.oval(f,"survey_rock",-6+.9*j,7.41+sin(j),.194,1.07,.79,.42+j%3*.14,45+j)
    for i in range(10):
        q.tree(f,35.15,-16+i*4.06,9.33+sin(i),3.89,158+i)
    h.finish(f,roots["L06"])
    r=records["L06"]
    r["aliases"]+=["孔子像对面广场"]
    r["reverseView"]=view(f,(-22.84,6.82,1.96),(21,5.39,2.91),"孔子像对面的广场",53)


def entry(key):
    return next(i for i in photo.layout.LAYOUT["buildings"] if i["id"]==key)


def main(source,output):
    global font,kai
    catalog=json.loads(source.read_text(encoding="utf-8"))
    records={r["id"]:r for r in catalog["features"]}
    roots={r["campusId"]:r for r in bpy.data.objects if r.get("campusId")}
    network=json.loads((output/"network.json").read_text(encoding="utf-8"))
    assert network["layout"]==hashlib.sha256((HERE/"campus-layout.json").read_bytes()).hexdigest()
    h.materials()
    for key,color in {"survey_ink":"134E43","survey_red":"BE2031","survey_bronze":"957969",
                      "survey_patina":"392E2A","survey_polish":"B0927F","survey_brass":"C39957",
                      "survey_blue":"769BB5","survey_wood":"67422F","survey_lamp":"A5BECD",
                      "survey_brick":"8B7669","survey_stream":"586A68","survey_foam":"D4E9F3","survey_rock":"9B907E","survey_wine":"763139"}.items():
        if key not in g.materials:g.material(key,color,.46,.31 if key in ("survey_bronze","survey_polish") else 0)
    g.materials["entry_tile_roof"]=(g.materials["entry_tile_roof"][0],1.7)
    for name in [obj.name for obj in bpy.data.objects if obj.type=="EMPTY" and obj.name.startswith(survey)]:
        photo.aerial.remove_building(bpy.data.objects[name])
    road=next(n for n in bpy.data.objects if n.get("layoutHash"))
    if road["layoutHash"]!=network["layout"]:
        photo.aerial.remove_building(road)
        h.roads.surface_network(network)
    font,kai=[bpy.data.fonts.load("C:/Windows/Fonts/"+file,check_existing=True)
              for file in ("simhei.ttf","simkai.ttf")]
    for key in ("T02","T03","P05"):photo.aerial.remove_building(roots[key])
    for o in roots["P01"].children_recursive:
        if o.type=="MESH" and "正门石阶" in o.name and o.active_material.name.startswith("photo_flagstone"):
            import bmesh
            bm=bmesh.new()
            bm.from_mesh(o.data)
            bmesh.ops.delete(bm,geom=[v for v in bm.verts if v.co.z>4.44 or v.co.z<3.99],context="VERTS")
            bm.to_mesh(o.data)
            bm.free()
    r=records["P01"]
    for sg in (-1,1):portrait(roots["P01"],r,sg)
    r.update(aliases=list(dict.fromkeys(r["aliases"]+entry("P01")["aliases"])),
             description="正门宽石阶通向六柱门廊。二层平台南侧为江一真像，北侧为林景润像。右塔有金色馆名，三楼可看环岛夜景。",
             reference=r["reference"]+" 两尊半身像根据近照概括造型，未转录石座生平。")
    garage(roots["P01"],r)
    zijin(roots["P04"],records["P04"])
    plaza(roots,records)
    wutong(records["P05"])
    for k in ("R01","R02"):heming(roots[k],records[k])
    south(roots["T01"],records["T01"])
    for k in ("T02","T03"):teaching(k,records[k])
    rende(roots["P03"],records["P03"])
    for face in (font,kai):bpy.data.fonts.remove(face,do_unlink=True)
    bpy.context.view_layer.update()
    photo.layout.save_scene(catalog,output)


if __name__=="__main__":
    main(*(Path(arg).resolve() for arg in sys.argv[sys.argv.index("--")+1:]))
