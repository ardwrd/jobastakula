from html.parser import HTMLParser
from pathlib import Path
import base64, hashlib
class HeroParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.source = None
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == 'img' and 'hero-person' in a.get('class', '').split():
            self.source = a.get('src')
p = HeroParser()
p.feed(Path('out/index.html').read_text())
assert p.source and p.source.startswith('data:image/png;base64,'), 'Homepage hero image is not embedded'
actual = base64.b64decode(p.source.split(',',1)[1], validate=True)
original = Path('public/hero.png').read_bytes()
assert actual == original, 'Embedded hero differs from approved PNG'
assert actual.startswith(b'\x89PNG\r\n\x1a\n')
print('Verified embedded hero:', len(actual), 'bytes; SHA256:', hashlib.sha256(actual).hexdigest())
