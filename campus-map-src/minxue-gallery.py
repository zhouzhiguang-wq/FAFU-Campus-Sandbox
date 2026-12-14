"""Minxue 1, ground-floor arcade off the courtyard.

Local X runs west from the eastern tower. The classroom face is y=0, the
lawn edge y=-2.65. Only the photographed wing has this lift-lobby layout.
"""
from importlib import import_module
from math import radians
from mathutils import Vector
import bpy
import numpy as np

photo = import_module("refine-photo-details")
g, UP = photo.g, photo.UP
MOSAIC, IVORY, SOFFIT = "mx1_ceramic", "mx1_plaster", "mx1_soffit"
FLOOR, STONE, BORDER = "mx1_porcelain", "mx1_granite", "mx1_border"
METAL, STEEL, INOX = "mx1_charcoal", "mx1_trim", "mx1_brushed"
PIPE, BRASS, PANEL = "mx1_pipe", "mx1_ochre", "mx1_maple"
INK, GLASS, PAPER = "mx1_ink", "mx1_glazing", "mx1_paper"
LEVEL = .284
CLEAR = 3.399
LEFT, RIGHT, DEPTH = 4.705, 10.526, 5.437
LIFT = RIGHT-1.481
LOBBY = {"mx1_inset_"+key:key for key in ("recess","ceiling","return","end")}
DOOR = 1.058


def texture(name, kind):
    # Small square ceramic facing and large polished floor tiles with narrow joints.
    size = 512
    rng = np.random.default_rng(172)
    v,u = np.indices((size,size), dtype=np.float32)/size
    pixels = np.ones((size,size,4),dtype=np.float32)
    if kind == "stainless":
        val = (.565+.079*np.sin(u*6+.44)+.071*np.cos(14*v+1.4*u)
               -.126*np.exp(-((u-.52)/.151)**2)+rng.normal(0,.013,(size,1)))
        pixels[:,:,:3] = val[:,:,None]*np.array([1.,.974,.924])
    elif kind == "timber":
        val = 1+.027*np.sin(109*u+2.4*np.cos(6*v+u))+.018*np.cos(495*u+.92*np.sin(5*v))
        pixels[:,:,:3] = val[:,:,None]*np.array([.889,.627,.311])
    else:
        n = 16 if kind=="wall" else 4
        tile_x, tile_y = u*n, v*n
        edge = np.minimum(tile_x % 1,tile_y % 1)
        delta = rng.normal(0,.019 if n==16 else .009,(n,n))
        shade = (1+delta[tile_y.astype(int),tile_x.astype(int)]+rng.normal(0,.006,u.shape))
        base = (.956,.946,.904) if n==16 else (.942,.904,.844)
        rgb = shade[:,:,None]*np.array(base)
        if n==16:
            rgb[edge<.068]=(.382,.368,.325)
            rgb[(edge>=.068)&(edge<.089)]*=.92
        else:
            rgb[edge<.007]=(.609,.583,.535)
            # Side light brightens the grass-facing edge of the porcelain.
            shadow=.93-.212*np.exp(-((.99-v)/.136)**2)
            shadow+=.111*np.exp(-((v-.33)/.18)**2)
            rgb*=shadow[:,:,None]
        pixels[:,:,:3]=rgb
    image=bpy.data.images.new(name+" · surface",width=size,height=size)
    image.pixels.foreach_set(np.clip(pixels,0,1).ravel())
    image.pack()
    return image


