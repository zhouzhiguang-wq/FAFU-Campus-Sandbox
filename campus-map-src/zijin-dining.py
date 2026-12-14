"""Reconstruct the two photographed elevations of Zijin dining hall."""
from importlib import import_module
from pathlib import Path
import math
import random

import bpy

photo = import_module("refine-photo-details")
g = photo.g
NAME = "子衿餐厅 · 临水叠檐与学生社区侧门"
ATLAS = "zijin_photo_details"


def materials():
    image = bpy.data.images.load(str(Path(__file__).with_name("zijin-reference-atlas.jpg")), check_existing=True)
    image.pack()
    g.material(ATLAS, "FFFFFF", .66, image=image)
    for name, color, rough in (
        ("zijin_stone", "BEB8AE", .84), ("zijin_joint", "9A9690", .90),
        ("zijin_frame", "353E46", .54), ("zijin_glass", "475B68", .29),
        ("zijin_lightglass", "677B85", .33), ("zijin_open", "272F34", .82),
        ("zijin_fascia", "D6D2C5", .81), ("zijin_equipment", "C2C2B5", .78),
        ("zijin_signedge", "283B38", .76), ("zijin_duct", "CECEC1", .64),
        ("zijin_bank", "788451", .98), ("zijin_soil", "695E47", .98),
        ("zijin_water", "526F60", .24), ("zijin_sedge", "718C42", .94),
        ("zijin_leaf", "51904E", .92),
    ):
        if name not in g.materials:
            g.material(name, color, rough)


def photo_quad(frame, cells, cell, cx, y, z, w, h, north=False):
    # Ordering is as seen by someone standing outside the respective wall.
    dx = (-1 if north else 1)*w/2
    frame.face(ATLAS, (cx-dx,y,z-h/2), (cx+dx,y,z-h/2),
               (cx+dx,y,z+h/2), (cx-dx,y,z+h/2))
    cells.append(cell)


def map_photographs(node, cells):
    obj = next(o for o in node.children if o.type == "MESH" and ATLAS in o.data.materials)
    mesh = obj.data
    uv = mesh.uv_layers.active.data
    if len(mesh.polygons) != len(cells):
        raise ValueError("Photo panel count does not match the façade mesh")
    glass_slots = {}
    for name in ("zijin_night_cool", "zijin_night_ivory", "zijin_night_warm"):
        material = obj.data.materials[0].copy()
        material.name = name
        glass_slots[name] = len(mesh.materials)
        mesh.materials.append(material)
    for index, (poly, cell) in enumerate(zip(mesh.polygons, cells)):
        col, row = cell % 4, cell // 4
        u0,u1 = (col*256+6.5)/1024, (col*256+249.5)/1024
        v0,v1 = 1-(row*256+249.5)/1024, 1-(row*256+6.5)/1024
        for loop, coord in zip(poly.loop_indices, ((u0,v0),(u1,v0),(u1,v1),(u0,v1))):
            uv[loop].uv = coord
        if cell in (12,13,15):
            z = poly.center.z
            # The photographed upper dining room is lit continuously, with a
            # warmer mix on the next level and fewer lit panes near the ground.
            lit = (z > 11 and index%9 != 0) or (z > 7 and index%5 != 0) or index%3 == 0
            if lit:
                if z > 11:
                    tint = "zijin_night_ivory" if index%4==0 else "zijin_night_cool"
                else:
                    tint = ("zijin_night_warm","zijin_night_ivory","zijin_night_cool")[index%3]
                poly.material_index = glass_slots[tint]


def roof(frame, x, y, z, width, depth, rise, setback, back_setback=None):
    """Truncated blue hip with a pale parapet around its flat service roof."""
    a,b = width/2,depth/2
    inset = min(setback, b*.77, a*.54)
    rim = [(-a,-b),(a,-b),(a,b),(-a,b)]
    rear = back_setback or inset
    top = [(-a+inset,-b+rear),(a-inset,-b+rear),
           (a-inset,b-inset),(-a+inset,b-inset)]
    for i in range(4):
        j = (i+1)%4
        frame.face("entry_tile_roof", (x+rim[i][0],y+rim[i][1],z),
                   (x+rim[j][0],y+rim[j][1],z),
                   (x+top[j][0],y+top[j][1],z+rise),
                   (x+top[i][0],y+top[i][1],z+rise))
        frame.line("roof_band",(x+rim[i][0],y+rim[i][1],z+.035),
                   (x+top[i][0],y+top[i][1],z+rise+.035),.055,6)
    frame.box("zijin_fascia",x,y,z-.11,width+.10,depth+.10,.23)
    deck_center=y+(rear-inset)/2
    deck_depth=depth-rear-inset
    frame.box("aerial_terrace",x,deck_center,z+rise+.02,2*(a-inset),deck_depth,.12)
    for sign in (-1,1):
        frame.box("zijin_fascia",x,deck_center+sign*deck_depth/2,z+rise+.13,2*(a-inset)+.16,.17,.22)
        frame.box("zijin_fascia",x+sign*(a-inset),deck_center,z+rise+.13,.17,deck_depth,.22)


