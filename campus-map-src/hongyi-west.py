"""Reconstruct the west arcade and the facing sports court edge from street photos."""
from importlib import import_module
from pathlib import Path
import hashlib
import json
import math
import random
import sys

import bpy
import numpy as np
from mathutils import Vector

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
photo = import_module("refine-photo-details")
roads = import_module("campus-roads")
g = photo.g
UP = photo.UP
STONE, JOINT, INOX = "hy_granite", "hy_joint", "hy_steel"
SLAB, SILL, GLASS = "qs_slab", "hy_copper", "hy_glass"
SHADE, TRIM, SOFFIT = "hy_shade", "hy_trim", "hy_soffit"
FENCE, SILVER = "hy_mesh", "hy_letters"
WEST, STREET, NET = "弘毅西廊与转角楼梯", "馆西通道与路灯", "弘毅篮排球场东侧围网与场名"
PITCH = 80 / 12


def materials():
    photo.aerial.materials()
    q.materials()
    for key, color in {
        JOINT:"504C4B", SHADE:"272831", TRIM:"E0DEDA", SOFFIT:"82838A",
        SILL:"AC623A", GLASS:"2B3542", FENCE:"234342",
        "zijin_lightglass":"637984","hy_wood":"B08357", "hy_wood_edge":"D6AC7D", "hy_reveal":"86807B",
        "hy_door":"5F312B", "hy_rim":"777475", "hy_sill":"5B5B61",
        "hy_fret":"E2B06A", "hy_banner":"AB287A","hy_blue":"1952A3",
        "hy_stencil":"F4C24E","hy_lime":"E9EAEA","hy_grass":"788746"
    }.items():
        if key not in g.materials:
            g.material(key, color, .39 if key == GLASS else .78)
    for key,color in ((INOX,"C4C0B9"),(SILVER,"CCB8A1")):
        if key not in g.materials:
            g.material(key,color,.34,.45)
    if STONE not in g.materials:
        noise = np.random.default_rng(682).normal(0,.058,(512,512,1))
        grain = roads.bitmap("西廊浅灰花岗岩", np.array([.849,.826,.797])+noise)
        g.material(STONE,"FFFFFF",.82,image=grain)
    if "hy_led" not in g.materials:
        g.material("hy_led","F13D2A",.6)
    shader=g.materials["hy_led"][0].node_tree.nodes.get("Principled BSDF")
    shader.inputs["Emission Color"].default_value=(1,.008,.004,1)
    shader.inputs["Emission Strength"].default_value=.94
    for key,size in ((STONE,1.55),("entry_mosaic",.74),(SLAB,4.8),("qs_stone",1.8),(q.GRANITE,.81),(q.PANEL,.87),("qs_asphalt",4.8)):
        g.materials[key] = (g.materials[key][0],size)


def finish(f, parent):
    node = f.geo.make()
    if parent is not None:
        node.parent = parent
        node.matrix_parent_inverse = parent.matrix_world.inverted()
    for part in node.children:
        mesh = part.data
        key = part.active_material.name
        if key not in (SLAB, STONE, "entry_tile_roof", "entry_mosaic","qs_stone","qs_band","qs_turf",q.GRANITE,q.PANEL,"qs_asphalt"):
            mesh.uv_layers.remove(mesh.uv_layers[0])
            continue
        # Planar stone joints and tile courses must follow the rotated arcade.
        scale = g.materials[key][1]
        for poly in mesh.polygons:
            n = poly.normal.xy
            u = f.side if abs(n.dot(f.axis)) > .8 else f.axis
            for k in poly.loop_indices:
                p = mesh.vertices[mesh.loops[k].vertex_index].co
                h = p.xy - f.center
                mesh.uv_layers.active.data[k].uv = (h.dot(u)/scale,
                    (h.dot(f.side) if abs(poly.normal.z)>.8 else p.z)/scale)
    return node


def extend_eaves(root, f):
    # Move just the western ends of the existing hipped roof and window band.
    # Keep the ridge, the opposite grandstand and the north entrance intact.
    if root.get("westEaves"):
        return
    for obj in root.children:
        if obj.type != 'MESH':
            continue
        for vertex in obj.data.vertices:
            world = obj.matrix_world @ vertex.co
            x = (world.xy-f.center).dot(f.axis)
            if x > -26 or world.z < 12.6:
                continue
            shift = 10.8 if world.z > 16.5 else 10.45 if x < -27 else 10 if x < -26.55 else 8.35
            vertex.co = obj.matrix_world.inverted() @ (world - f.axis.to_3d()*shift)
        obj.data.update()
    root["westEaves"] = True


def rails(f,a,b,height=.92, bars=True):
    a,b = Vector(a),Vector(b)
    n = math.ceil((b-a).length/1.36)
    for h in (height,height-.24):
        f.line(INOX,a+UP*h,b+UP*h,.027)
    for i in range(n+1):
        p = a.lerp(b,i/n)
        f.line(INOX,p,p+UP*height,.026)
    if bars:
        for i in range(n*6):
            p = a.lerp(b,(i+.5)/(n*6))
            f.line(INOX,p,p+UP*(height-.24),.012,4)


def bench(f,x,y,length,across=False):
    def piece(mat,d,z,w,t,h):
        if across:
            f.box(mat,x+d,y,z,w,t,h)
        else:
            f.box(mat,x,y+d,z,t,w,h)
    piece("qs_stone",0,.989,length,.5,.117)
    n = math.ceil(length/1.17)
    for i in range(n):
        piece("qs_stone",length*((i+.5)/n-.5),.764,.115,.406,.35)


def column(f,x,y,z0,z1,w=1.18,d=1.22):
    b = f.box
    b(STONE,x,y,(z0+z1)/2,w,d,z1-z0)
    n = round((z1-z0)/.584)
    for i in range(1,n):
        b(JOINT,x,y,z0+(z1-z0)*i/n,w+.009,d+.009,.014)