def lightmap(name,kind):
    """Soft daylight falloff away from the courtyard, baked for the offline model."""
    n=512
    v,u=np.indices((n,n),dtype=np.float32)/n
    x=LEFT+(RIGHT-LEFT)*u
    y=DEPTH*v
    pixels=np.ones((n,n,4),dtype=np.float32)
    if kind=="recess":
        # Tiled floor with a dark perimeter, broad reflections below the lift
        # and a patch of lighter stone at the opening to the gallery.
        edge=np.minimum(np.minimum(x-LEFT,RIGHT-x),DEPTH-y)
        d=np.maximum(0,edge)
        val=(.899-.35*v-.093*(1-u)-.16*np.exp(-d/.43))
        val-=.15*np.exp(-((x-LIFT)/.89)**4)*np.exp(-((DEPTH-y)/2.48)**2)
        val-=.078*np.exp(-((x-LIFT-.696)/.14)**2)*v
        val-=.068*np.exp(-((x-LIFT+.696)/.14)**2)*v
        val+=.061*np.exp(-((x-LIFT)/.348)**2)*v
        val*=np.where(np.minimum((RIGHT-x)%.8,y%.8)<.014,.73,1)
        tone=(1.,.934,.833)
    elif kind=="return":
        height=3.4*u
        val=(.89-.396*v-.126*np.exp(-(height-.25)**2/.146)
             -.106*np.exp(-(height-2.947)**2/.167)-.067*np.exp(-((y-DEPTH)/.248)**2))
        tone=(1.,.967,.921)
    elif kind=="ceiling":
        val=.95-.429*v-.122*np.abs(2*u-1)**4
        tone=(1.,.975,.93)
    else:
        val=.553-.079*np.abs(2*u-1)**4-.159*np.abs(2*v-1)**4
        tone=(1.,.948,.896)
    pixels[:,:,:3]=val[:,:,None]*np.array(tone)
    image=bpy.data.images.new(name+" · surface",width=n,height=n)
    image.pixels.foreach_set(np.clip(pixels,0,1).ravel())
    image.pack()
    return image


def materials():
    for name, color, rough, metal, glow in (
        (IVORY,"EEEAE2",.82,0,.114),(SOFFIT,"FFFBF3",.85,0,.626),
        (STONE,"BCB7AE",.67,0,.052),(BORDER,"362E2B",.3,.14,.008),
        (METAL,"403E3D",.62,.17,.028),(STEEL,"D3CFC4",.39,.32,.119),
        (PIPE,"9A3432",.55,.17,.039),(BRASS,"E8C277",.63,.08,.09),
        (INK,"29272A",.43,.16,.007),(GLASS,"38444A",.25,.16,.021),(PAPER,"FAF6E9",.71,0,.158),
        ("mx1_shadow","61594F",.84,0,.026),("mx1_door","66594D",.59,.07,.028),
        ("mx1_lamp","FFF4D6",.38,0,.82),("mx1_light","FFE497",.45,0,.45),
        ("mx1_red","C03836",.52,.08,.082),("mx1_display","FA512D",.26,0,1.64),
        ("mx1_notice","295985",.74,0,.095),("mx1_cable","383335",.83,0,.018),
        ("mx1_skirt","BFB4A4",.63,0,.053),("mx1_tile_joint","867B6F",.8,0,.026),
        ("mx1_mullion","60584D",.64,.25,.007),("mx1_leaf","58633F",.87,0,.016)):
        m=g.material(name,color,rough,metal)
        p=m.node_tree.nodes.get("Principled BSDF")
        p.inputs["Emission Color"].default_value=(*g.rgb(color),1)
        p.inputs["Emission Strength"].default_value=glow
    for name,kind in LOBBY.items():
        g.material(name,"FFFFFF",.31 if kind=="recess" else .84,.045,uv_size=1,image=lightmap(name,kind))
    for name,kind,size,rough,metal,glow in (
        (MOSAIC,"wall",.832,.61,.03,.381),
        (FLOOR,"floor",3.2,.27,.072,.507),
        (INOX,"stainless",1.19,.33,.34,.071),
        (PANEL,"timber",1.06,.51,0,.15)):
        m=g.material(name,"FFFFFF",rough,metal,uv_size=size,image=texture(name,kind))
        p=m.node_tree.nodes.get("Principled BSDF")
        tex=next(n for n in m.node_tree.nodes if n.type=="TEX_IMAGE")
        m.node_tree.links.new(tex.outputs["Color"],p.inputs["Emission Color"])
        p.inputs["Emission Strength"].default_value=glow


