"""Photo-matched single-storey buildings on the west side of Lumingyuan.

Each local facade uses x to the viewer's right and -y outwards.
The clinic's centre and bearing remain registered to the campus plan.
"""
from importlib import import_module
import math
import random
from mathutils import Vector

photo = import_module("refine-photo-details")
q = import_module("refine-qingyun")
g, UP = photo.g, photo.UP
PI, sin, cos = math.pi, math.sin, math.cos
WALL, SKIRT, TRIM = "care_mosaic", "care_schist", "care_trim"
IRON, SILVER, RED, GLASS = "bowen_iron", "bowen_aluminum", "care_red", "care_glass"
WHITE, AQUA, ROAD = "care_white", "care_aqua", "bowen_road"
PAVE, JOINT = "care_pavers", "entry_joint"


def materials(teaching):
    for key, color, roughness, metal in (
        (TRIM,"E4DED1",.77,0), (WHITE,"FFFBF8",.64,0), (RED,"C32635",.52,.09),
        (AQUA,"269999",.55,0), (GLASS,"35454C",.28,.26), ("care_curtain","827F7D",.91,0),
        ("care_poster_green","516F32",.77,0),
        ("care_green","047653",.64,0), ("care_ochre","EBB84C",.78,0),
        ("care_blue","344C9B",.55,0), ("care_grass","636F3F",.95,0),
        ("care_bark","756658",.9,0), ("care_tile","344961",.47,.11),
        ("care_duct","C9C1B4",.42,.44), ("care_merlot","8B1621",.47,.2),
    ):
        if key not in g.materials:
            g.material(key,color,roughness,metal)
    for args in ((WALL,"F0EBE0","989491",12,12,0,95,.68,.024),
                 (SKIRT,"655F63","443F46",8,4,.5,96,1.63,.043),
                 (PAVE,"CBC6BD","9C9792",6,5,0,97,3.3,.038),
                 ("care_walk","A35F4B","624537",14,7,.5,98,1.55,.119),
                 ("care_ashlar","E4DAD1","928985",6,3,.0,99,3.8,.029)):
        if args[0] not in g.materials:
            teaching.masonry(*args)


def turn(f,x,y,angle):
    wall=photo.Frame("",f.pos(x,y,0).xy,f.angle+angle)
    wall.geo=f.geo
    return wall


def label(node,f,title,words,x,y,z,size,mat,font,vertical=False,depth=.008):
    right=Vector((*f.axis,0))
    a,b=(-UP,right) if vertical else (right,UP)
    photo.stamp(node,title,words,f.pos(x,y,z),size,a,b,mat,font,depth)


def hip(f,x,y,w,d,z,rise,inset):
    # Broad, flat roof hidden behind four blue tiled slopes with capped hips.
    b=f.box
    b(TRIM,x,y,z-.128,w,d,.225)
    b("photo_roof_edge",x,y,z-.008,w-.035,d-.035,.056)
    for sign in (-1,1):
        for t,span,depth in ((0,w,d),(PI/2,d,w)):
            wall=turn(f,x,y,t+(0 if sign==1 else PI))
            def v(k,s):
                return k*(span/2-inset*s),-depth/2+inset*s,z+s*rise
            for i in range(5):
                a,c=i/5,(i+1)/5
                wall.face("entry_tile_roof",v(-1,a),v(1,a),v(1,c),v(-1,c))
                wall.line("care_tile",v(-1,a),v(1,a),.029,6)
            wall.line("care_tile",v(-1,0),v(-1,1),.082,8)
            wall.box(TRIM,0,-depth/2+inset,z+rise+.045,span-2*inset+.18,.18,.113)
    b("aerial_terrace",x,y,z+rise-.035,w-2*inset,d-2*inset,.08)