def west_gallery(f):
    b = f.box
    # The lower piers stand outside the taller, inset upper colonnade.
    b(SLAB,-30.6,0,.277,11.75,82,.58)
    b("hy_sill",-33.9,0,.582,4.99,81.92,.032)
    b(SLAB,-33.89,0,.598,4.57,81.73,.016)
    b("hy_rim",-31.78,0,.68,.09,81.52,.18)
    b(STONE,-28.47,0,2.47,6.54,81.5,4.06)
    for j in range(1,6):
        b(JOINT,-31.744,0,.6+j*.584,.016,81.51,.015)
    for j in range(1,60):
        b(JOINT,-31.744,(j-30)*81.5/60,2.365,.016,.015,3.53)
    for j in range(13):
        y = 40-j*PITCH
        column(f,-35.82,y,.55,4.12)
        column(f,-34.89,y,4.48,12.74,1.12,1.13)
        b(TRIM,-33.2,y,12.54,3.5,1.08,.29)
        b("hy_sill",-35.82,y,.615,1.32,1.36,.026)
        if j == 12:
            continue
        mid = y-PITCH/2
        if j in (2,6,10):
            for i in range(3):
                b("qs_stone",-36.63-i*.337,mid,.387-i*.06,.349,5.41,.389-i*.12)
            b(SHADE,-31.784,mid,1.86,.11,2.44,2.57)
            for s in (-1,1):
                b("hy_door",-31.857,mid+s*.564,1.85,.065,1.09,2.46)
                b(GLASS,-31.894,mid+s*.564,2.14,.017,.56,.96)
                b(INOX,-31.94,mid+s*.15,1.61,.07,.034,.54)
            b("hy_grass",-31.816,mid,3.35,.04,.57,.19)
        else:
            bench(f,-36.035,mid,5.38)
            if j in (3,4,7,8,9):
                b(SHADE,-31.77,mid,3.27,.094,3.55,1.28)
                for t in range(4):
                    b(GLASS,-31.83,mid+(t-1.5)*.855,3.27,.036,.802,1.12)
        if j%2==0:
            b("hy_grass",-31.763,mid-1.99,.97,.025,.39,.151)
            b(TRIM,-31.779,mid-1.99,.97,.013,.18,.023)
        if j%3==1:
            b("hy_fret",-35.45,y-.622,1.91,.21,.026,.28)
    b(SHADE,-33.94,0,4.14,4.91,81.73,.126)
    for j in range(360):
        y = 40.8-(j+.5)*81.6/360
        b("hy_wood",-33.65,y,4,3.91,.089,.175)
        b("hy_wood_edge",-33.65,y,3.91,3.91,.09,.018)
    for j in range(19):
        y = 39-j*4.36
        f.line("night_lamp",(-33.32,y,3.83),(-33.32,y,3.931),.109,16)
    b(STONE,-30.81,0,4.302,11.23,81.75,.384)
    b(STONE,-36.063,0,4.805,.754,81.75,.674)
    b(JOINT,-36.444,0,4.528,.013,81.76,.015)
    for j in range(1,60):
        b(JOINT,-36.442,(j-30)*81.75/60,4.63,.015,.017,1.03)
    rails(f,(-36.16,40.8,5.13),(-36.16,-40.8,5.13),.64)
    b("entry_mosaic",-28.52,0,8.627,6.58,81.5,8.34)
    for i in range(12):
        y = 40-(i+.5)*PITCH
        for z in (6.84,9.51):
            w = .94 if i in (0,1,10,11) else 2.75
            b(SHADE,-31.847,y,z,.11,w,.82)
            b(GLASS,-31.91,y,z,.033,w-.13,.69)
            b(SILL,-31.941,y,z-.416,.285,w+.15,.131)
            if i not in (0,1,10,11):
                for t in (-.46,.46):
                    b("hy_sill",-31.97,y+t,z,.078,.044,.74)
    # Thin sheet joints and two distinct folded metal fascias.
    for x,z,w,l in ((-33.57,16.162,9.26,85.31),(-38.85,16.464,1.45,86.4)):
        b(SOFFIT,x,0,z,w,l,.066)
        for j in range(-35,36):
            b(JOINT,x,j*1.2,z-.035,w,.021,.009)
    for x,z,length in ((-39.6,16.87,87.61),(-38.2,16.29,85.35),(-36.84,13.01,83.14)):
        b(TRIM,x,0,z,.137,length,.38)
        b("hy_sill",x-.061,0,z+.19,.076,length,.046)
        for j in range(-34,35):
            b(JOINT,x-.069,j*1.2,z,.012,.019,.38)
    for j in range(25):
        b(SILL,-34.695,(j-12)*80/24,14.812,.48,.5,2.678)
    b(SILL,-36.92,0,13.011,.056,83.14,.207)
    for j in range(252):
        y = (j-125.5)*.329
        for dy,dz,w,h in ((0,.071,.268,.021),(-.13,.006,.021,.144),(.004,-.06,.274,.021),
                          (.129,-.032,.021,.067),(.04,.0,.18,.022)):
            b("hy_fret",-36.952,y+dy,13.01+dz,.015,w,h)


