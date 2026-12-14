from pathlib import Path
import argparse
import json
import math
import random
import sys
from collections import defaultdict

import bpy
import numpy as np
from mathutils import Vector
from mathutils.geometry import delaunay_2d_cdt


rng = random.Random(46213)
S = .9607677852073636

def xy(x, y):
    return ((x - 672) * S, (437 - y) * S)

def xy_path(points):
    return [xy(*p) for p in points]

def clip(v, low, high):
    return min(high, max(low, v))

def linear(c):
    return ((c + .055) / 1.055) ** 2.4 if c > .04045 else c / 12.92

def rgb(hex_code):
    return tuple(linear(int(hex_code[i:i+2], 16) / 255) for i in range(0,6,2))

materials = {}
def material(name, color, rough=.75, metal=0, uv_size=2, image=None):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    p = m.node_tree.nodes.get("Principled BSDF")
    m.diffuse_color = (*rgb(color),1)
    p.inputs["Base Color"].default_value = m.diffuse_color
    p.inputs["Roughness"].default_value = rough
    p.inputs["Metallic"].default_value = metal
    if image is not None:
        tex = m.node_tree.nodes.new("ShaderNodeTexImage")
        tex.image = image
        m.node_tree.links.new(tex.outputs["Color"], p.inputs["Base Color"])
    materials[name] = (m,uv_size)
    return m

def configure_water(water):
    water.diffuse_color = (*rgb("389C7A"), 1)
    nodes = water.node_tree.nodes
    shader = nodes.get("Principled BSDF")
    shader.inputs["Base Color"].default_value = water.diffuse_color
    shader.inputs["Roughness"].default_value = .22
    shader.inputs["Metallic"].default_value = 0
    shader.inputs["Coat Weight"].default_value = .25
    shader.inputs["Coat Roughness"].default_value = .18

    noise = next((node for node in nodes if node.type == "TEX_NOISE"), None)
    if noise is None:
        noise = nodes.new("ShaderNodeTexNoise")
    noise.inputs["Scale"].default_value = 160
    noise.inputs["Detail"].default_value = 2
    bump = next((node for node in nodes if node.type == "BUMP"), None)
    if bump is None:
        bump = nodes.new("ShaderNodeBump")
    bump.inputs["Strength"].default_value = .25
    bump.inputs["Distance"].default_value = .14
    links = water.node_tree.links
    links.new(noise.outputs["Fac"], bump.inputs["Height"])
    links.new(bump.outputs["Normal"], shader.inputs["Normal"])


def file_image(name):
    file = args.assets / "materials" / name
    if file.is_file() and file.stat().st_size > 2048:
        return bpy.data.images.load(str(file), check_existing=True)
    return None

def grain_image(name, color, strength, seed):
    random_image = np.random.default_rng(seed)
    w = 384
    grain = random_image.normal(0, strength, (w, w))
    gravel = random_image.random((w, w))
    grain += np.where(gravel < .12, -.035, np.where(gravel > .92, .045, 0))
    pixels = np.zeros((w,w,4), dtype=np.float32)
    pixels[:,:,:3] = np.clip(np.asarray(color)[None,None,:]+grain[:,:,None],0,1)
    pixels[:,:,3] = 1
    tex = bpy.data.images.new(name, width=w, height=w)
    tex.pixels.foreach_set(pixels.ravel())
    tex.pack()
    return tex

def setup_materials():
    stone = file_image("stone.jpg")
    grass = file_image("grass.jpg")
    paving = file_image("paving.jpg")
    material("grass", "596843", .96, uv_size=2.7, image=grass)
    material("lawn_far", "556441", 1)
    material("forest", "314633", .94)
    material("hills", "4b6047", 1)
    material("gravel", "818071", .94, uv_size=1.15,
             image=grain_image("Aggregate", rgb("818071"), .02, 6))
    material("asphalt", "454750", .9, uv_size=1.05,
             image=grain_image("Asphalt aggregate", rgb("494b50"), .012, 11))
    material("sidewalk", "c4b8a2", .89, uv_size=2.4, image=paving)
    material("sidewalk_edge", "9c988a", .82)
    material("stone", "b9b8b1", .83, uv_size=1.7, image=stone)
    material("bridge_stone", "b3b1a7", .75, uv_size=1.5,
             image=grain_image("Granite grain", rgb("b3b1a7"), .035, 26))
    material("stone_light", "d3cdbf", .83)
    material("stone_dark", "999381", .85)
    material("wall_shadow", "938e84", .95)
    for i, col in enumerate(("d7cbb9","d1c4b1","d5c9b7","d6c9bc","cfc4b5","d4c5ad")):
        material(f"tile_{i}", col, .74)
    for i, col in enumerate(("456577","507687","5c7e8d","73919a","597582","62747c","334954","3b4f55")):
        material(f"glass_{i}", col, .175, .47)
    material("mullion", "4c5252", .64, .35)
    material("roof", "354958", .77)
    material("roof_band", "475767", .79)
    material("gold", "bc8a30", .36, .54)
    material("wall_letter", "8b2527", .62, .25)
    material("flag", "c63331", .57)
    material("white", "dad7c8", .79)
    material("metal", "727d7f", .45, .56)
    material("dark_metal", "333d38", .72, .33)
    material("yellow", "bfa24f", .85)
    material("trunk", "624f39", .95)
    for i, col in enumerate(("344f2e","526734","597641","315840","7c8847","527858","203e2c")):
        material(f"leaf_{i}", col, .93)
    configure_water(material("water", "389C7A"))

