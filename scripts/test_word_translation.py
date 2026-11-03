import json, re

# Let's inspect the unique Czech words in resort and developer
with open('clean_ui_strings.json', 'r') as f:
    d = json.load(f)

resort_strings = d['resort']
dev_strings = d['developer']

print(f"Resort: {len(resort_strings)} strings, Dev: {len(dev_strings)} strings")