def corner(f):
    b = f.box
    b(STONE,-28.56,40.78,2.33,6.61,.174,3.63)
    for j in range(1,6):
        b(JOINT,-28.56,40.871,.6+j*.584,6.62,.015,.015)
    for x in (-30.59,-29.28,-27.97,-26.66):
        b(JOINT,x,40.87,2.361,.014,.015,3.53)
    b("hy_reveal",-27.91,40.915,1.916,2.28,.17,2.64)
    b("hy_door",-27.91,41.014,1.868,1.89,.057,2.52)
    for s in (-1,1):
        b(INOX,-27.91+s*.12,41.081,1.63,.032,.1,.5)
    b(SLAB,-28.725,43.025,.274,15.45,4.5,.64)
    b("hy_sill",-28.7,41.012,.599,15.42,.222,.013)
    b(STONE,-29,42.835,4.305,14.85,4.16,.389)
    b(SOFFIT,-28.85,42.81,4.072,15.12,4.08,.095)
    b(JOINT,-28.85,42.815,4.022,15.12,.018,.014)
    for j in range(12):
        b(JOINT,-36+j*1.33,42.81,4.022,.015,4.08,.014)
    for j in range(5):
        x=-34.83+j*2.96
        f.line("night_lamp",(x,42.01,4.04),(x,42.01,3.98),.117,18)
    for x in (-25.22,-21.47):
        f.line(STONE,(x,44.08,.594),(x,44.08,4.13),.48,28)
        for z in range(1,6):
            f.line(JOINT,(x,44.08,.6+z*.584),(x,44.08,.614+z*.584),.484,28)
    column(f,-35.82,44.08,.59,4.12)
    bench(f,-30.98,44.35,7.84,True)
    b("entry_mosaic",-28.54,40.8,8.628,6.53,.138,8.27)
    for x in (-29.94,-27.71):
        for z in (6.84,9.51):
            b(GLASS,x,40.908,z,.88,.11,.75)
            b(SILL,x,41.016,z-.384,1,.264,.133)
    b(SILL,-30.23,40.807,14.83,8.42,.13,2.75)
    for j in range(3):
        x=-33.02+j*2.81
        b(GLASS,x,40.917,14.82,2.29,.151,2.58)
        b("hy_sill",x,41.003,14.82,.062,.036,2.58)
    b(TRIM,-30.33,41.518,13.12,13.1,.196,.623)
    b(SILL,-30.39,41.623,13.12,13.05,.044,.22)
    for j in range(39):
        x = -36.71+j*.33
        for dx,dz,w,h in ((0,.07,.27,.025),(-.13,0,.025,.14),(0,-.07,.27,.025),(.13,-.035,.023,.07),(.04,0,.18,.022)):
            b("hy_fret",x+dx,41.651,13.12+dz,w,.02,h)
    b(STONE,-36.068,42.816,4.636,.74,4.04,1.012)
    b(STONE,-31.91,44.704,4.636,8.96,.433,1.012)
    for i in range(6):
        b(JOINT,-35.13+1.32*i,44.924,4.636,.016,.014,1.011)
    rails(f,(-36.16,40.8,5.13),(-36.16,44.69,5.13),.64)
    rails(f,(-36.16,44.69,5.13),(-27.47,44.69,5.13),.64)
    # Short stair down to the pre-existing, lower northern entrance terrace.
    for j in range(7):
        b(STONE,-23.75+j*.416,42.82,3.05-j*.0775,.425,3.89,2.89-j*.155)
    b(TRIM,-20.45,44.59,9.437,16.12,7.19,.342)
    b(SOFFIT,-20.46,44.62,9.239,15.84,7,.09)
    for x in (-26.59,-21.33,-16.15):
        f.line(STONE,(x,43.96,4.482),(x,43.96,9.21),.54,24)
    # Return stair. Sloping stone cheeks leave the triangular underside open.
    b(SLAB,-28.82,48.414,.116,15.76,7.11,.238)
    b(STONE,-33.246,47.51,2.13,2.56,5.28,.465)
    for y in (45.17,49.85):
        b(STONE,-33.246,y,2.386,2.56,.221,1.32)
        rails(f,(-34.52,y,3.04),(-31.966,y,3.04),.275,False)
    b(STONE,-34.41,47.51,1.629,.224,4.9,2.84)
    rails(f,(-34.41,45.08,3.04),(-34.41,49.94,3.04),.275,False)
    for sign in (-1,1):
        y=47.51-sign*1.17
        for j in range(13):
            z=2.366+sign*(j+(sign+1)/2)*.164
            b(STONE,-31.966+(j+.5)*.36,y,z-.215,.365,2.33,.43)
        for edge in (y-1.148,y+1.148):
            def at(t,h):
                return (-31.966+4.68*t,edge,2.366+sign*2.132*t+h)
            for j in range(4):
                for offset in (-.104,.104):
                    def pt(t,h):
                        x,yy,z=at(t,h)
                        return (x,yy+offset,z)
                    f.face(STONE,pt(j/4,-.48),pt((j+1)/4,-.48),pt((j+1)/4,.68),pt(j/4,.68))
                    if j:
                        b(JOINT,*pt(j/4,.1),.016,.015,1.14)
                for h in (-.48,.68):
                    x0,_,z0=at(j/4,h)
                    x1,_,z1=at((j+1)/4,h)
                    f.face(STONE,(x0,edge-.105,z0),(x1,edge-.105,z1),(x1,edge+.105,z1),(x0,edge+.105,z0))
            rails(f,at(0,.68),at(1,.68),.284,False)
    b(STONE,-25.604,46.3,4.269,3.39,2.87,.454)
    rails(f,(-27.3,47.55,4.49),(-23.96,47.55,4.49))
    b(STONE,-24.03,46.285,2.3,.4,2.91,4.4)
    b("hy_sill",-36.08,47.885,.365,.93,5.9,.282)
    rails(f,(-36.08,44.95,.5),(-36.08,50.82,.5),.95,False)