def shell(f,x,y,w,d,shop=False):
    b=f.box
    b(SKIRT,x,y,.406,w+.1,d+.1,.812)
    b(TRIM,x,y,.821,w+.21,d+.21,.122)
    b(WALL,x,y,2.32,w,d,2.89)
    b(TRIM,x,y,3.26,w+.13,d+.13,.108)
    hip(f,x,y,w+1.73,d+1.73,3.94,.69,1.19)
    for i in (-1,1):
        for j in (-1,1):
            u,v=x+i*(w/2-.23),y+j*(d/2+.102)
            f.line(TRIM,(u,v,.11),(u,v,3.79),.066,9)
            for h in (.48,2.68,3.53):
                f.line(SILVER,(u,v,h),(u,v,h+.038),.075,8)
    if not shop:
        for i in (-1,1):
            for j in (-1,1):
                b(WALL,x+i*8.2,y+j*d/2,2.24,6.9,.56,2.89)
                b(SKIRT,x+i*8.2,y+j*d/2,.43,6.97,.64,.79)
                b(TRIM,x+i*8.2,y+j*d/2,.83,7.06,.69,.119)
                hip(f,x+i*8.2,y+j*(d/2-.49),7.58,3.76,4.037,.697,1.19)


def clinic_light(f,x,y,w=1.89):
    b=f.box
    b(IRON,x,y-.03,2.03,w,.121,2.30)
    b(GLASS,x,y-.098,2.03,w-.094,.024,2.21)
    for i in range(14):
        u=x+w*((i+.5)/14-.5)
        b("care_curtain",u,y-.114,1.983,w/14-.016,.025,1.80+(i%4)*.035)
        b(IRON,u,y-.18,2.032,.019,.028,2.27)
    for h in (1.36,2.02,2.84):
        b(IRON,x,y-.183,h,w,.028,.027)
    for sign in (-1,1):
        b(TRIM,x+sign*(w/2+.06),y-.096,2.03,.12,.21,2.41)
    b(TRIM,x,y-.11,3.251,w+.32,.239,.124)
    b(TRIM,x,y-.115,.842,w+.29,.245,.104)


def door(f,x,y,w,base,top,strip=True,shop=False):
    b=f.box
    h=top-base
    z=base+h/2
    b(IRON,x,y-.07,z,w+.09,.17,h+.02)
    b(GLASS,x,y-.163,z,w,.03,h-.087)
    for i in (-2,-1,0,1,2):
        b(IRON,x+i*w/4,y-.201,z,.051,.064,h)
    b(IRON,x,y-.21,top-.401,w,.059,.055)
    if strip:
        b(AQUA,x,y-.236,base+1.115,w,.017,.094)
        b(WHITE,x,y-.239,base+1.166,w,.017,.01)
    for i in (-1,1):
        u=x+.096*i
        f.line(SILVER,(u,y-.31,base+.65),(u,y-.31,base+1.62),.014,8)
        for a in (.72,1.55):
            f.line(SILVER,(u,y-.31,base+a),(u,y-.2,base+a),.016)
    if shop:
        b("pond_shadow",x-w*.124,y-.233,z-.19,w*.223,.021,h-.46)
        for k in range(2):
            b(WHITE,x-.19,y-.236,top-.108-k*.172,w*.81,.018,.031)
        b(AQUA,x+w*.368,y-.246,z-.06,w*.198,.026,h*.68)
        for k in range(8):
            b(TRIM,x+w*.368,y-.266,z+.47-.114*k,w*(.116 if k%3 else .162),.01,.018)


def conical_marker(f,x,y,z):
    f.box(IRON,x,y,z+.024,.34,.34,.048)
    for a,b,m in ((.04,.12,"entry_step_red"),(.12,.445,"entry_step_yellow"),(.445,.535,WHITE),(.535,.636,"entry_step_red")):
        r=.169-.191*a
        f.geo.tube(m,f.pos(x,y,z+a),f.pos(x,y,z+b),r,(.169-.191*b)/r,10)
    f.line("entry_step_red",(x,y,z+.62),(x,y,z+.68),.027,8)