def local_uv(node,f):
    # Project in the building's own axes, including both sides of each square column.
    # The central wall returns, polished jamb and tiled floor meet on a single grid.
    for part in node.children:
        if part.type!="MESH":
            continue
        mesh=part.data
        key=mesh.materials[0].name
        if key not in (MOSAIC,FLOOR,INOX,PANEL) and key not in LOBBY:
            continue
        scale=g.materials[key][1]
        uv=mesh.uv_layers.active.data
        for poly in mesh.polygons:
            norm=poly.normal
            horizontal=abs(norm.z)>.707
            along=abs(norm.xy.dot(f.side))>.707
            for index in poly.loop_indices:
                co=mesh.vertices[mesh.loops[index].vertex_index].co
                d=co.xy-f.center
                x,y=d.dot(f.axis),d.dot(f.side)
                if key in LOBBY:
                    a,b=(x-LEFT)/(RIGHT-LEFT),y/DEPTH
                    if LOBBY[key]=="return":
                        a=co.z/3.4
                    if LOBBY[key]=="end":
                        b=co.z/3.4
                    a,b=np.clip([a,b],.004,.996)
                elif key==INOX:
                    a,b=(.5+(x-LIFT)/1.286)*scale,(co.z-LEVEL)*scale/2.092
                elif horizontal:
                    a,b=x-RIGHT,y
                else:
                    a,b=(x-RIGHT if along else y),co.z-LEVEL
                uv[index].uv=(a/scale,b/scale)


def lamp(f,x,y,z,r):
    f.line("mx1_skirt",(x,y,z),(x,y,z-.027),r,18)
    f.line("mx1_lamp",(x,y,z-.026),(x,y,z-.063),r*.921,18)


