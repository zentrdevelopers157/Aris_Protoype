"""Host reference and conductor budgets only. No validated endpoint pinout."""
import csv
from pathlib import Path
from collections import Counter
import matplotlib.pyplot as plt
p=Path(__file__).parent
dsi=['LCD0_BL+']*3+['NC']+['LCD0_BL-']*4+['GND']*2+['NC']*2+['GND']
for j in [2,1,0]:dsi += [f'MIPI_TX{j}_P',f'MIPI_TX{j}_N','GND']
dsi+=['NC','NC','GND','VDD1V8_SYS','LCD0_RESET','GND','VDD1V8_SYS','VDD3V3_SYS','VDD3V3_SYS']
csi=['GND']
for j in [4,3,2,1,0]:csi += [f'MIPI_RX{j}_N',f'MIPI_RX{j}_P','GND']
csi+=['CAM_IO0','CAM_IO1','GND','CAM_SCL','CAM_SDA','VDD3V3_SYS']
assert (len(dsi),len(csi))==(31,22)
with (p/'host-70415.csv').open('w',newline='') as f:
 w=csv.writer(f)
 w.writerow(['host','contact','schematic_net','warning','endpoint_pin_pending','continuity_result'])
 for name,nets in [('FPC2',dsi),('FPC3',csi)]:
    for i,n in enumerate(nets,1):
        note='verify actual host configuration'
        if n.startswith(('LCD0_BL','VDD','NC')):note='leave isolated on passive test adapter'
        if name=='FPC3' and i in [14,18]:note='R72 links RX0_N to CAM_IO1 when fitted'
        w.writerow([name,i,n,note,'',''])
# 150 um supply feeds. Count guard separately from the L2 reference.
mini='CS SCK IO0 IO1 IO2 IO3 RST VD'
road='CK+ CK- D0+ D0- D1+ D1- SCL SDA RST VD'
ana='XCLK VA GUARD VIDEO'
dig='XCLK VA VC CCLK+ CCLK- CD0+ CD0- SIOC SIOD'
cases=[('Mini III + analogue',mini,ana),('Roadrunner II + analogue',road,ana),
       ('Mini III + digital',mini,dig),('Roadrunner II + digital',road,dig)]
fig=plt.figure(figsize=(13,7),facecolor='#f6f9f8')
ink='#15344b';teal='#007869';rust='#b64d24'
def text(x,y,s,size=11,c=ink):fig.text(x,y,s,size=size,color=c,weight='bold')
text(.05,.92,'C2    /    Does digital gaze tracking save flex space?',21)
text(.05,.85,'One display at a time    •    55 µm lines and gaps    •    150 µm feeds and edge margins    •    L2 ground',11,teal)
ax=fig.add_axes([.28,.37,.64,.38],facecolor='#f6f9f8')
with (p/'link-widths.csv').open('w',newline='') as f:
 w=csv.writer(f);w.writerow(['option','total_tracks','supply_tracks','line_gap_um','required_um','spare_um','max_equal_line_gap_um','names_not_pin_order'])
 for j,(name,display,cam) in enumerate(cases):
    names=(display+' '+cam).split()
    assert len(set(names))==len(names)
    n=len(names);rails=sum(v in ('VA','VC','VD') for v in names)
    m=2*n-rails-1
    for pitch in [75,60,55,50.8,40]:
        width=300+150*rails+m*pitch
        w.writerow([name,n,rails,pitch,round(width,2),round(2000-width,2),round((1700-150*rails)/m,3),' '.join(names)])
        if pitch==55:
            col=teal if width<=2000 else rust
            ax.barh(j,width,color=col,height=.56)
            ax.text(width+25,j,f'{width/1000:.3f} mm',va='center',weight='bold',color=ink)
            print(name,n,width)
ax.axvline(2000,color=ink,ls='--',lw=2)
ax.set_yticks(range(4),[c[0] for c in cases],color=ink,fontsize=12)
ax.invert_yaxis();ax.set_xlim(0,3250);ax.set_xticks([]);ax.tick_params(length=0);ax.spines[:].set_visible(False)
text(.28,.312,'Dashed line = 2.000 mm arm limit',11)
text(.05,.22,'Analogue    /    OVM6948 → rear decoder → parallel capture or CSI bridge',13,teal)
text(.05,.155,'Digital         /    OC0TB → clock and data pairs + SCCB + two camera supplies + XCLK',13,rust)
text(.05,.065,'Planning assumptions only. Mini III uses quad SPI here. Roadrunner assumes two DSI data lanes. Camera reset and extra rails could add tracks.',10)
fig.savefig(p/'link-widths.png',dpi=145)