def ramp(f,x0,x1,y,start,end,width):
    q.ribbon(f,"bridge_stone",x0,x1,y-width/2,y+width/2,start,end,.195)
    for s in (-1,1):
        v=y+s*(width/2-.05)
        for h in (.26,.48,.70,.92):
            f.line(SILVER,(x0,v,start+h),(x1,v,end+h),.027 if h==.92 else .014)
        for i in range(5):
            x=x0+(x1-x0)*i/4
            z=start+(end-start)*i/4
            f.line(SILVER,(x,v,z),(x,v,z+.93),.025,8)


def clinic(f,parent,attach,record):
    kai,serif,sans=q.fonts()
    b=f.box
    shell(f,0,.49,30.1,18.38)
    for side in (0,PI):
        wing=turn(f,0,.98 if side else 0,side)
        for s in (-1,1):
            for i,u in enumerate((3.48,6.54,9.82,13.15)):
                clinic_light(wing,u*s,-8.97 if i in (1,2) else -8.7,2.04)
                wing.box(WALL,(u+1.41)*s,-8.86,2.097,.49,.452,2.437)
                wing.box(TRIM,(u+1.41)*s,-8.89,3.244,.65,.52,.17)
        if side:
            clinic_light(wing,0,-8.7,2.44)
    door(f,0,-8.75,3.91,.458,2.94,False)
    b(TRIM,0,-8.93,3.056,4.34,.22,.42)
    for z in (2.88,3.223):
        b(AQUA,0,-9.049,z,4.34,.029,.031)
    b("care_merlot",.10,-8.999,2.432,1.17,.02,.45)
    for i in range(4):
        b("qingyun_silk",.1,-9.016,2.565-i*.089,1.03-.12*(i%3),.013,.018)
    b(WHITE,-1.47,-9.012,1.974,.58,.04,.816)
    b(AQUA,-1.47,-9.05,2.205,.51,.02,.104)
    for i in range(7):
        b(JOINT,-1.47,-9.05,2.065-i*.048,.42,.014,.012)
    b("entry_awning",0,-10.18,3.499,6.99,3.18,.152)
    for x in (-3.46,-1.74,0,1.74,3.46):
        b(SILVER,x,-10.18,3.487,.088,3.16,.225)
    b(TRIM,0,-11.71,3.556,7.16,.173,.265)
    b("bridge_stone",0,-9.785,.286,5.52,2.31,.371)
    for i in range(2):
        b("stone_light",0,-11.123-.36*i,.214-i*.055,5.61+.27*i,.38,.258-i*.11)
    ramp(f,2.74,8.82,-10.07,.472,.162,1.483)
    # Rooftop red lozenge, with white cross on both faces.
    for x in (-.184,.184):
        f.line("photo_roof_edge",(x,-8.09,4.55),(x,-8.09,5.38),.038)
    for m,r,y in ((IRON,.755,0),(RED,.713,.02)):
        verts=[f.pos(u,-8.09+s*(.081+y),5.42+h) for s in (-1,1)
               for u,h in ((-r,0),(0,-r),(r,0),(0,r))]
        f.geo.add(m,verts,[(0,1,2,3),(7,6,5,4)]+[(i,i+4,4+(i+1)%4,(i+1)%4) for i in range(4)])
    for w,h in ((.786,.235),(.235,.786)):
        b(WHITE,0,-8.09,5.42,w,.239,h)
    west=turn(f,-15.05,0,-PI/2)
    door(west,1.05,-.06,1.889,.403,2.812)
    west.box(TRIM,-3.42,-.08,2.255,1.28,.24,1.014)
    west.box(GLASS,-3.42,-.201,2.255,1.025,.036,.75)
    for i in range(3):
        west.box("stone_light",1.05,-.835-.276*i,.224-.045*i,3.74,.963,.362-i*.09)
    for x in (-9.4,8.47):
        west.box(TRIM,x,-.165,3.471,.372,.137,.318)
    eastern=turn(f,15.05,0,PI/2)
    for x in (-6,-2,2,6):
        clinic_light(eastern,x,0)
    node=attach(f,parent)
    node["campusId"]="P11"
    label(node,f,"校医务室 · 入口门牌","福建农林大学  旗山校区医务室",0,-9.064,3.046,.274,"photo_net",kai)
    record.update(name="校医务室",aliases=["旗山校区医务室","学校医务室","校医院"],
        evidence="实拍与航拍参照",description="医务室在超市南侧。红底白十字下是南门，门前有两级台阶，右侧是带扶手的坡道。西侧玻璃门朝向红砖人行道。",
        reference="外墙、窗栅和入口按实拍重建。两楼沿用航拍位置，外廊尺寸和树距为估计值。",
        streetView=q.view(f,(13.53,-25.1,1.976),(1.94,-9.2,2.045),"南门与坡道",49),
        courtyardView=q.view(f,(-21.04,13.98,1.784),(-1.7,14.08,1.858),"两楼间的树带",57),
        reverseView=q.view(f,(-23.41,13.506,1.687),(-13.61,2.77,2.827),"西侧门与红砖路",60),
        approachView=q.view(f,(8.484,-18.921,1.747),(-17.5,-18.199,1.991),"沿路西望",57),
        panoramaView=q.view(f,(-11.833,-27.85,1.914),(-.912,-9.262,3.347),"医务室与鹿鸣苑⑥",61))


