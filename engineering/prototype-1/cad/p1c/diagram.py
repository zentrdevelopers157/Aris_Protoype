"""Generate the bench diagram and wiring card with matplotlib."""
import matplotlib.pyplot as plt
from matplotlib.patches import Rectangle,Ellipse
from pathlib import Path
from main import frame
root=Path(__file__).parent
ink='#133346';green='#00766e';gold='#bf5428';bg='#eff5f5'
def sheet(title):
    global fig
    fig=plt.figure(figsize=(13,7.4),facecolor=bg)
    note(.05,.91,title,22)
def note(x,y,t,s=12,c=ink):
    fig.text(x,y,t,fontsize=s,color=c,weight='bold')
def save(name):
    fig.savefig(root/name,dpi=145)
    plt.close(fig)
sheet('ARIS    /    P1-C       Combining two views')
note(.05,.85,'SIDE VIEW     •     Bench coordinates in mm     /     camera looks left',12,green)
a=fig.add_axes([.035,.13,.64,.68])
a.set(xlim=(-5,310),ylim=(-8,185),aspect='equal')
a.axis('off')
def box(x,y,w,h,c):
    a.add_patch(Rectangle((x,y),w,h,color=c))
def label(x,y,t,c=ink):
    a.text(x,y,t,fontsize=10.5,weight='bold',color=c)
def line(x,y,X,Y,c,lw=2):
    a.plot([x,X],[y,Y],lw=lw,color=c)
box(0,0,300,3,ink)
box(200,3,12,100,'#ccdadd')
box(178,103,65,34,ink)
box(166,111,12,18,ink)
label(182,145,'Camera x=166')
for j in (-6,0,6):
    line(0,120+j,165,120+j,green,1)
a.annotate('',(164,120),(143,120),arrowprops=dict(arrowstyle='->',color=green,lw=2))
label(0,136,'Room target',green)
label(0,103,'1 m or farther')
box(96,3,48,27,'#d8e5e7')
box(109,29,22,2,gold)
a.add_patch(Ellipse((120,80),50,8,color='#7ecac4'))
line(99,99,141,141,ink,3)
for t in [-4,4]:
    line(120,31,120+t,80,gold,1.5)
    line(120+t,80,120+t,120+t,gold,1.5)
    line(120+t,120+t,165,120+t,gold,1.5)
label(79,158,'45° clear plate')
label(12,78,'Lens   z=80')
label(14,27,'OLED   z=30',gold)
label(146,60,'50 gap to start',gold)
label(144,89,'40 gap to plate')
label(139,13,'Source axis   x=120')
label(204,116,'z=120','white')
for j,(t,d) in enumerate([('01   Light up the cue','Check the pixels before fitting optics.'),('02   Centre the lens','Place it above the emitting pixels.'),('03   Tilt the plate','Raise the edge nearest the camera.'),('04   Lock the camera','Focus on a distant printed landmark.'),('05   Tune and compare','Slide the source. Film OFF and ON.')]):
    note(.675,.76-j*.135,t,13,green)
    fig.text(.675,.72-j*.135,d,fontsize=11,color=ink)
note(.05,.06,'Orange = centre pixel rays. Green = scene light. Camera only. No LED spotlight, laser or eye exposure.',11)
save('bench.png')
sheet('ARIS    /    P1-C       Wire the display with USB disconnected')
note(.05,.83,'Raspberry Pi Pico H',15)
note(.71,.83,'SSD1306   /   128 × 32',15)
for i,(left,right,col) in enumerate([('36    3V3 OUT','VCC / +','#af4827'),('03    GND','GND / -',ink),('01    GP0','SDA',green),('02    GP1','SCL','#64549c')]):
    y=.74-.077*i
    note(.06,y,left,14,col);note(.72,y,right,14,col)
    fig.add_artist(plt.Line2D([.25,.69],[y+.008,y+.008],lw=3,color=col,transform=fig.transFigure,marker='o'))
note(.05,.405,'Follow printed labels. Rows show connections, not physical header order. Use 3.3 V only.',12)
for i,title in enumerate(['OFF','Alignment','Trail','Right','Left']):
    a=fig.add_axes([.05+i*.184,.21,.166,.125])
    d=frame(i)
    a.imshow([[(d[x+128*(y//8)]>>(y%8))&1 for x in range(128)] for y in range(32)],cmap='gray',interpolation='nearest',vmin=0,vmax=1)
    a.axis('off')
    note(.05+i*.184,.17,title,12,green)
note(.05,.065,'Source frames from main.py    /    Use the upper-left mark to detect a mirrored view before scoring directions.',11)
save('wiring.png')
