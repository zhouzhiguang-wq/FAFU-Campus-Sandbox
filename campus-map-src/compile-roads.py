"""Build common road surfaces and validate the plan. Python 3 + Shapely >=2.1.
Run python compile-roads.py OUTPUT_DIRECTORY before refine-library-dorms.py.
Coordinates use campus-layout.json's AMap z17 grid throughout.
"""
from collections import Counter, defaultdict
from pathlib import Path
import hashlib
import json
import math
import sys

import shapely as sh
from shapely.geometry import LineString, Point, Polygon, box
from shapely.ops import substring

path = Path(__file__).with_name('campus-layout.json')
data = json.loads(path.read_text(encoding='utf8'))
out = Path(sys.argv[1])
out.mkdir(parents=True, exist_ok=True)
nodes = data['nodes']
roads = {int(r['id'][2:]): r for r in data['roads']}
degree = Counter(r[k] for r in roads.values() for k in ('from','to'))
lines = {i:LineString([nodes[r['from']],*r['via'],nodes[r['to']]]) for i,r in roads.items()}
footprints = {b['id']:Polygon(b['outline']) for b in data['buildings']}
water = sh.union_all([Polygon(w).buffer(0) for w in data['waters']])
# Existing arches, the service canal spans and the reclaimed roundabout site.
spans = {33,50,53,58,59,63,115,152}
assert len(roads)==len(data['roads']) and set(degree)==set(nodes)
for i,line in lines.items():
    assert line.is_simple and line.length>0, i
    for j,other in lines.items():
        if j>=i or not line.intersects(other): continue
        shared = set((roads[i]['from'],roads[i]['to'])) & set((roads[j]['from'],roads[j]['to']))
        assert line.intersection(other).equals(sh.union_all([Point(nodes[k]) for k in shared])), (i,j)
    for court in data['sports']:
        assert line.distance(Polygon(court['outline']))>=roads[i]['width']/2, i
    for name,building in footprints.items():
        assert line.distance(building)+.01>=roads[i]['width']/2, (i,name)
    if i not in spans:
        assert line.intersection(water).length < .05, (i, 'unexpected water crossing')

def rounded(surface,d):
    return surface.buffer(d,quad_segs=6).buffer(-d,quad_segs=6).simplify(.022)

def disk(point,radius):
    return Point(point).buffer(radius,quad_segs=20)

def area(i):
    return lines[i].buffer(roads[i]['width']/2,quad_segs=8,cap_style='flat' if i==163 else 'round')

def join(ids):
    return sh.union_all([area(i) for i in ids])

arches={50,53,59,63} # arched decks in the hand-built bridge models
motor={i for i,r in roads.items() if r['kind'] in ('main','local','external')}
walks=set(roads)-motor-arches
junctions = defaultdict(float)
for i,r in roads.items():
    for key in ('from','to'):
        junctions[r[key]]=max(junctions[r[key]],r['width']/2)
# Offset the union, never the individual segments. Intersections stay free of
# transverse kerbs and the inner arc of a turning lane cannot cut off a branch.
external={i for i in motor if roads[i]['kind']=='external'}
asphalt=rounded(join(motor-external),2.05).union(join(external))
for p in ('SX','SE','NX1','NX2','NEEXT'):
    asphalt=asphalt.union(rounded(asphalt,2.3).intersection(disk(nodes[p],14)))
roundabout=roads[58]['roundabout']
asphalt=asphalt.union(disk(roundabout['center'],roundabout['outer'])).difference(disk(roundabout['center'],roundabout['inner']))
square=Polygon([nodes[k] for k in ('CP','TQ','PE','TD','WestLawn')])
greens={r['name']:Polygon(r['outline']) for r in data['greens']}
plaza=greens['孔子像草坪']
east_lawn=greens['滨水广场草坪']
east_apron=Polygon([[1205,586.4],[1227.9,590.2],[1225,613.2],[1214,639.1],[1194.5,636]])
paved=rounded(join(walks).union(square).union(east_apron),1.6).difference(asphalt).difference(plaza)
# Fit the north plaza to the bend of Qunji Road and the eastern roundabout.
hall_square=Polygon([(778,698),(784,678),(811,651),(849,663),(837,714)])
hall_square=hall_square.difference(disk((781.6,648.4),31)).difference(asphalt.buffer(.26))
hall_square=hall_square.difference(paved)

