"""Two independent Anbang viewpoints and the approach to the auditorium."""
from importlib import import_module
from math import atan2, cos, sin, pi
import bmesh
import bpy
from mathutils import Vector

c=import_module("refine-community")
q, photo, UP = c.q, c.photo, c.UP
IRON, WHITE, RED, GLASS = c.IRON, c.WHITE, c.RED, c.GLASS
ASHLAR="care_ashlar"


def replace_railing(bridge,mid):
    # geometry.bridge emits the arch sides and soffits, then the old parapet
    # into shared per-material parts. The first 76 bays form the three arches.
    keep={"bridge_stone":152,"stone_dark":76,"stone_light":102}
    for obj in list(bridge.children_recursive):
        if obj.type!="MESH" or "三孔石拱桥" not in obj.name:
            continue
        key=obj.data.materials[0].name
        if key in {"stone","flag","metal"}:
            bpy.data.objects.remove(obj,do_unlink=True)
        elif key in keep:
            mesh=bmesh.new()
            mesh.from_mesh(obj.data)
            mesh.faces.ensure_lookup_table()
            assert all(len(face.verts)==4 for face in mesh.faces[:keep[key]])
            bmesh.ops.delete(mesh,geom=list(mesh.faces)[keep[key]:],context="FACES")
            mesh.to_mesh(obj.data)
            mesh.free()
    for o in list(bpy.data.objects):
        if o.name.startswith("桥身金字") and (o.matrix_world.translation.xy-mid).length<8:
            bpy.data.objects.remove(o,do_unlink=True)


def deck(bridge,record,attach):
    part=next(o for o in bridge.children_recursive if o.type=="MESH" and "asphalt" in o.data.materials)
    verts=[part.matrix_world@v.co for v in part.data.vertices]
    north=(verts[0]+verts[3])/2
    south=(verts[-3]+verts[-2])/2
    delta=(north-south).xy
    replace_railing(bridge,(north+south).xy/2)
    f=photo.Frame("安邦桥 · 如意石栏、金字桥牌和步道",south.xy,atan2(delta.y,delta.x))
    length=delta.length
    count=len(verts)//4
    step=length/count
    zlist=[verts[-3].z]+[verts[4*i].z for i in reversed(range(count))]
    def height(x):
        i=max(0,min(count-1,int(x/step)))
        return zlist[i]+(zlist[i+1]-zlist[i])*(x/step-i)
    for i in range(count):
        x0,x1=step*i,step*(i+1)
        h0,h1=zlist[i],zlist[i+1]
        for side in (-1,1):
            y=side*5.779
            q.stone_panel(f,side,x0,x1,h0+.079,h1+.079,abs(y))
            q.finial(f,x0,y,h0+.079,side)
            if i==count-1:
                q.finial(f,x1,y,h1+.079,side)
            for m,a,b,z,d in (("campus_marking",4.173,4.29,.013,.012),
                              ("qingyun_gutter",4.378,5.874,.062,.086),
                              (q.GRANITE,4.382,4.492,.085,.055)):
                q.ribbon(f,m,x0,x1,*sorted((side*a,side*b)),h0+z,h1+z,d)
            for row in range(5):
                for col in range(6):
                    u=x0+step*col/6+.006
                    v=u+step/6-.012
                    b=4.502+.237*row
                    l,r=sorted((side*b,side*(b+.229)))
                    m="qingyun_tread" if (i+row+col*7)%6 else q.GRANITE
                    f.face(m,(u,l,height(u)+.077),(v,l,height(v)+.077),
                           (v,r,height(v)+.077),(u,r,height(u)+.077))
    # Extend both ends onto the existing road without changing the arch's grade.
    for a,b,cross,deck_z,land_z in ((0,-11.65,4.21,south.z,.146),(length,length+19.6,3.06,north.z,.137)):
        for l,r,m in ((-4.404,4.404,"asphalt"),(-5.934,-4.404,"bridge_side_paver"),
                      (4.404,5.934,"bridge_side_paver"),(-4.29,-4.172,"campus_marking"),(4.172,4.29,"campus_marking")):
            dz=.016 if m=="campus_marking" else 0
            vs=[(a,l,deck_z+dz),(b,l+cross,land_z+dz),(b,r+cross,land_z+dz),(a,r,deck_z+dz)]
            f.face(m,*(vs if a<b else vs[::-1]))
    for points in (((-2.42,-.104),(1.103,-.104),(1.103,-.488),(2.35,0),(1.103,.488),(1.103,.104),(-2.42,.104)),
                   ((-1.81,0),(-.87,.74),(-.59,.74),(-1.28,0)),
                   ((-1.51,.655),(-.62,1.136),(.022,.718),(-.65,.777))):
        f.face("campus_marking",*((u+length*.635,v-.23,height(u+length*.635)+.031) for u,v in points))
    node=attach(f,bridge)
    kai,serif,_=q.fonts()
    mid=length/2
    for s in (1,-1):
        right=Vector((*s*f.axis,0))
        point=f.pos(mid,s*5.666,height(mid)+.079)
        photo.stamp(node,"安邦桥 · 金字桥牌","安 邦 桥",point+UP*.59,.358,
                    right,UP,"qingyun_bronze",kai,.012)
        photo.stamp(node,"安邦桥 · 英文桥牌","Anbang Bridge",point+UP*.395,.077,
                    right,UP,"qingyun_bronze",serif,.006)
    z=height(mid-2.764)+1.662
    record.update(description="桥上北望，左边的石栏刻着「安邦桥」。到南端朝广场看，左边是丁秀霞报告厅，右后方是仁德楼。",
        evidence="实拍与航拍参照",reference="两张照片分别定位在桥南端与桥面步道。桥面保持原来的三孔拱线，栏板、旗帜及视角按照片估算。",
        courtyardView=q.view(f,(mid-2.764,4.57,z),(mid+17.67,.577,z-2.186),"桥上北望与石栏桥名",61))