# Geometry is grouped by feature and material to keep browser draw calls low.
class Geometry:
    def __init__(self, name):
        self.name = name
        self.parts = defaultdict(lambda: ([], []))

    def add(self, mat, vertices, faces):
        verts, polys = self.parts[mat]
        shift = len(verts)
        verts.extend(vertices)
        polys.extend(tuple(shift+i for i in face) for face in faces)

    def box(self, mat, pos, size, turn=0):
        cx,cy,cz=pos
        a,b,c=(s/2 for s in size)
        co,si=math.cos(turn),math.sin(turn)
        verts=[(cx+co*x-si*y,cy+si*x+co*y,cz+z)
               for x,y,z in [(-a,-b,-c),(a,-b,-c),(a,b,-c),(-a,b,-c),
                              (-a,-b,c),(a,-b,c),(a,b,c),(-a,b,c)]]
        self.add(mat, verts, ((3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)))

    def tube(self, mat, a, b, radius, taper=1, sides=7):
        a,b=Vector(a),Vector(b)
        diff=b-a
        if diff.length < .002: return
        axial=diff.normalized()
        u=axial.cross(Vector((0,0,1) if abs(axial.z)<.95 else (0,1,0))).normalized()
        v=axial.cross(u)
        offsets=[math.cos(math.tau*i/sides)*u + math.sin(math.tau*i/sides)*v for i in range(sides)]
        verts=[tuple(p+r*d) for p,r in ((a,radius),(b,radius*taper)) for d in offsets]
        faces=[(i,(i+1)%sides,(i+1)%sides+sides,i+sides) for i in range(sides)]
        faces += [tuple(reversed(range(sides))),tuple(range(sides,2*sides))]
        self.add(mat, verts, faces)

    def quad(self, mat, a,b,c,d):
        self.add(mat, [a,b,c,d],[(0,1,2,3)])

    def make(self):
        parent=bpy.data.objects.new(self.name,None)
        bpy.context.collection.objects.link(parent)
        for key,(verts,faces) in self.parts.items():
            if not faces: continue
            material, size = materials[key]
            mesh=bpy.data.meshes.new(self.name + " " + key)
            mesh.from_pydata(verts,[],faces)
            mesh.materials.append(material)
            mesh.update()
            uv=mesh.uv_layers.new(name="Surface UV")
            axes=((1,2),(0,2),(0,1))
            for poly in mesh.polygons:
                u,v=axes[max(range(3),key=lambda i:abs(poly.normal[i]))]
                for i in poly.loop_indices:
                    xyz=mesh.vertices[mesh.loops[i].vertex_index].co
                    uv.data[i].uv = (xyz[u]/size,xyz[v]/size)
            obj=bpy.data.objects.new(self.name+" · "+key,mesh)
            bpy.context.collection.objects.link(obj)
            obj.parent=parent
        return parent

def contains(p,loop):
    x,y=p
    inside=False
    j=len(loop)-1
    for i,(a,b) in enumerate(loop):
        c,d=loop[j]
        if (b>y)!=(d>y) and x < (c-a)*(y-b)/(d-b)+a:
            inside=not inside
        j=i
    return inside

def flat(geo, name, loop, z):
    geo.add(name,[(x,y,z) for x,y in loop],[tuple(range(len(loop)))])

def create_ground():
    ground=Geometry("Campus ground and water")
    waters=[xy_path(loop) for loop in plan["waters"]]
    boundary=xy_path([[-145,-138],[1495,-138],[1495,1035],[-145,1035]])
    verts=[]; edges=[]
    for ring in [boundary,*waters]:
        n=len(verts)
        verts.extend(Vector(p) for p in ring)
        edges.extend((n+i,n+(i+1)%len(ring)) for i in range(len(ring)))
    result=delaunay_2d_cdt(verts,edges,[],0,.005)
    coords,_,faces,*_=result
    for face in faces:
        tri=[coords[i] for i in face]
        centroid=sum(tri,Vector((0,0)))/len(tri)
        flooded=any(contains(centroid,water) for water in waters)
        z=-1.24 if flooded else 0
        ground.add("water" if flooded else "grass",[(v.x,v.y,z) for v in tri],[tuple(range(len(tri)))])
    for ring in waters:
        for i,a in enumerate(ring):
            b=ring[(i+1)%len(ring)]
            ground.quad("stone_dark", (*a,0),(*a,-1.30),(*b,-1.30),(*b,0))
    ground.make()
    return waters

