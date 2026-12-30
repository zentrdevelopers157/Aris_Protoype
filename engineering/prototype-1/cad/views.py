import numpy as np, matplotlib.pyplot as plt,json,os
from matplotlib.collections import PolyCollection
from matplotlib.colors import to_rgb
from pathlib import Path
os.chdir(Path(__file__).resolve().parent)
cg,parts=json.load(open('mesh.json'))
ink='#132e44'; teal='#05756c'; red='#c44721'
def sheet(title,sub):
 global ax,fig
 fig,ax=plt.subplots(figsize=(13,8));fig.patch.set_facecolor('#eef4f5')
 ax.set(xlim=(0,1300),ylim=(0,800),aspect='equal');ax.axis('off')
 fig.subplots_adjust(0,0,1,1)
 label(48,755,'A R I S      /      C 2      +      P R O T O T Y P E    0 1',12,teal)
 label(48,698,title,26);label(48,650,sub,14)
def label(x,y,t,s=13,c=ink):ax.text(x,y,t,fontsize=s,color=c,weight='bold' if s>16 else 'normal',zorder=9)
def save(n):fig.savefig(n+'.png',dpi=145);plt.close()
def view(x,y,k,az,el,cut=False,origin=(0,0,0),pick=None):
 a,b=np.radians([az,el]);cs,sn=np.cos(a),np.sin(a)
 mat=np.array([[cs,sn,0],[-sn*np.sin(b),cs*np.sin(b),np.cos(b)],[sn*np.cos(b),-cs*np.cos(b),np.sin(b)]])
 def project(v):return (np.array(v)-origin)@mat.T*k+[x,y,0]
 faces=[];colors=[]
 for name,cat,color,v,t in parts:
  if pick and name not in pick:continue
  if cut and name in ['Bay1','Bay2','Rear_case','Sensor_case','Tip','Spreader']:continue
  f=project(v)[t];norm=np.cross(f[:,1]-f[:,0],f[:,2]-f[:,0]);norm/=np.maximum(np.linalg.norm(norm,axis=1)[:,None],1e-10)
  light=.68+.32*np.abs(norm@[-.35,.62,.7])
  ix=norm[:,2]>0;faces.extend(f[ix]);colors.extend(light[ix,None]*to_rgb('#'+color))
 f=np.array(faces);idx=np.argsort(f[:,:,2].mean(1));ax.add_collection(PolyCollection(f[idx,:,:2],facecolors=np.array(colors)[idx],edgecolors='face',linewidth=.35))
 return lambda v:project(v)[:2]
def arrow(p,q,c=teal):
 ax.annotate('',xy=q,xytext=p,arrowprops=dict(arrowstyle='->',lw=2,color=c),zorder=8)
sheet('One open band, two curved cells','Cutaway   /   Mint = cells     Blue = electronics     Violet = audio and radio     Orange = processor')
p=view(606,394,2.94,-12,37,True,origin=(0,65,-10))
u,v=p(cg);ax.scatter(u,v,s=175,c='white',edgecolors=red,zorder=10);ax.scatter(u,v,s=42,c=red,zorder=11)
label(45,65,'Estimated centre of gravity    •    '+',  '.join('%.1f'%i for i in cg)+' mm   (X, Y, Z)',17,red)
label(45,24,'Assigned masses   /   origin at ear datum   /   X rearward, Y inward, Z up',12)
save('assembly')
sheet('Read the shape from two directions','Dimensions in mm   /   C2 level rear band   /   internal envelopes shown separately in the STEP file')
view(365,191,2.35,0,90)
view(972,458,2.26,0,0,origin=(-10,0,-10))
label(50,115,'TOP     240 along arc   •   R85 centreline',15)
label(746,240,'SIDE     Loop target 52 × 78',15)
label(746,185,'Arm 100 projected   •   Tip 18 × 8 × 7',14)
label(746,130,'Band 20 high   •   Body 10 + liner 2',14)
label(50,46,'The arc ends freely. R85 is a trial curvature. Check the return and the ear opening against a headform.',13)
save('dimensions')
sheet('Where the heat should go','Enlarged rear bay   /   Diagram of intended heat flow, without a temperature simulation')
keep=[n for n,c,_,_,_ in parts if n.startswith('B') and not n.startswith('Bay') or n in ['Board','Receiver','Spreader']]
p=view(602,388,23,136/85*180/np.pi,90,origin=(26+85*np.sin(136/85),85-85*np.cos(136/85),0),pick=keep)
label(60,573,'HEAD SIDE   /   check liner and cell temperatures',15)
label(66,113,'AIR SIDE   /   spreader → outer wall → ambient air',16,red)
for x in [280,360,408]:arrow((x,300),(x,155),red)
label(785,137,'Receiver coil   •   keep separate',13)
label(60,43,'The spreader needs an electrically insulating thermal interface. Airflow, skin contact and heat leakage are unmeasured.',12)
label(200,479,'SG2002',15,red);arrow((260,469),(274,374),red);label(555,232,'0.3 mm spreader',14);arrow((590,245),(553,304));save('heat')
