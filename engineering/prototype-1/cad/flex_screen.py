"""2 mm FPC width screen only. No pin numbers or production artwork."""
import csv,math
from pathlib import Path
import matplotlib.pyplot as plt
from matplotlib.patches import Rectangle
p=Path(__file__).parent
cases={'Mini III  ·  hypothetical quad SPI':['CS','SCK','IO0','IO1','IO2','IO3'],
       'Roadrunner II  ·  hypothetical one-lane DSI':['CK+','CK−','D0+','D0−','SCL','SDA'],
       'Roadrunner II  ·  hypothetical two-lane DSI':['CK+','CK−','D0+','D0−','D1+','D1−','SCL','SDA']}
ink='#10334b';teal='#00766c';rust='#bc481e';violet='#6648a0'
fig=plt.figure(figsize=(14,8),facecolor='#f5f8f7')
def txt(x,y,t,size=11,c=ink):fig.text(x,y,t,size=size,color=c,weight='bold')
txt(.045,.925,'C2    /    What can cross a 2.00 mm flex?',22)
txt(.045,.865,'L1     Display and camera signals above a continuous L2 ground plane     /     Allocation only, no verified connector pinout',12,teal)
with (p/'flex-screen.csv').open('w',newline='',encoding='utf-8') as f:
 w=csv.writer(f);w.writerow(['case','trace_and_gap_um','tracks','required_width_um','spare_um','order_across_width'])
 for i,(title,nets) in enumerate(cases.items()):
    nets=nets+['RST','Vdisp','XCLK','Vcam','GND','VIDEO']
    for pitch in [75,60,55]:
        widths=[150 if n in ('Vdisp','Vcam') else pitch for n in nets]
        used=sum(widths)+pitch*(len(nets)-1)+300
        w.writerow([title,pitch,len(nets),used,2000-used,' '.join(nets)])
    assert used<=2000
    y=.695-i*.22
    txt(.045,y+.085,title,13)
    txt(.71,y+.085,f'{len(nets)} tracks    /    {2000-used} µm spare',12,rust)
    ax=fig.add_axes([.04,y-.045,.92,.105],xlim=(0,2000),ylim=(0,1));ax.axis('off')
    ax.add_patch(Rectangle((0,0),2000,1,color='#e1e7eb'))
    x=150+(2000-used)/2
    for name,width in zip(nets,widths):
        col=rust if width==150 else violet if name in ['XCLK','VIDEO'] else ink if name=='GND' else teal
        ax.add_patch(Rectangle((x,.03),width,.94,color=col))
        ax.text(x+width/2,.5,name,ha='center',va='center',fontsize=9,color='white',rotation=90 if width<100 else 0,weight='bold')
        x+=width+55
    assert x-55<=1850
txt(.045,.135,'55 µm signal and gap     /     150 µm supply tracks     /     ≥150 µm edge reserve each side',12)
txt(.045,.075,'Purple: analogue camera and clock     •     Orange: assumed feeds     •     Navy: guard tied to ground     •     Teal: display',11,teal)
fig.savefig(p/'flex-screen.png',dpi=140)
fig=plt.figure(figsize=(14,6),facecolor='#f5f8f7')
txt(.045,.90,'ARIS  /  Candidate signal paths',21)
txt(.045,.82,'Rear electronics',13);txt(.421,.82,'2 mm arm flex',13);txt(.78,.82,'18 × 8 × 7 mm tip',13)
for y,left,mid,right,reverse in [
 (.67,'SG2002 + host driver','DSI or quad SPI if supported','Mini III OR Roadrunner II',False),
 (.49,'Regulators and control','Power and reset, I²C if required','Local decoupling + loads',False),
 (.31,'Camera clock source','XVCLK assumption','OVM6948 camera',False),
 (.13,'OV426 → DVP → capture TBD','AntLinx analogue video','OVM6948 camera',True)]:
 col=violet if y<.4 else teal
 txt(.045,y,left,11);txt(.78,y,right,11);txt(.355,y+.035,mid,11,col)
 x1,x2=(.75,.32) if reverse else (.32,.75)
 plt.annotate('',xy=(x2,y),xytext=(x1,y),xycoords='figure fraction',arrowprops={'arrowstyle':'-|>','lw':2,'color':col})
plt.axis('off')
fig.savefig(p/'flex-links.png',dpi=140)
print('arm and flex path mm',math.sqrt(82**2+18**2+6**2),math.sqrt(82**2+18**2+6**2)+math.hypot(2.8,1.17)+12.8)
