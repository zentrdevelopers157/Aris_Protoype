"""Run beside p1a.py. Requires reportlab and pypdfium2. Keeps measurements separate."""
from pathlib import Path
import csv,math,os,numpy as np
from reportlab.pdfgen.canvas import Canvas
from reportlab.lib.units import mm
from reportlab.lib.colors import HexColor
import pypdfium2 as pdf
os.chdir(Path(__file__).resolve().parent)
out=Path('output/pdf/ARIS-P1B.pdf')
out.parent.mkdir(parents=True,exist_ok=True)
c=Canvas(str(out),pagesize=(297*mm,210*mm))
c.setTitle('ARIS  /  P1-B  /  Five-dot artificial eye')
N='#143448';G='#00796f';O='#b84d22';P='#eaf4f4';W='#ffffff'
def text(x,y,s,size=10,col=N,b=False):
    c.setFillColor(HexColor(col));c.setFont('Helvetica-Bold' if b else 'Helvetica',size)
    c.drawString(x*mm,y*mm,s)
def line(x,y,u,v,col=N,lw=.6):
    c.setLineWidth(lw);c.setStrokeColor(HexColor(col));c.line(x*mm,y*mm,u*mm,v*mm)
def box(x,y,w,h,col=N,fill=None):
    c.setStrokeColor(HexColor(col));c.setLineWidth(.55)
    if fill:c.setFillColor(HexColor(fill))
    c.rect(x*mm,y*mm,w*mm,h*mm,fill=bool(fill))
def dot(x,y,r,col=N):
    c.setFillColor(HexColor(col));c.circle(x*mm,y*mm,r*mm,fill=1,stroke=0)
def head(i,t):
    text(12,196,'A R I S     /     P1-B      +      OPTICS WORKSHOP           0'+str(i)+'   /   04',9,G,True)
    text(12,183,t,20,N,True)
    text(232,196,'50 mm    /    A4 at 100%',9,G,True)
    line(232,191,282,191)
    for x in (232,282):line(x,189,x,193)
D=320;z=20;f=50;v=f*D/(D-f)
slopes=[.2,.28,.36,.44,1.6/3]
masks=[('A',4,12,4),('B',12,4,4),('C',4,12,22/3)]
head(1,'Can the eye see all five dots?')
text(12,172,'Side view   /   light travels left to right. Distances are in mm. Diagram enlarged near the pupil.',10,G,True)
box(12,97,271,69,P,P)
line(22,103,273,103,N,2)
line(28,103,28,158,N,2)
line(28,149,242,149,G)
for i,s in enumerate(slopes):
    y=149-s*76;dot(28,y,1.4)
    line(30,y,157,149,G)
    line(157,149,230,149+22*s,O)
    dot(231,149+22*s,.95,O)
line(132,103,132,138,N,2);line(132,152,132,161,N,2)
line(155,103,155,147,N,2);line(155,151,155,162,N,2)
c.setFillColor(HexColor(G));c.ellipse(158*mm,138*mm,164*mm,160*mm,stroke=0,fill=1)
line(232,103,232,164,N,1.3)
text(34,154,'Printed target',10,N,True);text(83,153,'190 above base',9,G)
for x,t in [(25,'0'),(118,'300'),(158,'320'),(219,'~379')]:text(x,106,t,9,N,True)
text(105,128,'Mask',10,N,True);text(165,128,'Pupil + lens',10,N,True)
text(236,150,'Paper retina',10,N,True);text(236,143,'Inverted image',9,O)
text(236,117,'Camera side',9,G,True)
steps=[
('01   Mark the base','500 x 200 scrap board. Mark 0, 300,','320 and 379 from the target end.'),
('02   Stand up the target','Use page 2. Put its bottom edge on','the base. Light the paper evenly.'),
('03   Make the pupil','Centre a 1 mm hole just before the','50 mm focal length convex lens.'),
('04   Find focus','Remove the mask. Slide tracing paper','until all five spots are distinct.'),
('05   Change the opening','Lock the screen and camera. Insert','one page 3 mask at 300 mm.'),
('06   Compare and record','Photograph each setting. Repeat the','open control before trusting results.')]
for i,(t,a,b) in enumerate(steps):
    x=12+i%3*92;y=70-i//3*34
    text(x,y+11,t,12,G,True);text(x,y,a);text(x,y-6,b)
text(12,13,'Bench only. Use diffuse indoor light on paper. Keep the lens away from sun. No lasers, projection into eyes or direct viewing.',10,O,True)
c.showPage()
head(2,'Target')
x=148.5
line(x-4,190,x+4,190);line(x,186,x,194)
for i,s in enumerate(slopes):
    y=190-D*s
    dot(x,y,4,'#000000')
    text(167,y-1,f'{i+1}     /     {D*s:.2f} mm below cross',10)
