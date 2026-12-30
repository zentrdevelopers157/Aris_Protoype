"""Run beside build.py after mesh generation. Requires numpy, Pillow, reportlab and pypdfium2."""
import json
import numpy as np
from PIL import Image, ImageDraw
from reportlab.pdfgen.canvas import Canvas
from reportlab.lib.units import mm
from reportlab.lib.utils import ImageReader
import pypdfium2 as pdf

_, parts = json.load(open("mesh.json"))
c = Canvas("fit-sheet.pdf", pagesize=(297*mm,210*mm))
for axis, title in [(1,"Top"),(2,"Side")]:
    # Orthographic union of the component triangles. Raster pitch 0.08 mm.
    img = Image.new("RGB",(3713,2625),"white")
    pen = ImageDraw.Draw(img)
    for _,_,_,vertices,faces in parts:
        points = np.array(vertices)[:,[0,axis]]
        xy = ((points*[1,-1]+[156,182 if axis==1 else 61])*12.5).round().astype(int).tolist()
        for face in faces:
            pen.polygon([tuple(xy[i]) for i in face],fill="#164552")
    c.drawImage(ImageReader(img),0,0,297*mm,210*mm)
    def label(x,y,s,size=10):
        c.setFillColorRGB(.06,.2,.26)
        c.setFont("Helvetica-Bold",size)
        c.drawString(x*mm,y*mm,s)
    label(15,195,"ARIS   /   C2      +      "+title+" view      /      1:1",14)
    label(15,11,"A4 landscape   /   Actual size   /   Verify the bar before tracing   /   Projection only")
    c.setLineWidth(.35*mm)
    c.line(231*mm,196*mm,281*mm,196*mm)
    for x in [231,281]:
        c.line(x*mm,194*mm,x*mm,198*mm)
    label(249,199,"50 mm",9)
    if axis==2:
        label(20,61,"HEADFORM STUDY    /    Inert mock-up",14)
        label(20,49,"Form ID __________    Width ______ mm    Mock-up mass ______ g    Minimum tip clearance ______ mm")
        label(20,37,"Tip displacement after reseating        1 ______ mm         2 ______ mm         3 ______ mm")
        label(20,25,"Contact or snag locations ___________________________________________________________________")
    c.showPage()
c.save()
doc = pdf.PdfDocument("fit-sheet.pdf")
for i,page in enumerate(doc):
    assert np.allclose(page.get_size(),[297*mm,210*mm],atol=.01)
    page.render(scale=1).to_pil().save(f"fit-{i}.png")