def align_props(f):
    # Retire the original small text marker under the full-size plaza sculpture.
    for name in ("校园标牌","入口广场雕塑 · wall_letter","入口广场雕塑"):
        obj=bpy.data.objects.get(name)
        if obj is not None:
            bpy.data.objects.remove(obj,do_unlink=True)
    for name in ("双桥北岸 · 太阳能路灯","桥头太阳能路灯"):
        obj=bpy.data.objects.get(name)
        if obj is not None:
            obj.location+=Vector((*(8.819*f.axis+2.415*f.side),0))
    for obj in bpy.data.objects["路灯、入口指示和铺地"].children:
        if obj.type!="MESH":
            continue
        for v in obj.data.vertices:
            d=(obj.matrix_world@v.co).xy-f.center
            x,y=d.dot(f.axis),d.dot(f.side)
            if -17<x<-11 and -19<y<-16:
                v.co+=Vector((*(13.57*f.axis-2.764*f.side),0))
            if -48<x<-42 and -21<y<-17:
                v.co+=Vector((*(-14.37*f.axis-1.066*f.side),0))
        obj.data.update()


def north_bank(f):
    for s in (-1,1):
        for i in range(8):
            x=8.013+s*(11.21+1.229*sin(1.627*i))
            y=89.647+8.799*i
            q.tree(f,x,y,6.494+.684*cos(i),2.719,701+i+13*s)
        for i in range(5):
            x=7.398+s*8.214
            y=89.401+i*14.48
            f.box("dark_metal",x,y,1.265,.432,.432,2.532)
            f.box("entry_sign_gold",x,y,1.721,.467,.467,1.177)
            f.box(IRON,x,y,2.391,.526,.526,.14)
        for i in range(7):
            q.oval(f,q.PRIVET,7+s*(10.163+i*1.568),78.725,.574,1.12,1.168,.637,614+i)
    for i in range(6):
        q.tree(f,25.3+i*7.67,90.913+2.113*sin(i),8.729,3.766,619+i)
    # The lane fans out beyond the bridge deck.
    for u in (-1,1):
        for k in range(10):
            def point(i,off):
                a=pi*i/20
                return 8.87+u*(13.55-(9.16+off)*cos(a)),70.452+(9.16+off)*sin(a),.164 if off else .157
            f.face("asphalt",(8.24,79.616,.167),point(k,0),point(k+1,0))
            f.face("campus_marking",point(k,.003),point(k,.098),point(k+1,.098),point(k+1,.003))