def avenue(r,font):
    # Here X is east and Y is north, origin at the north road centre.
    b=r.box
    half=3.05*photo.layout.LAYOUT["metresPerPixel"]
    b(SLAB,5.28,-42.75,.103,3.79,94.5,.254)
    b(SLAB,-4.984,-47.63,.103,3.11,90.68,.25)
    for s in (-1,1):
        b("hy_stencil",s*(half+.095),-46.9,.174,.225,92.6,.121)
        for j in range(10):
            y=-5-9.16*j
            b(JOINT,s*(half-.29),y,.123,.369,.668,.012)
            for i in range(7):
                b("hy_sill",s*(half-.29),y+(i-3)*.082,.139,.354,.033,.022)
    b("qs_turf",-3.91,-48.86,.241,.74,87.6,.046)
    for j in (2,7):
        y=-.128-(j+.5)*93.57/12
        for s in (-1,1):
            b("hy_stencil",s*1.69,y,.134,.127,2.41,.016)
            b("hy_stencil",0,y+s*1.18,.134,3.445,.115,.016)
    for i in range(5):
        y=-16.2-i*18.38
        x=3.94
        r.line("hy_lime",(x,y,.218),(x,y,5.96),.065,10)
        r.line("hy_lime",(x,y,.218),(x,y,.38),.113,10)
        points=[(x-.93*(1-math.cos(j*.15)),y,5.94+.93*math.sin(j*.15)) for j in range(10)]
        for p,q in zip(points,points[1:]):
            r.line("hy_lime",p,q,.051,8)
        r.line("hy_lime",points[-1],(x-1.54,y,7.01),.051,8)
        b("hy_sill",x-1.628,y,7.031,.74,.285,.107)
        b("night_lamp",x-1.66,y,6.977,.561,.215,.026)
        if i%2==1:
            continue
        for s in (-1,1):
            b(INOX,x+s*.435,y,3.62,.797,.083,1.14)
            b("hy_banner",x+s*.435,y,3.62,.739,.091,1.079)
    node=finish(r,next(o for o in bpy.data.objects if o.get("campusId")=="P06"))
    for j in (2,7):
        y=-.128-(j+.5)*93.57/12
        for label,d in (("消 防 通 道",-.5),("禁 止 占 用",.5)):
            photo.stamp(node,label,label,r.pos(0,y+d,.138),.617,-r.axis.to_3d(),
                        -r.side.to_3d(),"hy_stencil",font)
    for i in (0,2,4):
        y=-16.2-i*18.38+.05
        for label,x,z,h in (("90",3.505,3.74,.48),("1936 · 2026",3.505,3.381,.093),
                            ("九秩弦歌",4.375,3.755,.159),("深耕三农",4.375,3.471,.159)):
            photo.stamp(node,"校庆灯旗",label,r.pos(x,y,z),h,-r.axis.to_3d(),UP,TRIM,font)


q = import_module("refine-qingyun")


def view(f,eye,target,label,angle=59):
    return dict(f.view(eye,target,label),verticalFov=angle,frameAspect=1.32,daylight=True)


def court(f,parent,record,font):
    # East edge of the existing surveyed court polygon, running due south in this frame.
    b=f.box
    for child in parent.children:
        if child.type=="MESH" and child.active_material.name=="ls_fence":
            # Keep the western run. Only the east side has a detailed replacement.
            import bmesh
            mesh=bmesh.new()
            mesh.from_mesh(child.data)
            bmesh.ops.delete(mesh,geom=[v for v in mesh.verts if (v.co.xy-f.center).dot(f.axis)>-5],context="VERTS")
            mesh.to_mesh(child.data)
            mesh.free()
    for j in range(26):
        y=-86*j/25
        f.line(FENCE,(0,y,.13),(0,y,4.53),.046)
        if j%4==2:
            f.line(SHADE,(-.17,y,.12),(-.17,y,7.29),.061)
            b(SHADE,-.51,y,7.23,.78,.45,.1)
            b("night_lamp",-.56,y,7.17,.61,.39,.037)
    for z in (.17,2.14,4.49):
        f.line(FENCE,(0,0,z),(0,-86,z),.034)
    for sign in (-1,1):
        for i in range(-25,504):
            y=-i*.171
            t0,t1=sorted((-y/sign,(-86-y)/sign))
            a,c=max(0,t0),min(4.31,t1)
            if c>a:
                f.face(FENCE,*[(0,y+sign*t+d,.17+t) for t,d in ((a,0),(a,.009),(c,.009),(c,0))])
    for x in (-4,-15,-22.5,-33.5):
        b("hy_blue",x,-12.5,1.45,.147,.149,2.67)
    y=-6.95
    b(SHADE,.52,y,.277,.57,6.14,.216)
    b("hy_sill",.52,y,.462,.549,5.65,.285)
    for s in (-1,1):
        f.face(SILVER,(.244,y+s*2.82,.61),(.796,y+s*2.82,.61),
               (.796,y+s*3.07,.383),(.244,y+s*3.07,.383))
    for j in range(6):
        b(INOX,.52,y+(j-2.5)*.829,.682,.103,.072,.19)
    node=finish(f,parent)
    photo.stamp(node,"弘毅篮排球场","弘毅篮排球场",f.pos(.538,y,1.104),.819,f.side.to_3d(),UP,SILVER,font,.062)
    record.update(name="弘毅篮排球场",aliases=["篮排球场","篮球场","排球场","室外球场"],
        evidence="实拍与卫星影像参照",description="文体馆西侧隔路可见金属立体场名、深绿围网和高杆灯。北段为排球区，南段为篮球区。",
        reference="场名、网架、灯杆按照片估建，场地数量与划线仍沿用卫星影像布局。",
        streetView=view(f,(4.76,-3.4,1.84),(.33,-7.58,1.63),"看金属场名和围网",49))


