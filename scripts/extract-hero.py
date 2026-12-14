import base64, sys, zipfile, pathlib, xml.etree.ElementTree as ET
with zipfile.ZipFile(sys.argv[1]) as z:
    root=ET.fromstring(z.read('02_Public_Website/Desktop/01_Homepage.svg'))
    img=next(e for e in root.iter('{http://www.w3.org/2000/svg}image') if e.get('x')=='806.5')
    data=img.get('{http://www.w3.org/1999/xlink}href').split(',',1)[1]
    pathlib.Path('public').mkdir(exist_ok=True)
    pathlib.Path('public/hero.png').write_bytes(base64.b64decode(data))
