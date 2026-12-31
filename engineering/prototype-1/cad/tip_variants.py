"""C2 local packaging proxies, not JBD package drawings. Python 3.12, CadQuery 2.6.1."""
import cadquery as cq
from pathlib import Path
from itertools import combinations
import csv,os
import matplotlib.pyplot as plt
from matplotlib.patches import Rectangle
os.chdir(Path(__file__).resolve().parent)
W=cq.Workplane
def block(x,y,z,l,w,h):
    return W().box(l,w,h,centered=False).translate((x,y,z))
def flex(poly,width):
    return W('XZ').polyline(poly).close().extrude(width/2,both=True).translate((0,4,0))
# Local nose X=0, outward wall Y=0, Z=0 mid-height. Global offset (-131,14,-8).
shell=W().box(18,8,7).edges().fillet(1.3).translate((9,4,0))
body=shell.cut(block(2,1.5,-2,14,5,4))
# Pocket, assumed clear window, coupling slot and rear cable opening
for cut in [block(14.45,6.45,-.65,1.1,1.5,1.3),block(14.5,7.9,-.5,1.2,.3,1.1),
            block(2.1,6.4,-.8,1.2,1.8,1.6),block(15.9,2.8,-2.05,2.2,2.4,2.05)]:
    body=body.cut(cut)
