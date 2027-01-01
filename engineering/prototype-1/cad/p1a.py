"""Run beside mesh.json with numpy, Pillow, reportlab and pypdfium2."""
from pathlib import Path
import os,json,math
import numpy as np
from PIL import Image,ImageDraw,ImageFilter,ImageChops
from reportlab.pdfgen.canvas import Canvas
from reportlab.lib.units import mm
from reportlab.lib.colors import HexColor
from reportlab.lib.utils import ImageReader
import pypdfium2 as pdf
os.chdir(Path(__file__).resolve().parent)
mesh=json.load(open('mesh.json'))[1]
out=Path('output/pdf')
out.mkdir(exist_ok=True,parents=True)
file=out/'ARIS-P1A.pdf'
c=Canvas(str(file),pagesize=(297*mm,210*mm))
c.setTitle('ARIS   /   P1-A   /   Headform workshop')
navy='#15334a';teal='#00796f';amber='#bd521f';pale='#edf5f6'
def txt(x,y,s,size=10,col=navy,b=False):
    c.setFillColor(HexColor(col));c.setFont('Helvetica-Bold' if b else 'Helvetica',size)
    c.drawString(x*mm,y*mm,s)
def rect(x,y,w,h,col=navy,fill=None):
    c.setStrokeColor(HexColor(col));c.setLineWidth(.55)
    if fill:c.setFillColor(HexColor(fill))
    c.rect(x*mm,y*mm,w*mm,h*mm,fill=bool(fill))
def line(x,y,X,Y,col=navy):
    c.setStrokeColor(HexColor(col));c.setLineWidth(.65);c.line(x*mm,y*mm,X*mm,Y*mm)
def header(n,title):
    txt(13,196,'A R I S     /     P1-A     +     HEADFORM ONLY                                      0'+str(n)+'    /    03',9,teal,True)
    txt(13,184,title,21,navy,True)
    txt(234,196,'50 mm   /   A4 at 100%',9,teal,True)
    line(234,191,284,191)
    for x in (234,284):line(x,189,x,193)
def project(names,axes):
    tris=[]
    for name,_,_,v,f in mesh:
        if name not in names:continue
        q=np.array(v)@np.array(axes).T
        for tri in q[f]:
            tris.append((tri[:,2].mean(),name,tri[:,:2]))
    return sorted(tris,key=lambda t:t[0])
band=['Bay1','Bay2','Rear_case','Liner','Spring44','Spring100','Spring157','Spring210']
ear=['Rim','Sensor_case'];front=['Arm','Tip']
def picture(names,highlight,x,y):
    tris=project(names,[[.87,.5,0],[-.25,.435,.866],[.433,-.75,.5]])
    p=np.vstack([t[2] for t in tris]);lo=p.min(0);span=np.ptp(p,axis=0)
    size=min(76/span[0],38/span[1]);w,h=span*size
    im=Image.new('RGB',(int(w*12)+4,int(h*12)+4),pale);d=ImageDraw.Draw(im)
    for _,name,t in tris:
        pts=(t-lo)*size*12+2
        d.polygon([(a,im.height-b) for a,b in pts],fill=('#ed8851' if name in highlight else teal if name in ear else navy))
    c.drawImage(ImageReader(im),(x+(80-w)/2)*mm,(y+(40-h)/2)*mm,w*mm,h*mm)