def lobby(f):
    b=f.box
    mid=(LEFT+RIGHT)/2
    w=RIGHT-LEFT
    # Inset on three sides with a lowered, smooth ceiling and a polished border.
    b('mx1_inset_ceiling',mid,DEPTH/2,3.165,w+.017,DEPTH+.031,.535)
    b(IVORY,mid,-.023,3.147,w+.033,.105,.542)
    b('mx1_inset_end',mid,DEPTH+.054,1.699,w,.117,2.996)
    b('mx1_inset_recess',mid,DEPTH/2,LEVEL-.054,w+.002,DEPTH+.013,.108)
    for x in (LEFT,RIGHT):
        s=1 if x==LEFT else -1
        b('mx1_inset_return',x+s*.067,DEPTH/2,1.623,.138,DEPTH+.04,2.689)
        b("mx1_skirt",x+s*.144,DEPTH/2,LEVEL+.069,.038,DEPTH,.138)
        b(BORDER,x+s*.226,DEPTH/2,LEVEL+.006,.114,DEPTH,.012)
    b(BORDER,mid,.036,LEVEL+.007,w-.334,.123,.014)
    b(BORDER,mid,DEPTH-.071,LEVEL+.005,w-.346,.145,.01)
    b("mx1_skirt",mid,DEPTH-.016,LEVEL+.072,w-.272,.053,.147)
    for y in (.87,2.18,3.39,4.58):
        lamp(f,mid,y,2.901,.079)
        b("mx1_skirt",mid,y-.341,2.895,w-.272,.007,.009)
    # Elevator, dark stone surround, split doors, recessed sill, landing controls.
    cx=LIFT
    y=DEPTH-.113
    b(INK,cx,y,LEVEL+1.166,1.628,.169,2.327)
    for side in (-1,1):
        x=cx+side*.724
        b(BORDER,x,y-.076,LEVEL+1.112,.176,.074,2.219)
        b(INK,x,y-.123,LEVEL+1.106,.177,.065,2.207)
        b(STEEL,cx+side*.639,y-.093,LEVEL+1.044,.029,.073,2.087)
        b(INOX,cx+side*.309,y-.089,LEVEL+1.038,.607,.036,2.063)
    b(INK,cx,y-.132,LEVEL+2.223,1.645,.093,.215)
    b(METAL,cx,y-.098,LEVEL+1.04,.011,.021,2.057)
    b(STEEL,cx,y-.085,LEVEL+.011,1.328,.173,.022)
    for i in (-1,1):
        b(METAL,cx,y-.088+i*.037,LEVEL+.024,1.317,.015,.008)
    b(METAL,cx+1.056,y+.021,LEVEL+1.235,.116,.065,.381)
    b("mx1_display",cx+1.056,y-.017,LEVEL+1.338,.059,.012,.029)
    f.line(STEEL,(cx+1.056,y-.014,LEVEL+1.16),(cx+1.056,y-.034,LEVEL+1.16),.021,12)
    b(PIPE,cx+.72,y-.162,LEVEL+1.483,.145,.018,.276)
    # Narrow secondary door and wall plaque on the left.
    x=LIFT-1.699
    b("mx1_shadow",x,y+.023,LEVEL+1.078,1.041,.137,2.164)
    b("mx1_door",x,y-.036,LEVEL+1.056,.945,.062,2.084)
    b(INK,x,y-.08,LEVEL+1.837,.515,.028,.113)
    b(STEEL,x+.338,y-.103,LEVEL+1.031,.12,.096,.033)
    b("mx1_skirt",x+.812,y+.057,LEVEL+1.686,.504,.058,.21)
    b(PIPE,x+.812,y+.024,LEVEL+1.656,.332,.018,.042)
    # Two-compartment wall cabinet, vertical pipe and its short return.
    a=RIGHT-.215
    v=1.109
    f.line(PIPE,(a,.472,LEVEL),(a,.472,2.896),.063,12)
    for z in (.59,1.072,2.318):
        f.line(METAL,(a,.472,z),(a,.472,z+.027),.068,12)
    f.line(PIPE,(a,.472,.863),(a,.807,.863),.05,10)
    b("mx1_red",a-.056,v,LEVEL+.844,.235,.775,1.482)
    for k,h in enumerate((.506,1.199)):
        b(STEEL,a-.181,v,LEVEL+h,.043,.759,.688)
        b(PAPER,a-.209,v,LEVEL+h,.028,.68,.599)
        b(BRASS,a-.232,v,LEVEL+h+.201,.013,.405,.082)
        b(PIPE,a-.234,v+.236,LEVEL+h-.151,.014,.024,.076)
    f.line("mx1_cable",(a-.056,v,1.878),(a+.056,v,1.967),.012)
    f.line("mx1_cable",(a+.056,v,1.967),(a+.061,v,2.134),.012)
    b("mx1_door",a+.065,v,2.144,.046,.103,.106)
    # Notice board with a cobalt surround and four panels.
    u=RIGHT+.816
    b(METAL,u,-.038,1.727,.893,.062,1.348)
    b("mx1_notice",u,-.076,1.727,.876,.021,1.331)
    b(PAPER,u,-.091,2.293,.782,.016,.093)
    for s in (-1,1):
        for t in (1.579,2.036):
            b(PAPER,u+s*.201,-.093,t,.362,.02,.414)
            b("mx1_red",u+s*.201,-.106,t+.159,.358,.01,.039)
            for j in range(5):
                b("mx1_tile_joint",u+s*.201,-.106,t+.066-j*.048,.307-.022*(j%3),.01,.006)


def information(node,f,font):
    x=RIGHT-.456
    for i,(z,msg) in enumerate(((1.493,"消 火 栓"),(1.301,"火警 119"),(.738,"灭火器"))):
        photo.stamp(node,"电梯厅 · 箱门标识",msg,f.pos(x,1.111,z),.106 if i!=1 else .071,
                    Vector((*-f.side,0)),UP,PIPE,font,.002)
    photo.stamp(node,"电梯厅 · 宣传栏","校园安全提示",f.pos(RIGHT+.816,-.105,2.294),.073,
                Vector((*f.axis,0)),UP,"mx1_red",font,.002)


