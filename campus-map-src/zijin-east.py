"""Zijin east facade. Origin at the east end of the original dining hall."""
from importlib import import_module
from math import pi, sin, cos
from mathutils import Vector

c = import_module("refine-community")
photo, q = c.photo, c.q
WALL, TRIM, WHITE, IRON, GLASS = c.WALL, c.TRIM, c.WHITE, c.IRON, c.GLASS
STONE, DUCT, SEAM = "care_ashlar", "care_duct", "photo_roof_edge"


def elbow(f,x,y,z,r,s):
    # Quarter bend with rectangular cross section, rolled toward the centre bay.
    for i in range(9):
        def arc(k,offset,d):
            a=k*pi/18
            return x+s*(r-(r+offset)*cos(a)),y+d,z-r+(r+offset)*sin(a)
        for a,b in ((0,1),(1,2),(2,3),(3,0)):
            corners=((-0.205,-.244),(.205,-.244),(.205,.244),(-.205,.244))
            f.face(DUCT,arc(i,*corners[a]),arc(i+1,*corners[a]),
                   arc(i+1,*corners[b]),arc(i,*corners[b]))


def flue(f,x,y,base,high,s,end):
    b=f.box
    low=high-.51
    b(DUCT,x,y,(base+low)/2,.41,.488,low-base)
    elbow(f,x,y,high,.51,s)
    start=x+s*.51
    b(DUCT,(start+end)/2,y,high,abs(end-start),.488,.41)
    b(DUCT,end,y/2+.921,high,.418,1.84-y,.408)
    b(DUCT,end,1.84,(high+11.689)/2,.427,.449,high-11.689)
    b(DUCT,x,(y+.13)/2,base,.409,.13-y,.404)
    for i in range(round((low-base)/.86)+1):
        z=base+i*(low-base)/round((low-base)/.86)
        b(SEAM,x,y,z,.44,.521,.025)
    for i in range(6):
        u=start+(end-start)*i/5
        b(SEAM,u,y,high,.029,.526,.44)
    for i in range(4):
        b(SEAM,end,y+.53+i*.67,high,.444,.031,.435)


def window(f,x,z,index,short=False):
    b=f.box
    w,h=(1.352,1.042) if short else (1.107,2.707)
    b(IRON,x,-.151,z,w,.112,h)
    for i,s in enumerate((-1,1)):
        u=x+s*w*.236
        b(("entry_glass_shade",GLASS,"entry_glass","zijin_glass")[(index*3+i)%4],
          u,-.212,z,w*.444,.029,h-.13)
        if not short and index%5==2:
            for j in range(4):
                b("photo_canopy_glass",u-.178+j*.116,-.238,z,.097,.024,h*.574)
    if short:
        for i in range(8):
            b(SEAM,x+(i-3.5)*.121,-.254,z,.022,.044,.952)
        return
    for d in (-.913,.86):
        b(IRON,x,-.246,z+d,w,.035,.051)
    if index%7==3:
        for i in range(6):
            b(c.SILVER,x+.271,-.251,z+.942+i*.056,.473,.027,.022)
    if index%4==1:
        for s in (-1,1):
            b(TRIM,x+s*.257,-.232,z+.47,.289,.016,.025)


def sign(f,x,y,z,w):
    b=f.box
    b("care_green",x,y,z,w,.183,.929)
    b("care_merlot",x-w*.373,y-.093,z,w*.26,.042,.929)
    f.face("care_merlot",(x-w*.253,y-.119,z-.465),(x-w*.167,y-.119,z+.465),(x-w*.253,y-.119,z+.465))
    u=x-w*.369
    for k,(mat,radius) in enumerate(((WHITE,.221),("care_green",.187),(WHITE,.159),("care_green",.092))):
        f.line(mat,(u,y-.121-.013*k,z),(u,y-.137-.013*k,z),radius,24)
    b(WHITE,x+.134*w,y-.101,z+.299,w*.665,.027,.016)


