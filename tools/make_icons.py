#!/usr/bin/env python3
"""Maakt de app-iconen (PNG) uit src/pwa/icon.svg. Gebruik: python tools/make_icons.py"""
import asyncio, os, re
from playwright.async_api import async_playwright
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); OUT=os.path.join(ROOT,'icons'); os.makedirs(OUT, exist_ok=True)
svg=open(os.path.join(ROOT,'src','pwa','icon.svg'),encoding='utf-8').read()
# maskable: achtergrond tot in de hoeken, tekening kleiner in de veilige zone (midden 80%)
mask=svg.replace('rx="112"','rx="0"').replace('<g id="art">','<g id="art" transform="translate(256 262) scale(0.68) translate(-256 -262)">')
# apple: geen afgeronde hoeken (iOS rondt zelf af)
apple=svg.replace('rx="112"','rx="0"').replace('<g id="art">','<g id="art" transform="translate(256 262) scale(0.86) translate(-256 -262)">')
async def shot(pg, src, size, name):
    await pg.set_viewport_size({'width':size,'height':size})
    await pg.set_content('<html><body style="margin:0;background:transparent">'+re.sub(r'width="512" height="512"', f'width="{size}" height="{size}"', src, count=1)+'</body></html>')
    await pg.screenshot(path=os.path.join(OUT,name), omit_background=True, clip={'x':0,'y':0,'width':size,'height':size})
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page()
        await shot(pg, svg, 192, 'icon-192.png'); await shot(pg, svg, 512, 'icon-512.png'); await shot(pg, mask, 512, 'icon-512-maskable.png'); await shot(pg, apple, 180, 'apple-touch-icon.png')
        await b.close()
    open(os.path.join(OUT,'icon.svg'),'w',encoding='utf-8').write(svg); print('iconen gemaakt in', OUT)
asyncio.run(main())
