"""External geometric ceiling for a peripheral cue, not a diffraction simulation.
Run in the C2 CAD directory with Python, NumPy and Matplotlib.
"""
from pathlib import Path
import csv,json
import numpy as np
import matplotlib.pyplot as plt
from matplotlib.patches import Circle,Rectangle
p=Path(__file__).parent
leaf=next(np.array(v) for n,_,_,v,_ in json.loads((p/'mesh.json').read_text())[1] if n=='Exit')
assert np.allclose(leaf.min(0),[-129,22,-10]) and np.allclose(leaf.max(0),[-117,22.5,-6])
a=np.arcsin(.4)
b=np.arctan(.36)
# u in horizontal pupil axis (-sin a, cos a, 0), v up. Disk radius .5 in this plane.
# Exit errors affine in u and v. Support over disk + square is exact for each ray.
def model(field,offset):
    A,B=np.meshgrid(a+np.deg2rad(np.linspace(-field/2,field/2,41)),b+np.deg2rad([-field/2,field/2]))
    A,B=A.ravel(),B.ravel()
    ex=20*np.cos(a)-8/np.tan(A)
    ez=7.2+offset-8*np.tan(B)/np.sin(A)
    hx=np.sin(a)+np.cos(a)/np.tan(A)
    hz=np.cos(a)*np.tan(B)/np.sin(A)
    return ex,ez,hx,hz
def half(field,offset,r=.5):
    x,z,h,k=model(field,offset)
    return min(np.min((5.7-abs(x)-r*h)/h),np.min((1.7-abs(z)-r*np.hypot(1,k))/(1+k)))
def region(field,offset,u):
    x,z,h,k=[v[:,None] for v in model(field,offset)]
    span=1.7-.5*np.hypot(1,k)
    low=np.max(k*u-z-span,axis=0)
    high=np.min(k*u-z+span,axis=0)
    ok=(low<=high)&np.all(abs(x-h*u)+.5*h<=5.7,axis=0)
    return low,high,ok
with (p/'eyebox.csv').open('w',newline='') as f:
    w=csv.writer(f);w.writerow(['square_field_deg_per_axis','nominal_half_travel_mm','recentered_half_travel_mm','recentered_full_square_mm'])
    for field in [0,.25,.35,.4,.5,1,2,3,4,5]:
        row=[field,half(field,2/15),half(field,0),2*max(0,half(field,0))]
        w.writerow(np.round(row,5));print(np.round(row,5))
assert np.isclose(half(0,0),.5+.13941697/(1+.36/np.tan(a)))
assert np.isclose(half(0,2/15),.5+.00608364/(1+.36/np.tan(a)))
assert half(2,0)<.5
assert half(.35,0)>.5>half(.4,0)
with (p/'eyebox-sensitivity.csv').open('w',newline='') as f:
    w=csv.writer(f);w.writerow(['sample_radius_mm','recentered_2deg_half_travel_mm'])
    for r in [0,.05,.1,.25,.5]:w.writerow([r,round(half(2,0,r),6)])
with (p/'eyebox-bench.csv').open('w',newline='') as f:
    w=csv.writer(f);w.writerow('u_mm,v_mm,nominal_point_geometric,nominal_2deg_geometric,configuration,observed_full_icon,edge_brightness,ghosting,photo,notes'.split(','))
    for u in np.arange(-2,2.01,.25):
        for v in np.arange(-1.5,1.51,.25):
            flags=[]
            for field in [0,2]:
                lo,hi,ok=region(field,2/15,np.array([u]))
                flags.append(int(ok[0] and lo[0]<=v<=hi[0]))
            w.writerow([u,v,*flags]+['']*6)
navy='#10344a';teal='#00786f';red='#bc4c28'
fig,axs=plt.subplots(1,3,figsize=(13,5.8),facecolor='#f5f8f7')
fig.subplots_adjust(left=.06,right=.98,bottom=.20,top=.74,wspace=.32)
fig.text(.05,.90,'ARIS   /   How far can the pupil move?',fontsize=22,weight='bold',color=navy)
fig.text(.05,.83,'C2 side cue    •    1 mm sampling disk    •    Shading shows where the complete sample clears the exit',fontsize=12,color=teal)
for ax,(field,offset,title) in zip(axs,[(0,2/15,'Original point'),(0,0,'Re-centred point'),(2,0,'Re-centred 2° icon')]):
    u=np.linspace(-2,2,1201);lo,hi,ok=region(field,offset,u)
    ax.fill_between(u,lo,hi,where=ok,color='#82d8c5')
    ax.add_patch(Rectangle((-.5,-.5),1,1,fill=False,lw=2,ec=red,ls='--'))
    d=half(field,offset)
    ax.add_patch(Rectangle((-d,-d),2*d,2*d,fill=False,lw=1.8,ec=navy))
    ax.scatter([0],[0],s=15,color=navy)
    ax.set(xlim=(-2,2),ylim=(-2,2),aspect='equal',xlabel='Side travel (mm)')
    ax.set_title(title+'   /   ±%.3f mm'%d,color=navy,weight='bold',fontsize=11)
    ax.set_axisbelow(True);ax.grid(alpha=.17)
axs[0].set_ylabel('Vertical travel (mm)')
fig.text(.06,.065,'Dashed orange = ±0.50 mm target      /      Navy = largest centred square      /      Geometric ceiling only. Brightness and focus untested.',color=navy,fontsize=11)
fig.savefig(p/'eyebox.png',dpi=155)
fig,axes=plt.subplots(1,3,figsize=(13,4.9),facecolor='#f5f8f7')
fig.subplots_adjust(left=.03,right=.97,top=.76,bottom=.2)
fig.text(.045,.88,'Three ways to deliver one peripheral cue',color=navy,weight='bold',fontsize=20)
for i,(ax,title,sub) in enumerate(zip(axes,['1D   /   Replicate','2D   /   Expand','Active   /   Steer'],['Separate viewing positions','Spread light in two directions','Follow the tracked position'])):
    ax.set(xlim=(-3,3),ylim=(-2,2),aspect='equal');ax.axis('off')
    ax.set_title(title,weight='bold',color=teal,fontsize=14)
    ax.add_patch(Rectangle((-2.8,-1.7),5.6,3.4,fc='white',ec='#acc7ce'))
    if i==0:
        for x in [-1.65,0,1.65]:ax.add_patch(Circle((x,.40*x),.42,fc=teal))
    elif i==1:
        for x in np.linspace(-1.7,1.7,9):
            for y in np.linspace(-.7,.7,6):ax.add_patch(Circle((x,.37*x+y),.33,fc=teal,alpha=.36))
    else:
        ax.add_patch(Circle((-1.35,-.55),.42,fill=False,ec=navy,ls='--'))
        ax.annotate('',(1,.55),(-.85,-.38),arrowprops=dict(arrowstyle='->',color=navy,lw=2))
        ax.add_patch(Circle((1.4,.65),.42,fc=teal))
    ax.text(0,-1.98,sub,ha='center',va='top',color=navy,fontsize=11)
fig.text(.045,.052,'Conceptual pupil-plane views. Replication can also implement 2D expansion. Spacing and intensity are illustrative.',color=navy,fontsize=11)
fig.savefig(p/'eyebox-methods.png',dpi=150)