def north(f,root,font,kai):
    old=next((n for n in root.children if n.name=="弘毅文体馆 · 场馆入口与门前广场"),None)
    if old:
        photo.aerial.remove_building(old)
    b=f.box
    # Main staircase and a double colonnade below the upper lobby.
    b(STONE,8.9,40.87,6.38,32.6,.23,12.74)
    b(STONE,-20.41,40.87,6.38,18.7,.23,12.74)
    b(SHADE,-3.91,41.018,5.73,27.92,.152,11.4)
    for i in range(16):
        x=-15.25+1.51*i
        for z in (2.13,6.59):
            b(GLASS,x,41.119,z,1.4,.093,3.42)
            b("hy_sill",x,41.181,z,.05,.046,3.43)
    for s in (-1,1):
        for dx in (0,1.31):
            x=-4+s*(8.41+dx)
            f.line(STONE,(x,46.17,.16),(x,46.17,10.31),.631,24)
            for j in range(1,15):
                z=.23+j*.66
                f.line(JOINT,(x,46.17,z),(x,46.17,z+.012),.635,24)
        for x in (-4+s*18.4,-4+s*21.55):
            for z in (5.54,7.79,10.1):
                b(SHADE,x,41.021,z,.77,.145,.738)
                b(SILL,x,41.078,z-.369,.819,.224,.108)
        for j in range(26):
            x=-4+s*(10.31+.403*j)
            top=4.49-j*.163
            b(STONE,x,48.07,top-.182,.419,3.48,.364)
        for y in (46.35,49.73):
            rails(f,(-4+s*10.31,y,4.49),(-4+s*20.385,y,.415),.97,False)
            for j in range(26):
                b(STONE,-4+s*(10.31+.403*j),y,4.1-j*.163,.415,.17,1.38)
    for j in range(3):
        b("qs_stone",-4,47.93+j*.382,.286-j*.05,18.7,4.24,.467-j*.101)
    b(STONE,-4,44.44,4.165,40.1,7.12,.65)
    b(STONE,-4,48.33,4.14,21,3.08,.701)
    b("hy_sill",-4,49.894,4.172,21.36,.311,2.432)
    b(SHADE,-4,50.061,4.172,21.19,.082,2.289)
    b(TRIM,-4,44.99,10.401,31.96,8.172,.383)
    b(SOFFIT,-4,45.06,10.162,31.81,7.98,.126)
    for j in range(17):
        b("hy_sill",-19+j*1.876,45.06,10.055,.081,7.96,.11)
    b(STONE,-4,41.17,12.033,27.96,.48,2.83)
    for j in range(16):
        b(JOINT,-17.12+j*1.75,41.418,12.055,.019,.026,2.657)
    for x in (-15.2,7.2):
        f.line(INOX,(x,41.332,12.867),(x,48.79,10.532),.059)
    # Wide square with a yellow curb, flagpole lights and movable traffic cones.
    # The north plaza is clipped to the road network in compile-roads.py.
    for x in (-21.34,12.43):
        f.line(TRIM,(x,67,.15),(x,67,10.41),.103,10)
        b(JOINT,x,67,10.51,.527,.375,.78)
        b("night_lamp",x,67.205,10.51,.441,.046,.612)
    for j in range(12):
        x=-13+1.79*j
        b(SHADE,x,59,.209,.38,.38,.098)
        f.geo.tube(SHADE,f.pos(x,59,.24),f.pos(x,59,.899),.167,.19,10)
        f.line(TRIM,(x,59,.607),(x,59,.672),.094)
    q.tree(f,-37.28,43.74,8,1.33,681,.38,True)
    q.tree(f,-37.73,50.11,4.1,1,517,.38,True)
    b("qs_stone",-37.502,45.09,.243,2.062,13.38,.394)
    b("qs_turf",-37.502,45.09,.459,1.984,13.23,.07)
    node=finish(f,root)
    for label,z,y,h,mat,face in (("弘 毅 文 体 馆",12.46,41.675,1.573,"entry_sign_gold",kai),
                ("HONGYI CULTURAL AND SPORTS HALL",11.44,41.57,.282,"entry_sign_gold",font),
                ("喜迎党代会  奋进新征程",4.239,50.149,1.414,"hy_led",font)):
        photo.stamp(node,label,label,f.pos(-4,y,z),h,-f.axis.to_3d(),UP,mat,face,.034)


