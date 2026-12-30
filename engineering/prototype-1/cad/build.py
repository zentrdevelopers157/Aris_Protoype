"""ARIS C2 study. Run with Python 3.12, cadquery 2.6.1 and matplotlib."""
import cadquery as cq, numpy as np, math, csv,json,os
from pathlib import Path
os.chdir(Path(__file__).resolve().parent)
W=cq.Workplane
R=85
parts=[]
def box(dx,dy,dz,x=0,y=0,z=0,r=0):
 b=W().box(dx,dy,dz)
 if r:b=b.edges().fillet(r)
 return b.translate((x,y,z))
def add(name,b,g,c='shell'):
 assert b.val().isValid() and b.val().Volume()>0,name
 parts.append((name,b.val(),g,c))
def sector(a,b,i,o,h):
 return W('XZ').moveTo(i,-h/2).rect(o-i,h,centered=False).revolve(math.degrees((b-a)/R),(0,0),(0,1)).rotate((0,0,0),(0,0,1),math.degrees(a/R)-90).translate((26,R,0))
def station(b,s=136):
 return b.rotate((0,0,0),(0,0,1),math.degrees(s/R)).translate((26+R*math.sin(s/R),R-R*math.cos(s/R),0))
# rear: local x follows arc, y points towards head
for j,a in enumerate([0,56]):
 add('Bay'+str(j+1),sector(a,a+44,80,90,20).cut(sector(a+.7,a+43.3,80.7,89.3,18.6)),1.55)
 add('Cell'+str(j+1),sector(a+3,a+41,82.5,87.5,15),8,'cell')
for a,b,g in [(44,56,.45),(100,115,.55),(157,210,1.8),(210,240,1.1)]:
 add('Spring'+str(a),sector(a,b,80,82 if a<210 else 81.5,18 if a<210 else 14),g,'spring')
add('Liner',sector(0,240,78,80,14),4,'pad')
add('Rear_case',sector(115,157,80,90,20).cut(sector(115.7,156.3,80.7,89.3,18.6)),1.5)
add('Spreader',sector(120,142,89,89.3,14),.7,'heat')
add('Board',station(box(21,.8,14,-7,-.65)),1.6,'pcb')
def rows(n):
 with open('../'+n+'/placement.csv') as f:return list(csv.reader(f))[1:]
rear=[p for p in rows('field') if p[0] in ('A0','A1')]
for j,(side,n,x,y,w,h,_) in enumerate(rear):
 x,y,w,h=map(float,[x,y,w,h])
 d={'SoC':.9,'eMMC':.8}.get(n,1)
 front=side=='A0'
 add('B'+str(j)+n,station(box(w,d,h,x+w/2-17.5,-.65+(-1 if front else 1)*(.4+d/2),7-y-h/2)),4.4/len(rear),'heat' if n=='SoC' else 'chip')
add('Receiver',station(W('XZ').center(11,0).circle(5).extrude(1.68).translate((0,.25,0))),2,'copper')
# rounded triangular rim, cropped front seat
def rim(pts):
 return W('XZ').spline(pts,periodic=True).close().extrude(2.6,both=True)
