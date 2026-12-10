"""Embed the portable lane catalog in the self-contained Desktop plugin."""
import argparse
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
START = '// BEGIN GENERATED LANES — python scripts/sync_desktop_lanes.py\n'
END = '\n// END GENERATED LANES'

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--check', action='store_true', help='Fail if the generated block is out of date.')
args = parser.parse_args()
rows = json.loads((ROOT / 'assets' / 'style-lanes.json').read_text(encoding='utf-8'))
public = [{key: row[key] for key in ('id', 'name', 'finish', 'variantOf', 'direction') if key in row} for row in rows]
path = ROOT / 'desktop' / 'plugin.js'
original = path.read_text(encoding='utf-8')
if original.count(START) != 1 or original.count(END) != 1:
    parser.error('Missing or duplicate lane markers')
head, rest = original.split(START)
_, tail = rest.split(END)
replacement = f'{head}{START}export const lanes = {json.dumps(public, ensure_ascii=False, indent=2)};{END}{tail}'
if args.check:
    if replacement != original:
        parser.error('Lane block is stale; rerun without --check')
elif replacement != original:
    path.write_text(replacement, encoding='utf-8', newline='\n')