def roofline(f,depth):
    b=f.box
    # A shallow blue tiled roof fits between the two raised ends.
    b("aerial_terrace",1,5.29,11.618,13.61,10.7,.18)
    b(WALL,1,9.97,13.538,13.629,.361,3.933)
    b(WALL,1,-.36,11.588,13.776,1.432,.362)
    b(TRIM,1,-.395,11.827,13.94,1.592,.139)
    f.face("entry_tile_roof",(-5.86,-1.163,11.889),(7.887,-1.163,11.889),
           (7.887,.323,12.893),(-5.86,.323,12.893))
    b(WALL,1,.34,12.267,13.77,.145,1.266)
    b(TRIM,1,.34,12.943,13.818,.239,.134)
    for u,v in ((-depth/2,-5.62),(7.69,depth/2)):
        x=(u+v)/2
        w=v-u
        b(WALL,x,5.26,13.53,w,10.512,3.96)
        c.hip(f,x,5.13,w+.817,11.184,15.663,1.153,1.849)
        b(STONE,x,1.61,16.843,w*.513,.315,.316)
        b(SEAM,x,1.61,17.288,w*.53,.238,.134)
        for i in (-2,-1,0,1,2):
            b(STONE,x+i*w*.119,1.61,17.159,.139 if abs(i)<2 else .68,.233,.484)
    b("care_duct",-11.189,3.271,17.252,.567,.638,1.47)
    for u in (-10,-7.77):
        f.line(IRON,(u,2.79,16.518),(u,2.79,18.163),.021)
    for s,x in ((1,-5.77),(-1,8.255)):
        for i in range(3):
            flue(f,x-s*.554*(2-i),-.66-i*.347,(2.76,6.415,10.034)[i],
                 14.727-i*.678,s,x+s*(3.03+.261*i))