def north_window(frame, cells, x, y, z, w, h, cell):
    b = frame.box
    b("zijin_frame", x,y+.042,z,w+.10,.082,h+.12)
    photo_quad(frame,cells,cell,x,y+.095,z,w,h,north=True)
    for dx in (-w/2,w/2):
        b("zijin_frame",x+dx,y+.110,z,.033,.042,h)
    b("zijin_fascia",x,y+.115,z-h/2-.085,w+.15,.21,.078)


def waterfront(frame, width, depth, cells):
    b = frame.box
    back,front = -depth/2,depth/2
    heights = [0,3.62,7.75,11.55,15.50]
    faces = [front, front, front-1.95, front-3.95]
    for level,(low,high,y) in enumerate(zip(heights, heights[1:],faces)):
        wall = "zijin_stone" if level==0 else "entry_mosaic"
        # The fourth floor stops short above the east entrance. The two higher
        # flanks and the lower tiled roof in that recess are built in zijin-east.
        setback = 10.5 if level == 3 else 0
        b(wall,-setback/2,(y+back)/2,(low+high)/2,width-setback,y-back,high-low)
        span=width*.73
        count = 21 if level>=2 else 16
        for i in range(count):
            x=((i+.5)/count-.5)*span
            if x > width/2-setback-.55 or (level in (1,2) and i in (4,12)):
                continue
            cell = 15 if level<2 else (12 if (i+level)%4 else 13)
            north_window(frame,cells,x,y,(low+high)/2,span/count*(.76 if level<2 else .70),2.20,cell)
            if level==1:
                b("zijin_glass",x,y+.061,high-.37,span/count*.61,.105,.34)
        # Only the west end uses regular windows. The east end has the dining hall doors.
        for sign in (-1,):
            edge=sign*width/2
            for j in range(7):
                wy=back+(y-back)*(j+.55)/8.3
                z=(low+high)/2
                b("zijin_frame",edge+sign*.045,wy,z,.10,1.33,1.97)
                b("zijin_glass",edge+sign*.105,wy,z,.034,1.22,1.87)
                b("zijin_frame",edge+sign*.131,wy,z-.48,.034,1.22,.046)
                b("zijin_fascia",edge+sign*.13,wy,z-1.02,.245,1.47,.072)
        if level in (1,2):
            lip=y+.72
            upper=faces[level+1]+.38
            b("zijin_fascia",-width/2+.16,(y+back)/2,high-.11,.60,y-back+.74,.24)
            b("zijin_fascia",0,lip-.17,high-.11,width+.65,.63,.24)
            rim=width/2-1.17
            frame.face("entry_tile_roof",(-width/2-.3,upper,high+.65),
                       (rim,upper,high+.65),(rim,lip,high),(-width/2-.3,lip,high))
            b("zijin_fascia",-.738,upper,high+.66,width-.932,.19,.10)
    upper_front=faces[-1]
    roof(frame,-5.25,(upper_front+back)/2,15.58,width-10.5+.98,upper_front-back+1.05,1.74,2.87,depth*.38)
    for sign in (-1,1):
        x=sign*width*.43
        tw=width*.13
        ty=front-.57
        b("entry_mosaic",x,ty,6.92,tw,5.02,13.84)
        b("zijin_stone",x,ty,1.73,tw+.08,5.10,3.46)
        roof(frame,x,ty,13.93,tw+.62,5.77,1.03,1.65)
        surface=ty+2.57
        b("zijin_glass",x,surface,6.84,tw*.321,.092,12.19)
        photo_quad(frame,cells,14,x,surface+.054,6.84,tw*.317,12.17,north=True)
        for offset in (-tw*.158,0,tw*.158):
            b("zijin_frame",x+offset,surface+.062,6.84,.048,.049,12.19)
        b("zijin_fascia",x,surface,3.55,tw+.22,.51,.18)
    # Actual wall lettering from the third photograph, on the viewer's left.
    photo_quad(frame,cells,11,width*.388,front+2.01,5.10,1.86,.49,north=True)
    for x in (-.30,-.254,-.207,-.159,-.112):
        tx=x*width
        b("zijin_equipment",tx,upper_front+.77,12.69,1.54,.76,.86)
        for sign in (-1,1):
            frame.line("zijin_frame",(tx+sign*.60,upper_front+1.17,13.05),
                       (tx+sign*.18,upper_front+1.17,12.32),.046,6)
    for i in (-.29,.04,.32):
        x=width*i
        frame.line("zijin_duct",(x,-1,17.40),(x,-1,18.02),.14,10)
        b("zijin_fascia",x,-1,18.05,.43,.41,.09)


