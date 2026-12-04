#!/usr/bin/env python3
"""Bouwt index.html uit de bronbestanden in src/. Gebruik: python build.py"""
import os
ROOT = os.path.dirname(os.path.abspath(__file__))
DATA = ['db.js', 'dbw.js', 'dbx.js', 'dbe.js', 'db97.js', 'dbw97.js', 'dbe97.js', 'db05.js', 'dbw05.js', 'dbx05.js', 'dbe05.js', 'db14.js', 'dbw14.js', 'dbx14.js', 'dbe14.js', 'db26.js', 'look.js']
JS = ['mgmt.js', 'store.js', 'kv.js', 'seed.js', 'names2.js', 'comps2.js', 'scouts.js', 'ui3.js', 'ui4.js', 'ui5.js',
      'ui6.js', 'ui7.js', 'ui8.js', 'ui9.js', 'ui10.js', 'ui11.js', 'intl.js', 'ui12.js', 'comps3.js', 'match2.js', 'club2.js', 'world5.js', 'light.js', 'prof.js', 'europe.js', 'ui13.js', 'bids.js', 'coach5.js', 'surp6.js', 'tac7.js', 'era26.js', 'app9.js', 'pos15.js', 'fut16.js', 'coach17.js', 'style18.js', 'home18.js', 'trf18.js', 'team18.js', 'match18.js', 'menu19.js', 'train19.js', 'club19.js', 'stand19.js', 'rest19.js', 'flags20.js', 'trf20.js', 'look21.js', 'tail3.js']
def rd(*p):
    with open(os.path.join(ROOT, *p), encoding='utf-8') as f:
        return f.read()
head = rd('src', 'head.html')
if os.path.exists(os.path.join(ROOT, 'src', 'style18.css')):
    head = head.replace('</style>', rd('src', 'style18.css') + '\n</style>', 1)
out = head + ''.join(rd('src', 'data', f) + '\n' for f in DATA if os.path.exists(os.path.join(ROOT, 'src', 'data', f))) + '\n'.join(rd('src', 'js', f) for f in JS if os.path.exists(os.path.join(ROOT, 'src', 'js', f)))
with open(os.path.join(ROOT, 'index.html'), 'w', encoding='utf-8', newline='\n') as f:
    f.write(out)
print('index.html gebouwd:', len(out), 'tekens')
# installeerbare app: manifest kopiëren en de service worker met een nieuwe cacheversie schrijven
import hashlib, shutil
shutil.copyfile(os.path.join(ROOT, 'src', 'pwa', 'manifest.json'), os.path.join(ROOT, 'manifest.json'))
ver = hashlib.sha1(out.encode('utf-8')).hexdigest()[:10]
with open(os.path.join(ROOT, 'src', 'pwa', 'sw.js'), encoding='utf-8') as f:
    sw = f.read().replace('__VERSION__', ver)
with open(os.path.join(ROOT, 'sw.js'), 'w', encoding='utf-8', newline='\n') as f:
    f.write(sw)
print('sw.js en manifest.json geschreven, cacheversie', ver)
