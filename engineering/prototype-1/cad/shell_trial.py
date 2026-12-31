"""C2 mass screen and isolated sensor housing study. Python, matplotlib, CadQuery 2.6."""
import csv
from pathlib import Path
import cadquery as cq
import matplotlib.pyplot as plt
from matplotlib.patches import Rectangle
root=Path(__file__).resolve().parent
with (root/'parts.csv').open() as f:
    rows=list(csv.DictReader(f))
v={r['part']:float(r['volume_mm3'])/1000 for r in rows if r['category']=='shell'}
fixed=3+sum(float(r['target_g']) for r in rows if r['category']!='shell')
total=sum(v.values())
base=fixed+1.05*total
assert round(base,3)==64.263
def housing(x,y,z):
    return cq.Workplane('XY').box(9,14,24).cut(cq.Workplane('XY').box(x,y,z)).translate((-26.5,0,-2))
old=housing(5,10,20)
new=housing(6,11,21)
assert new.val().isValid() and abs(old.val().Volume()-1000*v['Sensor_case'])<1e-5
cut=(old.val().Volume()-new.val().Volume())/1000
cq.exporters.export(new,str(root/'sensor_trial.step'))
assert abs(cq.importers.importStep(str(root/'sensor_trial.step')).val().Volume()-1638)<1e-4
pool=total-v['Arm']-v['Tip']
save=.15*pool+.90*cut
cases={k:fixed+total*d for k,d in [('AZ91D',1.8),('CF composite*',1.4),('PA66 GF30',1.36),('Baseline',1.05),('PA12',1.02),('All PP',.9)]}
cases['Selective PP + cavity']=base-save
with (root/'shell_trial.csv').open('w',newline='') as f:
    w=csv.writer(f)
    w.writerow(['scenario','assembly_g','saved_g','room_to_65_g'])
    for k,m in cases.items():w.writerow([k,round(m,4),round(base-m,4),round(65-m,4)])
print(pool,save,base-save,65-base+save,(4-save)/.9)
ink='#183248'
fig=plt.figure(figsize=(12,6.6),facecolor='#f4f8fa')
def label(x,y,s,n=12):
    fig.text(x,y,s,fontsize=n,weight='bold',color=ink)
label(.05,.91,'ARIS   /   Keep the outline, reduce the mass',23)
label(.05,.815,'01    Assembly mass in grams')
a=fig.add_axes([.205,.22,.34,.55])
for i,(k,m) in enumerate(cases.items()):
    a.barh(6-i,m-60,left=60,height=.55,color='#cb714a' if m>65 else '#0b817c' if m<base else ink)
    a.text(59.7,6-i,k,ha='right',va='center',color=ink)
    a.text(max(65.25,m+.25),6-i,f'{m:.2f}',va='center',color=ink)
a.axvline(65,color=ink,ls='--')
a.set_xlim(60,78)
a.axis('off')
label(.595,.815,'02    Sensor case section • mm')
for i,(w,h,d) in enumerate([(5,10,20),(6,11,21)]):
    ax=fig.add_axes([.59+.195*i,.34,.165,.38])
    ax.add_patch(Rectangle((-4.5,-7),9,14,color=[ink,'#0b817c'][i]))
    ax.add_patch(Rectangle((-w/2,-h/2),w,h,color='white'))
    ax.text(0,0,f'{w} × {h}\n{d} deep',ha='center',va='center',color=ink)
    ax.set(xlim=(-5,5),ylim=(-8,8),aspect='equal')
    ax.set_title(['2.0 wall','1.5 wall'][i],color=ink)
    ax.axis('off')
label(.60,.26,'Both exteriors   9 × 14 × 24')
label(.60,.20,f'Trial saving   {save:.3f} g across five parts')
fig.text(.05,.12,'Dashed line = 65 g limit.   *Carbon composite density assumed.   PP = polypropylene.   Bars start at 60 g.',color=ink)
fig.text(.05,.065,'Mass estimates exclude new cellular hardware. The cavity is a CAD envelope. Strength, tooling and RF tests remain open.',color=ink)
fig.savefig(root/'shell_trial.png',dpi=170)