assert len(body.solids().vals())==1
# Split study at the edge of original cavity. No latch, fastening or sealing detail.
lid=body.intersect(block(-1,-1,2,20,10,2))
tray=body.cut(block(-1,-1,2,20,10,2))
fig,axes=plt.subplots(2,2,figsize=(14,8),facecolor='#f4f7f7')
fig.subplots_adjust(top=.79,bottom=.19,wspace=.17,hspace=.48,left=.055,right=.97)
ink='#15374b';blue='#167f86';orange='#c35624';violet='#6755a5';grey='#cad7dc'
fig.text(.05,.92,'ARIS    /    C2     •     Two ways to allocate the same 18 × 8 × 7 mm tip',size=21,weight='bold',color=ink)
fig.text(.05,.862,'Rectangular package limits for supplier review     /     Projector shapes are hypothetical     /     Nose left, arm right',size=12,color=ink)
with open('tip-checks.csv','w',newline='') as f:
 out=csv.writer(f)
 out.writerow(['variant','part_a','part_b','overlap_mm3','min_distance_mm'])
 for i,(name,L,B,H,vol) in enumerate([('Mini III',7.4,4.5,3.2,100),('Roadrunner II',11.4,4.5,3.55,180)]):
    z=1.85-H
    parts={'Tray':(tray,'cfdbdf'),'Lid':(lid,'aebfc4'),
      'Exit_existing':(block(2,8,-2,12,.5,4),'55ced2'),
      'Projector_limit':(block(3.35,1.75,z,L,B,H),'167f86'),
      'Coupler_keepout':(block(2.2,4.5,-.7,1,3.5,1.4),'efbd64'),
      'Camera_proxy':(block(14.675,6.65,-.325,.65,1.158,.65),'6755a5'),
      'Camera_land':(block(14.55,6.55,-.55,.9,.1,1.1),'bf946c'),
      'Heat_interface':(block(3.5,2,1.85,L-.3,4,.15),'8b9aab'),
      'Flex_route':(flex([(2.4,-1.94),(15.2,-1.94),(18,-.77),(18,-.63),(15.2,-1.8),(2.4,-1.8)],2),'c35624'),
      'Camera_branch_keepout':(block(15.0,4.9,-1.8,.1,1.5,1.4).union(block(15.0,6.3,-.55,.4,.25,.15)),'a36743')}
    assert L*B*H>=vol
    asm=cq.Assembly(name='C2_'+str(i))
    for n,(b,c) in parts.items():
        assert b.val().isValid()
        asm.add(b.translate((-131,14,-8)),name=n,color=cq.Color(*[int(c[j:j+2],16)/255 for j in [0,2,4]]))
    for a,b in combinations(parts,2):
        u,v=[parts[n][0].val() for n in (a,b)]
        overlap=u.intersect(v).Volume()
        out.writerow([name,a,b,round(overlap,7),round(u.distance(v),5)])
        assert overlap<1e-6,(a,b,overlap)
    path='C2-'+('mini' if not i else 'road')+'.step'
    # C2 arm coordinates, from build.py. Reserve the relay even for a local projector.
    def armbeam(w,h,offset=0,taper=1):
        return W('YZ',origin=(-31,0,-2+offset)).rect(w,h).workplane(offset=-82).center(18,-6).rect(w-taper,h).loft()
    arm=armbeam(6,4).cut(armbeam(4,2))
    relay=armbeam(2,1)
    cable=armbeam(2,.14,-.70,0)
    extension={'Arm':(arm,'cfdbdf'),'Relay':(relay,'55ced2'),'Arm_flex':(cable,'c35624')}
    for n,(b,c) in extension.items():
        assert b.val().isValid()
        asm.add(b,name=n,color=cq.Color(*[int(c[j:j+2],16)/255 for j in [0,2,4]]))
    for n,b in [('Arm',arm),('Relay',relay)]:
        gap=cable.val().distance(b.val())
        assert gap>.12,(n,gap)
        print(n,'gap',gap)
    tipflex=parts['Flex_route'][0].translate((-131,14,-8)).val()
    assert tipflex.distance(cable.val())<1e-7
    asm.export(path.replace('.step','-arm.step'))
    assert len(cq.importers.importStep(path.replace('.step','-arm.step')).solids().vals())==13
    for n in extension:asm.remove(n)
    asm.export(path)
    solids=cq.importers.importStep(path).solids().vals()
    assert len(solids)==len(parts) and all(s.isValid() for s in solids)
    print(name,len(solids),L*B*H)
    for j,ax in enumerate(axes[i]):
        ax.set_aspect('equal')
        ax.set(xlim=(-.1,18.1),ylim=(-.1,8.8) if not j else (-3.6,3.6),xticks=[0,2,6,10,14,16,18])
        ax.set_title((name+'   /   top' if not j else 'Side   /   '+str(L)+' × 4.5 × '+str(H)+' mm bay'),loc='left',weight='bold',color=ink)
        ax.tick_params(labelsize=8)
        def rect(x,y,w,h,c):ax.add_patch(Rectangle((x,y),w,h,color=c,lw=0))
        rect(0,0 if not j else -3.5,18,8 if not j else 7,grey)
        rect(2,1.5 if not j else -2,14,5 if not j else 4,'white')
        if not j:rect(2,8,12,.5,'#55ced2')
        for n in ['Flex_route','Projector_limit','Heat_interface','Coupler_keepout','Camera_branch_keepout','Camera_land','Camera_proxy']:
            if j and n=='Heat_interface' or not j and n!='Heat_interface' or j and n not in ['Heat_interface','Flex_route']:
                b,c=parts[n];box=b.val().BoundingBox()
                rect(box.xmin,box.zmin if j else box.ymin,box.xlen,box.zlen if j else box.ylen,'#'+c)
        if j:ax.plot([2.4,15.2,18],[-1.87,-1.87,-.7],color=orange,lw=2)
        ax.text(3.35+L/2,0 if j else 4,f'{vol} mm³ target',ha='center',va='center',color='white',weight='bold')
fig.text(.05,.102,'TEAL   Projector limit       GOLD   Coupling space       PURPLE   Camera       ORANGE   Flex route       BLUE GREY   Thermal interface',color=ink,weight='bold')
fig.text(.05,.048,'Projected envelopes overlap in view. Shell openings and fillets omitted in this diagram. See STEP for the split and cutouts.',color=ink)
fig.savefig('tip-layouts.png',dpi=155)