def road_strip(geo,path,width,z,kind,curbs=False):
    for a,b in zip(path,path[1:]):
        ax,ay=a; bx,by=b
        dist=math.hypot(bx-ax,by-ay)
        if dist<.01: continue
        ux,uy=(bx-ax)/dist,(by-ay)/dist
        px,py=-uy*width/2,ux*width/2
        geo.quad(kind,(ax+px,ay+py,z),(ax-px,ay-py,z),(bx-px,by-py,z),(bx+px,by+py,z))
        if curbs:
            t=math.atan2(uy,ux)
            for sign in (-1,1):
                gx,gy=(ax+bx)/2+sign*px,(ay+by)/2+sign*py
                geo.box("sidewalk_edge",(gx,gy,z+.09),(dist+.045,.24,.19),t)
                geo.box("sidewalk",(gx-sign*uy*1.25,gy+sign*ux*1.25,z+.065),(dist+.06,2.53,.11),t)

def build_roads():
    roads=Geometry("Asphalt, curbs and paved plaza")
    for road in plan["roads"]:
        points=xy_path(road["path"])
        road_strip(roads,points,road["size"]*S,.033,"asphalt",road["size"]<15)
    paths=[
        ([[552,324],[589,317],[631,322],[667,333],[698,354],[725,386],[753,419]],8.4),
        ([[532,378],[547,405],[595,452],[612,481],[615,513]],4.4),
        ([[683,248],[688,217],[709,150],[719,110]],10),
        ([[664,310],[661,320],[675,334]],10),
        ([[631,248],[634,230],[645,188],[648,153],[655,116]],9),
    ]
    for path,w in paths: road_strip(roads,xy_path(path),w,.052,"asphalt",True)
    road_strip(roads,xy_path([[724,270],[749,280],[779,282]]),7.7,.043,"asphalt",True)
    plaza=xy_path([[548,327],[579,313],[622,319],[649,335],[634,350],[600,343],[561,342],[548,353]])
    flat(roads,"sidewalk",plaza,.079)
    for path in [
        [[721,461],[729,442],[735,420],[732,395],[715,379]],
        [[541,350],[527,359],[519,380],[528,393]],
        [[751,414],[771,422],[790,423],[811,422]],
    ]:
        road_strip(roads,xy_path(path),2.5,.073,"sidewalk")
    for center, a in [((662,332),-17),((696,353),-31),((674,227),84)]:
        x,y=xy(*center)
        ang=math.radians(a)
        for sign in (1,-1):
            u=sign*2.15
            def pt(t,v,z=.069): return (x+t*math.cos(ang)-v*math.sin(ang),y+t*math.sin(ang)+v*math.cos(ang),z)
            roads.quad("white",pt(-2,u-.08),pt(1.3,u-.08),pt(1.3,u+.08),pt(-2,u+.08))
            roads.add("white",[pt(1.3,u-.46),pt(2.24,u),pt(1.3,u+.46)],[(0,1,2)])
    roads.make()

