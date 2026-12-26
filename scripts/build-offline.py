"""Embed the local styles, illustrations, font and scripts in index order."""
from base64 import b64encode
from pathlib import Path
import re
from zipfile import ZipFile, ZIP_DEFLATED

root = Path(__file__).resolve().parent.parent
dist = root / 'dist'
html = (dist / 'index.html').read_text()


def inline_css(match):
    css = (dist / match[1]).read_text()
    if 'fredoka-bold.ttf' in css:
        font = b64encode((dist / 'fredoka-bold.ttf').read_bytes()).decode()
        css = css.replace('fredoka-bold.ttf', 'data:font/ttf;base64,' + font)
        css += '\n/*' + (dist / 'fredoka-license.txt').read_text() + '*/'
    return '<style>' + css + '</style>'


def inline_script(match):
    js = (dist / match[1]).read_text().replace('</script', '<\\/script')
    return '<script>' + js + '</script>'


html = re.sub(r'<link rel="stylesheet" href="([\w-]+\.css)">', inline_css, html)
html = re.sub(r'<script src="([\w-]+\.js)"></script>', inline_script, html)
(dist / 'kode-kecil-1000.html').write_text(html)
with ZipFile(root / 'kode-kecil-offline.zip', 'w', ZIP_DEFLATED) as bundle:
    for path in sorted(dist.rglob('*')):
        if path.is_file():
            bundle.write(path, path.relative_to(dist))
print('Built standalone HTML and offline ZIP.')
