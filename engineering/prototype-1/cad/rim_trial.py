"""C2 rim pocket sweep. Geometry only. Original profiles copied from build.py."""
from pathlib import Path
import cadquery as cq, csv
root=Path(__file__).resolve().parent
W=cq.Workplane
def box(dx,dy,dz,x=0,y=0,z=0,r=0):
 b=W().box(dx,dy,dz)
 if r:b=b.edges().fillet(r)
 return b.translate((x,y,z))
# rounded triangular rim, cropped front seat
def rim(pts):
 return W('XZ').spline(pts,periodic=True).close().extrude(2.6,both=True)
outer=rim([(-19,6),(0,10),(22,6),(26,-10),(19,-41),(0,-68),(-18,-43),(-26,-11)])
inner=W('XZ').spline([(-15,0),(0,4),(17,0),(20,-10),(14,-38),(0,-62),(-13,-39),(-20,-11)],periodic=True).close().extrude(5,both=True)
seat=box(9,14,24,-26.5,0,-2)
loop=outer.cut(inner).cut(seat).cut(box(60,30,120,56,0,-30))
# Inner channel between two skins, keep solid mounting ends
pocket=rim([(-18,4.8),(0,8.8),(21,4.8),(24.8,-10),(18,-40),(0,-66),(-17,-42),(-24.8,-11)]).cut(rim([(-16,1.2),(0,5.2),(18,1.2),(21.2,-10),(15,-39),(0,-63.5),(-14,-40),(-21.2,-11)]))
with (root/'shell_trial.csv').open() as f:
    mass=float(next(r for r in csv.DictReader(f) if r['scenario']=='Selective PP + cavity')['assembly_g'])
results=[]
for name,depth,ribs in [('reference',3.4,()),('hollow',3.8,()),('webs',3.8,(-20,-40,-56))]:
    void=pocket.intersect(box(42,depth,90,0,0,-28))
    for z in ribs:
        void=void.cut(box(50,6,.7,0,0,z))
    body=loop.cut(void).union(box(5,5.2,10,23.5,0,-3).cut(inner))
    assert body.val().isValid() and len(body.solids().vals())==1
    v=body.val().Volume()
    if name=='reference':
        ref=v
        assert abs(ref-4150.862)<.01
    saved=(ref-v)*.0009
    results.append([name,depth,round((5.2-depth)/2,2),len(ribs),round(v,3),round(saved,4),round(mass-saved,4)])
    print(results[-1],flush=True)
    if name=='webs':
        path=root/'rim_webs.step'
        cq.exporters.export(body,str(path))
        path.write_text('\n'.join(line.rstrip() for line in path.read_text().splitlines())+'\n')
        assert abs(cq.importers.importStep(str(path)).val().Volume()-v)<.01
with (root/'rim_trial.csv').open('w',newline='') as f:
    w=csv.writer(f)
    w.writerow(['variant','pocket_mm','face_skin_mm','web_planes','rim_mm3','extra_saving_g','assembly_g'])
    w.writerows(results)