def build(node,record,attach):
    u,v,bearing,depth=node["eastEntry"]
    f=photo.Frame("子衿餐厅 · 东面食堂门廊、台阶和排烟管",(u,v),bearing)
    b=f.box
    kai,serif,sans=q.fonts()
    b(STONE,0,-.089,1.866,depth+.03,.181,3.732)
    b(WALL,0,-.047,7.661,depth+.009,.102,7.86)
    for z in (3.483,3.886):
        b(TRIM,0,-.143,z,depth+.28,.375,.133)
    roofline(f,depth)
    for row,z in enumerate((5.755,9.677,13.559)):
        windows=[-10.437,-8.171,-6.752]
        if row<2:
            windows.extend((-3.65,-1.266,.207,1.731,3.216,4.731,6.274,7.962))
            window(f,12.854,z,0,True)
        for idx,x in enumerate(windows):
            window(f,x,z,idx+row*2)
    b("care_curtain",-10.39,-.203,1.248,1.24,.227,2.5)
    for x in (-8.44,-7.066,-1.426,6.319):
        window(f,x,1.874,7)
    for x in (-5.049,7.138,14.577):
        f.line(TRIM,(x,-.32,.152),(x,-.32,11.48 if x<10 else 15.425),.063,9)
    for x,z in ((-9.072,4.534),(-9.063,7.802)):
        b(DUCT,x,-.576,z,1.43,.713,.746)
        for j in range(8):
            b(SEAM,x,-.941,z+.29-j*.076,1.389,.03,.022)
        b(IRON,x,-.594,z-.413,1.68,1.013,.067)
    # Recessed ground floor behind the projecting four-column portico.
    b("bridge_stone",1.43,-1.791,.22,14.34,3.514,.449)
    for i in range(4):
        b(STONE,1.43,-3.737-.309*i,.192-.038*i,14.55,.34,.355-.082*i)
    c.ramp(f,8.6,14.8,-2.413,.45,.117,1.87)
    c.door(f,3.11,-.194,5.542,.428,3.302,False)
    c.door(f,-3.82,-.186,2.622,.43,3.214,False)
    b("bowen_handrail",-3.82,-.427,3.176,3.348,.224,.929)
    for x in (-5.109,-2.545):
        b(TRIM,x,-.428,1.544,.614,.263,2.267)
    for x in (-.541,.785,5.722,7.076):
        f.line(STONE,(x,-2.632,.434),(x,-2.632,3.881),.338,18)
        for z in (.491,1.392,2.331,3.277,3.859):
            f.line("bowen_seam",(x,-2.632,z),(x,-2.632,z+.015),.343,18)
    b(STONE,3.268,-1.84,4.228,9.298,3.292,1.032)
    for x in (.094,6.459):
        b(STONE,x,-3.437,4.258,2.616,.585,1.078)
    for z in (3.706,4.804):
        b(TRIM,3.265,-1.928,z,9.596,3.713,.159)
    for i,(m,r) in enumerate((("care_green",.248),(TRIM,.207),("care_green",.123))):
        f.line(m,(3.268,-3.489-i*.023,4.257),(3.268,-3.516-i*.023,4.257),r,24)
    for y,z,x,w in ((-.586,3.091,3.162,3.755),(-.631,4.229,-3.828,3.439),(-.575,7.938,-3.828,3.439)):
        sign(f,x,y,z,w)
    b(c.RED,6.27,-.27,6.176,1.324,.13,1.412)
    f.line("care_blue",(7.96,-.241,5.676),(7.96,-.357,5.676),.47,22)
    for x in (6.663,8.652):
        b(c.AQUA,x,-.487,1.904,1.15,.183,2.666)
    for x in (1.95,2.04,2.13):
        b(c.SILVER,x,-2.722,5.092,.024,1.141,.46)
    for i in range(6):
        b(c.SILVER,5.283,-2.583,4.928+i*.073,2.63,.067,.048)
    # Pedestrian apron, curb lines and the two groups of palms seen across the lawn.
    b(c.PAVE,1.442,-5.738,.082,20.917,3.701,.138)
    b(c.ROAD,1.442,-14.374,.098,8.92,14.12,.099)
    for s in (-1,1):
        b("stone_light",1.442+s*4.484,-14.335,.112,.189,13.72,.124)
        b("campus_marking",1.442+s*4.193,-14.335,.159,.086,13.78,.017)
        q.oval(f,"bridge_stone",1.442+s*3.784,-7.524,.347,.309,.309,.307,None,12)
        for k in range(14):
            q.oval(f,q.PRIVET,1.543+s*(7.882+.496*k),-2.725,.618,.625,.643,.467,k)
        for k in range(4):
            q.oval(f,SEAM,1.556+s*(6.49+k*2.315),-9-k*1.354,.309,.64,.496,.411,k)
    for i,(x,y,h) in enumerate(((-15.1,-9.668,6.6),(-13.22,-9.8,7.4),(-10.31,-8.685,5.92),
                                 (10.661,-9.415,7.939),(15.195,-13.411,8.786))):
        photo.fan_palm(f,x,y,h,i+581)
        for k in range(24):
            a=k*2.399
            radial=Vector((cos(a),sin(a),0))
            across=Vector((-sin(a),cos(a),0))
            start=Vector((x,y,h-.049))
            mid=start+radial*(1.17+.488*sin(i+k))+photo.UP*(.84+.63*cos(k))
            f.line("leaf_2",start,mid,.039,5)
            for l in range(-6,7):
                t=l*.129
                rib=radial*cos(t)+across*sin(t)
                bend=mid+rib*.692-photo.UP*(.217+.29*abs(t))
                end=bend+rib*.332-photo.UP*(1.058+.424*sin(k))
                w=across*.078
                green="leaf_"+str((k+l)%5)
                f.face(green,mid,bend-w,end,bend+w)
    part=attach(f,node)
    c.label(part,f,"子衿餐厅 · 竖牌","子\n衿\n餐\n厅",-12.89,-.149,11.36,1.426,"entry_sign_gold",kai,depth=.043)
    c.label(part,f,"子衿餐厅 · 英文","ZIJIN CANTEEN",-13.717,-.14,11.36,.37,"entry_sign_gold",serif,True)
    c.label(part,f,"子衿餐厅 · 校区牌","福建农林大学福州大学城校区",-3.82,-.567,3.141,.204,WHITE,kai)
    for i,(y,z,x,w) in enumerate(((-.586,3.091,3.162,3.755),(-.631,4.229,-3.828,3.439),(-.575,7.938,-3.828,3.439))):
        c.label(part,f,"食堂楼层导视",f"第 {'一二三'[i]} 食 堂",x+w*.122,y-.184,z+.066,.347,WHITE,sans)
        c.label(part,f,"食堂双语导视",f"NO.{i+1}    Dining    HALL",x+w*.122,y-.183,z-.264,.157,WHITE,serif)
    c.label(part,f,"子衿餐厅 · 侧窗商标","塔斯汀",6.27,-.36,6.096,.303,WHITE,sans)
    c.label(part,f,"子衿餐厅 · 东门灯箱","光 盘\n行 动",8.652,-.612,1.92,.325,WHITE,sans)
    record.update(aliases=["第一食堂","第二食堂","第三食堂","Zijin Canteen"],evidence="实拍与航拍参照",
        description="正门两侧的金属排烟管绕过蓝瓦檐。第一食堂在四柱门廊下，第二、第三食堂的标牌在左侧楼梯口上方。另有临水面和学生社区侧门。",
        reference="正门依据正面和斜侧照片重建。各立面的朝向、错层、排烟管走向和楼前绿化按现有总平面与照片估算。",
        reverseView=q.view(f,(-1.61,-27.32,1.826),(.01,0,7.509),"正门与食堂招牌",49),
        approachView=q.view(f,(-14.47,-28.816,1.804),(-1.37,0,7.217),"从棕榈树旁看餐厅",49))

