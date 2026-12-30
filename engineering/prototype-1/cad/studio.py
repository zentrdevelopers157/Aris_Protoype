"""Run after build.py. Requires reportlab, pypdfium2 and Pillow."""
import json, math, csv
from reportlab.pdfgen.canvas import Canvas
from reportlab.lib.units import mm
from reportlab.lib.utils import ImageReader
from PIL import Image, ImageDraw
import pypdfium2 as pdf

c=Canvas('studio.pdf',pagesize=(297*mm,210*mm))
ink='#122f42'
green='#017568'
orange='#b34515'
def label(x,y,s,size=11,col=ink):
    c.setFillColor(col)
    c.setFont('Helvetica-Bold',size)
    c.drawString(x*mm,y*mm,s)
def line(x,y,u,v,col=ink,w=.45):
    c.setStrokeColor(col)
    c.setLineWidth(w*mm)
    c.line(x*mm,y*mm,u*mm,v*mm)
def title(n,s):
    label(13,193,'ARIS    /    '+n,12,green)
    label(13,179,s,24)
    line(234,194,284,194)
    for x in (234,284): line(x,192,x,196)
    label(251,197,'50 mm',9)
def dot(x,y,r,col):
    c.setFillColor(col)
    c.circle(x*mm,y*mm,r*mm,fill=1,stroke=0)
title('P1-A     •     INERT MODEL','Where the weight goes')
mesh=json.load(open('mesh.json'))[1]
for axes,x,y,scale in [((0,1),107,43,.74),((0,2),225,142,.45)]:
    img=Image.new('RGB',(2970,2100),'white')
    pen=ImageDraw.Draw(img)
    for name,cat,_,vertices,faces in sorted(mesh,key=lambda p:p[1]=='cell'):
        pts=[(round((x+v[axes[0]]*scale)*10),round((210-y-v[axes[1]]*scale)*10)) for v in vertices]
        for f in faces: pen.polygon([pts[i] for i in f],fill=orange if cat=='cell' else ink)
    box=(0,0,1890,2100) if x==107 else (1890,0,2970,2100)
    c.drawImage(ImageReader(img.crop(box)),box[0]*mm/10,0,(box[2]-box[0])*mm/10,210*mm,mask=[255]*6)
label(15,151,'01    Trace both views at actual size',13,green)
label(15,142,'Use fit-sheet.pdf for dimensions.')
label(15,134,'Shape the ear loop on a dummy head.')
label(15,112,'02    Add two dummy cells',13,orange)
label(15,103,'38 × 15 × 5 mm each  /  8 g including wrap')
label(15,95,'Use sealed clay packets. Weigh each one.')
for x,y in [(142,46),(176,68)]: line(108,100,x,y,orange,.25)
label(195,93,'03    Refit three times',13,green)
label(195,84,'Fix a grid beside the tip.')
label(195,76,'Mark its centre after each refit.')
label(195,68,'Measure sideways and vertical drift.')
label(195,49,'60-65 g    /    whole mock-up',13)
label(195,40,'Include glue, liner and ballast.')
label(13,14,'C2     /     CAD projections reduced for layout     /     Keep the tip soft and unpowered.',10)
c.showPage()
title('P1-B     •     ARTIFICIAL EYE','Can the lowest dot get through?')
label(14,164,'Printed target',12)
label(129,164,'Black card',12)
label(186,164,'Pupil + lens',12)
label(245,164,'Tracing paper',12)
line(22,42,22,149)
line(22,140,268,140,'#93aab3',.25)
line(150,150,150,145,ink,2)
line(150,119,150,67,ink,2)
line(196,153,196,141,ink,1)
line(196,139,196,122,ink,1)
c.setStrokeColor(green)
c.ellipse(198*mm,110*mm,207*mm,159*mm)
line(259,95,259,157)
for i in range(5):
    y=100-i*12
    dot(22,y,2,orange if i==4 else green)
    if i==4:
        line(22,y,150,117,orange,.6)
        continue
    line(22,y,196,140,green,.5)
    line(196,140,259,140+(140-y)*.18,green,.5)
    dot(259,140+(140-y)*.18,1,green)
label(34,119,'320 mm to pupil',11)
label(134,58,'4 W × 12 H mm',11,orange)
label(167,100,'20 mm gap',10)
label(201,86,'1 mm hole',11)
label(201,78,'f = 50 mm',11)
label(236,61,'~59 mm',12,green)
label(236,53,'Adjust focus',10)
label(13,29,'Baseline first     /     Remove the card, focus all five dots, then lock the lens and screen together.',12)
label(13,17,'Orange ray blocked. Schematic only. Distances are nominal. Use diffuse room light. No laser, sunlight or human viewing.',10,orange)
c.showPage()
# Portrait target occupies the height of the landscape sheet.
label(13,186,'ARIS    /    320 mm target',16)
label(13,171,'Align the cross with the pupil.',11)
label(13,162,'Keep the paper vertical.',11)
label(13,153,'Black dots on white paper.',11)
label(13,144,'Read from top to bottom.',11)
line(144,190,152,190)
line(148,186,148,194)
for i,slope in enumerate([.2,.28,.36,.44,1.6/3]):
    y=190-320*slope
    dot(148,y,4,'#000000')
    label(163,y-1,f'{i+1}      {320*slope:.1f} mm down      {math.degrees(math.atan(slope)):.2f} deg',10)
line(231,187,281,187)
label(247,190,'50 mm')
label(13,94,'Mask pattern     /     1:1',12,green)
for x in (34,38): line(x,65,x,77,ink,.12)
for y in (65,77): line(34,y,38,y,ink,.12)
line(27,75,32,75)
line(40,75,45,75)
label(13,54,'4 × 12 mm   /   axis 2 mm below top')
label(13,43,'Transfer to separate opaque card.')
label(13,32,'Check dimensions with a ruler.')
c.showPage()
c.save()
for i,page in enumerate(pdf.PdfDocument('studio.pdf')):
    page.render(scale=1.55).to_pil().save(f'studio-{i}.png')
with open('bench-log.csv','w',newline='') as f:
    w=csv.writer(f)
    w.writerow('run,mask,dx_mm,dy_down_mm,dot1,dot2,dot3,dot4,dot5,focus_mm,photo,notes'.split(','))
    w.writerow(['control','none',0,0]+['']*8)
    for y in (-.5,0,.5):
        for x in (-.5,0,.5):w.writerow([f'{x}_{y}','4x12',x,y]+['']*8)
