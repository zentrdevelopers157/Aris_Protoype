"""Supplier screen. Run with Python + Matplotlib. Prices are listing snapshots."""
import csv
from pathlib import Path
import matplotlib.pyplot as plt
p=Path(__file__).parent
fx=92.84
cap=(39999*.65-4450)*.90-10900
assert round(cap,3)==8494.415
rows=[
('Lumus','Maximus','integrated 2D expansion',1.7,3600,'12 x 12','18',None,'https://lumus.com/products'),
('Lumus','Z-Lens','2D guide with projector',1.3,1700,'11 x 11','18',None,'https://lumus.com/products'),
('DigiLens','Crystal30 G4 InsightKit','guide with Avegant projector',1.2,None,'12 x 10','17',None,'https://www.digilens.com/wp-content/uploads/2025/07/DL-Crystal30-G4-v2.35.pdf'),
('JBD','Mini III kit','third-party guide plus projector',None,100,'15 x 10 kit','',None,'https://www.jb-display.com/product_des/13.html'),
('JBD','Mini II kit','third-party guide plus projector',None,150,'15 x 10 kit','',None,'https://www.jb-display.com/product_des/13.html'),
('DisplayModule','DMGTX0023WGNA','left glasses variant',1.5,None,'10.8 x 5.4','15',499,'https://www.displaymodule.com/products/dmgtx0023wgna-0-23-micro-oled-optical-waveguide-module-ar-smart-glasse?variant=50078870962369'),
('DisplayModule','DMGTX0068WUNA','left module',1.5,None,'9 x 10','22',899,'https://www.displaymodule.com/products/dmgtx0068wuna-0-68-micro-oled-optical-waveguide-module-ar-smart-glasses')]
with (p/'supplier-screen.csv').open('w',newline='') as f:
 w=csv.writer(f)
 w.writerow('supplier,variant,scope,guide_mm,projector_mm3,eyebox_mm,relief_mm,listing_USD,source,snapshot_INR,listing_over_cap_x,guide_over_leaf_x,projector_over_relay_x'.split(','))
 for row in rows:
    t,v,d=row[3],row[4],row[7]
    w.writerow([*row,round(d*fx,2) if d else '',round(d*fx/cap,2) if d else '',round(t/.5,2) if t else '',round(v/90,2) if v else ''])
ink='#143247';teal='#007562';rust='#bc502b'
fig=plt.figure(figsize=(13,7.5),facecolor='#f4f8f7')
def text(x,y,s,size=11,c=ink):
 fig.text(x,y,s,fontsize=size,weight='bold',color=c)
text(.045,.925,'ARIS    /    C2      +      OPTICAL MODULES                                       SUPPLIER SCREEN',11,teal)
text(.045,.85,'What fits inside the current design?',23)
def bars(rect,title,names,vals,unit):
 ax=fig.add_axes(rect,facecolor='#f4f8f7')
 ax.barh(range(len(vals)),vals,color=[teal]+[rust]*(len(vals)-1),height=.55)
 ax.invert_yaxis();ax.set_xlim(0,max(vals)*1.36)
 ax.set_yticks(range(len(names)),names,color=ink,fontsize=11)
 ax.set_xticks([]);ax.tick_params(length=0);ax.spines[:].set_visible(False)
 for i,v in enumerate(vals):ax.text(v+max(vals)*.03,i,f'{v:,} {unit}',va='center',color=ink,weight='bold')
 ax.set_title(title,loc='left',pad=12,color=ink,weight='bold')
bars([.16,.29,.31,.43],'Guide thickness',['ARIS leaf','Crystal30 G4','Z-Lens','DisplayModule','Maximus'],[.5,1.2,1.3,1.5,1.7],'mm')
bars([.675,.29,.27,.43],'Left-eye listing vs budget',['C2 ceiling','DM 0.23 inch','DM 0.68 inch'],[round(cap),round(499*fx),round(899*fx)],'INR')
text(.045,.18,'Projector only    /    JBD Mini III   100 mm³     >     C2 relay reservation   90 mm³',14)
text(.045,.106,'The relay slot already has a job. Projector volume excludes the matched guide. Unknown prices are omitted.',11)
text(.045,.055,'USD 1 = INR 92.84 reference   •   Retail versus 10,000-unit target   •   Freight, duties and extra drivers excluded',10,teal)
fig.savefig(p/'supplier-screen.png',dpi=155)
