"""Android başlatıcı ikonları ve açılış ekranı ikonunu src/icons/icon.svg'den üretir."""
import pathlib, re, shutil
from playwright.sync_api import sync_playwright

root = pathlib.Path(__file__).resolve().parent.parent
res = root / 'android/app/src/main/res'
svg = (root / 'src/icons/icon.svg').read_text(encoding='utf-8')
# Ön plan: yalnızca beyaz kitap + işaret (arka plan şekilleri olmadan)
glyph = re.sub(r'<rect[^>]*/>|<circle[^>]*/>', '', svg)
densities = {'mdpi': 1, 'hdpi': 1.5, 'xhdpi': 2, 'xxhdpi': 3, 'xxxhdpi': 4}

def render(page, html, size, path, transparent=True):
    page.set_viewport_size({'width': size, 'height': size})
    page.set_content(f'<html><body style="margin:0;background:transparent">{html}</body></html>')
    page.screenshot(path=str(path), omit_background=transparent, clip={'x': 0, 'y': 0, 'width': size, 'height': size})

def sized(s, px):
    return s.replace('<svg ', f'<svg width="{px}" height="{px}" ', 1)

with sync_playwright() as p:
    b = p.chromium.launch(channel='chrome')
    page = b.new_page()
    for d, k in densities.items():
        folder = res / f'mipmap-{d}'
        folder.mkdir(exist_ok=True)
        legacy = int(48 * k)
        render(page, sized(svg, legacy), legacy, folder / 'ic_launcher.png')
        flat = sized(svg.replace('rx="112"', 'rx="0"'), legacy)
        round_html = '<div style="width:%dpx;height:%dpx;border-radius:50%%;overflow:hidden">%s</div>' % (legacy, legacy, flat)
        render(page, round_html, legacy, folder / 'ic_launcher_round.png')
        fg = int(108 * k)
        inner = int(fg * 0.62)
        fg_html = f'<div style="width:{fg}px;height:{fg}px;display:flex;align-items:center;justify-content:center">{sized(glyph, inner)}</div>'
        render(page, fg_html, fg, folder / 'ic_launcher_foreground.png')
    # Açılış ekranı ikonu (Android 12+ SplashScreen: 288x288 @xxhdpi, içerik ortadaki dairede)
    nodpi = res / 'drawable-nodpi'
    nodpi.mkdir(exist_ok=True)
    splash = f'<div style="width:576px;height:576px;display:flex;align-items:center;justify-content:center">{sized(svg, 300)}</div>'
    render(page, splash, 576, nodpi / 'splash_icon.png')
    b.close()
print('ok')
