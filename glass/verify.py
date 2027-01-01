"""Run with Python Playwright and Chrome. Test data stays in a temporary browser context."""
from playwright.sync_api import sync_playwright
from pathlib import Path
import json
root=Path(__file__).parent
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome',headless=True,args=['--disable-gpu','--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream'])
    t=b.new_page(viewport={'width':1366,'height':800},reduced_motion='reduce')
    errors=[]
    t.on('pageerror',lambda e:errors.append(str(e)))
    t.on('dialog',lambda d:d.accept())
    t.set_default_timeout(3500)
    t.goto((root/'index.html').resolve().as_uri())
    def click(a):t.click(a)
    def go(k):click('#dock [data-app="'+k+'"]')
    def action(k):click('[data-action="'+k+'"]')
    def read():return t.inner_text('#panel')
    def memory():return t.evaluate("localStorage.getItem('aris.glass.v1')||'{}'")
    def snap(n):
        t.mouse.move(1,1)
        t.wait_for_timeout(260)
        t.screenshot(path=str(root/(n+'.png')))
    snap('home')
    go('Store')
    snap('store')
    sizes={}
    for name in ['Notes','Focus','Counter']:
        before=memory()
        offer=read()
        action('get'+name)
        sizes[name]=len(memory().encode())-len(before.encode())
        assert '+'+str(sizes[name])+' B to install' in offer
    print('Install increments',sizes,'total saved bytes',len(memory().encode()))
    action('openNotes')
    t.fill('textarea','test नमस्ते')
    t.reload()
    go('Apps')
    click('[data-app=Notes]')
    assert t.input_value('textarea')=='test नमस्ते'
    action('remove')
    assert 'नमस्ते' not in memory()
    action('openCounter');action('inc');assert json.loads(memory())['count']==1
    action('remove');action('openFocus');action('timer')
    assert 'Stop' in read()
    action('remove');assert memory()=='{}'
    go('Messages');t.fill('input','See you at the pier!');t.press('input','Enter')
    assert 'See you' in read()
    snap('messages')
    action('thread1');assert 'See you' not in read()
    go('Aris');t.fill('input','weather');t.press('input','Enter');assert '23°C' in read()
    go('Navigate');action('route2');go('Navigate');action('walk')
    assert '40 m' in t.inner_text('#route')
    click('#weather');assert 'Sunny' in read()
    click('#mode');action('cam');t.wait_for_function("document.querySelector('video').videoWidth>0")
    click('#mode');action('alpine');assert t.is_hidden('video')
    t.keyboard.press('q');assert t.is_hidden('#dock')
    t.keyboard.press('Escape');assert t.is_visible('#dock')
    t.set_viewport_size({'width':390,'height':844})
    go('Apps');click('[data-app=Settings]');action('clear')
    assert memory()=='{}'
    assert not errors,errors
    print('Passed offline Glass checks, including simulated webcam.')
    b.close()
