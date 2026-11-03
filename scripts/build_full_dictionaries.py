import json, re

with open('clean_ui_strings.json', 'r', encoding='utf-8') as f:
    clean_dict = json.load(f)

print("Loaded sectors:", list(clean_dict.keys()))
for k, v in clean_dict.items():
    print(f"  {k}: {len(v)} strings")

