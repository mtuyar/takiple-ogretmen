"""src/icons/icon.svg dosyasından PNG ikonları üretir (Chrome ile)."""
import pathlib
from playwright.sync_api import sync_playwright

root = pathlib.Path(__file__).resolve().parent.parent
svg = (root / 'src/icons/icon.svg').read_text(encoding='utf-8')
out = root / 'src/icons'

targets = [
    ('icon-192.png', 192, False),
    ('icon-512.png', 512, False),
    ('apple-touch-icon.png', 180, True),
    ('icon-maskable-512.png', 512, True),
]

with sync_playwright() as p:
    browser = p.chromium.launch(channel='chrome')
    page = browser.new_page()
    for name, size, full_bleed in targets:
        # maskable/apple: köşesiz tam dolu arka plan + güvenli alan için içerik %80
        inner = svg
        if full_bleed:
            inner = svg.replace('rx="112"', 'rx="0"')
            html = f'''<html><body style="margin:0;background:#0d9488">
              <div style="width:{size}px;height:{size}px;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,#0f766e,#0d9488 50%,#0369a1)">
                <div style="width:{int(size*0.86)}px;height:{int(size*0.86)}px">{inner.replace('<svg ', '<svg width="100%" height="100%" ')}</div>
              </div></body></html>'''
        else:
            sized = inner.replace('<svg ', '<svg width="%d" height="%d" ' % (size, size))
            html = '<html><body style="margin:0;background:transparent">' + sized + '</body></html>'
        page.set_viewport_size({'width': size, 'height': size})
        page.set_content(html)
        page.screenshot(path=str(out / name), omit_background=not full_bleed, clip={'x': 0, 'y': 0, 'width': size, 'height': size})
        print('wrote', name)
    browser.close()
