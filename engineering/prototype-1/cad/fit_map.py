"""C2 fixed-orientation jig study. Python + NumPy + Matplotlib. Pass X Y Z in mm for one headform."""
from pathlib import Path
from itertools import product
import csv,sys
import numpy as np
import matplotlib.pyplot as plt
from matplotlib.patches import Ellipse,Arc
p=Path(__file__).resolve().parent
sin=.4
cos=np.sqrt(1-sin**2)
s=.36
P=np.array([-123+20*cos,30.5,-8+20*(.2+1.6/3)/2])
# Side displacement a along (-sin,cos,0), up b. Map to exit plane.
# dx_hit = -a/sin, dz_hit = b - a*s*cos/sin.
k=s*cos/sin
spread=np.array([1/sin,.5*(1+k)+.5*np.hypot(1,k)])
clear=np.array([5.7,1.7])-spread
grid=np.array(list(product(np.arange(-2,2.01,.25),repeat=3)))
def evaluate(eye):
    if eye[1]-22.5<=2+cos:raise ValueError("Pupil could reach or cross exit plane. Outside model.")
    t=(eye[1]-grid[:,1]-22.5)/sin
    err=eye[[0,2]]-grid[:,[0,2]]-t[:,None]*[cos,s]+[123,8]
    margins=clear-np.abs(err)
    worst=margins.min(axis=1)
    # Highest worst edge clearance. Shortest translation breaks ties.
    i=np.lexsort((np.linalg.norm(grid,axis=1),-worst.round(8)))[0]
    # Aim at the centre of the leaf, bounded to a hypothetical angular field.
    # Both stages are ideal translations. No contact mechanics or verified steering.
    f,l,h=(eye-grid+[123,-22.5,8]).T
    if min(f)<=0:raise ValueError("Outside forward study volume")
    yaw=np.arctan2(l,f)
    pitch=np.arctan2(h,np.hypot(f,l))
    dy=np.degrees(yaw-np.arcsin(sin))
    dp=np.degrees(pitch-np.arctan(s))
    shear=np.abs(np.tan(pitch)/np.tan(yaw))
    margin=np.minimum(5.7-1/np.sin(yaw),1.7-.5*(1+shear+np.hypot(1,shear)))
    valid=(abs(dy)<=5)&(abs(dp)<=5)
    chosen=np.where(valid,margin,-np.inf)
    j=np.lexsort((np.linalg.norm(grid,axis=1),-chosen.round(8)))[0]
    extra=[margin[j],*grid[j],dy[j],dp[j]] if valid[j] else [np.nan]*6
    return worst[len(grid)//2],worst[i],*grid[i],*extra
if __name__=='__main__' and len(sys.argv)>1:
    if len(sys.argv)!=4:raise SystemExit('python fit_map.py X Y Z')
    print('fixed margin, best margin, jig XYZ, re-aimed margin, new jig XYZ, yaw and pitch changes (mm, degrees):',np.round(evaluate(np.array(sys.argv[1:],float)),5))
    sys.exit()
rows=[]
for delta in product([-5,0,5],[-3,0,3],[-3,0,3]):
    rows.append([*delta,*evaluate(P+delta)])
a=np.array(rows)
assert len(grid)==4913 and evaluate(P)[0]>0
print('spread, remaining, nominal',spread,clear,evaluate(P))
print('fixed, adjusted, centred',*(sum(a[:,i]>=0) for i in [3,4,8]))
print('either',sum((a[:,4]>=0)|(a[:,8]>=0)))
with (p/'fit-map.csv').open('w',newline='') as f:
    w=csv.writer(f);w.writerow('pupil_dx,pupil_dy,pupil_dz,fixed_margin,best_margin,jig_dx,jig_dy,jig_dz,centred_margin,new_dx,new_dy,new_dz,yaw_change_deg,pitch_change_deg'.split(','))
    w.writerows(a.round(5))
ink='#12354b';green='#007569';rust='#a43d22'
fig=plt.figure(figsize=(13,7.4),facecolor='#f5f8f8')
def txt(x,y,t,size=11,c=ink):fig.text(x,y,t,color=c,fontsize=size,weight='bold')
txt(.045,.93,'ARIS    /    C2     •     FIT STUDY                                      ADULT REFERENCE    /    mm',11,green)
txt(.045,.855,'Locate one pupil relative to the ear',23)
b=fig.add_axes([.03,.225,.43,.56]);b.axis('off');b.set_aspect('equal');b.set(xlim=(-100,100),ylim=(-92,90))
b.add_patch(Ellipse((0,-2),145,166,fc='#e0eaed',ec=ink,lw=1.6))
for side in (-1,1):
    x=side*75.15
    b.add_patch(Ellipse((x,2),13,32,fc='#d2dee1',ec=ink))
    b.scatter(x,12,s=44,color=rust,zorder=4)
    b.add_patch(Ellipse((side*30.8,12),30,11,fc='white',ec=ink))
    b.scatter(side*30.8,12,s=60,color=green,zorder=4)
b.plot([0,0],[-70,72],ls=':',color=ink)
def dim(w,y,label):
    for x in [-w/2,w/2]:b.plot([x,x],[16,y],lw=.8,color=green)
    b.annotate('',(w/2,y),(-w/2,y),arrowprops=dict(arrowstyle='<->',color=green))
    b.text(0,y+3,label,ha='center',color=ink,fontsize=11,weight='bold',bbox=dict(facecolor='#f5f8f8',edgecolor='none',pad=1))
dim(150.3,69,'Ear roots   150.3 ± 10.0')
dim(61.6,35,'Pupils   61.6 ± 3.8')
b.text(0,-20,'Midline to pupil',ha='center',color=ink,weight='bold')
b.text(0,-32,'Right 30.7   /   Left 30.8',ha='center',color=ink)
b.text(0,-55,'Front view   •   schematic',ha='center',color=green)
txt(.465,.755,'C2 side projection    /    assumed fit',13)
b=fig.add_axes([.46,.435,.5,.27])
b.set(xlim=(-136,8),ylim=(-26,20));b.set_aspect('equal');b.axis('off')
b.plot([-113,-31,-19,0],[-8,-2,0,0],lw=6,color='#96acb7')
b.add_patch(plt.Rectangle((-131,-11.5),18,7,color=ink))
b.add_patch(plt.Rectangle((-129,-10),12,4,color='#22baa3'))
b.scatter(P[0],P[2],color=rust,s=90,zorder=5)
b.plot([-123,P[0]],[-8,P[2]],ls='--',color=rust)
b.text(-122,4,'Pupil marker',color=rust)
b.text(-134,-19,'12 × 4 exit',color=green)
b.scatter(0,0,s=52,color=ink);b.text(-27,5,'CAD origin',color=ink)
b.annotate('',(0,14),(-123,14),arrowprops=dict(arrowstyle='<->',color=ink))
b.text(-78,16,'123 mm',color=ink)
txt(.465,.39,'From pupil to exit face centre',12,green)
txt(.465,.33,'18.33 forward     /     8.00 sideways     /     7.33 down',12)
txt(.465,.245,'The CAD origin is not an anatomical landmark.',11)
txt(.465,.20,'Register the headform before using these distances.',11)
txt(.045,.08,'Left: study means and SD where shown (455 adults).      Right: C2 assumptions for one peripheral cue, not a fitting prescription.',10)
fig.savefig(p/'fit-anatomy.png',dpi=150)
fig,axes=plt.subplots(1,3,figsize=(12,5.4),facecolor='#f5f8f8')
fig.subplots_adjust(top=.72,bottom=.22,left=.075,right=.98,wspace=.25)
txt(.052,.88,'Can moving the whole fixture recover the cue?',20)
txt(.052,.795,'Best remaining edge clearance in mm     /     4,913 translations per case     /     No tilt',11,green)
for dx,b in zip([-5,0,5],axes):
    b.set_title(f'Pupil X offset   {dx:+} mm',color=ink,weight='bold')
    for _,y,z,raw,m,*_ in a[a[:,0]==dx]:
        b.add_patch(plt.Rectangle((y-1.48,z-1.48),2.96,2.96,color=green if m>=0 else rust))
        b.text(y,z,f'{m:+.3f}',ha='center',va='center',color='white',weight='bold')
    b.set(xlim=(-4.5,4.5),ylim=(-4.5,4.5),xticks=[-3,0,3],yticks=[-3,0,3],xlabel='Y offset (mm)')
axes[0].set_ylabel('Z offset (mm)')
txt(.05,.052,'Green = geometric clearance     /     Rust = clipping     /     Synthetic cases only. Colours do not indicate population coverage.',10)
fig.savefig(p/'fit-grid.png',dpi=140)
