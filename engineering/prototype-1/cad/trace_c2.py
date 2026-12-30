"""Run after build.py. Uses its C2 tessellation, mm, Python + numpy/matplotlib."""
from pathlib import Path
import json,csv,math
import numpy as np
import matplotlib.pyplot as plt
from mpl_toolkits.mplot3d.art3d import Poly3DCollection
from itertools import product
p=Path(__file__).parent
M={n:np.array(v)[f] for n,_,_,v,f in json.loads((p/'mesh.json').read_text())[1] if n in ['Arm','Tip','Exit']}
lo=M['Exit'].min((0,1));hi=M['Exit'].max((0,1))
assert np.allclose(lo,[-129,22,-10]) and np.allclose(hi,[-117,22.5,-6])
# Exact separating-plane test on mesh vertices. Every tested segment stays at y >= 22.5.
assert max(M[n][:,:,1].max() for n in ('Tip','Arm')) < hi[1]
slopes=np.array([.2,.28,.36,.44,1.6/3])
angle=np.arcsin(.4)
eye=np.array([-123+20*np.cos(angle),30.5,-8+20*(slopes[0]+slopes[-1])/2])
def trace(origin,yaw,s):
    d=np.array([-np.cos(yaw),-np.sin(yaw),-s])
    if d[1]>=0:return None,'parallel or away'
    t=(hi[1]-origin[1])/d[1]
    q=origin+t*d
    if t<=0 or np.any(q[[0,2]]<lo[[0,2]]+.3-1e-9) or np.any(q[[0,2]]>hi[[0,2]]-.3+1e-9):
        return q,'outside'
    return q,'clear'
assert trace(eye,0,.2)[0] is None
assert trace(eye,angle,.36)[1]=='clear'
paths=[]
with (p/'c2-rays.csv').open('w',newline='') as f:
    w=csv.writer(f);w.writerow('case,dot,side_drift_mm,up_drift_mm,pupil_side_mm,pupil_up_mm,x_mm,y_mm,z_mm,status'.split(','))
    for name,a in [('forward',0),('turned',angle),('compact',angle),('tight',angle)]:
        hits=[]
        for i,s in enumerate(slopes if name in ('forward','turned') else .36+np.linspace(-1,1,5)*(.02 if name=='compact' else .01)):
            count=0
            for side,up in product([0,-.5,.5],repeat=2):
                for u,v in [(0,0),(.5,0),(-.5,0),(0,.5),(0,-.5)]:
                    origin=eye+np.array([-np.sin(a),np.cos(a),0])*(side+u)+[0,0,up+v]
                    q,status=trace(origin,a,s)
                    count+=status=='clear'
                    if name=='turned' and not any([side,up,u,v]):paths.append((q,status))
                    w.writerow([name,i+1,side,up,u,v,*(['']*3 if q is None else np.round(q,5)),status])
            hits.append(count)
        print(name,hits)
print('eye',eye,'yaw',np.degrees(angle))
ink='#143347'; good='#047966'; bad='#b34220'
fig=plt.figure(figsize=(13,6),facecolor='#f6f8f8')
fig.text(.04,.91,'C2   /   Can five ground rays reach the same side leaf?',size=21,color=ink,weight='bold')
ax=fig.add_axes([0,0,.57,.9],projection='3d',computed_zorder=False)
for key,col in [('Tip','#a7bbc6'),('Arm','#7894a3'),('Exit','#0db2a4')]:
    triangles=M[key].copy()
    triangles[:,:,0]=np.minimum(triangles[:,:,0],-100)
    ax.add_collection3d(Poly3DCollection(triangles,facecolor=col,alpha=.35 if key!='Exit' else .85))
for q,status in paths:
    ax.plot(*np.vstack([eye,q]).T,color=good if status=='clear' else bad,lw=1.6,zorder=8)
    ax.scatter(*q,color=good if status=='clear' else bad,s=26,zorder=9)
ax.scatter(*eye,color=ink,s=65)
ax.plot(*np.vstack([eye,eye+[-22,0,0]]).T,ls='--',color=ink)
ax.set(xlim=(-132,-100),ylim=(12,34),zlim=(-13,2),xlabel='X',ylabel='Y',zlabel='Z')
ax.view_init(29,56);ax.set_box_aspect((32,22,15));ax.tick_params(labelsize=8)
b=fig.add_axes([.61,.235,.35,.52])
b.add_patch(plt.Rectangle((-129,-10),12,4,color='#a4bcc3'))
b.add_patch(plt.Rectangle((-128.7,-9.7),11.4,3.4,color='#dcf6ed'))
for i,(q,status) in enumerate(paths):
    col=good if status=='clear' else bad
    b.scatter(q[0],q[2],s=40,color=col)
    b.text(-122.5,q[2],f'{i+1}    {q[2]:.2f}',va='center',color=col,weight='bold')
b.set(xlim=(-130,-116),ylim=(-12.5,-3.5),xlabel='X (mm)',ylabel='Z (mm)')
b.set_title('Exit face at Y = 22.5 mm   /   12 × 4 mm',color=ink)
fig.text(.055,.045,'Dashed: forward axis    /    Fan: 23.58° toward leaf',color=ink,size=11)
fig.text(.61,.045,'Green: inside clear area    /    Rust: missed',color=ink,size=11)
fig.savefig(p/'c2-trace.png',dpi=150)