def condenser(f,x,y,double):
    b=f.box
    n=2 if double else 1
    b(TRIM,x,y,.335+.40*n,1.122,.445,n*.80)
    b(IRON,x-.561,y,.335+.40*n,.02,.313,n*.75)
    for side in (-1,1):
        u=x+side*.42
        b("photo_roof_edge",u,y+.05,.301,.073,.55,.07)
        f.line("photo_roof_edge",(u,y-.2,.294),(u,y+.238,.137),.03)
    for i in range(n):
        u,z=x-.107,.737+.797*i
        f.line(IRON,(u,y-.208,z),(u,y-.242,z),.344,24)
        f.line(SILVER,(u,y-.241,z),(u,y-.268,z),.081,10)
        for j in range(12):
            a=PI*j/12
            dx,dz=.323*cos(a),.323*sin(a)
            f.line(JOINT,(u-dx,y-.259,z-dz),(u+dx,y-.259,z+dz),.008,4)
        for rad in (.148,.238,.32):
            for j in range(18):
                def v(k):
                    return u+rad*cos(k*PI/9),y-.259,z+rad*sin(k*PI/9)
                f.line(SILVER,v(j),v(j+1),.006,4)
        b("entry_step_blue",x+.388,y-.237,z+.204,.124,.035,.052)
        b(JOINT,x,y-.227,z-.397,1.108,.019,.024)


