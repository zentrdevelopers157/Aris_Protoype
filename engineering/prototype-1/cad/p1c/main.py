"""ARIS P1-C. Copy as main.py to a dedicated Raspberry Pi Pico H running MicroPython."""
# Change one switch at a time if the photographed pattern is reflected.
PORTRAIT = False  # Rotate panel clockwise; enable for a spread-out five-dot test.
FLIP_X = False
FLIP_Y = False
WIDTH, HEIGHT = 128, 32
NAMES = ('OFF', 'alignment', 'trail', 'right', 'left')
def frame(mode, fx=FLIP_X, fy=FLIP_Y, portrait=PORTRAIT):
    data = bytearray(512)
    def pixel(x,y):
        assert 0 <= x < WIDTH and 0 <= y < HEIGHT
        if fx: x=127-x
        if fy: y=31-y
        data[x+128*(y//8)] |= 1 << (y%8)
    if mode==1:
        for x in range(54,75): pixel(x,16)
        for y in range(6,27): pixel(64,y)
        for x in range(12,22):
            for y in range(4,9): pixel(x,y)
    elif mode==2:
        dots = [(22,16),(43,16),(64,16),(85,16),(106,16)] if portrait else [(59,28),(59,22),(60,16),(63,10),(68,4)]
        for x,y in dots:
            for dx in range(-2,3):
                for dy in range(-2,3):
                    if dx*dx+dy*dy<=4: pixel(x+dx,y+dy)
    elif mode in (3,4):
        for t in range(-1,2):
            for x in range(45,83): pixel(x if mode==3 else 127-x,16+t)
            for j in range(12):
                for sign in (-1,1):
                    x=82-j+t
                    pixel(x if mode==3 else 127-x,16+j*sign)
    elif mode!=0: raise ValueError('unknown pattern')
    return data

def run():
    from machine import I2C, Pin
    import time
    bus=I2C(0,sda=Pin(0),scl=Pin(1),freq=100000)
    time.sleep_ms(250)
    addr=0x3c
    if addr not in bus.scan(): raise RuntimeError('No 0x3C response. Disconnect USB and verify wires and module.')
    def command(*values): bus.writeto(addr,bytes([0]+list(values)))
    command(0xae,0xd5,0x80,0xa8,31,0xd3,0,0x40,0x8d,0x14,0x20,0,
            0xa1,0xc8,0xda,2,0x81,0x38,0xd9,0xf1,0xdb,0x30,0xa4,0xa6,0x2e)
    def display(mode):
        command(0x21,0,127,0x22,0,3)
        bus.writeto(addr,b'\x40'+bytes(frame(mode)))
    display(0)
    command(0xaf)
    try:
        for mode,name in enumerate(NAMES):
            display(mode)
            print(name)
            input('Enter for next pattern > ')
    finally:
        display(0)
        command(0xae)
if __name__=='__main__': run()