def window_plaza():
    g=Geometry("仁德楼 · façade, roof and entrances")
    cx,cy=xy(577,359)
    a=math.radians(-12)
    co,si=math.cos(a),math.sin(a)
    def pos(x,y,z): return (cx+co*x-si*y,cy+si*x+co*y,z)
    def box(mat,x,y,z,w,d,h,turn=0): g.box(mat,pos(x,y,z),(w,d,h),a+turn)
    box("wall_shadow",0,0,18.8,34.9,39.1,37.4)
    box("stone_dark",0,0,.29,37.0,41.9,.58)
    for level,width,depth,h in [(4.25,36.35,40.35,.42),(34.05,36.8,40.9,.52),
        (36.8,37.65,41.3,.55),(39.6,38.6,42.5,.92),(40.3,40.1,43.7,.45)]:
        box("stone_light",0,0,level,width,depth,h)
    # Sloped roof and thin, dark drip edge.
    roof_values=[(-20,-21.7,40.48),(20,-21.7,40.48),(20,21.7,40.48),(-20,21.7,40.48),
                 (-15.6,-16.5,42.45),(15.6,-16.5,42.45),(15.6,16.5,42.45),(-15.6,16.5,42.45)]
    g.add("roof",[pos(*xyz) for xyz in roof_values],[(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7),(4,5,6,7)])
    box("roof_band",0,0,40.52,40.2,43.9,.17)
    for side in range(4):
        theta=math.pi*side/2
        cos_,sin_=math.cos(theta),math.sin(theta)
        front=side%2==0
        d=19.63 if front else 17.55
        w=35.3 if front else 39.35
        def face(mat,x,h,ww,hh,offset=0,depth=.10):
            p=d+offset
            box(mat,x*cos_+p*sin_,-x*sin_+p*cos_,h,ww,depth,hh,-theta)
        # Broad panels, narrow side stacks and recessed glass modules.
        ends=[(-w*.36,5.3), (0,11.95 if front else 10.7), (w*.36,5.3)]
        for center,width in ends:
            face("mullion",center,19.2,width+.23,28.5,.00,.22)
            cols=5 if width>8 else 2
            for row in range(11):
                for col in range(cols):
                    pane_width=width/cols
                    pane_x=center-width/2+pane_width*(col+.5)
                    z=5.66+2.54*row
                    key=f"glass_{rng.randrange(8)}"
                    face(key,pane_x,z,pane_width-.07,2.44,.138,.10)
                    face("mullion",pane_x,z-1.12,pane_width,.045,.211,.10)
                    if rng.random()<.04:
                        face("glass_5",pane_x,z-.91,pane_width-.22,.24,.285,.10)
        strips=[-w*.469,-w*.247,-w*.196,w*.196,w*.247,w*.469]
        for idx,x in enumerate(strips):
            face("wall_shadow",x,20,1.31,33,.12,.40)
            for row in range(48):
                face(f"tile_{(idx+row*5)%6}",x,3.68+.685*row,1.235,.671,.33,.15)
        for sign in (-1,1):
            for row in range(11):
                face("mullion",sign*w*.223,5.67+2.54*row,.95,1.48,.138,.18)
                face(f"glass_{rng.randrange(8)}",sign*w*.223,5.67+2.54*row,.81,1.34,.252,.076)
        for col in range(14):
            x=(-.447+.066*col)*w
            face("stone_light",x,38.27,w*.061,1.67,.06,.42)
            face("glass_6",x,38.25,w*.044,.79,.302,.083)
        for row in range(4):
            for col in range(20):
                x=(-.475+.05*col)*w
                if side==2 and abs(x)<7.2: continue
                face(f"tile_{(col+row*3+side)%6}",x,.62+.88*row,w*.049,.857,.20,.13)
    box("glass_6",0,-19.73,1.94,12.6,.19,3.75)
    for x in np.linspace(-5.75,5.75,7):
        box("mullion",float(x),-19.91,2.02,.11,.18,3.77)
    box("stone_light",0,-22.1,4.34,17.8,5.2,.66)
    box("mullion",0,-22.2,3.969,15.3,4.2,.09)
    for x in [-7.15,-5.35,5.35,7.15]:
        box("stone_light",x,-23.1,1.97,.85,.88,3.92)
        box("stone_dark",x,-23.1,.145,1.06,1.06,.28)
    for row in range(6):
        box("stone_light",0,-26.8+row*.41,.10*(row+1),17.05,.56,.2*(row+1))
    # Door approach and a low glazed vestibule beside the main canopy.
    box("sidewalk",0,-29.1,.065,27,8.8,.11)
    box("glass_6",12,-22.2,1.3,5.8,3.2,2.60)
    box("mullion",12,-22.2,2.63,6,3.4,.18)
    for col in range(7): box("metal",9.3+.89*col,-23.9,1.30,.061,.08,2.60)
    g.make()
    return pos,a

def text_mesh(name, inscription, pos, size, mat, angle, font):
    curve=bpy.data.curves.new(name,"FONT")
    curve.body=inscription
    curve.font=font
    curve.align_x='CENTER'
    curve.align_y='CENTER'
    curve.size=size
    curve.extrude=.021
    curve.bevel_depth=.006
    obj=bpy.data.objects.new(name,curve)
    bpy.context.collection.objects.link(obj)
    obj.location=pos
    obj.rotation_euler=(math.pi/2,0,angle)
    curve.materials.append(materials[mat][0])
    bpy.ops.object.select_all(action='DESELECT')
    bpy.context.view_layer.objects.active=obj
    obj.select_set(True)
    bpy.ops.object.convert(target='MESH')
    obj=bpy.context.view_layer.objects.active
    obj.select_set(False)
    return obj


def bridge_height(s, length):
    return .12 + 4.3 * max(0, math.cos(math.pi*s/length))**1.35

