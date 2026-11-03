import json, re

with open('clean_ui_strings.json', 'r', encoding='utf-8') as f:
    clean_dict = json.load(f)

czech_char_re = re.compile(r'[\u0100-\u024F]')

def has_czech(s):
    return bool(czech_char_re.search(s))

print("Total strings:", sum(len(v) for v in clean_dict.values()))

