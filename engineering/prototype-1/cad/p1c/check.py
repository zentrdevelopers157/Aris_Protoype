"""Desktop functional checks with fake hardware. No claims of physical operation."""
import sys,types,runpy,builtins
from pathlib import Path
import main
calls=[]
class Bus:
    def __init__(self,n,sda,scl,freq):assert (n,sda,scl,freq)==(0,0,1,100000)
    def scan(self):return [60]
    def writeto(self,a,b):
        assert a==60
        calls.append(b)
saved=builtins.input
try:
    sys.modules['machine']=types.SimpleNamespace(I2C=Bus,Pin=int)
    sys.modules['time']=types.SimpleNamespace(sleep_ms=lambda n:None)
    builtins.input=lambda s:''
    main.run()
    assert calls[-1]==bytes([0,174])
    assert [b[1:] for b in calls if b[0]==64]==[main.frame(i) for i in (0,0,1,2,3,4,0)]
    print('PASS simulated I2C transfer order, contents and panel sleep')
finally:
    builtins.input=saved

assert len([bit for value in main.frame(2,portrait=True) for bit in range(8) if value & (1<<bit)])==65
