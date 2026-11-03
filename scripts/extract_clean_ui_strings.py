import re, json

def clean_text(s):
    if not s:
        return ''
    s = re.sub(r'[\s\xa0]+', ' ', s).strip()
    return s

def extract_from_html(html_path):
    with open(html_path, 'r', encoding='utf-8') as f:
        src = f.read()

    found = set()

    # 1. HTML text nodes (between > and <)
    for m in re.finditer(r'>([^<]+)<', src):
        t = clean_text(m.group(1))
        # Exclude JS code snippets, CSS, or single punctuation
        if t and len(t) > 1 and re.search(r'[a-zA-Z\u0100-\u024F]', t):
            if not re.search(r'[{};()=><\[\]]', t):
                found.add(t)

    # 2. Attributes (placeholder, title, aria-label, alt)
    for m in re.finditer(r'(?:placeholder|title|aria-label|alt)=["\']([^"\']+)["\']', src):
        t = clean_text(m.group(1))
        if t and len(t) > 1 and re.search(r'[a-zA-Z\u0100-\u024F]', t):
            if not re.search(r'[{};()=><\[\]]', t):
                found.add(t)

    # 3. String literals in JS that look like UI text (contain Czech diacritics)
    for m in re.finditer(r'(?:\'|")([^\'"\n\r]*[\u0100-\u024F][^\'"\n\r]*)(?:\'|")', src):
        t = clean_text(m.group(1))
        if t and len(t) > 1 and not t.startswith('<') and not t.endswith('>') and not re.search(r'[{};=><]', t):
            found.add(t)

    # 4. Template literals HTML text (split template literals by < and >)
    for tmpl in re.finditer(r'`([\s\S]*?)`', src):
        body = tmpl.group(1)
        # remove ${...}
        body_no_vars = re.sub(r'\$\{[\s\S]*?\}', ' ', body)
        for sub in re.finditer(r'>([^<]+)<', body_no_vars):
            t = clean_text(sub.group(1))
            if t and len(t) > 1 and re.search(r'[a-zA-Z\u0100-\u024F]', t):
                if not re.search(r'[{};()=><\[\]]', t):
                    found.add(t)

    # Filter to only strings that contain at least one Czech character or common Czech keywords
    czech_re = re.compile(r'[\u0100-\u024F]|(\b(Kč|dnes|včera|zítra|kus|kusů|stroj|směna|položka|výkres|sklad|nabídka|poptávka|zakázka|stůl|pokoj|host|byt|pozemek|výnos|nájem|akvizice|faktura|dobropis|vratka|balík|kurýr)\b)', re.IGNORECASE)
    
    clean_found = set()
    for s in found:
        if czech_re.search(s):
            clean_found.add(s)

    return sorted(list(clean_found))

files = {
    'strojirenstvi': 'public/demo/strojirenstvi.html',
    'ecommerce': 'public/demo/ecommerce.html',
    'resort': 'public/demo/resort.html',
    'developer': 'public/demo/developer.html'
}

all_clean = {}
for sec, path in files.items():
    res = extract_from_html(path)
    all_clean[sec] = res
    print(f"{sec}: {len(res)} clean UI strings extracted")

with open('clean_ui_strings.json', 'w', encoding='utf-8') as f:
    json.dump(all_clean, f, ensure_ascii=False, indent=2)

print("Saved clean_ui_strings.json")