def doorway(f, x, angle):
    b=f.box
    # Dark transom above a real opening. A short, shaded return is visible
    # from the walk, with the maple leaf pivoting about the near jamb.
    top=LEVEL+2.135
    for sign in (-1,1):
        b("mx1_mullion",x+sign*.55,-.012,LEVEL+1.36,.064,.145,2.724)
        b("mx1_door",x+sign*.557,.872,LEVEL+1.073,.054,1.754,2.155)
    b("mx1_mullion",x,-.011,top+.296,1.137,.124,.609)
    b(GLASS,x,-.074,top+.303,.975,.041,.49)
    b(INK,x,-.101,top+.302,.044,.025,.496)
    b("mx1_shadow",x,.92,LEVEL-.019,1.103,1.864,.038)
    b(METAL,x,.931,top+.03,1.125,1.88,.06)
    b("mx1_shadow",x,1.769,LEVEL+1.034,.99,.072,2.068)
    b(INK,x,1.73,LEVEL+1.666,.847,.037,.472)
    b(STEEL,x,.012,LEVEL+.01,1.131,.115,.02)
    b("mx1_shadow",x,-.312,LEVEL+.007,.844,.568,.014)
    leaf=photo.Frame("平开门",f.pos(x-.518,-.071,0).xy,f.angle-radians(angle))
    leaf.geo=f.geo
    leaf.box("mx1_mullion",DOOR*.5,0,LEVEL+1.067,DOOR,.038,2.104)
    leaf.box(PANEL,DOOR*.5,0,LEVEL+1.067,DOOR-.016,.058,2.083)
    leaf.box("mx1_mullion",.014,0,LEVEL+1.067,.028,.063,2.074)
    for sign in (-1,1):
        leaf.box(BRASS,DOOR-.021,sign*.031,LEVEL+1.067,.011,.006,2.04)
    for h in (.274,1.902):
        leaf.line(METAL,(.026,0,h+LEVEL),(.026,0,h+LEVEL+.114),.026)
    for sign in (-1,1):
        at=DOOR-.095
        leaf.box(STEEL,at,sign*.034,LEVEL+1,.065,.022,.227)
        leaf.line(METAL,(at,0,LEVEL+1.047),(at,sign*.096,LEVEL+1.047),.018,8)
        leaf.line(STEEL,(at,sign*.096,LEVEL+1.047),(at-.151,sign*.096,LEVEL+1.047),.018,8)
        leaf.line(METAL,(at,sign*.038,LEVEL+.938),(at,sign*.053,LEVEL+.938),.011,8)


def wall(f, run, depth, pitch):
    b=f.box
    cross=DEPTH+.03
    b("entry_mosaic",run/2,(cross+depth)/2,pitch/2,run,depth-cross,pitch)
    # Keep the first stretch after the lift blank, as in the photograph.
    step=run/10
    doors=[((3.28+i*.681)*step,a) for i,a in enumerate((71,58,87,53,72))]
    openings=[(LEFT,RIGHT)]+[(x-.566,x+.566) for x,_ in doors]
    cursor=0
    for start,stop in openings+[(run,run)]:
        b(MOSAIC,(cursor+start)/2,cross/2,pitch/2,start-cursor,cross,pitch)
        cursor=stop
    for x,a in doors:
        b(MOSAIC,x,cross/2,(pitch+LEVEL+2.114)/2,1.132,cross,pitch-LEVEL-2.114)
        b("mx1_shadow",x,(cross+1.804)/2,pitch/2,1.132,cross-1.804,pitch)
        b(METAL,x,.908,LEVEL/2,1.132,1.816,LEVEL)
        doorway(f,x,a)
    # Retain the windowed rhythm on the western end visible from the courtyard.
    for k in range(7,10):
        x=(k+.218)*step
        b("mx1_mullion",x,-.055,LEVEL+1.085,1.166,.129,2.18)
        b(PANEL,x,-.112,LEVEL+1.064,1.054,.07,2.103)
        b(GLASS,x+.244,-.152,LEVEL+1.413,.251,.025,.954)
        b(STEEL,x-.36,-.217,LEVEL+.993,.158,.119,.039)
        x+=(.443*step)
        b(INK,x,-.058,LEVEL+1.675,step*.34,.125,1.63)
        for i in (-1,1):
            for j in (-1,1):
                b("lab_glass_0",x+i*step*.083,-.128,LEVEL+1.675+j*.395,step*.159,.034,.751)
    for x in (RIGHT+4.341,RIGHT+10.354,doors[2][0]+1,doors[4][0]+1):
        b("mx1_skirt",x,-.018,LEVEL+.372,.113,.044,.104)
        for sign in (-1,1):
            b(METAL,x+sign*.014,-.044,LEVEL+.38,.008,.01,.029)
        b("mx1_cable",x,-.028,2.532,.109,.084,.169)
        b(PAPER,x,-.056,2.498,.129,.119,.146)


