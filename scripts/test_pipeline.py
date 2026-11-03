import json, re

with open('clean_ui_strings.json', 'r', encoding='utf-8') as f:
    clean_dict = json.load(f)

# Let's count how many total strings
total = sum(len(v) for v in clean_dict.values())
print(f"Total strings to test: {total}")

