"""C2 geometry audit. Run beside build.py with matplotlib installed."""
from pathlib import Path
import csv
import matplotlib.pyplot as plt
from matplotlib.patches import Rectangle

base=Path(__file__).resolve().parent
assert "add('Exit',box(12,.5,4,-123,22.25,-8)" in (base/'build.py').read_text()
z,D=20,320
border=.30
centres=[z*t for t in (.2,.28,.36,.44,1.6/3)]
mid=(centres[0]+centres[-1])/2
pad=(.5+.5)*(1-z/D)+4*z/D
cases=[('Short / centred',4,mid),('Original',12,4),('Down 1 mm',12,5),('Balanced',12,mid)]
def margins(h,c):
    return centres[0]-pad-(c-h/2+border),c+h/2-border-centres[-1]-pad
assert abs(pad-1.1875)<1e-8 and min(margins(12,mid))>1.17
with (base/'exit-study.csv').open('w',newline='') as f:
    w=csv.writer(f)
    w.writerow('case,height_mm,centre_down_mm,top_margin_mm,bottom_margin_mm'.split(','))
    for name,h,c in cases:w.writerow([name,h,round(c,5),*[round(m,5) for m in margins(h,c)]])
navy='#133147'
teal='#00796d'
rust='#bc481e'
plt.rcParams.update({'font.family':'DejaVu Sans','text.color':navy})
fig=plt.figure(figsize=(12,7),facecolor='#f6f8f7')
fig.text(.045,.92,'ARIS   /   C2      +      APERTURE STUDY                                    P1-B    •    ALL DIMENSIONS IN mm',weight='bold',color=teal)
fig.text(.045,.84,'Which opening clears the five dots?',size=24,weight='bold')
ax=fig.add_axes([.04,.17,.33,.61])
ax.set(xlim=(-10,10),ylim=(-13,10),aspect='equal')
ax.axis('off')
ax.add_patch(Rectangle((-9,-1.5),18,7,facecolor=navy))
ax.add_patch(Rectangle((-7,.0),12,4,facecolor='#77e0ce'))
ax.text(-1,2,'12 × 4',ha='center',va='center',weight='bold')
ax.text(-9,7.2,'C2 side view    /    X–Z',weight='bold',size=12)
ax.text(-9,-3,'18 × 7 tip   •   0.5 leaf thickness in Y')
ax.text(-9,-5.6,'A vertical 12 mm edge would extend')
ax.text(-9,-6.8,'5 mm beyond this tip in total.')
ax.text(-9,-9.5,'Right: separate front-facing masks',weight='bold',color=teal)
ax.text(-9,-10.8,'20 mm in front of the model pupil.')
ax=fig.add_axes([.45,.22,.52,.49])
ax.set(xlim=(-.55,3.55),ylim=(14,-3),xticks=[],yticks=range(-2,15,2))
ax.set_ylabel('Distance below sightline (mm)')
ax.spines[:].set_visible(False)
ax.grid(axis='y',color='#dfe9eb')
ax.axhline(0,color=navy,ls='--',lw=.8)
for i,(name,h,c) in enumerate(cases):
    m=min(margins(h,c))
    col=teal if m>=0 else rust
    ax.add_patch(Rectangle((i-.26,c-h/2),.52,h,fc='#92a9b5',zorder=2))
    ax.add_patch(Rectangle((i-.26,c-h/2+border),.52,h-2*border,fc='#deeeef',zorder=3))
    ax.plot([i,i],[centres[0]-pad,centres[-1]+pad],lw=3,color=col,zorder=4)
    ax.scatter([i]*5,centres,color=col,s=46,zorder=5)
    ax.text(i,-3.8,name,ha='center',weight='bold',size=10)
    ax.text(i,15.2,f'{m:+.2f} mm',ha='center',weight='bold',color=col,size=12)
fig.text(.045,.045,'Coloured line = full dot and pupil envelope     /     Grey ends = 0.30 mm borders     /     Negative margin = clipping',size=11)
fig.savefig(base/'exit-study.png',dpi=160)
plt.close(fig)
# Print only on A4 at 100%. Mark the sightline on both sides of each cutout.
fig=plt.figure(figsize=(210/25.4,297/25.4))
ax=fig.add_axes([0,0,1,1],xlim=(0,210),ylim=(297,0))
ax.axis('off')
ax.text(15,21,'ARIS   /   P1-B      •      MASK TEMPLATES',size=17,weight='bold')
ax.text(15,33,'Transfer to opaque card. Cut the inner rectangle only. Align side ticks to the sightline.')
ax.text(15,41,'Use one mask at a time. Check both scales after printing at actual size.')
for i,(name,h,c) in enumerate(cases):
    x,y=55+100*(i%2),98+91*(i//2)
    width=16-h
    ax.add_patch(Rectangle((x-39,y-28),78,70,fill=False,ls=':',ec=navy))
    ax.text(x,y-18,name,ha='center',weight='bold')
    ax.text(x,y-11,f'{width} × {h} outer   /   centre +{c:.2f} mm',ha='center',size=9)
    for sign in [-1,1]: ax.plot([x+sign*9,x+sign*29],[y,y],color=navy,lw=.6)
    ax.add_patch(Rectangle((x-width/2+border,y+c-h/2+border),width-.6,h-.6,fill=False,lw=.25))
    ax.text(x,y+31,f'Cut {width-.6:.1f} × {h-.6:.1f} mm',ha='center')
ax.plot([20,70],[260,260],color=navy,solid_capstyle='butt')
ax.plot([190,190],[238,288],color=navy,solid_capstyle='butt')
ax.text(20,252,'50 mm horizontal')
ax.text(143,260,'50 mm vertical')
ax.text(20,279,'Separate front-facing controls only. No CAD changes.',weight='bold')
fig.savefig(base/'exit-masks.pdf')
plt.close(fig)
# Same cross height as studio page 3. Separate compact UI control.
fig=plt.figure(figsize=(297/25.4,210/25.4))
ax=fig.add_axes([0,0,1,1],xlim=(0,297),ylim=(210,0))
ax.axis('off')
ax.text(15,21,'ARIS   /   COMPACT CUE',weight='bold',size=17)
ax.text(15,34,'320 mm to pupil   /   Print at actual size')
ax.text(15,44,'Align cross to sightline. Use short centred mask.')
ax.plot([144,152],[20,20],color='black')
ax.plot([148,148],[16,24],color='black')
for i in range(-2,3):
    ax.add_patch(plt.Circle((148,20+mid*D/z+3.2*i),.8,color='black',lw=0))
ax.plot([220,270],[20,20],color=navy,solid_capstyle='butt')
ax.text(238,15,'50 mm')
ax.text(15,190,'Five 1.6 mm dots at 3.2 mm pitch   /   Symbol only. Does not represent ground position.')
assert abs(1.7-(.4+.9375+.05)-.3125)<1e-8
fig.savefig(base/'compact-cue.pdf')