def lingyun(old,record,kai):
    photo.aerial.remove_building(old)
    pts=[photo.aerial.ground(photo.layout.LAYOUT["nodes"][key]) for key in ("LS","GN")]
    axis=pts[0]-pts[1]
    f=photo.Frame("凌云桥 · 图书馆南侧亲水步道",pts[0],math.atan2(-axis.x,axis.y))
    b=f.box
    # The north end meets the circular court at grade. The south has six risers.
    south,north=-24.5,-7.2
    def deck(t):
        return 1.147*(1-t)+.311*t+2.92*t*(1-t)
    def point(t):
        return south+(north-south)*t
    def strip(mat,x0,x1,y0,y1,a,c,d,e):
        vs=[f.pos(x,y,z) for y,lo,hi in ((y0,d,a),(y1,e,c))
            for x,z in ((x0,lo),(x1,lo),(x1,hi),(x0,hi))]
        f.geo.add(mat,vs,[(0,1,2,3),(7,6,5,4),(0,4,5,1),(1,5,6,2),(2,6,7,3),(3,7,4,0)])
    for i in range(54):
        t,u=i/54,(i+1)/54
        y,z=point(t),point(u)
        a,c=deck(t),deck(u)
        def arch(k):
            return deck(k)-.554-1.47*abs(2*k-1)**3.6
        strip("qs_stone",-3.346,3.346,y,z,a-.09,c-.09,arch(t),arch(u))
        strip(SLAB,-3.415,3.415,y,z,a,c,a-.135,c-.135)
        for s in (-1,1):
            x=s*3.101
            strip(q.GRANITE,x-.369,x+.369,y,z,a+.214,c+.214,a-.316,c-.316)
        if i%3==0:
            b("hy_rim",0,y,a,5.46,.015,.009)
    for y,z in ((south,1.147),(north,.311)):
        b(q.GRANITE,0,y,z-1.508,6.716,1.01,2.99)
    for j in range(6):
        top=.158+(6-j)*.165
        b("qs_stone",0,south-.19-j*.382,top/2,5.51,.391,top)
        b(q.GRANITE,0,south-.357-j*.382,top-.028,5.54,.108,.062)
    for s in (-1,1):
        b(q.GRANITE,3.096*s,south-1.14,.636,.714,2.295,1.446)
    b("qs_asphalt",0,-33.67,.058,6.56,13.896,.169)
    for s in (-1,1):
        b("qs_white",3.08*s,-33.66,.146,.087,13.79,.011)
        b("qs_curb",3.367*s,-33.63,.077,.176,13.69,.196)
    # Stone panels, open slot below the cap, and folded red flags on both sides.
    for s in (-1,1):
        x=s*3.044
        for j in range(10):
            t=j/9
            y=point(t)
            a=deck(t)
            b(q.GRANITE,x,y,a+.926,.235,.234,1.48)
            b("hy_sill",x,y,a+1.566,.243,.242,.028)
            b(q.PANEL,x,y,a+1.665,.255,.255,.151)
            f.line(INOX,(x,y,a+1.72),(x,y,a+2.891),.016)
            for k in range(6):
                def flag(r,h):
                    return (x-.657*r,y+.17*r+.097*math.sin(r*7+j),
                            a+2.841-.763*h-.15*r+.056*math.sin(6*r+j+h))
                l,r=k/6,(k+1)/6
                f.face("qingyun_vermilion" if k%3 else "qingyun_silk",flag(l,0),flag(r,0),flag(r,1),flag(l,1))
            if j==9:
                continue
            z=point((j+1)/9)
            c=deck((j+1)/9)
            for h,d,w,m in ((.983,.715,.123,q.PANEL),(1.281,.114,.166,q.GRANITE),(.323,.083,.147,q.GRANITE)):
                strip(m,x-w/2,x+w/2,y,z,a+h,c+h,a+h-d,c+h-d)
            for offset in (-.072,.072):
                strip(q.GRANITE,x+offset-.008,x+offset+.008,y+.213,z-.213,a+.893,c+.893,a+.376,c+.376)
    # Dry landing under the paved turnaround, with a low raised hedge and a single tree.
    f.line("soil_bank",(0,3.05,-1.49),(0,3.05,.11),10.573,80)
    f.line(SLAB,(0,3.05,.098),(0,3.05,.303),10.66,80)
    f.line("qs_stone",(0,3.05,.3),(0,3.05,.445),3.416,64)
    f.line("soil_bank",(0,3.05,.444),(0,3.05,.465),3.08,64)
    for i in range(36):
        a=i*math.tau/36
        q.oval(f,q.PRIVET,2.13*math.cos(a),3.05+2.13*math.sin(a),.851,.612,.614,.468,i)
    q.tree(f,0,3.05,7.36,3.41,141,.43,dense=True)
    for x,y in ((-6.62,-27.6),(3.9,-32.77),(-9.77,4.23)):
        f.line(TRIM,(x,y,.08),(x,y,6.17),.066,9)
        f.line(TRIM,(x,y,6.17),(x+.428,y,6.68),.06)
        b("hy_sill",x+.87,y,6.68,.94,.245,.097)
        b("night_lamp",x+.958,y,6.613,.73,.214,.044)
    # The western edge of the plaza is over water. Leave an open view there.
    for j,(x,y,h) in enumerate(((7.74,14.93,7.16),(11.92,11.1,6.2),
                                (15.91,8.03,5.91),(7.53,21.33,6.1))):
        q.tree(f,x,y,h,2.1,918+j)
    for j in range(17):
        a=.598+j*.125
        x=11.16*math.cos(a)
        y=3.05+11.16*math.sin(a)
        if x>3.32:
            q.oval(f,q.PRIVET,x,y,.53,1.024,.961,.53,j+491)
    # Reeds along the southwest bank follow the edge of the existing water mesh.
    rng=random.Random(563)
    for i in range(128):
        x=rng.uniform(-11,-4.2)
        y=-21.87-(x-2)*.456-rng.uniform(.71,3.51)
        for k in range(7):
            h=rng.uniform(.41,1.52)
            u=x+rng.uniform(-.41,.41)
            f.face(rng.choice(("annex_reed","leaf_2","qs_bark","hy_grass")),
                   (x-.062,y,-.05),(x+.062,y,-.05),(u,y+.14,h))
    node=finish(f,None)
    node["campusId"]="L07"
    for s in (-1,1):
        # The centre panel slopes slightly along the walkway.
        right=f.side.to_3d()*-s
        right.z=-.836/(north-south)*-s
        right.normalize()
        face=right.cross(UP)
        at=f.pos(s*2.936,point(.5),deck(.5)+.613)
        photo.stamp(node,"凌云桥 · 金色桥名","凌 云 桥",at,.416,right,face.cross(right),"qingyun_bronze",kai,.014)
    record.update(name="凌云桥",aliases=["图书馆南侧亲水步道","图书馆南侧跨水步道","凌云桥南端"],
        description="从群己路拾级上桥，两侧石栏刻着金色桥名，红旗沿桥面起伏。北端接博文图书馆南侧的圆形树池广场。",
        evidence="实拍与航拍参照", reference="依南桥头、石栏近照、岸边和树池广场照片估建。跨度、拱高、踏步和旗杆间距为估算。",
        approachView=view(f,(-5.81,-30.29,2.019),(.82,-20.42,2.26),"从南端石阶上桥",54),
        courtyardView=view(f,(-1.426,-17.03,2.987),(-2.66,-15.39,1.997),"近看石栏桥名",58),
        reverseView=view(f,(.28,-9.87,2.53),(0,3.71,3.268),"看北岸树池广场",56),
        streetView=view(f,(-.3,18.98,2.024),(-4.68,-8.12,3.27),"从广场回望凌云桥",49),
        panoramaView=view(f,(-27,-35,16),(0,-11,0),"俯瞰凌云桥与两岸",47))