def clear_plaza(f):
    for obj in bpy.data.objects:
        if obj.type!="MESH" or not obj.name.startswith(("乔木、棕榈、岸边灌木","照片视野内的近岸乔木与灌木")):
            continue
        mat=obj.data.materials[0].name
        if not mat.startswith(("leaf_","trunk","green_","hedge","palm")):
            continue
        mesh=bmesh.new()
        mesh.from_mesh(obj.data)
        def in_way(v):
            p=(obj.matrix_world@v.co).xy-f.center
            x,y=p.dot(f.axis),p.dot(f.side)
            return (-66<x<5 and -41<y<-7) or (-15<x<12 and -7<=y<6)
        remove=[v for v in mesh.verts if in_way(v)]
        if remove:
            bmesh.ops.delete(mesh,geom=remove,context="VERTS")
            mesh.to_mesh(obj.data)
        mesh.free()


def plaza(f):
    b=f.box
    b("asphalt",-39.34,-13.272,.082,88.26,12.31,.135)
    b("campus_marking",-39.335,-19.07,.16,88.19,.142,.016)
    for i in range(14):
        b("campus_marking",-76.231+i*5.81,-13.388,.162,2.451,.139,.018)
    for i in range(2):
        for s in (-1,1):
            u,v=-13.316-i*29.019,-13.294+s*2.983
            f.face("campus_marking",*((u+x*s,v+y*s,.175) for x,y in
                   ((-1.8,-.17),(.656,-.17),(.656,-.55),(2.246,0),(.656,.55),(.656,.17),(-1.8,.17))))
    b(c.PAVE,-45.62,-30.937,.169,85.18,23.21,.195)
    b(q.GRANITE,-45.619,-19.373,.234,85.19,.29,.158)
    for x in range(-88,-3,5):
        b("photo_roof_edge",x,-30.98,.274,.103,22.94,.019)
    for y in (-21.413,-26.5,-31.595,-36.69):
        b("photo_roof_edge",-45.62,y,.274,85.16,.091,.019)
    for i in range(14):
        u=-4.96-4.901*i
        c.conical_marker(f,u,-19.855,.266)
        if i:
            for k in range(8):
                def strand(t):
                    return u+4.901*t,-19.855,.911-.193*sin(t*pi)
                f.line("qingyun_rule",strand(k/8),strand((k+1)/8),.012,4)
    for i in range(4):
        q.tree(f,-60.4-5.032*i,-32.373,6.388+i*.551,2.728,455+i,base=.32)


def souvenir(f):
    # Independent extruded letters at the edge of the square, facing the bridge.
    b=f.box
    b("care_merlot",0,0,.526,10.732,1.5,.584)
    b(RED,0,0,.83,10.894,1.551,.091)
    def heart(i,d):
        t=i*pi/32
        return (-2.393+1.375*sin(t)**3,d,2.333+.077*(13*cos(t)-5*cos(2*t)-2*cos(3*t)-cos(4*t)))
    for i in range(64):
        for s in (-1,1):
            t=.411*s
            f.face(RED,(-2.393,t,2.171),heart(i,t),heart(i+1,t))
        f.face("care_merlot",heart(i,-.411),heart(i,.411),heart(i+1,.411),heart(i+1,-.411))
    for m,r,d in ((WHITE,.202,-.789),(RED,.166,-.819),(WHITE,.106,-.843)):
        f.line(m,(-3.83,d+.04,.536),(-3.83,d,.536),r,20)