def colonnade(f,run,pitch):
    b=f.box
    span=run/10
    b(FLOOR,run/2,-1.45,(LEVEL+.258)/2,run,2.9,LEVEL-.258)
    b(SOFFIT,run/2,-1.45,(CLEAR+3.427)/2,run,2.9,3.427-CLEAR)
    for i in range(11):
        x=i*span
        b(MOSAIC,x,-2.65,pitch/2,.48,.48,pitch)
        b(SOFFIT,x,-1.428,CLEAR-.108,.324,2.874,.224)
        if i in (2,4,6,8,9):
            f.line(PAPER,(x-.315,-2.603,LEVEL),(x-.315,-2.603,CLEAR),.054,10)
            for h in (.506,1.646,3.01):
                f.line(STONE,(x-.315,-2.603,h),(x-.315,-2.603,h+.037),.061,10)
            f.line(PAPER,(x-.315,-2.603,3.016),(x-.315,-2.306,3.175),.042,8)
        if i==10:
            continue
        lo=x+.256 if i else 2.638
        hi=x+span-(.386 if i+1 in (2,4,6,8,9) else .256)
        # The cross-gallery has its own column and a walk through to the lawn.
        ranges=[(lo,hi)] if i<9 else [(lo,run-4.34)]
        for a,c in ranges:
            b(STONE,(a+c)/2,-2.633,.704,c-a,.424,.121)
            for t in (.17,.83):
                b(STONE,a+t*(c-a),-2.633,.457,.206,.369,.387)
        for j in (.25,.75):
            lamp(f,x+span*j,-1.723,CLEAR+.003,.146)
    b(SOFFIT,run/2,-2.663,CLEAR-.093,run,.399,.198)


def services(f,run):
    b=f.box
    # Wall-side cables, metal trunking and the suspended channel beside it.
    for y,z,w,h,m in ((-.874,3.115,.155,.144,STONE),(-.409,3.127,.263,.114,IVORY),
                      (-.409,3.068,.262,.013,STEEL),(-.92,3.12,.071,.127,STEEL)):
        b(m,run/2,y,z,run-.01,w,h)
    for j in range(4):
        y=-.108-.044*j
        f.line("mx1_cable",(0,y,3.094),(run,y,3.094),.024,7)
    f.line(PAPER,(0,-.199,3.129),(run,-.199,3.129),.017,7)
    for j in range(1,int(run/1.396)):
        x=j*1.396
        b(METAL,x,-.515,3.026,.028,.918,.028)
        for y in (-.127,-.945):
            f.line(METAL,(x,y,3.016),(x,y,CLEAR),.008)
        if j%3:
            continue
        b("mx1_mullion",x,-.342,3.008,.112,.128,.045)
        f.line("mx1_light",(x,-.342,2.958),(x,-.342,2.987),.077,12)
        f.line("mx1_light",(x,-.342,2.902),(x,-.342,2.963),.053,12)


def build(main,parent,record,start,end,inner,outer,pitch,attach,font):
    materials()
    f=photo.Frame("旗山教学楼 · 南翼一层电梯厅与敞廊",main.pos(start,inner+2.65,0).xy,main.angle)
    run=end-start
    wall(f,run,outer-inner-2.65,pitch)
    colonnade(f,run,pitch)
    services(f,run)
    lobby(f)
    part=attach(f,parent)
    local_uv(part,f)
    information(part,f,font)
    record.update(
        approachView={**f.view((6.54,-2.281,1.878),(15.54,4.494,1.515),"电梯厅与一层走廊"),
                      "daylight":True,"verticalFov":83},
        panoramaView={**f.view((18.224,-1.932,1.858),(34,-.133,1.612),"沿教室外廊向西看"),
                      "daylight":True,"verticalFov":65})

