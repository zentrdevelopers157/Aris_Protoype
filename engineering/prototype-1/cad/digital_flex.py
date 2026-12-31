"""ARIS C2 routing allocation study. Python 3 + matplotlib. No fabrication data."""
from pathlib import Path
import math,csv
import matplotlib.pyplot as plt
from matplotlib.patches import Rectangle
p=Path(__file__).resolve().parent
cad=(p/'tip_variants.py').read_text()
assert '(15.2,-1.94),(18,-.77),(18,-.63),(15.2,-1.8)' in cad
ramp=140*2.8/math.hypot(2.8,1.17)
arm=2000*82/math.hypot(82,18)
print('ramp normal and horizontal projected arm width',ramp,arm)
cam='XCLK VA VC CK+ CK- D0+ D0- SIOC SIOD'.split()
mini='CS CLK IO0 IO1 IO2 IO3 RESET VD'.split()
road='TXC+ TXC- TX0+ TX0- TX1+ TX1- SCL SDA RESET VD'.split()
def width(nets,g):
    return 300+sum(150 if n in ['VD','VA','VC'] else g for n in nets)+(len(nets)-1)*g
cases=[('Mini separate',mini,cam),('Road separate',road,cam),('Road shared',road,cam[:-2])]
with (p/'digital-flex.csv').open('w',newline='') as f:
 w=csv.writer(f);w.writerow('option,signal_faces,line_space_um,display_tracks,camera_tracks,max_width_um,spare_2mm_um,spare_projected_arm_um'.split(','))
 for name,d,c in cases:
    for faces in (1,2):
        for g in (35,40,50.8,55,60,70,75):
            used=width(d+c,g) if faces==1 else max(width(d,g),width(c,g))
            w.writerow([name,faces,g,len(d),len(c),round(used,2),round(2000-used,2),round(arm-used,2)])
assert [width(d+c,55) for _,d,c in cases]==[2400,2620,2400]
assert [width(n,75) for n in [mini,road,cam]]==[1500,1800,1725]
stack=[('2L example',104),('3L example',150),('4L example',204),('3L target',117)]
with (p/'flex-height.csv').open('w',newline='') as f:
 w=csv.writer(f);w.writerow(['construction','nominal_um','flat_spare_um','ramp_spare_um','ramp_spare_if_plus_10um'])
 for name,h in stack:w.writerow([name,h,140-h,round(ramp-h,3),round(ramp-h-10,3)])
ink='#153248';green='#00776c';red='#b14923';violet='#645399'
fig=plt.figure(figsize=(14,8),facecolor='#f5f8f7')
def label(x,y,s,size=11,c=ink):fig.text(x,y,s,size=size,color=c,weight='bold')
label(.045,.925,'ARIS   /   Can the camera and display keep separate controls?',21)
label(.045,.855,'One projector per device   •   Dimensions in µm   •   Same 2,000 × 140 outer reservation',12,green)
ax=fig.add_axes([.15,.43,.32,.31],facecolor='#f5f8f7')
ax.set_title('Thickness at the tip ramp',loc='left',color=ink,weight='bold',pad=15)
for i,(name,h) in enumerate(stack):
 ax.barh(i,h,color=green if h<ramp else red,height=.58)
 ax.text(h+4,i,str(h),va='center',weight='bold',color=ink)
ax.set_yticks(range(4),[n for n,h in stack]);ax.invert_yaxis();ax.set_xlim(0,235);ax.axvline(ramp,color=ink,ls='--')
ax.spines[:].set_visible(False);ax.set_xticks([]);ax.tick_params(length=0)
label(.147,.385,'Dashed line = 129.2 maximum before bends',10)
label(.56,.76,'Custom three-layer request   /   117 nominal',13)
b=fig.add_axes([.56,.43,.4,.29],xlim=(0,3100),ylim=(117,0));b.axis('off')
y=0
for h,n,col in [(20,'Cover + bond   20','#cedfdf'),(9,'Display copper   9',green),(25,'Insulation + bond   25','#e3cb9c'),(9,'Ground plane   9',ink),(25,'Insulation + bond   25','#e3cb9c'),(9,'Camera copper   9',violet),(20,'Cover + bond   20','#cedfdf')]:
 b.add_patch(Rectangle((0,y),1350,h,color=col))
 b.text(1430,y+h/2,n,va='center',color=ink,size=10)
 y+=h
assert y==117
label(.56,.384,'Vertical scale enlarged. Finished thickness must be quoted.',10)
label(.05,.293,'Roadrunner II    /    75 µm signals and spaces, independent control buses',13)
for i,(nets,title,col) in enumerate([(road,'Display   1.800 mm',green),(cam,'Camera   1.725 mm',violet)]):
 y=.183-i*.082
 label(.05,y+.018,title,11,col)
 ax=fig.add_axes([.245,y,.685,.055],xlim=(0,2000),ylim=(0,1));ax.axis('off')
 ax.add_patch(Rectangle((0,0),2000,1,color='#d9e5e6'))
 x=150+(2000-width(nets,75))/2
 for n in nets:
    w=150 if n in ['VD','VA','VC'] else 75
    ax.add_patch(Rectangle((x,0),w,1,color=red if w==150 else col))
    ax.text(x+w/2,.5,n,size=8,weight='bold',color='white',ha='center',va='center')
    x+=w+75
label(.05,.035,'Track allocation only. Orange = power. No confirmed impedance, module pinout or production stack.',10)
fig.savefig(p/'digital-flex.png',dpi=150)
