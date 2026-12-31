"""ARIS outdoor screening. Run with Python and matplotlib."""
from pathlib import Path
import csv
import matplotlib.pyplot as plt
from matplotlib.patches import Rectangle
base = Path(__file__).resolve().parent
def rows(name):
    with (base.parent/name).open(encoding='utf-8-sig') as f:
        return list(csv.DictReader(f))
margin = {int(r['retention_pct']):float(r['margin_mWh']) for r in rows('wake/cases.csv') if r['case']=='Mixed day'}
fig = plt.figure(figsize=(12,7),facecolor='#f4f6f8')
ink='#112d42'
fig.text(.05,.91,'ARIS   /   Can we leave the phone at home?',fontsize=23,color=ink,weight='bold')
for i,face in enumerate(('A0','A1')):
    ax=fig.add_axes([.05+i*.31,.47,.28,.32])
    rect=[]
    for r in rows('field/placement.csv'):
        if r['face']!=face: continue
        x,y,w,h=[float(r[k+'_mm']) for k in ('x','y','width','height')]
        rect.append((x,y,x+w,y+h))
        ax.add_patch(Rectangle((x,y),w,h,color=ink))
        if w>=3 and h>=2: ax.text(x+w/2,y+h/2,r['label'],ha='center',va='center',color='white',fontsize=8)
    for w,h in [(12.1,11.1),(11.1,12.1)]:
        # Any feasible rectangle can slide left and down to these edges.
        assert not any(x+w<=21 and y+h<=14 and all(x+w<=a or y+h<=b or x>=c or y>=d for a,b,c,d in rect)
                       for x in [0]+[p[2] for p in rect] for y in [0]+[p[3] for p in rect])
    ax.set(xlim=(0,21),ylim=(0,14),xticks=[0,7,14,21],yticks=[0,7,14],aspect='equal')
    ax.set_title(face+'    /    21 × 14 mm',loc='left',color=ink)
ax=fig.add_axes([.67,.47,.28,.32])
ax.set(xlim=(0,21),ylim=(0,14),xticks=[0,7,14,21],yticks=[0,7,14],aspect='equal')
ax.add_patch(Rectangle((4.45,1.45),12.1,11.1,color='#e9a15b'))
ax.text(10.5,7,'nRF91M1\n12.1 × 11.1 mm',ha='center',va='center',color=ink)
ax.set_title('Same scale    /    no free slot',loc='left',color=ink)
ax=fig.add_axes([.28,.09,.65,.26])
for i,(label,gps,j,idle) in enumerate([('Assisted • 5 J/sync',.5,5,.0027),('Assisted • 20 J/sync',.5,20,.0027),('1 mA extra idle • 5 J/sync',.5,5,1.0027),('Continuous • 5 J/sync',43.1,5,.0027)]):
    cost=(3.7*(2*gps+14*idle)+12*j/3.6)/.9
    print(label,round(cost,2),round(margin[80]-cost,2))
    ax.barh(3-i,cost,color='#10867e' if cost<=margin[80] else '#cd6145',height=.55)
    ax.text(-6,3-i,label,ha='right',va='center',color=ink)
    ax.text(cost+4,3-i,f'{cost:.1f}',va='center',color=ink)
ax.axvline(margin[80],ls='--',color=ink)
ax.set(xlim=(0,425),yticks=[],xlabel='Additional battery energy over 16 hours (mWh)   /   illustrative scenarios')
ax.set_title(f'Dashed line = {margin[80]:.2f} mWh left at 80% battery health',loc='left',color=ink)
fig.savefig(base/'outdoor.png',dpi=160)
