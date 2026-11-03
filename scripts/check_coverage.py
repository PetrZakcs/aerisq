import json, re

with open('clean_ui_strings.json', 'r', encoding='utf-8') as f:
    clean_dict = json.load(f)

with open('public/demo/demo-i18n.js', 'r', encoding='utf-8') as f:
    js_content = f.read()

missing_by_sector = {}
total_missing = 0
total_strings = 0

for sec, strings in clean_dict.items():
    missing = []
    for s in strings:
        total_strings += 1
        # Check if s appears as a key in JS
        pattern = re.escape(json.dumps(s)[1:-1])
        if pattern not in js_content and s not in js_content:
            missing.append(s)
    missing_by_sector[sec] = missing
    total_missing += len(missing)
    print(f"{sec}: {len(strings) - len(missing)} / {len(strings)} covered ({len(missing)} missing)")

print(f"Total missing: {total_missing} / {total_strings}")

with open('missing_clean_strings.json', 'w', encoding='utf-8') as f:
    json.dump(missing_by_sector, f, ensure_ascii=False, indent=2)