def condenser(frame, cells, x, wall, bottom, w, h, cell):
    b=frame.box
    mid=bottom+h/2
    for dx in (-w*.35,w*.35):
        b("metal",x+dx,wall-.34,bottom-.083,.072,.73,.10)
        frame.line("metal",(x+dx,wall-.06,bottom-.39),(x+dx,wall-.58,bottom-.10),.031)
    b("zijin_equipment",x,wall-.346,mid,w,.60,h)
    photo_quad(frame,cells,cell,x,wall-.650,mid,w-.07,h-.06)
    for j in range(6):
        b("zijin_frame",x+w/2+.005,wall-.34,mid+(j-2.5)*h*.12,.014,.33,.032)


def service(frame,width,depth,cells):
    b=frame.box
    y=-depth/2
    # Relative centers measured on a perspective-corrected view of the long wall.
    cols=(.025,.062,.123,.184,.320,.366,.410,.466,.508,.551,.608,.651,.695,
          .751,.797,.838,.885,.922,.977)
    for row,z in enumerate((5.49,9.52,13.53)):
        for idx,frac in enumerate(cols):
            if row==2 and idx<2:
                continue
            x=(frac-.5)*width
            short = idx in (2,18)
            h,w=(1.12,width*.025) if short else (2.36,width*.025)
            cz=z+(.46 if short else 0)
            cell=5 if short else (0,1,0,2,3,4,1,2,4,0,3)[(idx+4*row)%11]
            b("zijin_frame",x,y-.018,cz,w+.088,.069,h+.085)
            photo_quad(frame,cells,cell,x,y-.057,cz,w,h)
            b("zijin_fascia",x,y-.077,cz-h/2-.046,w+.075,.134,.063)
    # Slab joints at the base, with a pair of projecting bands under the machines.
    for i in range(1,round(width/1.52)):
        x=(i/round(width/1.52)-.5)*width
        b("zijin_joint",x,y-.012,1.8,.016,.025,3.57)
    for z in (.67,1.38,2.11,2.85):
        b("zijin_joint",0,y-.018,z,width,.027,.022)
    for z,projection in ((3.47,.30),(3.78,.44)):
        b("zijin_fascia",0,y-projection/2,z,width+.21,projection,.14)
    door=(.184-.5)*width
    for idx,frac in enumerate(cols):
        if idx==3 or .19<frac<.32:
            continue
        x=(frac-.5)*width
        h=1.13 if idx==2 else 2.16
        w=width*(.025 if idx<4 else .019)
        cz=1.76
        b("zijin_frame",x,y-.024,cz,w+.09,.075,h+.08)
        photo_quad(frame,cells,10,x,y-.065,cz,w,h)
    b("photo_stake",door,y-.055,1.47,1.94,.133,2.44)
    b("zijin_open",door,y-.13,1.46,1.71,.048,2.34)
    b("photo_stake",door+.74,y-.18,1.44,.14,.22,2.31)
    b("stone_light",door,y-.69,.26,3.68,1.37,.52)
    for j in range(3):
        h=(3-j)*.129
        b("bridge_stone",door,y-1.50-j*.32,h/2,4.38,.335,h)
    start,end=door-8.15,door-1.66
    for offset in (.46,1.77):
        frame.line("bridge_stone",(start,y-offset,.11),(end,y-offset,.51),.061)
        for step in range(5):
            t=step/4
            x=start+t*(end-start)
            base=.106+t*.40
            frame.line("metal",(x,y-offset,base),(x,y-offset,base+.92),.032,8)
        for h in (.32,.63,.91):
            frame.line("metal",(start,y-offset,.11+h),(end,y-offset,.51+h),.031,8)
    frame.face("bridge_stone",(start,y-1.78,.11),(end,y-1.78,.51),(end,y-.45,.51),(start,y-.45,.11))
    b("photo_canopy_glass",door,y-.71,3.36,4.45,1.42,.081)
    for dx in (-1.98,-.66,.66,1.98):
        b("metal",door+dx,y-.68,3.32,.055,1.38,.079)
        frame.line("metal",(door+dx,y-.06,3.00),(door+dx,y-1.11,3.29),.028)
    b("metal",door,y-1.40,3.32,4.46,.07,.082)
    px=door+4.08
    b("zijin_signedge",px,y-.091,2.94,3.73,.165,.96)
    photo_quad(frame,cells,9,px,y-.177,2.94,3.69,.92)
    # Pipes drop from the eave, kick over the cornice, and finish above the grass.
    for frac in (.009,.295,.580,.873):
        x=(frac-.5)*width
        frame.line("zijin_duct",(x,y-.31,15.45),(x,y-.15,15.15),.065,10)
        frame.line("zijin_duct",(x,y-.15,15.15),(x,y-.15,3.96),.065,10)
        frame.line("zijin_duct",(x,y-.15,3.96),(x,y-.46,3.80),.064,8)
        for j in (5.3,8,10.7,13.5):
            b("aerial_joint",x,y-.12,j,.17,.14,.038)
    for frac in (.069,.101,.488):
        condenser(frame,cells,(frac-.5)*width,y,3.89,1.00,.72,8)
    group=(.692,.720,.748,.776,.803,.830,.856)
    for j,frac in enumerate(group):
        condenser(frame,cells,(frac-.5)*width,y,3.89,1.20 if j<5 else 1.05,
                  1.56 if j<5 else .82,6 if j<3 else (7 if j<5 else 8))
    for a,bb in zip(group,group[1:]):
        x0,x1=(a-.5)*width,(bb-.5)*width
        frame.line("zijin_frame",(x0,y-.52,3.75),(x1,y-.52,3.75),.040)
    return door


