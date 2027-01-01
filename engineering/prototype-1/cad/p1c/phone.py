"""Desktop Python. pip install imageio-ffmpeg numpy pillow matplotlib"""
from pathlib import Path
import subprocess
import numpy as np
import imageio_ffmpeg as ff
from main import frame
import matplotlib.pyplot as plt
from matplotlib.patches import Rectangle,Ellipse,Polygon
root=Path(__file__).resolve().parent
movie=root/'phone-source.mp4'
exe=ff.get_ffmpeg_exe()
def screen(k):
    img=np.zeros((1920,1080),np.uint8)
    if k==6:
        img[957:963,348:732]=255
    else:
        raw=frame(k)
        pixels=np.array([[255*((raw[x+128*(y//8)]>>(y%8))&1) for x in range(128)] for y in range(32)],dtype=np.uint8)
        img[912:1008,348:732]=pixels.repeat(3,0).repeat(3,1)
    return img
with subprocess.Popen([exe,'-loglevel','error','-y','-f','rawvideo','-pix_fmt','gray','-s','1080x1920','-r','1','-i','-','-an','-vf','fps=24','-pix_fmt','yuv420p','-c:v','libx264','-threads','3','-preset','veryfast','-crf','12','-movflags','+faststart',str(movie)],stdin=subprocess.PIPE) as proc:
    for k,duration in [(6,5),(1,8),(0,5),(2,10),(0,5)]:
        for _ in range(duration):proc.stdin.write(screen(k).tobytes())
    proc.stdin.close()
    assert proc.wait()==0
for sec,k in [(2,6),(9,1),(15,0),(23,2),(31,0)]:
    data=subprocess.check_output([exe,'-loglevel','error','-ss',str(sec),'-i',str(movie),'-frames:v','1','-pix_fmt','gray','-f','rawvideo','-'])
    assert np.array_equal(np.frombuffer(data,np.uint8)>127,screen(k).flatten()>127)
print('Verified all five source intervals')
navy='#173448';green='#007a70';rust='#bd5126';fog='#edf4f5'
fig=plt.figure(figsize=(13,8),facecolor='white')
fig.text(.04,.93,'ARIS   /   First optical capture',fontsize=24,weight='bold',color=navy)
fig.text(.70,.94,'P1-C    •    BENCH GUIDE    /    mm',fontsize=12,weight='bold',color=green)
def rect(x,y,w,h,c=navy):
    a.add_patch(Rectangle((x,y),w,h,color=c))
def line(x,y,u,v,c=navy,l=2):
    a.plot([x,u],[y,v],color=c,lw=l)
def tag(x,y,s,c=navy):
    a.text(x,y,s,fontsize=10,color=c,weight='bold')
def source():
    rect(20,5,134,4)
    rect(73,9,22,1,rust)
    rect(30,0,112,5,'#c7dbde')
def lens():
    a.add_patch(Ellipse((84,36),50,6,color=green))
    line(59,36,49,36)
    line(109,36,119,36)
def plate():
    line(69,43,99,73,navy,3)
titles=['01   Set the phone face up','02   Centre the lens','03   Tilt the acrylic','04   Bring in the camera','05   Tune the focus','06   Record one take']
caps=['Play full-screen. Measure the bar.','Start 50 mm above the lit pixels.','Raise the edge nearest the camera.','Lock on a landmark 1 m or farther away.','Adjust the gap from 45 to 55 mm.','Look for five dots only during ON.']
for i in range(6):
    x=.038+.315*(i%3);y=.525-.397*(i//3)
    a=fig.add_axes([x,y,.294,.286],facecolor=fog)
    a.set(xlim=(0,180),ylim=(-6,95),xticks=[],yticks=[])
    for s in a.spines.values():s.set_visible(False)
    fig.text(x,y+.304,titles[i],color=navy,fontsize=14,weight='bold')
    fig.text(x,y-.032,caps[i],fontsize=10.5,color=navy)
    if i<5:source()
    if i in [1,2,3,4]:lens()
    if i in [2,3,4]:plate()
    if i==0:
        rect(29,21,112,61)
        rect(64,51,40,1.5,'white')
        tag(55,66,'Ruler bar','white');tag(43,31,'Portrait video','white')
    if i==1:
        line(84,11,84,33,rust);tag(91,22,'50 gap',rust)
        tag(27,70,'50 mm focal length');tag(33,55,'Supports at rim',green)
    if i==2:
        tag(8,80,'60 × 60');tag(113,73,'45 degrees');tag(111,51,'40 gap',green)
        line(84,10,84,58,rust);line(84,58,165,58,rust)
    if i in [3,4]:
        rect(133,36,10,48);rect(129,53,4,10)
        line(4,60,129,60,green,1)
        line(84,10,84,58,rust);line(84,58,129,58,rust)
        tag(6,69,'Scene',green);tag(108,23,'Camera')
        if i==4:
            a.annotate('',(37,32),(37,10),arrowprops=dict(arrowstyle='<->',color=rust))
            tag(7,42,'Slide',rust)
        else: tag(13,20,'Source',rust)
    if i==5:
        for j,(l,t) in enumerate([('OFF','13-18 s'),('ON','18-28 s'),('OFF','28-33 s')]):
            u=5+j*58
            rect(u,23,54,48,'#abcbd0')
            a.add_patch(Polygon([(u+4,23),(u+26,54),(u+49,23)],color=navy))
            if j==1:
                for dx,dy in [(24,27),(24,32),(25,37),(27,42),(29,47)]:a.scatter([u+dx],[dy],s=8,c='white')
            tag(u+12,78,l);tag(u+4,9,t)
fig.text(.04,.035,'Schematic only   /   Camera bench, no human viewing. The last panel shows the intended result, not a photograph.',color=rust,weight='bold',fontsize=11)
fig.savefig(root/'phone-guide.png',dpi=145)
