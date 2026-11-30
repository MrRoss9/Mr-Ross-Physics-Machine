# Remove stray <a:pPr> elements that pptxgenjs writes after the first run of a paragraph.
import re, sys, zipfile, shutil, os
PPR = re.compile(r'<a:pPr\b[^>]*/>|<a:pPr\b[^>]*>.*?</a:pPr>', re.S)
def fix_para(m):
    p = m.group(0); seen = [False]
    first_run = p.find('<a:r>')
    def rep(x):
        if first_run != -1 and x.start() > first_run: return ''
        return x.group(0)
    return PPR.sub(rep, p)
for f in sys.argv[1:]:
    tmp = f + ".tmp"; n = 0
    with zipfile.ZipFile(f) as zi, zipfile.ZipFile(tmp, "w", zipfile.ZIP_DEFLATED) as zo:
        for item in zi.infolist():
            data = zi.read(item.filename)
            if item.filename.startswith("ppt/slides/slide") and item.filename.endswith(".xml"):
                s = data.decode("utf8"); s2 = re.sub(r'<a:p>.*?</a:p>', fix_para, s, flags=re.S).replace('baseline="-40000"', 'baseline="-25000"')
                n += s != s2; data = s2.encode("utf8")
            zo.writestr(item, data)
    shutil.move(tmp, f); print(f, "slides fixed:", n)