header(1,'Build the shape. Then test the balance.')
panels=[
('01   Form the spine',band,band,['Cut the 240 mm card strip on page 2.','Curve to the R85 guide on page 3.','Keep the cell bays nearest the ear.']),
('02   Add the raised bays',band,band[:3],['Tape two 2 mm foam layers per face','at each of the three marked bays.','Leave the narrow joints flexible.']),
('03   Attach the ear loop',band+ear,ear,['Stack three loop cutouts. Add the','sensor block at the front notch. Tape','the opposite shoulder to station zero.']),
('04   Aim the arm',band+ear+front,front,['From the front face go 82 mm','forward, 18 inward and 6 down. Add','the blunt foam tip and marker.']),
('05   Balance with dummies',band+ear+front,['Bay1','Bay2'],['Start with two sealed 8 g packets.','Weigh each zone before adding clay.','Log extra thickness and total mass.']),
('06   Remove and refit',band+ear+front,['Tip'],['Fix a grid beside the tip. Mark zero.','Refit three times on the same form.','Record shift and any contact.'])]
for i,(t,names,hot,lines) in enumerate(panels):
    x=13+(i%3)*92;y=99-(i//3)*79
    rect(x,y,86,73,pale,pale);txt(x+3,y+65,t,12,navy,True)
    picture(names,hot,x+3,y+23)
    for j,s in enumerate(lines):txt(x+3,y+16-j*5.4,s,9.5)
txt(13,11,'Orange marks the part under study. CAD views show target envelopes. Use inert foam only. Never wear this model.',10,amber,True)
c.showPage()
header(2,'Cut list   /   all dimensions in millimetres')
txt(15,174,'Card spine   /   cut the stepped outline once. Mark the vertical station lines without cutting through.',10,teal,True)
stations=[0,44,56,100,115,157,210,240];heights=[20,18,20,18,20,18,14]
for j,h in enumerate(heights):
    a,b=stations[j:j+2];x=24+a
    rect(x,157-h/2,b-a,h,navy,pale if j in (0,2,4) else None)
    if j in (0,2,4): txt(x+4,156,['A   44 x 20','','A   44 x 20','','B   42 x 20'][j],9,navy,True)
    if j==5:txt(x+5,156,'53 x 18',9)
    if j==6:txt(x+4,156,'30 x 14',9)
for s in stations:txt(22+s,142,str(s),8)
txt(24,136,'EAR END',8,amber,True);txt(246,136,'FREE END',8,amber,True)
txt(14,126,'Loop   /   trace 3',11,teal,True)
im=Image.new('L',(1200,1680),0);d=ImageDraw.Draw(im)
for _,_,t in project(['Rim'],[[1,0,0],[0,0,1],[0,-1,0]]):
    d.polygon([((x+30)*20,(13-z)*20) for x,z in t],fill=255)
edge=ImageChops.subtract(im,im.filter(ImageFilter.MinFilter(7)))
c.drawImage(ImageReader(ImageChops.invert(edge)),11*mm,37*mm,60*mm,84*mm)
txt(12,32,'Front notch left. Cut centre out.',9)
for x,y,w,h,t in [(83,100,44,20,'A   /   foam x 8'),(138,100,42,20,'B   /   foam x 4'),(193,105,38,15,'Pack gauge x 2'),(244,96,9,24,'Sensor'),(268,113,18,7,'Tip')]:
    rect(x,y,w,h,teal,pale);txt(x,y-5,t,8.5)
txt(83,81,'Arm   /   two layers of 2 mm EVA. Taper width from 6 to 5.',10,teal,True)
L=math.sqrt(82**2+18**2+6**2)
for s in [-1,1]:line(83,71+s*3,83+L,71+s*2.5)
line(83,68,83,74);line(83+L,68.5,83+L,73.5)
txt(83,62,'Root                          84.17 long                         Tip',8)
txt(185,72,'Sensor   9 x 24 side profile, 7 layers = 14 deep.',9)
txt(185,65,'Tip   18 x 7 side profile, 4 layers = 8 deep.',9)
txt(83,49,'Use thin scrap card. Foam bays finish near 8 mm plus card and tape vs 10 mm CAD.',9)
txt(83,42,'Loop thickness is 6 mm vs 5.2 mm CAD. Round corners and tape the joins.',9)
txt(83,35,'Pack gauge   38 x 15 x 5 target. Mass takes priority. Use no live batteries.',9)
txt(14,15,'Check the 50 mm bar before cutting. Cut the outline only. All vertical lines inside the spine are marks.',10,amber,True)
c.showPage()
header(3,'Set the curve and check the tip')
# Top projection, +Y upward. Put the ear joint at (155,14).
def xy(x,y):return 171+x-26,17+y
for s in range(240):
    def at(k):return xy(26+85*math.sin(k/85),85-85*math.cos(k/85))
    line(*at(s),*at(s+1),teal)
for s in stations:
    x,y=at(s);rect(x-1,y-1,2,2,teal,teal)
    txt(x+3,y-4 if s in (44,56) else y+1,str(s),8)
txt(14,164,'TOP VIEW   /   R85 CARD CENTRELINE',11,teal,True)
txt(14,155,'Align station 0 with the back of the loop. The curve runs')
txt(14,149,'to the right, then wraps around toward the free end.')
txt(14,135,'Tip position from the arm root',12,navy,True)
txt(14,126,'Arm end     82 forward   /   18 inward   /   6 down')
txt(14,119,'Tip centre   91 forward   /   18 inward   /   6 down')
txt(14,112,'Tip front     100 forward from the root')
txt(14,96,'Refit record   /   signed movement in mm',12,navy,True)
txt(14,87,'Form __________     Mass ______ g     Grid spacing ______ mm')
for i,t in enumerate(['Run        Inward       Down       Gap       Contact or slip','01','02','03']):
    txt(14,77-9*i,t,10);line(14,75-9*i,118,75-9*i)
txt(14,40,'Mark the centre of the tip face. Photograph from a fixed position.',9)
line(*xy(-31,0),*xy(-113,18),teal)
line(*xy(-31,0),*xy(26,0))
rect(*xy(-131,14),18,8,amber)
txt(21,22,'Tip',8);txt(108,22,'Root',8);txt(143,22,'Ear loop',8)
txt(247,91,'R85',11,teal,True)
c.showPage();c.save()
doc=pdf.PdfDocument(str(file))
assert len(doc)==3
for i,page in enumerate(doc):
    assert np.allclose(page.get_size(),[297*mm,210*mm],atol=.01)
    page.render(scale=2 if not i else .79).to_pil().save('p1a.png' if i==0 else f'check{i}.png')
