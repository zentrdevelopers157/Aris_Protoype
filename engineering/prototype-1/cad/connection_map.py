"""C2 connectivity concepts and 100 mm feed screening. Python + matplotlib."""
from pathlib import Path
import csv
import matplotlib.pyplot as plt
from matplotlib.patches import FancyBboxPatch
p=Path(__file__).parent
with (p/'feed-screen.csv').open('w',newline='') as f:
 w=csv.writer(f);w.writerow(['copper_um','feed_width_um','one_way_ohm','mV_at_25mA','mV_at_50mA','mV_at_100mA'])
 for copper in (9,12,18):
    for width in (150,225,250):
        r=.0172*.1/(width*copper*1e-6)
        w.writerow([copper,width,round(r,4),*[round(i*r,2) for i in (25,50,100)]])
assert 1800+100==1900 and 1725+2*75==1875
fig=plt.figure(figsize=(14,7),facecolor='#f5f8f7')
ax=fig.add_axes([0,0,1,1]);ax.set(xlim=(0,100),ylim=(0,100));ax.axis('off')
ink='#123449';teal='#007568';purple='#60479a';orange='#9b471f'
def t(x,y,s,c=ink,n=11):ax.text(x,y,s,color=c,fontsize=n,weight='bold',va='center')
def box(x,y,w,title,sub,c):
 ax.add_patch(FancyBboxPatch((x,y),w,13,boxstyle='round,pad=.3,rounding_size=1.5',facecolor='white',edgecolor=c,lw=1.4))
 t(x+1.1,y+8.6,title,c,12);t(x+1.1,y+4,sub,ink,9)
def arrow(x,y,u,v,c):
 ax.annotate('',xy=(u,v),xytext=(x,y),arrowprops=dict(arrowstyle='-|>',lw=2,color=c))
t(4,93,'ARIS   /   What actually travels down the arm?',ink,21)
t(4,85,'Proposed links   •   One projector   •   OC0TB digital camera candidate   •   No radio traffic on the tip cable',teal)
t(4,75,'EAR AND REAR BAND');t(39,75,'2 mm ARM FLEX');t(73,75,'OPTICAL TIP')
box(4,52,22,'SG2002','Host, storage and UI',ink)
box(73,56,24,'JBD display','Mini III or Roadrunner II',teal)
box(73,33,24,'OC0TB candidate','Verify package and optics',purple)
arrow(26,62,73,62,teal);t(31,66,'L1    Display data + reset + supply',teal)
t(31,54,'L2    Continuous ground reference',ink)
ax.plot([29,69],[51,51],lw=3,color=ink)
ax.plot([73,29],[45,45],color=purple,lw=2);arrow(29,45,26,55,purple);t(33,48,'L3    Image data to CSI receiver',purple)
ax.plot([25,28],[52,40],color=purple,lw=2);arrow(28,40,73,40,purple);t(34,36,'Clock, control and power to tip',purple)
box(4,22,22,'ESP32-C3','2.4 GHz Wi-Fi and BLE',orange)
arrow(15,52,15,35,orange);t(16,43,'Dedicated SPI',orange,10)
box(37,9,23,'Wi-Fi','Local network or hotspot',orange)
box(73,9,24,'Bluetooth LE','Pairing and small controls',orange)
arrow(26,25,37,16,orange);ax.plot([15,15,85],[22,5,5],color=orange,lw=1.5);arrow(85,5,85,9,orange)
fig.savefig(p/'connection-map.png',dpi=145)
