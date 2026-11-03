"""
Complete bilingual internationalization dictionary compiler for AerisQ live demos.
Compiles SHARED_EN, STROJ_EN, ECOM_EN, RESORT_EN, DEV_EN, and PATTERN_RULES into demo-i18n.js.
"""

import json, re

# Load cleaned strings
with open('clean_ui_strings.json', 'r', encoding='utf-8') as f:
    clean_sources = json.load(f)

print(f"Loaded clean UI strings: {sum(len(v) for v in clean_sources.values())} across {len(clean_sources)} sectors")