def bridge(first, second, width, name, font, decorated=True):
    ax,ay=first; bx,by=second
    length=math.hypot(bx-ax,by-ay)
    ux,uy=(bx-ax)/length,(by-ay)/length
    vx,vy=-uy,ux
    cx,cy=(ax+bx)/2,(ay+by)/2
    turn=math.atan2(uy,ux)
    h=lambda x: bridge_height(x,length)
    def p(x,y,z): return (cx+ux*x+vx*y,cy+uy*x+vy*y,z)
    def b(m,x,y,z,w,d,t): g.box(m,p(x,y,z),(w,d,t),turn)

    g=Geometry(name)
    arches=[(-.287*length,.106*length,2.9),(0,.170*length,3.67),(.287*length,.106*length,2.9)]
    bottom=[(-length/2,-1.65)]
    for a,r,apex in arches:
        for k in range(25):
            t=math.pi*(1-k/24)
            bottom.append((a+r*math.cos(t),-1.46+apex*math.sin(t)))
    bottom.append((length/2,-1.65))
    for left,right in zip(bottom,bottom[1:]):
        x,z=left; y,j=right
        g.quad("bridge_stone",p(x,-width/2,z),p(y,-width/2,j),p(y,-width/2,h(y)),p(x,-width/2,h(x)))
        g.quad("bridge_stone",p(y,width/2,j),p(x,width/2,z),p(x,width/2,h(x)),p(y,width/2,h(y)))
        g.quad("stone_dark",p(x,-width/2,z),p(x,width/2,z),p(y,width/2,j),p(y,-width/2,j))
    for sign in (-1,1):
        edge=sign*width/2
        for center,radius,apex in arches:
            for k in range(17):
                t=math.pi*(1-(k+.04)/17)
                t2=math.pi*(1-(k+.94)/17)
                def arch(ang,add):
                    return p(center+(radius+add)*math.cos(ang),edge+sign*.031,-1.46+(apex+add)*math.sin(ang))
                g.quad("stone_light",arch(t,0),arch(t2,0),arch(t2,.24),arch(t,.24))
    sections=23
    for i in range(sections):
        s=-length/2+length*i/sections
        t=-length/2+length*(i+1)/sections
        z=.05+h(s); zz=.05+h(t)
        g.quad("sidewalk",p(s,-width/2,z),p(t,-width/2,zz),p(t,width/2,zz),p(s,width/2,z))
        g.quad("asphalt",p(s,-width/2+1.55,z+.025),p(t,-width/2+1.55,zz+.025),
               p(t,width/2-1.55,zz+.025),p(s,width/2-1.55,z+.025))
        for sign in (-1,1):
            edge=sign*(width/2-.15)
            b("stone",s,edge,z+.80,.52,.53,1.6)
            b("stone_light",s,edge,z+1.53,.59,.61,.17)
            b("stone_dark",s,edge,z+.09,.67,.65,.15)
            if decorated:
                ox=edge+sign*.294
                for q in (0,1):
                    curl=[]
                    for k in range(12):
                        r=.164-.0117*k
                        a=.52*k+math.pi*q
                        curl.append(p(s+.10*math.cos(q*math.pi)+r*math.cos(a),ox,z+1.23+r*math.sin(a)))
                    for u,v in zip(curl,curl[1:]): g.tube("stone_dark",u,v,.024,.97,4)
            clips=((.13,.88), (1.24,1.36))
            for lo,hi in clips:
                g.quad("bridge_stone",p(s+.09,edge+sign*.16,z+lo),p(t-.09,edge+sign*.16,zz+lo),
                       p(t-.09,edge+sign*.16,zz+hi),p(s+.09,edge+sign*.16,z+hi))
                g.quad("bridge_stone",p(t-.09,edge-sign*.16,zz+lo),p(s+.09,edge-sign*.16,z+lo),
                       p(s+.09,edge-sign*.16,z+hi),p(t-.09,edge-sign*.16,zz+hi))
                g.quad("stone_light",p(s+.09,edge-sign*.16,z+hi),p(t-.09,edge-sign*.16,zz+hi),
                       p(t-.09,edge+sign*.16,zz+hi),p(s+.09,edge+sign*.16,z+hi))
            if decorated:
                pole=z+3.63
                g.tube("metal",p(s,edge,z+1.52),p(s,edge,pole),.027,.82,6)
                cloth=[]
                for j in range(7):
                    for k in range(5):
                        u=j/6; v=k/4
                        cloth.append(p(s+1.22*u,edge+.16*math.sin(u*6.7+i*.63)*u,pole-v*1.08-.23*u*u))
                g.add("flag",cloth,[(j*5+k,(j+1)*5+k,(j+1)*5+k+1,j*5+k+1) for j in range(6) for k in range(4)])
    if decorated:
        deck=h(0)
        b("stone_light",0,width/2-.085,deck+.67,2.82,.42,.99)
        text_mesh("桥身金字",("济 世 桥" if name.startswith("济世桥") else "安 邦 桥"),p(0,width/2+.143,deck+.69),.44,"gold",turn+math.pi,font)
    g.make()
    return p,length

def tree_geo(geo, x, y, height, seed):
    gen=random.Random(seed)
    lean=(gen.uniform(-.75,.75),gen.uniform(-.68,.68))
    base=(x,y,0)
    trunk=(x+lean[0]*.4,y+lean[1]*.4,height*.52)
    apex=(x+lean[0],y+lean[1],height*.91)
    geo.tube("trunk",base,trunk,height*.032,.66,9)
    geo.tube("trunk",trunk,apex,height*.021,.45,7)
    crown=height*gen.uniform(.34,.48)
    for branch in range(11):
        a=branch*2.39996+gen.uniform(-.2,.2)
        breadth=gen.uniform(.38,1.05)*crown
        z=height*(.57+.39*gen.random())
        branch_end=Vector((x+math.cos(a)*breadth,y+math.sin(a)*breadth,z))
        geo.tube("trunk",trunk,branch_end,height*.009,.25,5)
        for k in range(27):
            a=gen.random()*math.tau
            b=gen.uniform(-1,1)
            r=crown*(.16+.44*gen.random())
            rr=r*math.sqrt(1-b*b)
            center=branch_end+Vector((rr*math.cos(a),rr*math.sin(a),r*b*.78))
            length=gen.uniform(.25,.60)*height/8
            theta=gen.random()*math.tau
            axis=Vector((math.cos(theta),math.sin(theta),gen.uniform(-.64,.64)))*length
            cross=axis.cross(Vector((0,0,1))).normalized()*length*gen.uniform(.35,.63)
            bend=Vector((0,0,length*.24))
            verts=[tuple(center-axis),tuple(center+cross),tuple(center+axis),tuple(center-cross),tuple(center+bend)]
            geo.add("leaf_"+str(gen.randrange(7)),verts,[(0,1,4),(1,2,4),(2,3,4),(3,0,4)])