def rain_garden(frame,width,depth,door):
    rng=random.Random(4169)
    y=-depth/2
    b=frame.box
    b("aerial_paver",door-1.3,y-5.46,.094,8.54,10.93,.122)
    for i in range(1,7):
        b("zijin_joint",door-1.3,y-i*1.52,.157,8.50,.023,.011)
    for j in (-1,0,1):
        b("zijin_joint",door-1.3+j*2.66,y-5.46,.157,.022,10.89,.011)
    for j in range(3):
        b("bridge_stone",door-4.23+j*2.68,y-5.23,.31,.57,.31,.30)
    left,right=door+3.10,width/2-1.05
    rows=[]
    for i in range(31):
        t=i/30
        x=left+t*(right-left)
        center=y-6.56-.35*math.sin(7*t)
        span=.24+1.02*min(1,9*t,9*(1-t))+.12*math.sin(12*t)
        edge_factor=min(1,8*t,8*(1-t))
        rows.append([(x,center+dist,.13+(h-.13)*edge_factor) for dist,h in (
            (-3.3,.14),(-span-.78,.62),(-span-.26,.43),(-span,.205),
            (span,.205),(span+.34,.48),(span+.96,.62),(3.32,.14))])
        if 0<i<30:
            for sign in (-1,1):
                for n in range(2+rng.randrange(3)):
                    ox=x+rng.uniform(-.34,.34)
                    oy=center+sign*(span+rng.uniform(-.12,.24))
                    for k in range(5):
                        heading=rng.uniform(0,math.tau)
                        bend=rng.uniform(.10,.29)
                        dx,dy=math.cos(heading)*bend,math.sin(heading)*bend
                        h=rng.uniform(.30,.61)
                        thick=rng.uniform(.022,.045)
                        frame.face("zijin_leaf" if k%3 else "zijin_sedge",
                                   (ox-thick,oy,.25),(ox+thick,oy,.25),
                                   (ox+dx,oy+dy,.25+h))
    strips=("zijin_bank","zijin_bank","zijin_soil","zijin_water","zijin_soil","zijin_bank","zijin_bank")
    for prev,curr in zip(rows,rows[1:]):
        for j,material in enumerate(strips):
            frame.face(material,prev[j],curr[j],curr[j+1],prev[j+1])
    # The narrow slab crosses the drainage channel at grass level.
    x,left_row=left+(right-left)*.37,rows[11]
    cy=(left_row[3][1]+left_row[4][1])/2
    b("bridge_stone",x,cy,.57,1.04,4.15,.16)
    for dx,off in ((-.03,-2.53),(5.2,2.50)):
        b("zijin_joint",x+dx,cy+off,.63,.55,.57,.046)


