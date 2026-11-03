import json, re

print("Building complete demo-i18n.js engine...")

# Load cleaned strings
with open('clean_ui_strings.json', 'r', encoding='utf-8') as f:
    clean_sources = json.load(f)

# Load Strojirenstvi dictionary
from build_stroj_dict import STROJ_TRANSLATIONS

print(f"Strojirenstvi loaded: {len(STROJ_TRANSLATIONS)} entries")