# Stone inlay inset on the pedestrian lanes around the Confucius lawn.
band_ids=[34,47,60,61,62,119,120,162]
def stripe(w):
    return sh.union_all([lines[i].buffer(w,quad_segs=6) for i in band_ids]).intersection(paved)
dark=stripe(.27).union(stripe(.71).difference(stripe(.63)))
crosscuts=[]
for i in [34,47,119,120]:
    curve=lines[i]
    for d in range(6,int(curve.length)-4,8):
        q=curve.interpolate(d)
        e=curve.interpolate(d+.1)
        a,b=(e.y-q.y)*60,(q.x-e.x)*60
        crosscuts.append(LineString([(q.x+a,q.y+b),(q.x-a,q.y-b)]).buffer(.065))
dark=dark.union(sh.union_all(crosscuts).intersection(paved))
paths=join(walks|arches)
exempt=join({36,86,87,84,89,58,55,51,52,54,49,121,163}).buffer(1.0)
clear=paths.buffer(.24).union(exempt)
rim=asphalt.buffer(.26,quad_segs=4).difference(asphalt).difference(clear)
pavement=join({7,8,9,10,11,12,18,19,20,21,22,23,24,25,115,26,116,27,28,32,33,35,37,38,39,164,40,64,65,66,69,70,73,74,75,76,77,78,79,80,101,106,107,108,111,123,160,161})
side=rounded(pavement.buffer(1.72,quad_segs=5),1.3).difference(asphalt).difference(clear).difference(rim)
side=side.difference(sh.union_all(list(footprints.values())))
medians=[]
for i in motor:
    r=roads[i]
    if r['kind']=='external': medians.append(lines[i].buffer(.16))
white=list(medians)
yellow=[]
# Lane markings are cut at shared nodes. Only mark the two-lane routes.
for i in sorted(motor):
    r=roads[i]
    if i in (36,51,52,54,55,57,58,67,84,86,87,89,121,163) or (r['width']<5.3 and i!=122): continue
    line=lines[i]
    outer=r['kind']=='external'
    east=i in (23,24,25,115,26,116,27)
    start,end=[(junctions[r[key]]+1.45 if degree[r[key]]>2 else .12) for key in ('from','to')]
    if line.length<start+end+.75:continue
    seg=substring(line,start,line.length-end)
    width=r['width']
    for s in (-1,1):
        # In map coordinates a positive offset on a southbound line is west.
        edge=seg.offset_curve(s*(width/2-.21),quad_segs=5)
        (yellow if east and s==1 else white).append(edge.buffer(.06,cap_style='flat'))
    if width>=6 and i not in (43,44,79):
        count=max(1,round(seg.length/7.2))
        for k in range(count):
            d=seg.length*(k+.5)/count
            if i==25 and abs(d+start-24)<5:continue
            if i==100 and k in (2,7):continue  # fire lane lettering at the west arcade
            # Keep the two fire lane stencils clear of the centre dashes.
            if i in (39,164) and abs((d+start)*data['metresPerPixel']-(15 if i==39 else 34.6))<3.8:
                continue
            dash=substring(seg,max(.01,d-1.67),min(d+1.67,seg.length))
            if outer:
                for s in (-1,1):
                    white.append(dash.offset_curve(s*width*.24).buffer(.07,cap_style='flat'))
            else:
                yellow.append(dash.buffer(.069,cap_style='flat'))
    if i in (8,11,19,20,22,32,37,41,43,66,73,76,79,108,123) and seg.length>9:
        x,y=seg.interpolate(1.55).coords[0]
        x1,y1=seg.interpolate(1.65).coords[0]
        vx,vy=(x1-x)*10,(y1-y)*10
        count=round(width/.76)
        for k in range(count):
            lateral=(k-(count-1)/2)*(width-.55)/count
            white.append(Polygon([(x+vx*u-vy*(v+lateral),y+vy*u+vx*(v+lateral))
                                   for u,v in [(-1.2,-.18),(1.2,-.18),(1.2,.18),(-1.2,.18)]]))
        yellow=[p for p in yellow if not p.intersects(seg.interpolate(1.55).buffer(1.35))]
