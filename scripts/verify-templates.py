#!/usr/bin/env python3
"""Run before every commit that touches admin.html/clients.html/portal.html — catches the two
classes of self-inflicted bug this project hit repeatedly before this script existed:
  1. A mismatched <sc-if>/<sc-for> open/close count (the DC runtime fails silently or partially on
     this, so it's easy to ship and only notice once a user hits the broken branch).
  2. A .dc.html twin (or the portal.html/clients.html duplicate pair) that's drifted from its
     source file — this project's convention is that these must always be byte-identical; a diff
     here means someone edited one copy and forgot the others.

Usage: python3 scripts/verify-templates.py
Exits non-zero (and prints what's wrong) if any check fails — safe to wire into a pre-commit hook
or just run by hand before `git commit`, same as this session has been doing manually all along.
"""
import os
import re
import subprocess
import sys

ROOT = subprocess.run(['git', 'rev-parse', '--show-toplevel'], capture_output=True, text=True, check=True).stdout.strip()

TEMPLATE_FILES = ['admin.html', 'clients.html', 'portal.html', 'index.html']
# (path, path) pairs that must be byte-identical.
SYNCED_PAIRS = [
    ('index.html', 'AerisQ.dc.html'),
    ('admin.html', 'Admin.dc.html'),
    ('clients.html', 'Clients.dc.html'),
    ('portal.html', 'Portal.dc.html'),
    ('clients.html', 'portal.html'),  # portal.html is a full duplicate of clients.html, not just a twin
]

failures = []


def check_balance(path):
    full_path = f'{ROOT}/{path}'
    if not os.path.exists(full_path):
        return
    with open(full_path, encoding='utf-8') as f:
        content = f.read()
    for tag in ('sc-if', 'sc-for'):
        opens = len(re.findall(rf'<{tag}\b', content))
        closes = len(re.findall(rf'</{tag}>', content))
        if opens != closes:
            failures.append(f'{path}: <{tag}> open={opens} close={closes} (mismatched)')
        else:
            print(f'  {path}: <{tag}> {opens}/{opens} ok')
    # Plain <div>/</div> balance -- added after a real bug (12 Sep 2026) slipped past the sc-if/
    # sc-for check above: an edit closed the wrong wrapping <div> early, leaving one orphaned
    # closing tag later in the same block. sc-if/sc-for counts stayed balanced throughout (the bug
    # was entirely inside plain markup), so this file would have shipped broken without a separate
    # check on ordinary divs. Doesn't verify correct *nesting*, just that the total count matches --
    # still catches this exact class of mistake without needing a real HTML parser.
    div_opens = len(re.findall(r'<div\b', content))
    div_closes = len(re.findall(r'</div>', content))
    if div_opens != div_closes:
        failures.append(f'{path}: <div> open={div_opens} close={div_closes} (mismatched)')
    else:
        print(f'  {path}: <div> {div_opens}/{div_opens} ok')


def check_synced(a, b):
    a_path, b_path = f'{ROOT}/{a}', f'{ROOT}/{b}'
    if not os.path.exists(a_path) or not os.path.exists(b_path):
        return
    result = subprocess.run(['diff', '-q', a_path, b_path], capture_output=True, text=True)
    if result.returncode != 0:
        failures.append(f'{a} and {b} are NOT byte-identical — run: cp {a} {b}')
    else:
        print(f'  {a} == {b} ok')


def main():
    print('Checking sc-if/sc-for balance...')
    for path in TEMPLATE_FILES:
        check_balance(path)

    print('\nChecking synced file pairs...')
    for a, b in SYNCED_PAIRS:
        check_synced(a, b)

    if failures:
        print('\nFAILED:')
        for f in failures:
            print(f'  ✗ {f}')
        sys.exit(1)
    print('\nAll template checks passed.')


if __name__ == '__main__':
    main()
