# SUPERSEDED 2026-12-07: photos now come from tools/master12k.py (12K masters, web up to 5120). Running this would revert to native-size images.
# Alphaco photos: their own uploads from alphacofireprotection.com (../harvest/orig), served at native size or smaller.
# NO AI upscaling (several show people). WebP + AVIF srcsets -> public/img, manifest -> src/data/images.json.
import json, os, glob
from PIL import Image
APP = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
ORIG = os.path.join(APP, '..', 'harvest', 'orig')
OUT = os.path.join(APP, 'public', 'img'); os.makedirs(OUT, exist_ok=True)
SRC = {
  'electrical': 'alphaco_hero_electric_panel_1920x1080.jpg',
  'team-rack': 'alphaco_hero_server_rack_1920x1080.jpg',
  'fire-panel': 'ChatGPT_Image_Dec_16_2025_03_53_51_PM.png',
  'lobby': 'ChatGPT_Image_Jan_6_2026_04_33_06_PM.png',
  'sprinkler': 'IMG_3852.jpg',
  'skyline': 'frozen-lake-downtown-skyline-skyscrapers-600n.webp',
}
WS = [480, 640, 960, 1280, 1600, 1920]
man = {}
for k, fn in SRC.items():
    im = Image.open(os.path.join(ORIG, fn)).convert('RGB')
    ws = [w for w in WS if w < im.width] + [im.width]
    for f in glob.glob(os.path.join(OUT, f'{k}-*.*')): os.remove(f)
    for w in ws:
        r = im if w == im.width else im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
        r.save(os.path.join(OUT, f'{k}-{w}.webp'), 'WEBP', quality=82, method=5)
        r.save(os.path.join(OUT, f'{k}-{w}.avif'), 'AVIF', quality=60, speed=8)
    man[k] = {'w': im.width, 'h': im.height, 'ws': ws}
    print(k, ws)
json.dump(man, open(os.path.join(APP, 'src', 'data', 'images.json'), 'w'), indent=1)