# Asphalt is slightly higher through the raised stone entrance courts.
high=sh.union_all([box(848,246,1028,305),box(970,880,1013,899),box(1070,561,1230,644)])
deck=join({33,115,152}).intersection(water.buffer(1.2))
parts=[]
def emit(mat,shape,z,skirt=None):
    if shape.is_empty or shape.area<1e-6:return
    shape=sh.set_precision(shape,.001)
    tris=sh.constrained_delaunay_triangles(shape)
    assert abs(tris.area-shape.area)<.005,mat
    faces=[]
    for t in sh.get_parts(tris):
        if t.area<.0000001:continue
        pts=list(t.exterior.coords)[:-1]
        if t.exterior.is_ccw:pts.reverse()
        faces.append(pts)
    borders=[]
    if skirt is not None:
        for p in sh.get_parts(sh.orient_polygons(shape,exterior_cw=True)):
            if p.geom_type=='Polygon':
                borders.extend([list(ring.coords) for ring in [p.exterior,*p.interiors]])
    parts.append(dict(material=mat,z=z,tri=faces,sides=borders,bottom=skirt))
# A short approach slope joins each raised entrance to the road.
for geom,mat,dz,base in [(asphalt,'qs_asphalt',0,-.02),(rim,'qs_curb',.103,-.015),
                         (side,'qs_slab',.089,-.02),(sh.union_all(white).intersection(asphalt),'qs_white',.009,None),
                         (sh.union_all(yellow).intersection(asphalt),'qs_gold',.010,None)]:
    approach=high.buffer(4,join_style='mitre')
    emit(mat,geom.difference(approach),.116+dz,base)
    emit(mat,geom.intersection(high),.258+dz,base)
    count=len(parts)
    emit(mat,geom.intersection(approach.difference(high)),.116+dz,base)
    if len(parts)>count:
        parts[-1]['ramp']=[list(g.bounds) for g in sh.get_parts(high)]
# Yellow kerb follows the rounded T junction by the south hall.
south = sh.union_all([lines[i] for i in (39,164,165)]).buffer(5.5)
emit('qs_gold',rim.intersection(south).intersection(asphalt.buffer(.14)),.226)
emit('qs_slab',hall_square,.153,-.02)
emit('qs_slab',paved.difference(dark),.274,-.02)
emit('qs_band',dark,.274)
emit('qs_curb',plaza.boundary.buffer(.19),.375,-.02)
emit('qs_turf',plaza.buffer(-.18),.349)
emit('qs_turf',east_lawn.difference(paved).difference(asphalt.buffer(1.8)),.217,-.015)
emit('qs_turf',disk((781.6,648.4),28.65).difference(asphalt),.088,-1.46)
# Reconcile the old low shoreline mesh with the surveyed lawn behind Rende.
bank = Polygon([(808,531),(840,536),(879,548),(900,577),(898,619),
                (889,625),(871,619),(851,600),(833,589),(831,570),(815,563)])
emit('qs_turf',bank.difference(water).difference(asphalt.buffer(.24)).difference(paved)
     .difference(sh.union_all(list(footprints.values()))),.064,-1.46)
emit('qs_slab',deck.difference(asphalt).difference(paved),.06,-.47)
emit('qs_curb',deck,.055,-.49)
# The L07 mesh supplies the bridge stairs, round forecourt and planted centre.
# Sample planting sites beyond the kerb. Existing trees move as complete
# connected mesh components, with a clearance zone around the walking lanes.
occupied=asphalt.union(paved).union(side).union(rim)
excluded=sh.union_all([water,occupied, *footprints.values()]).buffer(.48)
candidates=[]
for border in sh.get_parts(occupied.buffer(.94,quad_segs=3).boundary):
    for i in range(math.floor(border.length/1.45)):
        candidates.append(border.interpolate(i*1.45))
sh.prepare(excluded)
sites=[[round(p.x,2),round(p.y,2)] for p in candidates if not excluded.contains(p)]
mesh=dict(planting=sites,layout=hashlib.sha256(path.read_bytes()).hexdigest(),parts=parts)
(out/'network.json').write_text(json.dumps(mesh,separators=(',',':')),encoding='utf8')
report=dict(routes=len(roads),asphalt=len(motor),walks=len(walks),bridgeDecks=len(arches),
            approximate=[r['id'] for r in roads.values() if r['approx']],junctions=sum(n>=3 for n in degree.values()),
            unjoinedCrossings=0,buildingOverlaps=0,unexpectedWaterCrossings=0,triangles=sum(len(p['tri']) for p in parts))
print(json.dumps(report))
(out/'road-audit.json').write_text(json.dumps(report,indent=2),encoding='utf8')

