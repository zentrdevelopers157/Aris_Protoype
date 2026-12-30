import csv,os,json,numpy as np
from pathlib import Path
os.chdir(Path(__file__).resolve().parent)
rows=list(csv.DictReader(open('parts.csv')))
v=sum(float(r['volume_mm3']) for r in rows if r['category']=='shell')/1000
print('shell cc',v,'density ceiling',(65-46.6-3)/v)
mesh=json.load(open('mesh.json'))[1]
p=np.vstack([m[3] for m in mesh])
print('bounds',p.min(0),p.max(0),np.ptp(p,axis=0))
with open('balance.csv','w',newline='') as f:
 w=csv.writer(f);w.writerow(['shell_density_g_cc','assembly_allowance_g','total_g','x_mm','y_mm','z_mm','margin_to_65_g'])
 for rho in [1,1.05,1.1,1.2]:
  masses=np.array([float(r['volume_mm3'])*rho/1000 if r['category']=='shell' else float(r['target_g']) for r in rows]+[3])
  pos=np.array([[float(r[k]) for k in 'XYZ'] for r in rows]+[[26,0,0]])
  g=masses.sum()
  w.writerow([rho,3,round(g,3),*np.round(np.average(pos,axis=0,weights=masses),3),round(65-g,3)])