def canteen(root,record,font):
    x,y,angle,depth = root["eastEntry"]
    side=Vector((-math.cos(angle-math.pi/2),-math.sin(angle-math.pi/2)))
    # Looking east from the lawn, image right points south.
    f=photo.Frame("子衿餐厅 · 西侧第一食堂",Vector((x,y))+side*56.7,angle-math.pi)
    b=f.box
    b(STONE,.78,-.234,1.855,31.54,.394,3.71)
    for j in range(24):
        b(JOINT,-14.39+j*1.317,-.434,1.868,.014,.016,3.72)
    for j in range(5):
        b(JOINT,.78,-.434,.659+j*.634,31.54,.016,.016)
    b("entry_mosaic",1.55,-.193,7.64,27,.46,7.93)
    b("entry_mosaic",-14.12,-.207,8.676,4.51,.53,10.03)
    b("entry_mosaic",1.977,-.173,13.567,26.06,.437,4.021)
    b(TRIM,.76,-.579,3.766,31.96,.712,.207)
    b(TRIM,9.46,-.39,15.603,11.663,1.671,.221)
    b("entry_mosaic",9.52,-.561,9.626,11.02,.462,11.66)
    def window(x,z,w,h,y=-.47,n=2):
        b(SHADE,x,y,z,w,.084,h)
        for j in range(n):
            b("zijin_glass" if j%2==0 else GLASS,x+(j-(n-1)*.5)*(w-.09)/n,y-.052,z,
              (w-.09)/n-.044,.027,h-.126)
        b(SHADE,x,y-.078,z+h*.24,w,.026,.059)
        b(TRIM,x,y-.026,z-h*.5-.044,w+.136,.233,.089)
    for j in range(3):
        for x in (5.21,8.23,10.28,12.96):
            w=1.43 if x!=12.96 else 1.08
            window(x,5.81+j*3.867,w,2.816 if x in (8.23,10.28) else 1.67,-.827)
    for x in (6.32,9.71,11.533,13.634):
        window(x,2.24,1.111,2.426 if x in (9.71,11.533) else 1.51)
    for x in (-13.84,-9.81,2.296):
        window(x,5.78,1.38,1.44,-.533)
    for x in (-13.84,-9.81,-6.74,-4.61,-1.52,1.47):
        window(x,9.56,1.29,1.446)
    for x in (-9.76,-6.71,-3.59,-.37,2.41):
        window(x,13.44,1.513,1.754)
    window(-4.32,5.786,5.254,1.956,-.533,8)
    for z,d in ((3.75,2.237),(7.686,2.134),(11.56,1.39)):
        b(TRIM,-6.157,-d/2-.428,z,19.592,d,.232)
        b("entry_mosaic",-6.157,-d-.424,z+.137,19.61,.166,.415)
    b("entry_mosaic",-6.157,-2.611,4.401,19.601,.212,1.012)
    b(TRIM,-6.157,-2.613,4.937,19.762,.329,.112)
    for x in (-13,-9,-5,-1):
        b(TRIM,x,-1.414,7.465,.222,2.13,.352)
    f.face("entry_tile_roof",(-10.12,-.279,12.568),(-10.12,-2.272,11.827),
           (3.853,-2.272,11.827),(3.853,-.279,12.568))
    b(TRIM,-3.133,-2.256,11.76,14.13,.21,.177)
    b(TRIM,-3.133,-.279,12.57,14.13,.17,.101)
    for x in (-14.99,-14.8,7.429,12.11):
        f.line(TRIM,(x,-.938,3.87),(x,-.938,13.66 if x<-12 else 15.515),.058)
    for x,z,y in [(-12.334,5.45,-.43),(-11.117,5.45,-.43)]+[(6.951+j*1.047,4.432,-.809) for j in range(4)]:
        b(TRIM,x,y-.225,z,.952,.433,.743)
        f.line(SHADE,(x-.097,y-.46,z),(x-.097,y-.506,z),.283,20)
        for j in range(-3,4):
            b("hy_rim",x-.097,y-.513,z+j*.071,.459,.021,.015)
    # Street-level bays under the balcony, from left to right.
    b("care_green",-4.5,-.574,3.08,5.85,.24,1.031)
    b("hy_door",-6.695,-.707,3.08,1.421,.064,1.013)
    f.line(TRIM,(-6.69,-.757,3.08),(-6.69,-.782,3.08),.324,22)
    f.line("care_green",(-6.69,-.786,3.08),(-6.69,-.798,3.08),.253,22)
    b("zijin_frame",-4.5,-.509,1.478,5.84,.153,2.181)
    for j in range(8):
        x=-7.04+.725*j
        b("zijin_lightglass" if j in (2,4) else "zijin_glass",x,-.613,1.486,.641,.06,2.063)
        b(INOX,x,-.655,.546,.673,.041,.115)
        if j in (3,4):
            b(INOX,x+(3.5-j)*.472,-.729,1.433,.035,.094,.544)
    b(TRIM,-10.097,-.551,3.074,3.727,.222,.727)
    b("care_green",-10.097,-.683,2.732,3.706,.069,.097)
    b(SHADE,-10.54,-.492,1.474,1.768,.126,2.131)
    b("care_green",-8.965,-.58,1.475,.844,.211,2.161)
    b("hy_door",.552,-.53,5.92,1.338,.168,1.269)
    b(SHADE,1.261,-.509,1.721,2.77,.167,2.658)
    for j in range(3):
        for s in (-1,1):
            b("zijin_fascia",1.261+s*(1.376-j*.169),-.635-j*.093,1.726-j*.061,.183,.18,2.715-j*.121)
        b("zijin_fascia",1.261,-.635-j*.093,3.029-j*.128,2.918-j*.338,.182,.186)
    b(TRIM,1.26,-.923,2.94,2.41,.127,.352)
    b(INOX,-13.849,-.94,1.201,3.749,.768,.112)
    for x in (-15.402,-14.349,-13.296,-12.243):
        b("qs_stone",x,-.939,.772,.106,.601,.752)
        f.line(INOX,(x,-.633,1.264),(x,-.633,1.579),.028)
        f.line(INOX,(x,-.633,1.579),(x,-.913,1.579),.028)
    b(SLAB,-5.856,-1.308,.207,20.41,2.541,.44)
    for j in range(3):
        b("qs_stone",-5.855,-2.717-j*.319,.179-j*.045,20.414,.354,.347-j*.093)
    b(SLAB,-.546,-4.747,.039,31.5,2.852,.117)
    b(SLAB,-4.52,-10.642,.04,3.472,9.068,.117)
    for j in range(12):
        x=-15.425+j*2.59
        if -7<x<-2:continue
        for k in range(10):
            a=k*2.39
            q.oval(f,q.PRIVET if k%6 else q.HEDGE,x+.52*math.cos(a),-7.83+.48*math.sin(a),.678+.149*math.sin(a*4),.591,.595,.51,100+j+k)
    node=finish(f,root)
    for label,x,y,z,h,mat in (("第 一 食 堂",-3.89,-.731,3.173,.47,TRIM),("NO.1   Dining   HALL",-3.89,-.731,2.818,.177,TRIM),
                             ("ABC 中国农业银行",-10.097,-.699,3.114,.314,GLASS),("24",-8.944,-.712,2.104,.38,TRIM),
                             ("塔斯汀",.552,-.626,5.929,.245,TRIM),("第二食堂  第三食堂",1.26,-1.013,2.94,.178,GLASS)):
        photo.stamp(node,label,label,f.pos(x,y,z),h,f.axis.to_3d(),UP,mat,font)
    record.update(description="东门是四柱门廊。西面露台下，第一食堂玻璃门左侧是农行自助区，右侧可上楼。另有临水面和学生社区侧门。",
        reference="四个方向均参照实拍，立面尺寸、绿篱和设备间距按照片比例估计。",
        panoramaView=view(f,(-4.859,-17.289,1.813),(-3.15,0,6.871),"西面第一食堂入口",61))