text(12,152,'Keep this page intact.',13,G,True)
for i,t in enumerate(['Print landscape at actual size.','Check the 50 mm line.','Check cross height from bottom.','Tape to a rigid upright backing.','Face the lens with this side.','Align cross and pupil at 190 mm.','Each black circle is 8 mm across.','Dot 5 appears highest on screen.']):
    text(12,139-8*i,t)
text(12,12,'BOTTOM EDGE   /   SET ON BASE',9,G,True)
c.showPage()
head(3,'Transfer these patterns to opaque card')
text(12,170,'Cut the small openings only. The side ticks mark the 190 mm axis. Keep the hole card fixed when swapping masks.',10,G,True)
for i,(k,w,h,d) in enumerate(masks+[('P',1,1,0)]):
    x=43+70*i;y=127
    box(x-30,y-30,60,60)
    for a in [-1,1]:
        line(x+a*21,y,x+a*30,y,G)
        line(x,y+a*22,x,y+a*30,G)
    if k=='P':dot(x,y,.5)
    else:box(x-w/2,y+d*-1-h/2,w,h,O)
    text(x-29,89, k+'    /    '+(f'{w} W x {h} H' if k!='P' else '1 mm pupil'),11,N,True)
    text(x-29,82,(f'Centre {d:.2f} mm down' if k!='P' else 'Round hole at axis'),9)
text(12,67,'Mounting dimensions   /   make four freestanding supports',13,G,True)
for i,t in enumerate(['Target backing 297 x 210. For mask, lens and screen use three 100 x 250 uprights with triangular braces at the sides.',
'Mask support: 40 x 40 window centred 190 above base. Tape each 60 x 60 card over it. Keep the ticks at 190 for zero.',
'Lens support: 40 mm round window centred 190 high. Retain the 50 mm lens at its rim. Put P on the target side.',
'Screen support: 50 x 50 window centred 210 high. Stretch 60 x 60 tracing paper flat across it. Let this stand slide.',
'Use a loose black hood around the screen and camera. Keep the path between lens and paper clear.']):
    text(12,56-8*i,t)
text(12,11,'Cut on a mat away from the lens. Check actual sizes with calipers or a calibrated close-up. A printer cannot guarantee a 1 mm hole.',9,O,True)
c.showPage()
head(4,'Read the pattern before changing the design')
text(12,169,'Predictions at zero offset   /   looking toward the target. Green = clear. Orange = clipped or blocked. Horizontal line = axis.',10,G,True)
pad=(1-z/D)*.5+4*z/D
def state(w,h,d,s,dx=0,dy=0):
    a,b=abs(dx)-w/2,abs(s*z-d-dy)-h/2
    if max(a,b)<=-pad:return 'clear'
    if math.hypot(max(a,0),max(b,0))>=pad:return 'blocked'
    return 'partial'
for i,(k,w,h,d) in enumerate(masks):
    x=50+92*i;y=148;r=4
    text(x-35,155,k+'    /    '+str(w)+' x '+str(h),11,N,True)
    box(x-w*r/2,y-(d+h/2)*r,w*r,h*r,N,P)
    line(x-31,y,x+31,y,O)
    for j,s in enumerate(slopes):
        q=state(w,h,d,s)
        dot(x,y-s*z*r,pad*r,G if q=='clear' else O)
        text(x+5,y-s*z*r-1,str(j+1),8)
    text(x-32,85,['5 clips at lower edge','1 clear, 2 clipped, 3-5 blocked','All five clear in model'][i],11,N,True)
text(12,73,'Record one row per exposure. Duplicate this page or use the CSV for the full sweep.',11,G,True)
text(12,63,'Mask       X right      Y down      Dots 1 to 5 (clear / partial / missing)                 Focus gap          Photo ID                Notes',10,N,True)
for y in (60,51,42,33,24):line(12,y,283,y)
text(12,12,'A clipped footprint can still produce a visible dot. This is a geometric prediction. Log what the camera actually records.',10,O,True)
c.showPage();c.save()
with open('p1b-plan.csv','w',newline='') as fobj:
    wr=csv.writer(fobj);wr.writerow(['run','mask','right_mm','down_mm']+[f'predicted_{j}' for j in range(1,6)]+[f'observed_{j}' for j in range(1,6)]+['focus_gap_mm','photo','notes'])
    for k,w,h,d in masks:
        for n,(a,b) in enumerate([(0,0)]+[(a,b) for b in [-.5,0,.5] for a in [-.5,0,.5]]+[(0,0)]):
            control=n in [0,10]
            wr.writerow([f'{k}{n:02}','open' if control else k,a,b]+(['clear']*5 if control else [state(w,h,d,s,a,b) for s in slopes])+['']*8)
doc=pdf.PdfDocument(str(out))
assert len(doc)==4
for i,page in enumerate(doc):
    assert np.allclose(page.get_size(),[297*mm,210*mm],atol=.01)
    page.render(scale=1.8).to_pil().save(f'p1b-{i}.png')
    page.render(scale=.67).to_pil().save(f'check{i}.png')
print('screen heights', [round(v*s,2) for s in slopes])
