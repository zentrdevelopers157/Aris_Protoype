from pathlib import Path
import csv
import matplotlib.pyplot as plt
from matplotlib.patches import Rectangle
root=Path(__file__).resolve().parent
with (root/'rim_trial.csv').open() as f:
    rows=list(csv.DictReader(f))
fig=plt.figure(figsize=(12,6.3),facecolor='#f4f7f8')
ink='#15344a'
green='#00776d'
def tag(x,y,s,size=12,c=ink):
    fig.text(x,y,s,fontsize=size,color=c,weight='bold')
tag(.05,.9,'ARIS   /   What would a thinner ear loop buy us?',22)
tag(.05,.825,'SECTION THROUGH THE CHANNEL     /     schematic, dimensions in mm',11,green)
for i,r in enumerate(rows):
    x=.05+i*.31
    tag(x,.74,['01   Current pocket','02   Deeper pocket','03   Three web planes'][i],14)
    a=fig.add_axes([x,.50,.27,.205])
    t=float(r['face_skin_mm'])
    a.add_patch(Rectangle((0,0),16,5.2,color=ink))
    a.add_patch(Rectangle((0,t),16,5.2-2*t,color='#dbebed'))
    if i==2:
        for j in [3,8,13]:a.add_patch(Rectangle((j,t),.7,5.2-2*t,color=green))
    a.set(xlim=(0,16),ylim=(0,5.2),aspect='equal')
    a.axis('off')
    tag(x,.449,f"{t:.1f} skin   /   {r['pocket_mm']} channel   /   {t:.1f} skin",11)
    tag(x,.367,f"{float(r['assembly_g']):.3f} g",21,green)
    tag(x,.31,['Selective PP baseline','Saves 0.165 g','Saves 0.131 g'][i],12)
tag(.05,.20,'Next test    /    Measure how far the optical tip shifts after three refits.',15)
fig.text(.05,.112,'All three use a 5.2 mm outer section. Mass excludes new cellular hardware. Strength and optical alignment are untested.',fontsize=11,color=ink)
fig.savefig(root/'poc_chart.png',dpi=155)