def market(f,parent,attach,record):
    kai,serif,sans=q.fonts()
    shell(f,-2.2,25.72,22,16.58,True)
    front=turn(f,-2.2,34.01,PI)
    b=front.box
    for x in (-8.99,8.99):
        door(front,x,0,2.86,.152,3.09,False,True)
        b(SILVER,x,-.22,3.397,3.879,.283,.643)
        for i in range(7):
            a=i*2*PI/7
            u=x-1.357+.124*cos(a)
            z=3.374+.116*sin(a)
            front.line("care_merlot",(u,-.366,z),(u,-.389,z),.052,8)
        front.line(RED,(x-1.357,-.366,3.374),(x-1.357,-.394,3.374),.069,10)
    for i,x in enumerate((-5.55,-1.85,1.85,5.55)):
        b(IRON,x,-.04,2.028,2.284,.164,2.287)
        b(GLASS,x,-.124,2.034,2.167,.034,2.172)
        for j in range(3):
            b(WHITE,x-.728+.727*j,-.153,2.856,.572,.023,.032)
        for k in range(3):
            z=1.012+k*.467
            b("photo_roof_edge",x,-.147,z,2.116,.052,.053)
            for j in range(14):
                m=(RED,GLASS,TRIM,"care_ochre",AQUA,"care_green")[(k*6+j*7+i)%6]
                b(m,x-.978+j*.149,-.141,z+.137,.127,.032,.17+.05*(j%3))
        for u in (-.559,0,.559):
            b(IRON,x+u,-.18,2.04,.051,.081,2.254)
        b(IRON,x,-.195,2.59,2.273,.061,.059)
        b(TRIM,x,-.144,.865,2.579,.229,.129)
    b(TRIM,5.55,-.236,2.255,2.212,.038,.743)
    west=turn(f,-13.2,26.39,-PI/2)
    for i,x in enumerate((-5.07,-1.84,1.38)):
        west.box(IRON,x,-.069,2.039,1.95,.156,2.214)
        west.box(GLASS,x,-.152,2.783,1.79,.035,.631)
        for k in (-1,0,1):
            west.box(IRON,x+k*.48,-.185,2.786,.044,.04,.678)
        west.box(TRIM,x,-.181,1.709,1.859,.051,1.51)
        for z in (1.019,2.412):
            west.box("care_poster_green",x,-.212,z,1.85,.021,.079)
        for k in range(5):
            q.oval(west,(RED,"care_ochre","care_poster_green",AQUA,"care_merlot")[k],x-.437+.194*cos(k*1.26),
                   -.225,1.668+.211*sin(k*1.26),.149,.025,.164,k,7)
    west.box(IRON,5.44,-.109,1.567,2.45,.27,2.896)
    for i in range(13):
        west.box("photo_roof_edge",5.44,-.264,2.969-i*.092,2.29,.072,.081)
    for x in (-11.852,-10.437,-8.552,-7.173,.44,2.74,4.11):
        condenser(f,x,17.071,x not in (-11.852,-10.437))
    for k,x in enumerate((-12.615,-7.967,-3.85,1.55,6.56)):
        for s in (0,.126):
            m=RED if k==2 else TRIM
            f.line(m,(x+s,17.284,.217),(x+s,17.284,3.145),.049,8)
            f.line(m,(x+s,17.284,3.145),(x+s,17.477,3.23),.049,8)
            f.line(m,(x+s,17.284,.238),(x+s,16.081 if k==2 else 16.997,.202),.043)
    node=attach(f,parent)
    node["campusId"]="P10"
    for x in (-8.99,8.99):
        label(node,front,"兴福兴超市 · 门楣","兴 福 兴 超 市",x+.214,-.393,3.393,.401,"care_merlot",kai,depth=.018)
    label(node,front,"兴福兴超市 · 橱窗","兴福兴超市",5.55,-.261,2.258,.301,"entry_sign_gold",kai)
    for x,words in zip((-5.07,-1.84,1.38),("休闲零食","精选饮品","新鲜水果")):
        label(node,west,"超市 · 侧窗",words,x+.235,-.239,1.873,.218,"care_merlot",sans)
    record.update(name="兴福兴超市",aliases=["校内超市","学校超市"],evidence="实拍与航拍参照",
        description="蓝瓦屋檐下，北面两端各有一处红字招牌和玻璃门，西侧是海报窗。南墙的空调外机沿医务室旁的树带排列。",
        reference="店名、两端入口和后墙设备依据照片，货架与橱窗为简化示意。楼间距和设备尺度按航拍与照片估算。",
        streetView=q.view(f,(-18.28,46.81,1.82),(-5.79,33.45,3.4),"看兴福兴超市与鹿鸣苑⑥",52),
        courtyardView=q.view(f,(-3.27,53.92,1.84),(-2.46,34,2.626),"沿街双入口",52),
        reverseView=q.view(f,(-17.6,13.91,1.63),(-5.47,16.21,1.667),"查看树带旁的空调外机",58))