def inscription(f,node):
    kai,serif,sans=q.fonts()
    for u,word in ((-4.441,"I"),(2.183,"FAFU")):
        c.label(node,f,"广场红色立体字",word,u,.025,2.087,3.021,RED,serif,depth=.369)
        c.label(node,f,"广场白色字面",word,u,-.358,2.087,3.021,WHITE,serif,depth=.021)
    c.label(node,f,"广场校名","福建农林大学",-1.816,-.791,.535,.456,WHITE,kai)
    c.label(node,f,"广场校训","明德诚智   博学创新",1.977,-.791,.535,.295,"entry_sign_gold",kai)


def entrance(base,hall,record,attach):
    hall.name="校园 · 丁秀霞报告厅"
    for obj in list(hall.children_recursive):
        if obj.name=="观澜报告厅-门廊文字" or (obj.type=="MESH" and obj.data.materials[0].name in ("sidewalk_edge","warm_trim")):
            bpy.data.objects.remove(obj,do_unlink=True)
        else:
            obj.name=obj.name.replace("观澜报告厅","丁秀霞报告厅")
    f=photo.Frame("丁秀霞报告厅 · 四柱门廊和分段台阶",base.pos(-25.93,-46.1,0).xy,base.angle+pi)
    b=f.box
    for i in range(13):
        h=(i+1)*.117
        b("bowen_seam",0,-9.516+i*.356,.263+h/2,33.255,.363,h)
        b("bowen_porch",0,-9.52+i*.356,.263+h,33.272,.367,.032)
    b("bowen_porch",0,-2.47,1.019,33.348,5.372,1.576)
    for x in (-16.62,-5.57,5.57,16.62):
        f.face("care_ashlar",(x-.422,-9.76,.31),(x+.422,-9.76,.31),
               (x+.422,-4.951,1.872),(x-.422,-4.951,1.872))
    for s in (-1,1):
        for offset in (9.556,13.613):
            x=offset*s
            f.line(ASHLAR,(x,-4.389,1.766),(x,-4.389,8.157),.69,22)
            for k in range(9):
                h=1.844+.723*k
                f.line("bowen_seam",(x,-4.389,h),(x,-4.389,h+.012),.695,22)
        b(ASHLAR,s*19.937,-.28,4.644,5.711,1.23,9.286)
        b(ASHLAR,s*20.103,-.532,9.297,6.323,1.735,.382)
        c.door(f,s*4.161,-.401,5.31,1.808,4.542,False)
        b(RED,s*4.161,-.642,3.076,5.31,.018,.093)
        b(WHITE,s*4.161,-.646,3.163,5.31,.02,.047)
        b("bowen_porch",s*18.66,-7.016,1.002,3.11,2.953,1.57)
        for k in range(5):
            a=2*pi*k/5
            q.oval(f,q.PRIVET,s*18.638+.757*cos(a),-7.021+.738*sin(a),2.744,.956,.997,1.091,k)
    for i in range(-14,15):
        b(IRON,i*1.153,-.04,4.108,.056,.129,4.587)
    for z in (3.982,5.451,6.408):
        b(IRON,0,-.034,z,32.62,.146,.076)
    b(ASHLAR,0,-.063,7.178,33.661,.401,1.496)
    b(ASHLAR,0,-2.886,7.942,33.897,6.045,.381)
    b(ASHLAR,0,-2.847,9.414,34.08,6.091,.364)
    b("stone_light",0,-2.811,9.773,34.792,6.33,.226)
    for m,r,d in (("care_green",.694,-.394),("entry_sign_gold",.619,-.459),(WHITE,.554,-.48),
                  ("care_green",.426,-.512),("entry_sign_gold",.241,-.543)):
        f.line(m,(0,d+.143,5.655),(0,d,5.655),r,30)
    node=attach(f,hall)
    kai,serif,sans=q.fonts()
    c.label(node,f,"丁秀霞报告厅 · 门廊金字","丁 秀 霞 报 告 厅",0,-.303,7.367,.749,"entry_sign_gold",kai,depth=.019)
    c.label(node,f,"丁秀霞报告厅 · 英文","TING SAU HAP AUDITORIUM",0,-.302,6.747,.361,"entry_sign_gold",serif)
    record.update(name="丁秀霞报告厅",aliases=["观澜报告厅","Ting Sau Hap Auditorium"],evidence="实拍与航拍参照",
        description="从安邦桥南端可以看到报告厅四柱门廊、双语金字和分成三段的宽台阶，广场边有红白立体字。",
        reference="名称依据门廊实拍与福建农林大学揭牌公告。广场边界和台阶尺度按照片估算。",
        courtyardView=q.view(f,(-3.463,-26.884,1.934),(0,-3.916,5.474),"看报告厅门牌与台阶",55))


