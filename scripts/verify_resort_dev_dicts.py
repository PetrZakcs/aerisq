import json, re, sys

print("=== VERIFYING RESORT & DEVELOPER TRANSLATION DICTIONARIES ===")

with open('clean_ui_strings.json', 'r', encoding='utf-8') as f:
    clean_data = json.load(f)

with open('scripts/resort_dict.json', 'r', encoding='utf-8') as f:
    resort_dict = json.load(f)

with open('scripts/dev_dict.json', 'r', encoding='utf-8') as f:
    dev_dict = json.load(f)

emoji_pattern = re.compile(r'[\U00010000-\U0010ffff]', flags=re.UNICODE)

errors = []

# 1. Resort verification
clean_resort = clean_data['resort']
print(f"Resort strings in clean_ui_strings.json: {len(clean_resort)}")
print(f"Resort keys in scripts/resort_dict.json: {len(resort_dict)}")

missing_resort = [k for k in clean_resort if k not in resort_dict]
empty_resort = [k for k, v in resort_dict.items() if not isinstance(v, str) or len(v.strip()) == 0]
emojis_resort = [f"{k}: {v}" for k, v in resort_dict.items() if emoji_pattern.search(v)]

if missing_resort:
    errors.append(f"Resort has {len(missing_resort)} missing keys: {missing_resort[:5]}")
if empty_resort:
    errors.append(f"Resort has {len(empty_resort)} empty values: {empty_resort[:5]}")
if emojis_resort:
    errors.append(f"Resort has {len(emojis_resort)} emojis: {emojis_resort[:5]}")

print(f"Resort status: Missing={len(missing_resort)}, Empty={len(empty_resort)}, Emojis={len(emojis_resort)}")

# 2. Developer verification
clean_dev = clean_data['developer']
print(f"Developer strings in clean_ui_strings.json: {len(clean_dev)}")
print(f"Developer keys in scripts/dev_dict.json: {len(dev_dict)}")

missing_dev = [k for k in clean_dev if k not in dev_dict]
empty_dev = [k for k, v in dev_dict.items() if not isinstance(v, str) or len(v.strip()) == 0]
emojis_dev = [f"{k}: {v}" for k, v in dev_dict.items() if emoji_pattern.search(v)]

if missing_dev:
    errors.append(f"Developer has {len(missing_dev)} missing keys: {missing_dev[:5]}")
if empty_dev:
    errors.append(f"Developer has {len(empty_dev)} empty values: {empty_dev[:5]}")
if emojis_dev:
    errors.append(f"Developer has {len(emojis_dev)} emojis: {emojis_dev[:5]}")

print(f"Developer status: Missing={len(missing_dev)}, Empty={len(empty_dev)}, Emojis={len(emojis_dev)}")

if errors:
    print("\nVERIFICATION FAILED:")
    for err in errors:
        print("  -", err)
    sys.exit(1)
else:
    print("\nALL CHECKS PASSED: 100% COVERAGE, 0 MISSING KEYS, 0 EMPTY VALUES, 0 EMOJIS!")
    sys.exit(0)