def palm_geo(geo,x,y,h,seed):
    gen=random.Random(seed)
    cap=Vector((x+.46,y-.35,h))
    for i in range(16):
        a=i/16; b=(i+1)/16
        geo.tube("trunk",(x+.46*a*a,y-.35*a*a,a*h),(x+.46*b*b,y-.35*b*b,b*h),.39-.15*a,.98,9)
    for f in range(17):
        a=f*2.39996
        length=gen.uniform(2.2,4.9)
        u=Vector((math.cos(a),math.sin(a),0))
        n=Vector((-math.sin(a),math.cos(a),0))
        def middle(t):
            return cap+u*t*length+Vector((0,0,1.10*math.sin(t*math.pi)-1.24*t*t))
        for j in range(1,10):
            t=j/10
            p=middle(t)
            geo.tube("leaf_4",middle(t-.1),p,.045,.9,4)
            for side in (-1,1):
                q=middle(t+.092)+n*side*(.93*math.sin(t*math.pi))
                q.z-=.18+.34*t
                geo.add(f"leaf_{gen.randrange(2,6)}",[tuple(p),tuple(q),tuple(middle(t+.065)),tuple((p+q)/2+n*.10)],
                        [(0,1,3),(1,2,3),(2,0,3)])

def landscaping(waters, font):
    veg=Geometry("乔木、棕榈、岸边灌木")
    prop=Geometry("路灯、入口指示和铺地")
    plant_zones=[
        ([526,365],[547,414],10),([562,386],[596,418],5),([601,330],[639,343],5),
        ([634,309],[657,327],8),([645,337],[685,357],11),([592,300],[616,311],5),
        ([705,294],[728,365],19),([746,321],[780,388],20),([732,399],[765,434],9),
        ([753,431],[795,455],15),([488,273],[516,318],10),([509,413],[548,485],18),
        ([589,443],[623,482],10),([604,525],[666,541],12),
    ]
    for a,b,count in plant_zones:
        for i in range(count):
            u=rng.uniform(a[0],b[0]); v=rng.uniform(a[1],b[1]); x,y=xy(u,v)
            if any(contains((x,y),ring) for ring in waters): continue
            if any(contains((u,v),item["outline"]) for item in plan["buildings"]): continue
            tree_geo(veg,x,y,rng.uniform(3.0,10.1),rng.randrange(590220))
    for i,(u,v,h) in enumerate([(539,371,13),(548,378,12),(550,388,14),(616,324,10),(626,326,13),(635,326,11),(704,344,12),(712,356,10)]):
        x,y=xy(u,v); palm_geo(veg,x,y,h,i+451)
    for path in [[[681,316],[693,333],[712,365],[730,386]],
                 [[557,324],[577,320],[608,324],[639,329]],
                 [[692,226],[707,183],[715,150]],[[748,422],[767,424],[805,428]]]:
        for i,(x,y) in enumerate(xy_path(path)):
            h=6.45
            prop.tube("metal",(x,y,0),(x,y,h),.091,.73,8)
            prop.tube("metal",(x,y,h),(x+.55,y,h+.44),.065,.78,6)
            prop.tube("metal",(x+.55,y,h+.44),(x+1.47,y,h+.5),.052,.84,6)
            prop.box("dark_metal",(x+1.45,y,h+.49),(.55,.27,.14))
            prop.box("white",(x+1.45,y,h+.407),(.43,.21,.031))
    for u,v in [(711,397),(726,411),(737,419),(754,418),(779,424)]:
        x,y=xy(u,v)
        prop.box("stone_dark",(x,y,.15),(1.52,1.35,.26))
        prop.box("dark_metal",(x,y,1.13),(.33,.33,2.07))
        prop.box("stone_light",(x,y,1.62),(.24,.24,.83))
    x,y=xy(706,325)
    prop.box("dark_metal",(x,y,1.17),(.14,.14,2.34))
    prop.box("wall_letter",(x,y,2.23),(.08,1.58,.85))
    text_mesh("广场导向牌","仁德楼",(x+.10,y,2.24),.22,"white",math.pi/2,font)
    veg.make()
    prop.make()