def service_lane(f):
    # The one shared lane turns alongside the brick walk at the western end.
    b=f.box
    b("campus_lane",-23.601,-19.055,.083,84.357,9.342,.105)
    b("campus_lane",-25.743,14.961,.079,8.734,62.808,.102)
    for x,w in ((-2.682,36.789),(-47.337,33.19)):
        b("campus_marking",x,-14.718,.144,w,.111,.011)
    b("campus_marking",-24.667,-23.384,.144,80.479,.117,.011)
    for i in range(13):
        b("photo_street_ink",13.581-i*6.284,-19.041,.143,2.523,.091,.011)
    b("campus_marking",-21.63,14.624,.14,.104,55.497,.012)
    for x in (-7.23,-46):
        f.face("campus_marking",*((x-u,-16.929-v,.149) for u,v in
               ((-1.824,-.15),(.723,-.15),(.723,-.505),(2.221,0),(.723,.505),(.723,.15),(-1.824,.15))))
        f.face("campus_marking",*((x-u,-16.929-v,.151) for u,v in
               ((-1.482,0),(-1.484,-.71),(-1.844,-.71),(-1.321,-1.346),(-.8,-.71),(-1.158,-.71),(-1.158,0))))
    for x in (-17.5,4.73,14.32):
        b(IRON,x,-14.891,.145,.574,.396,.018)
        for i in range(8):
            b(JOINT,x+(i-3.5)*.067,-14.891,.164,.021,.33,.021)
    # Parking aprons, street trees and parked two-wheelers opposite the clinic.
    rng=random.Random(456)
    for left,right in ((-64.22,-31.49),(-23.21,-13.93),(-8.444,2.25)):
        x=(left+right)/2
        w=right-left
        b("aerial_paver",x,-26.039,.103,w,4.614,.206)
        b("stone_light",x,-23.789,.156,w,.203,.151)
        f.line("court_metal",(left,-25.894,.469),(right,-25.894,.469),.037)
        for n in range(int(w/.944)):
            u=left+.547+.936*n
            v=-25.298+rng.uniform(-.067,.167)
            color=rng.choice((IRON,"photo_net","photo_flagstone",TRIM,SILVER,"entry_glass"))
            bike=turn(f,u,v,rng.uniform(-.257,.277))
            photo.bicycle(bike,0,0,color)
            if n%3:
                bike.box(color,0,-.273,.76,.386,.643,.334)
                bike.box(IRON,0,-.273,.96,.412,.576,.137)
                bike.box(color,0,.211,.577,.379,.408,.193)
                bike.box(color,0,.399,.787,.368,.235,.443)
                bike.line(WHITE,(0,.497,.955),(0,.539,.955),.095,9)
                for s in (-1,1):
                    bike.line(IRON,(s*.179,.401,1.19),(s*.284,.47,1.389),.013)
                    bike.box(IRON,s*.284,.47,1.389,.135,.073,.092)
        for i in range(round(w/4.4)):
            q.tree(f,left+1.86+i*4.48,-27.45,5.161+.918*sin(i),2.476,567+i)
    for i in range(5):
        q.tree(f,-35.47-i*6.199,-11.94,5.985,2.763,417+i)
    # Narrow verge and two low curbs at the turn.
    for i in range(10):
        v=-12.26+4.783*i
        b("bridge_stone",-21.199,v,.102,.181,4.741,.139)
    b("care_walk",-18.98,36.809,.083,4.412,5.593,.122)


