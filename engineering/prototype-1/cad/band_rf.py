"""Unroll C2 at its 85 mm reference radius. Geometry screen only."""
import csv
from pathlib import Path
import matplotlib.pyplot as plt
from matplotlib.patches import Rectangle
root=Path(__file__).resolve().parent
with (root/'balance.csv').open() as f:
    mass={float(r['shell_density_g_cc']):float(r['total_g']) for r in csv.DictReader(f)}
fig=plt.figure(figsize=(12,6.6),facecolor='#f4f8fa')
ink='#183248'
def title(y,s,size=13):
    fig.text(.055,y,s,fontsize=size,color=ink,weight='bold')
title(.91,'ARIS    /    Where could the antennas go?',23)
title(.845,'01    Rear band unrolled at R85   •   millimetres along the arc')
ax=fig.add_axes([.055,.54,.89,.27])
ax.set(xlim=(-1,241),ylim=(-13,27),aspect='equal')
ax.axis('off')
def block(x,w,h,color,label):
    ax.add_patch(Rectangle((x,-h/2),w,h,color=color))
    ax.text(x+w/2,0,label,ha='center',va='center',color='white',fontsize=10,weight='bold')
for x in [0,56]: block(x,44,20,ink,'Cell bay')
for x,w in [(44,12),(100,15),(157,53),(210,30)]:block(x,w,18 if x!=210 else 14,'#758895','')
block(115,42,20,ink,'Rear PCB')
block(160,47,12,'#087e78','LTE trial')
block(214,22,10,'#6256a2','GPS')
for x in [0,44,56,100,115,157,210,240]:ax.text(x,-12,str(x),ha='center',va='top',color=ink)
span=95*85/90
ax.plot([0,0,span,span],[13,17,17,13],color='#c25132',lw=2)
ax.text(0,20,'95 mm flex at R90 crosses a joint',color='#aa4024',fontsize=11)
ax.text(158,20,'Proposed test areas only',color=ink,fontsize=11)
title(.45,'02    How much mass can we add?   •   grams remaining under 65 g')
ax=fig.add_axes([.29,.135,.62,.27])
for i,(d,c,label) in enumerate([(1.05,0,'Current model'),(1.05,.5,'Flex allowance only'),(1.05,.8,'Three antenna allowances'),(1.10,0,'Denser shell alone')]):
    v=65-mass[d]-c
    ax.barh(3-i,v,color='#087e78' if v>=0 else '#c25132',height=.55)
    ax.text(-.09,3-i,label,ha='right',va='center',color=ink,fontsize=11)
    ax.text(max(0,v)+.014,3-i,f'{v:+.3f} g',va='center',color=ink,weight='bold')
ax.axvline(0,color=ink)
ax.set_xlim(-.09,.87)
ax.axis('off')
fig.text(.055,.056,'Allowances use rounded component limits. Modem, RF feeds and integration costs in grams remain open.',color=ink,fontsize=11)
fig.savefig(root/'band_rf.png',dpi=170)