def keep_objects(names):
    mesh_base=bpy.data.objects.get("Qishan campus planning model")
    if not mesh_base: raise ValueError("Missing campus scene root")
    def remove_tree(ob):
        for child in list(ob.children): remove_tree(child)
        bpy.data.objects.remove(ob,do_unlink=True)
    for obj in list(mesh_base.children):
        if obj.name not in names: remove_tree(obj)
    for ob in bpy.data.objects:
        if ob.get("id") in ("P03","B01"):
            remove_tree(ob)
    # The imported campus blocks use the same map coordinates as the detailed scene.
    for ob in bpy.data.objects:
        if ob.type!="MESH": continue
        parent=ob
        while parent and parent!=mesh_base: parent=parent.parent
        if parent!=mesh_base: continue
        cursor=ob
        while cursor and not cursor.get("id"): cursor=cursor.parent
        if not cursor: continue
        identity=cursor["id"]
        if identity in ("P01","P02"):
            for m in ob.data.materials:
                if m and m.use_nodes:
                    p=m.node_tree.nodes.get("Principled BSDF")
                    p.inputs["Roughness"].default_value=.74
    return mesh_base

def inverse_satellite(gx,gy):
    px=gx/S+672
    py=437-gy/S
    mx=.8953282031156687*px-.015134710870715096*py+334.83172146671905
    my=.015134710870715096*px+.8953282031156687*py+182.20415138123434
    lon=(108925+mx/256)*360/(2**17)-180
    lat=math.degrees(math.atan(math.sinh(math.pi*(1-2*(55702+my/256)/2**17))))
    return lon,lat

def gcj_delta(lon,lat):
    x,y=lon-105,lat-35
    tt=(20*math.sin(6*x*math.pi)+20*math.sin(2*x*math.pi))*2/3
    dy=-100+2*x+3*y+.2*y*y+.1*x*y+.2*math.sqrt(abs(x))+tt
    dy+=(20*math.sin(y*math.pi)+40*math.sin(y/3*math.pi))*2/3
    dy+=(160*math.sin(y/12*math.pi)+320*math.sin(y*math.pi/30))*2/3
    dx=300+x+2*y+.1*x*x+.1*x*y+.1*math.sqrt(abs(x))+tt
    dx+=(20*math.sin(x*math.pi)+40*math.sin(x/3*math.pi))*2/3
    dx+=(150*math.sin(x/12*math.pi)+300*math.sin(x/30*math.pi))*2/3
    e=.006693421622965943
    magic=1-e*math.sin(math.radians(lat))**2
    return (dx*180/(6378245/math.sqrt(magic)*math.cos(math.radians(lat))*math.pi),
            dy*180/(6378245*(1-e)/magic**1.5*math.pi))

def terrain():
    tiles={}
    for filename in (args.assets/"dem").glob("[0-9]*-[0-9]*.png"):
        tx,ty=map(int,filename.stem.split("-"))
        image=bpy.data.images.load(str(filename),check_existing=True)
        image.colorspace_settings.name="Non-Color"
        w,h=image.size
        if (w,h)!=(256,256): continue
        rgba=np.zeros(w*h*4,dtype=np.float32)
        image.pixels.foreach_get(rgba)
        color=np.rint(255*rgba.reshape((h,w,4))[::-1,:,:3])
        tiles[(tx,ty)]=(color[:,:,0]*256+color[:,:,1]+color[:,:,2]/256)-32768
        bpy.data.images.remove(image)

    def sample(x,y):
        lon,lat=inverse_satellite(x,y)
        gx,gy=gcj_delta(lon,lat)
        lon-=gx;lat-=gy
        x=(lon+180)/360*(2**13)
        y=(1-math.asinh(math.tan(math.radians(lat)))/math.pi)/2*(2**13)
        row,col=math.floor(y), math.floor(x)
        tile=tiles.get((col,row))
        if tile is None: return None
        return float(tile[clip(int((y-row)*256),0,255),clip(int((x-col)*256),0,255)])
    z0=sample(0,0)
    if z0 is None:
        print("DEM unavailable at campus anchor")
        return False
    # Keep the historical campus plan level, with the regional terrain blending around it.
    g=Geometry("旗山地形 · Mapzen terrain tiles")
    xs=list(range(-5000,2651,32))
    ys=list(range(-3450,3851,32))
    grid={}
    elev=[]
    for i,x in enumerate(xs):
        for j,y in enumerate(ys):
            z=sample(x,y)
            if z is None: continue
            elev.append(z)
            blend=clip((max(abs(x)/1.50,abs(y))-475)/420,0,1)
            grid[(i,j)]=(x,y,blend*(z-z0)-2.5)
    for i in range(len(xs)-1):
        for j in range(len(ys)-1):
            keys=[(i,j),(i+1,j),(i+1,j+1),(i,j+1)]
            if any(k not in grid for k in keys): continue
            pts=[grid[k] for k in keys]
            h=sum(v[2] for v in pts)/4
            mat="forest" if h>47 else "hills" if h>18 else "lawn_far"
            g.quad(mat,*pts)
    g.make()
    print(f"DEM sample base {z0:.1f} m; tile height range {min(elev):.1f} to {max(elev):.1f} m")
    return True