outer=rim([(-19,6),(0,10),(22,6),(26,-10),(19,-41),(0,-68),(-18,-43),(-26,-11)])
inner=W('XZ').spline([(-15,0),(0,4),(17,0),(20,-10),(14,-38),(0,-62),(-13,-39),(-20,-11)],periodic=True).close().extrude(5,both=True)
seat=box(9,14,24,-26.5,0,-2)
loop=outer.cut(inner).cut(seat).cut(box(60,30,120,56,0,-30))
# Inner channel between two skins, keep solid mounting ends
pocket=rim([(-18,4.8),(0,8.8),(21,4.8),(24.8,-10),(18,-40),(0,-66),(-17,-42),(-24.8,-11)]).cut(rim([(-16,1.2),(0,5.2),(18,1.2),(21.2,-10),(15,-39),(0,-63.5),(-14,-40),(-21.2,-11)]))
pocket=pocket.intersect(box(42,3.4,90,0,0,-28))
loop=loop.cut(pocket).union(box(5,5.2,10,23.5,0,-3).cut(inner))
add('Rim',loop,3.2)
add('Sensor_case',seat.cut(box(5,10,20,-26.5,0,-2)),1.3)
add('Ear_PCB',box(.8,9,19,-26,0,-2),1,'pcb')
ear=[p for p in rows('compact') if p[0]=='C']+[p for p in rows('field') if p[1]=='Wi-Fi']
for j,(_,n,x,y,w,h,_) in enumerate(ear):
 x,y,w,h=map(float,[x,y,w,h])
 d={'RGB':2.4,'ToF':1.5,'Mic':1.2,'IMU':.86,'Lux':.6}.get(n,1)
 add('E'+str(j)+n,box(d,h,w,-26+(1 if n=='Wi-Fi' else -1)*(.4+d/2),y+h/2-4.5,7.5-x-w/2),4/len(ear),'radio' if n=='Wi-Fi' else 'chip')
def beam(w,h):
 return W('YZ',origin=(-31,0,-2)).rect(w,h).workplane(offset=-82).center(18,-6).rect(w-1,h).loft()
add('Arm',beam(6,4).cut(beam(4,2)),2.4)
add('Relay',beam(2,1),1,'optic')
add('Tip',box(18,8,7,-122,18,-8,1.3).cut(box(14,5,4,-122,18,-8)),1.9)
add('Exit',box(12,.5,4,-123,22.25,-8),.3,'optic')
add('Eye_camera',box(1,1.2,1,-116,19,-8),.2,'optic')
add('Relay_space',box(10,3,3,-123,18,-8),5.5,'optic')
# audio envelope is deliberately provisional
add('Audio',box(9,3,5,17,-4.1,-3,1),2,'radio')
palette=dict(shell='e1e9ef',spring='93aabc',pad='263d51',cell='48c8ad',pcb='24516e',chip='547ab5',heat='fa7941',radio='a486df',copper='d5a153',optic='1dbadb')
asm=cq.Assembly(name='ARIS_C2')
total=sum(g for n,b,g,c in parts)
cg=sum(np.array(b.Center().toTuple())*g for n,b,g,c in parts)/total
print('grams',total,'CG',cg)
meshes=[]
with open('parts.csv','w',newline='') as f:
 wr=csv.writer(f);wr.writerow(['part','target_g','volume_mm3','X','Y','Z','category'])
 for n,b,g,c in parts:
  wr.writerow([n,round(g,5),round(b.Volume(),3),*[round(x,3) for x in b.Center().toTuple()],c])
  asm.add(b,name=n,color=cq.Color(*[int(palette[c][i:i+2],16)/255 for i in [0,2,4]]))
  v,t=b.tessellate(.08,.15)
  meshes.append([n,c,palette[c],np.round([p.toTuple() for p in v],4).tolist(),t])
hits=[]
for j,(n,b,g,c) in enumerate(parts):
 for m,a,_,_ in parts[:j]:
  q,r=b.BoundingBox(),a.BoundingBox()
  if all(min(getattr(q,k+'max'),getattr(r,k+'max'))-max(getattr(q,k+'min'),getattr(r,k+'min'))>1e-5 for k in 'xyz'):
   vol=b.intersect(a).Volume()
   if vol>1e-5:hits.append([m,n,round(vol,5)])
print('clashes',hits)
with open('clashes.csv','w',newline='') as f:csv.writer(f).writerows([['first','second','mm3']]+hits)
asm.export('ARIS-C2.step')
asm.export('ARIS-C2.glb')
Path('mesh.json').write_text(json.dumps([cg.tolist(),meshes],separators=(',',':')))
