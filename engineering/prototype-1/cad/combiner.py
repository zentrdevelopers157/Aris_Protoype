"""External ray intersections only. Run after build.py and trace_c2.py."""
from pathlib import Path
import csv,json
import numpy as np
import matplotlib.pyplot as plt
from matplotlib.patches import Rectangle
p=Path(__file__).parent
mesh={n:np.array(v) for n,_,_,v,_ in json.loads((p/'mesh.json').read_text())[1]}
assert max(mesh[n][:,1].max() for n in ['Arm','Tip','Exit'])==22.5
with (p/'c2-rays.csv').open() as f: old=list(csv.DictReader(f))
assert len(old)==900
for case,total in zip(['forward','turned','compact','tight'],[0,94,221,224]):
    assert sum(r['case']==case and r['status']=='clear' for r in old)==total
# Coordinates F=-delta X, L=delta Y, D=-delta Z. Origin at assumed pupil centre.
s=np.array([.20,.28,.36,.44,1.6/3])
forward=1.6/s
lateral=np.array([.8,.5,.25,.1,0])
# Independent +/-1 mm conservative square bounds pupil radius plus refit.
y0,z0=np.meshgrid(np.linspace(-1,1,81),[-1,1])
y0,z0=y0.ravel(),z0.ravel()
models=['Curved R40','Fold 45°','Flat HOE carrier']
results=[]
fixed=[[] for _ in models]
# At every depth occupied by the leaf, even the closest mirrored ray misses it.
depth= -104.66969722-mesh['Exit'][:,0].min()
gap=30.5-1-depth*max(lateral/forward)-22.5
assert 4.56 < gap < 4.58
def intercept(i,k):
    # Unit forward ray. Equations apply to infinite mathematical surfaces.
    if i==0:
        # (F+20)^2 + (L-1)^2 = 40^2
        a=1+k*k;b=40+2*k*(y0-1);c=400+(y0-1)**2-1600
        f=(-b+np.sqrt(b*b-4*a*c))/(2*a)
        u=40*np.arcsin((y0+k*f-1)/40)
        assert np.allclose((f+20)**2+(y0+k*f-1)**2,1600)
    elif i==1:
        f=(21-y0)/(1+k)
        u=(y0+k*f-1)*np.sqrt(2)
        assert np.allclose(f+y0+k*f,21)
    else:
        f=np.full_like(y0,20)
        u=y0+k*f-1
    return f,y0+k*f,u
with (p/'combiner.csv').open('w',newline='',encoding='utf-8') as fp:
    w=csv.writer(fp)
    w.writerow('route,surface,forward_min_mm,forward_max_mm,lateral_min_mm,lateral_max_mm,down_min_mm,down_max_mm,surface_width_with_border_mm,height_with_border_mm'.split(','))
    for route,ks in [('straight',s*0),('bend',lateral/forward),('reverse',-lateral/forward)]:
        for i,name in enumerate(models):
            points=[]
            for k,m in zip(ks,s):
                f,y,u=intercept(i,k)
                points.append(np.column_stack([f,y,u,z0+m*f]))
            cloud=np.array(points)
            fixed[i].append(cloud)
            low=cloud.min((0,1));high=cloud.max((0,1))
            dims=(high-low)[[2,3]]+.6
            assert low[1]>22.5-30.5
            w.writerow([route,name,*np.round([low[0],high[0],low[1],high[1],low[3],high[3],*dims],4)])
            if route=='bend':results.append((cloud,dims))
assert np.allclose(results[2][1],[4.6,9.26666667])
for name,clouds in zip(models,fixed):
    print(name,'all routes, mm',np.ptp(np.concatenate(clouds),axis=(0,1))[[2,3]]+.6)
ink='#123349';teal='#00786e';red='#b24625'
fig=plt.figure(figsize=(13,8),facecolor='#f6f8f7')
fig.text(.045,.925,'ARIS   /   Where does the light have to leave the device?',fontsize=21,color=ink,weight='bold')
fig.text(.046,.88,'P1-B     •     Five points on a bend     /     Geometric intercepts in mm     /     No hardware change',color=teal,fontsize=12)
ax=fig.add_axes([.07,.195,.42,.59])
ax.add_patch(Rectangle((9.67,-16.5),18,8,color='#d3dde0'))
ax.add_patch(Rectangle((12.67,-8.5),12,.5,color=red))
ax.text(18.67,-12.7,'C2 tip   18 × 8',ha='center',color=ink,weight='bold')
ax.text(18.67,-10.2,'Existing leaf   12 × 0.5',ha='center',color=red)
for k in lateral/forward:
    ax.plot([0,27],[0,27*k],color=teal,lw=1.6)
ax.scatter(0,0,s=60,color=ink)
ax.text(-.7,2,'Pupil',color=ink)
ax.plot([20,20],[-1,3],lw=4,color=ink)
ax.text(20,4.2,'Flat control',ha='center',color=ink)
ax.annotate('',(16,-1),(16,-8),arrowprops=dict(arrowstyle='<->',color=red))
ax.text(16.6,-5,'7 mm gap',color=red,weight='bold')
ax.set(xlim=(-2,30),ylim=(-18,7),xlabel='Forward from pupil',ylabel='Lateral from pupil')
ax.set_aspect('equal')
ax.set_title('Top view   /   nominal rays',loc='left',color=ink,weight='bold')
for i,(cloud,dims) in enumerate(results):
    b=fig.add_axes([.56+i*.14,.245,.12,.48])
    for j,points in enumerate(cloud):
        b.scatter(points[:,2],points[:,3],s=3,color=plt.cm.viridis(.12+j*.17))
        b.fill_between(points[:81,2],points[:81,3],points[81:,3],alpha=.15,color=teal)
    x,y=cloud.min((0,1))[[2,3]]-.3
    b.add_patch(Rectangle((x,y),*dims,fill=False,ec=ink,lw=1.6))
    b.set(xlim=(-4,4),ylim=(14,1),xticks=[-2,0,2])
    b.set_title(models[i],fontsize=10,color=ink,weight='bold')
    b.set_xlabel('%.2f × %.2f'%tuple(dims),color=ink,weight='bold')
    if i==0:b.set_ylabel('Down from pupil')
    else:b.set_yticks([])
fig.text(.56,.80,'Hypothetical surfaces in front of the eye',weight='bold',fontsize=13,color=ink)
fig.text(.56,.135,'Surface width × height  /  includes 0.30 mm edges',color=ink)
fig.text(.045,.055,'Green rays miss the side leaf. Each control requires a different output location. The rectangles bound sampled point rays only.',color=ink,fontsize=11)
fig.savefig(p/'combiner.png',dpi=155)