def aim(obj,to):
    obj.rotation_euler=(Vector(to)-obj.location).to_track_quat('-Z','Y').to_euler()

def world_and_camera(context):
    scene=bpy.context.scene
    scene.unit_settings.system="METRIC"
    scene.world=bpy.data.worlds.new("旗山日落")
    scene.world.use_nodes=True
    tree=scene.world.node_tree
    background=tree.nodes.get("Background")
    file=args.assets/"materials"/"sky.hdr"
    if file.is_file() and file.stat().st_size > 100000:
        tex=tree.nodes.new("ShaderNodeTexEnvironment")
        tex.image=bpy.data.images.load(str(file),check_existing=True)
        coords=tree.nodes.new("ShaderNodeTexCoord")
        mapping=tree.nodes.new("ShaderNodeMapping")
        mapping.inputs["Rotation"].default_value[2]=math.radians(98)
        tree.links.new(coords.outputs["Generated"],mapping.inputs["Vector"])
        tree.links.new(mapping.outputs["Vector"],tex.inputs["Vector"])
        tree.links.new(tex.outputs["Color"],background.inputs["Color"])
        background.inputs["Strength"].default_value=.65
    else:
        sky=tree.nodes.new("ShaderNodeTexSky")
        sky.sky_type='NISHITA'
        sky.sun_rotation=math.radians(218)
        sky.sun_elevation=math.radians(6)
        sky.air_density=1.20
        sky.dust_density=1.18
        tree.links.new(sky.outputs["Color"],background.inputs["Color"])
        background.inputs["Strength"].default_value=.23
    sun=bpy.data.lights.new("低角度太阳",type="SUN")
    sun.energy=1.65
    sun.angle=math.radians(7)
    sun.color=(1,.72,.48)
    light=bpy.data.objects.new("低角度太阳",sun)
    bpy.context.collection.objects.link(light)
    light.location=(-375,160,101)
    aim(light,(0,100,0))
    for name,pos,look,lens in [
        ("安邦桥旁看仁德楼",(78,123,2.55),(-43,124,13),29),
        ("安邦桥桥面",(4,173,3.25),(-43,108,16),29),
        ("中心区斜俯视",(225,64,171),(-28,121,4),42),
    ]:
        cam=bpy.data.cameras.new(name)
        cam.lens=lens
        cam.clip_end=11500
        obj=bpy.data.objects.new(name,cam)
        bpy.context.collection.objects.link(obj)
        obj.location=pos
        aim(obj,look)
    scene.camera=bpy.data.objects["安邦桥旁看仁德楼"]
    scene.render.engine="CYCLES"
    scene.cycles.samples=10 if args.draft else 26
    scene.cycles.use_denoising=True
    scene.cycles.max_bounces=5
    scene.cycles.transparent_max_bounces=4
    scene.render.image_settings.file_format="PNG"
    scene.render.resolution_x=1050 if args.draft else 1540
    scene.render.resolution_y=655 if args.draft else 920
    scene.render.resolution_percentage=100
    scene.render.film_transparent=False
    scene.view_settings.view_transform="AgX"
    scene.view_settings.look="AgX - Medium High Contrast"
    scene.view_settings.exposure=.39
    scene["Source"]="Campus plan, Amap satellite registration, 9 user field photos"
    scene["Dimensions"]="Image registration about 0.96 m/pixel; vertical dimensions and materials estimated"
    scene["Terrain"]="Mapzen public terrarium elevation tiles" if context else "No elevation data loaded"

def walk_route(p,length):
    # The route uses the exact same bridge elevation function as the scene mesh.
    coords=[(*xy(696,219),.12),(*xy(687,232),.12)]
    coords += [p(-length/2+length*i/28, .02, bridge_height(-length/2+length*i/28,length)+.076)
               for i in range(29)]
    coords += [(*xy(661,319),.12),(*xy(650,328),.12),(*xy(629,330),.12),
               (*xy(607,326),.12),(*xy(581,324),.12),(*xy(557,329),.12),
               (*xy(547,345),.12),(*xy(548,365),.12),(*xy(553,385),.12),
               (*xy(576,396),.12),(*xy(610,399),.12),(*xy(645,408),.12)]
    route={
      "route":[[round(x,3),round(z,3),round(-y,3)] for x,y,z in coords],
      "cameras":[{"pos":[78,2.55,-123],"look":[-43,13,-124]},
                 {"pos":[4,3.25,-173],"look":[-43,16,-108]},
                 {"pos":[225,171,-64],"look":[-28,4,-121]}],
    }
    (args.out/"walk-route.json").write_text(json.dumps(route,separators=(',',':')),encoding="utf-8")
