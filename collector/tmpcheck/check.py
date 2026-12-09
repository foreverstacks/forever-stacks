# Temporary: compare this run's price files with the Dec 8 23:22 UTC snapshot the site preview used.
import json, glob, os, statistics as st, sys
out = sys.argv[1]; here = os.path.dirname(os.path.abspath(__file__))
for f in sorted(glob.glob(os.path.join(here, '*-*-us.json'))):
    r = json.load(open(f)); k = r['key']; n = json.load(open(os.path.join(out, 'fl', k + '.json')))
    a = {x[0]: x for x in r['rows']}; b = {x[0]: x for x in n['rows']}; common = set(a) & set(b)
    rat = [b[i][1] / a[i][1] for i in common if a[i][1]]; sr = [b[i][3] / a[i][3] for i in common if a[i][3]]
    print(k, 'rows old/new', len(a), len(b), 'common', len(common), 'price ratio median %.2f' % st.median(rat),
          'within 20%%: %.0f%%' % (100 * sum(1 for x in rat if .8 < x < 1.25) / len(rat)), 'S ratio %.2f' % st.median(sr), 'names', len(n['names']))
    cc = set(r['c']) & set(n['c']); print('   consumables', len(cc), 'median price ratio %.2f' % st.median(n['c'][i][0] / r['c'][i][0] for i in cc))
    for i in list(cc)[:4]: print('   ', i, r['c'][i], n['c'][i])
for i in sorted(common)[:5]: print('  row', a[i], b[i], n['names'].get(str(i)))
d = json.load(open(os.path.join(out, 'data.json'))); print(json.dumps(list(d['items'].items())[:2])[:1200])
print(open(os.path.join(out, 'status.json')).read()[:600])
for k in ('normal-alliance-us', 'rp-horde-eu'):
    p = json.load(open(os.path.join(out, 'pa', k + '.json'))); f = json.load(open(os.path.join(out, 'fl', k + '.json')))
    print(k, 'pa p', len(p['p']), 'r', len(p['r']), 'fl c', len(f['c']), 'hist', len(f['hist']), 'size', os.path.getsize(os.path.join(out, 'fl', k + '.json')))
fpj = json.load(open(os.path.join(out, 'fp.json'))); print('fp items', {k: len(v) for k, v in list(fpj['h'].items())[:3]})
old = json.load(open(os.path.join(os.path.dirname(here), '..', 'app', 'pa', 'normal-alliance-us.json')))
new = json.load(open(os.path.join(out, 'pa', 'normal-alliance-us.json'))); cm = set(old['p']) & set(new['p'])
print('pa vs Dec 6 file: common', len(cm), 'median price ratio %.2f' % st.median(new['p'][i][0] / old['p'][i][0] for i in cm if old['p'][i][0]))