def grounds(f):
    b=f.box
    b("care_walk",-18.84,12.85,.066,5.1,52.47,.171)
    b(PAVE,-15.01,25.76,.067,3.724,16.886,.159)
    b("bridge_stone",-3.317,16.951,.081,24.58,1.489,.181)
    b("qingyun_gutter",-3.317,16.032,.073,24.58,.313,.106)
    b("care_grass",-1.141,13.061,.062,31.24,5.771,.166)
    b(PAVE,-.28,10.098,.054,30.58,.884,.163)
    b("bridge_stone",-16.11,.49,.058,2.18,18.45,.172)
    for i in range(7):
        x=-13.77+i*4.181
        y=12.448+.206*sin(3*i)
        q.tree(f,x,y,8.111+.492*cos(i),2.873,231+i)
        f.geo.tube("care_bark",f.pos(x,y,.126),f.pos(x+.146,y,3.029),.282,.69,10)
        for j in range(4):
            a=x*.24+j*2.393
            z=2.41+.373*j
            tip=(x+1.677*cos(a),y+1.556*sin(a),z+1.603)
            f.geo.tube("care_bark",f.pos(x+.091,y,z),f.pos(*tip),.091,.33,7)
            q.oval(f,("leaf_laurel","leaf_camphor")[j%2],*tip,1.339,1.038,.641,618+i+j)
    rng=random.Random(739)
    for i in range(857):
        x,y=rng.uniform(-15.79,13.45),rng.uniform(10.55,15.92)
        a=rng.uniform(0,2*PI)
        dx,dy=.076*cos(a),.076*sin(a)
        f.face(("shore_wood","care_ochre","photo_stake")[i%3],(x-dx,y-dy,.149),
               (x+dy*.43,y-dx*.43,.154),(x+dx,y+dy,.152),(x-dy*.39,y+dx*.39,.16))
    b("photo_roof_edge",-21.282,11.39,.103,.225,48.64,.126)
    for y in (-6.81,6.84):
        b("care_grass",-18.053,y,.093,2.133,3.656,.185)
        for s in (-1,1):
            b("bridge_stone",-18.053+1.067*s,y,.179,.117,3.731,.063)
            b("bridge_stone",-18.053,y+1.831*s,.178,2.125,.113,.063)
        q.tree(f,-18.078,y,5.73,1.212,199+int(y))
    b("aerial_paver",-1.282,39.718,.053,40.522,11.413,.172)
    b("photo_paver_joint",-2.122,37.22,.109,23.583,6.257,.076)
    b("photo_street_ink",-2.189,37.1,.154,21.91,.042,.012)
    for x in range(-13,10,2):
        b("photo_street_ink",x,37.664,.155,.047,1.122,.012)
    b(PAVE,-1.622,-11.444,.071,35.69,5.84,.165)
    b("care_grass",-13.7,-11.353,.112,6.77,5.508,.181)
    q.tree(f,-13.585,-11.19,9.493,5.3,991,dense=True)
    for x,y in ((-16,-12.389),(-14.02,-12.6),(-11.622,-12.009),(12.411,-11.67),(15.12,-11.55)):
        q.oval(f,q.HEDGE,x,y,.78,1.518,1.1,.861,int(x*3),12)
    b("care_grass",6.19,-13.135,.127,10.189,1.926,.195)
    for x in (2.556,5.29,8.137):
        q.oval(f,q.WINE if x!=5.29 else q.HEDGE,x,-13.135,.662,1.108,.863,.63,int(x*91),12)
    for i in range(6):
        conical_marker(f,.66+i*2.067,-14.24,.157)
    for i in range(3):
        conical_marker(f,-9.15+i*.615,-13.92,.157)
    # Parking and approaches are joined to the campus road, leaving the traffic lane open.
    b("stone_light",-1.589,-14.307,.128,35.73,.157,.119)
    service_lane(f)
    f.geo.make()


def apply(nodes,records,attach,teaching):
    materials(teaching)
    center=photo.aerial.ground([1093.75,723.5])
    axis=photo.aerial.ground([1121.75,729])-center
    angle=math.atan2(axis.y,axis.x)
    for key,title,make in (("P11","旗山校区医务室 · 南门、窗栅与坡道",clinic),
                           ("P10","兴福兴超市 · 双门店面与外机",market)):
        obj=nodes[key]
        parent=obj.parent
        teaching.remove_building(obj)
        make(photo.Frame(title,center,angle),parent,attach,records[key])
    grounds(photo.Frame("鹿鸣苑 · 砖道与两楼间的树带",center,angle))
    import_module("zijin-east").build(nodes["P04"],records["P04"],attach)