def waterfront_planting(frame,width,depth):
    # The long low retaining steps follow the garden edge facing the pond.
    front=depth/2
    for j in range(2):
        frame.box("bridge_stone",0,front+8.3+j*.54,.23-j*.074,width*.76,.56,.36-j*.13)
    frame.box("aerial_paver",0,front+7.32,.22,width*.76,1.48,.39)
    rng=random.Random(1304)
    for tx,dy,scale in ((.25,5.2,1.05),(-.32,5.6,.79),(-.10,4.6,.62)):
        x,y=tx*width,front+dy
        frame.line("trunk",(x,y,.06),(x+.11,y,2.5*scale),.19*scale,9)
        for i in range(8):
            angle=i*math.tau/8+rng.uniform(-.36,.36)
            reach=rng.uniform(1.7,3.25)*scale
            cx=x+reach*math.cos(angle)
            cy=y+reach*math.sin(angle)
            cz=(4.0+rng.uniform(.1,1.0))*scale
            frame.line("trunk",(x,y,1.7*scale),((cx+x)/2,(cy+y)/2,cz-.84*scale),.085*scale,8)
            frame.line("trunk",((cx+x)/2,(cy+y)/2,cz-.84*scale),(cx,cy,cz),.058*scale,7)
            for k in range(3):
                radii=(rng.uniform(1.35,2.10)*scale,rng.uniform(1.0,1.65)*scale,rng.uniform(.66,1.02)*scale)
                lx,ly=cx+rng.uniform(-.7,.7),cy+rng.uniform(-.64,.64)
                lz=cz+rng.uniform(-.17,.35)
                verts=[]
                for lat,count in ((-.99,1),(-.42,9),(.33,9),(.97,1)):
                    for m in range(count):
                        turn=math.tau*m/count+.18*lat
                        r=math.sqrt(1-lat**2)*rng.uniform(.86,1.10) if count>1 else 0
                        verts.append(frame.pos(lx+radii[0]*r*math.cos(turn),ly+radii[1]*r*math.sin(turn),lz+radii[2]*lat))
                faces=[]
                for m in range(9):
                    n=(m+1)%9
                    faces.extend(((0,1+n,1+m),(1+m,1+n,10+n,10+m),(10+m,10+n,19)))
                frame.geo.add(("leaf_0","leaf_1","leaf_3","leaf_5")[(i+k)%4],verts,faces)


def build(old, record, attach, remove):
    mesh = next(o for o in old.children_recursive if o.type=="MESH" and "aerial_wall" in o.data.materials)
    points=[mesh.matrix_world @ v.co for v in mesh.data.vertices]
    axis=(points[1]-points[0]).xy.normalized()
    normal=photo.Vector((-axis.y,axis.x))
    along=[p.xy.dot(axis) for p in points]
    across=[p.xy.dot(normal) for p in points]
    width,depth=max(along)-min(along),max(across)-min(across)
    center=axis*(max(along)+min(along))/2+normal*(max(across)+min(across))/2
    frame=photo.Frame(NAME,center,math.atan2(axis.y,axis.x))
    materials()
    cells=[]
    waterfront(frame,width,depth,cells)
    waterfront_planting(frame,width,depth)
    door=service(frame,width,depth,cells)
    rain_garden(frame,width,depth,door)
    parent=old.parent
    remove(old)
    node=attach(frame,parent)
    node["campusId"]="P04"
    map_photographs(node,cells)
    node["eastEntry"]=list(frame.pos(width/2,0,0).xy)+[frame.angle+math.pi/2,depth]
    side=frame.view((door-8,-depth/2-40,5.5),(-width*.07,-depth/2,6.8),"查看学生社区侧门与浅沟")
    front=frame.view((-width*.27,depth/2+54,15.2),(0,depth/2-2,8.15),"查看临水立面与蓝瓦叠檐")
    record.update(evidence="实拍与航拍参照",
                  description="临水面有蓝瓦叠檐和两端通高楼梯窗。另一侧的长墙设学生社区侧门，窗下成排布置空调外机，门前有扶手坡道和种着水生植物的浅沟。",
                  reference="三张实拍对照同栋餐厅的两面，窗列与标牌参照近照，建筑沿用航拍定位。尺寸、坡度和浅沟深度按照片估算。",
                  streetView={**side,"daylight":True},courtyardView={**front,"daylight":True})
