import re, json
from html.parser import HTMLParser

class SubHtmlParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.texts = set()
    def handle_data(self, data):
        t = re.sub(r'[\s\xa0]+', ' ', data).strip()
        if t and len(t) > 1 and re.search(r'[a-zA-Z\u0100-\u024F]', t):
            self.texts.add(t)
    def handle_starttag(self, tag, attrs):
        for k, v in attrs:
            if k in ('placeholder', 'title', 'aria-label') and v:
                t = re.sub(r'[\s\xa0]+', ' ', v).strip()
                if t and len(t) > 1 and re.search(r'[a-zA-Z\u0100-\u024F]', t):
                    self.texts.add(t)

results = {}

for fname in ['strojirenstvi.html', 'ecommerce.html', 'resort.html', 'developer.html']:
    with open('public/demo/' + fname, 'r', encoding='utf-8') as f:
        src = f.read()

    p = SubHtmlParser()
    p.feed(src) # parses static html

    # find template strings `...`
    templates = re.findall(r'`([\s\S]*?)`', src)
    for m in templates:
        cleaned = re.sub(r'\$\{[\s\S]*?\}', ' ', m)
        try:
            p.feed(cleaned)
        except Exception:
            pass

    # also find quoted string literals in JS
    str_literals = re.findall(r"(?:'|\")([^'\"]*[\u0100-\u024F][^'\"]*)(?:'|\")", src)
    for s in str_literals:
        s_clean = re.sub(r'[\s\xa0]+', ' ', s).strip()
        if len(s_clean) > 1 and not s_clean.startswith('<') and not s_clean.endswith('>'):
            p.texts.add(s_clean)

    # Filter texts with Czech diacritics
    czech_texts = set()
    for t in p.texts:
        if re.search(r'[\u0100-\u024F]', t):
            czech_texts.add(t)

    results[fname] = sorted(list(czech_texts))
    print(f"{fname}: {len(results[fname])} unique Czech strings found")

with open('all_demo_czech_strings.json', 'w', encoding='utf-8') as f:
    json.dump(results, f, ensure_ascii=False, indent=2)

print("Saved to all_demo_czech_strings.json")