def rende(base,parent,attach):
    f=photo.Frame("仁德楼 · 北门旗台与东侧竖窗",base.center,base.angle)
    b=f.box
    # Tall blue curtain wall ribbons and the narrower operable sidelights.
    for x in (-94.677,-83.164,-71.717):
        w=6.223 if x==-83.164 else 1.862
        b("pond_glass",x,-44.313,20.024,w,.186,26.471)
        for k in range(15):
            b(IRON,x,-44.204,6.851+k*1.867,w,.068,.061)
        for k in range(6 if w>2 else 3):
            b(IRON,x-w/2+w*k/(5 if w>2 else 2),-44.21,20.024,.071,.077,26.477)
    for y in (-47.462,-59.438,-71.16):
        w=2.105 if y>-50 else 5.982
        b("pond_glass",-68.617,y,20.024,.165,w,26.482)
        for k in range(15):
            b(IRON,-68.519,y,6.851+k*1.867,.064,w,.066)
        for k in range(5):
            b(IRON,-68.512,y-w/2+w*k/4,20.024,.069,.057,26.464)
    b(ASHLAR,-82.915,-40.158,6.621,18.689,1.078,.895)
    for i in range(9):
        x=-91.112+i*2.04
        f.line(c.SILVER,(x,-40.212,6.958),(x,-40.212,10.425),.042)
        for k in range(4):
            u=x+.289*k
            f.face("qingyun_vermilion",(u,-40.212,10.36-.062*k),(u+.289,-40.212,10.302-.062*k),
                   (u+.289,-40.273,9.196-.11*k),(u,-40.273,9.306-.11*k))
    b("pond_shadow",-61.434,-34.617,1.812,10.28,4.689,3.245)
    b("entry_awning",-61.434,-34.617,3.497,10.555,4.825,.207)
    for i in range(7):
        x=-65.8+i*1.442
        b("pond_glass",x,-32.213,1.806,1.388,.097,3.09)
        b(IRON,x,-32.151,1.914,1.37,.059,.058)
    attach(f,parent)


def apply(nodes,records,attach):
    center=photo.aerial.ground([919,473])
    axis=photo.aerial.ground([946,479])-center
    f=photo.Frame("安邦桥 · 南端广场、校名景观与道路",center,atan2(axis.y,axis.x))
    align_props(f)
    clear_plaza(f)
    north_bank(f)
    deck(nodes["B01"],records["B01"],attach)
    plaza(f)
    letters=c.turn(f,-37.872,-23.737,pi-.519)
    souvenir(letters)
    node=f.geo.make()
    inscription(letters,node)
    entrance(f,nodes["P02"],records["P02"],attach)
    rende(f,nodes["P03"],attach)
    records["B01"]["reverseView"]=q.view(f,(-1.131,-1.531,1.94),(-42.861,-46.771,11.764),"南端看报告厅与仁德楼",45)