def main(source, output):
    catalog=json.loads(source.read_text(encoding="utf-8"))
    records={r["id"]:r for r in catalog["features"]}
    roots={r["campusId"]:r for r in bpy.data.objects if r.get("campusId")}
    network=json.loads((output/"network.json").read_text(encoding="utf-8"))
    assert network["layout"]==hashlib.sha256((HERE/"campus-layout.json").read_bytes()).hexdigest()
    materials()
    for name in (WEST,STREET,NET,"子衿餐厅 · 西侧第一食堂"):
        if (existing:=bpy.data.objects.get(name)):
            photo.aerial.remove_building(existing)
    road=next(n for n in bpy.data.objects if n.get("layoutHash"))
    if road["layoutHash"]!=network["layout"]:
        photo.aerial.remove_building(road)
        roads.surface_network(network)
    font,kai=[bpy.data.fonts.load("C:/Windows/Fonts/"+file,check_existing=True)
              for file in ("simhei.ttf","simkai.ttf")]
    plan=photo.layout.LAYOUT
    item=photo.aerial.PLAN_BUILDINGS["P06"]
    center=g.xy(*(sum(pt[i] for pt in item["outline"])/len(item["outline"]) for i in range(2)))
    f=photo.Frame(WEST,center,math.radians(-12))
    hall=roots["P06"]
    extend_eaves(hall,f)
    west_gallery(f)
    corner(f)
    north(f,hall,font,kai)
    # north() already attached the shared gallery and north facade.
    a,c=[photo.aerial.ground(plan["nodes"][k]) for k in ("HYW","HYS")]
    r=photo.Frame(STREET,a,math.atan2(c.x-a.x,a.y-c.y))
    avenue(r,font)
    outline=plan["sports"][0]["outline"]
    a,c=[photo.aerial.ground(outline[i]) for i in (1,2)]
    court(photo.Frame(NET,a,math.atan2(c.x-a.x,a.y-c.y)),roots["L09"],records["L09"],font)
    records["P06"].update(description="北广场正对金色馆名、双侧楼梯和红色电子屏。西廊有木色格栅顶、石凳和转角楼梯，隔路是弘毅篮排球场。东侧看台面向田径场。",
        reference="按实拍补建西廊、北立面及沿街设施。柱距、标高、屋檐和广场尺度均为估算。",
        approachView=view(r,(-.14,6.19,1.847),(.66,-19.7,3.45),"沿西侧道路看柱廊",61),
        courtyardView=view(f,(-33.49,38.31,2.17),(-33.52,10,2.19),"走进木格栅长廊",65),
        reverseView=view(f,(-35.38,42.562,2.166),(-25.69,42.614,2.271),"转角楼梯下的石凳",65),
        panoramaView=view(f,(2.83,98,1.94),(-3.819,42,8.521),"从北广场看文体馆",48))
    canteen(roots["P04"],records["P04"],font)
    lingyun(roots["L07"],records["L07"],kai)
    for face in (font,kai):
        bpy.data.fonts.remove(face,do_unlink=True)
    bpy.context.view_layer.update()
    photo.layout.save_scene(catalog,output)


if __name__=="__main__":
    main(*(Path(arg).resolve() for arg in sys.argv[sys.argv.index("--")+1:]))
