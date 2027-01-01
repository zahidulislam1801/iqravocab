#!/usr/bin/env python3
"""Builds words.db for the native app and checks it against the web data.
Usage: python3 tools/build_words_db.py [words.db]    (needs node)"""
import json, os, sqlite3, subprocess, sys

here = os.path.dirname(os.path.abspath(__file__))
out = sys.argv[1] if len(sys.argv) > 1 else 'words.db'
data = json.loads(subprocess.check_output(['node', os.path.join(here, 'dump_data.js')]))

def word_list(text):
    try:
        d = json.loads(text)
    except ValueError:
        return []
    items = d.get('words') if isinstance(d, dict) else None
    return [x for x in items if isinstance(x, dict) and x.get('w')] if isinstance(items, list) else []

if os.path.exists(out):
    os.remove(out)
db = sqlite3.connect(out)
db.executescript('''
create table source(name text primary key, body text not null);
create table word(id integer primary key, source text not null, pos integer not null,
  w text not null, pron text, type text, meaning text, bn text, raw text not null);
create index word_w on word(w collate nocase);
create virtual table word_fts using fts5(w, meaning, bn, content='word', content_rowid='id',
  tokenize="unicode61 categories 'L* N* M*'");
''')
for name, text in data.items():
    db.execute('insert into source values(?,?)', (name, text))
    for n, x in enumerate(word_list(text)):
        db.execute('insert into word(source,pos,w,pron,type,meaning,bn,raw) values(?,?,?,?,?,?,?,?)',
                   (name, n, str(x['w']), x.get('p'), x.get('t'), x.get('d'), x.get('b'),
                    json.dumps(x, ensure_ascii=False)))
db.execute("insert into word_fts(word_fts) values('rebuild')")

db.executescript("""
create table question(id integer primary key, source text not null, grp text not null, pos integer not null,
  q text not null, options text, answer text, explanation text, ref text, raw text not null);
create table dict(word text not null, kind text not null, meaning text, bn text, raw text not null,
  primary key(word, kind));
create index dict_word on dict(word collate nocase);
""")

def question_groups():
    for name in ('rex-data', 'rex-data2', 'rex-data3'):
        for grp, rows in json.loads(data[name]).items():
            yield name, grp, rows
    yield 'qb-bank-data', '', json.loads(data['qb-bank-data'])

def text(v):
    return None if v is None else v if isinstance(v, str) else json.dumps(v, ensure_ascii=False)

# answers are kept exactly as the web data has them (k in rex-*, a in qb-bank-data)
for name, grp, rows in question_groups():
    for n, x in enumerate(rows):
        db.execute('insert into question(source,grp,pos,q,options,answer,explanation,ref,raw) values(?,?,?,?,?,?,?,?,?)',
                   (name, grp, n, text(x.get('s') if name.startswith('rex') else x.get('q')), text(x.get('o')),
                    text(x.get('k', x.get('a'))), text(x.get('e')), text(x.get('r') or x.get('ex')), text(x)))

def more_questions():
    """The other question sets, as (source, group, rows, (q, options, answer, explanation, ref))."""
    J = lambda name: json.loads(data[name])
    yield 'sc501-data', '', J('sc501-data')['q'], lambda x: (x['q'], x['o'], x['a'], x.get('de'), None)
    for name in ('sc5-data', 'gsc5-data', 'gre-data'):
        for t in J(name)['t']:
            yield name, str(t['n']), t['q'], lambda x: (x['s'], x['o'], x['k'], x.get('e'), None)
    for sub, sets in J('misc-priority')['sets'].items():
        for i, s in enumerate(sets):
            yield 'misc-priority', f"{sub}/{i} {s['name']}", s['qs'], lambda x: (x['st'], x['o'], x['a'], x.get('b') or x.get('s'), x.get('s'))
    yield 'mw-data', 'mcq', J('mw-data')['q']['mcq'], lambda x: (x['q'], x['o'], x['a'], None, x.get('w'))
    yield 'd/wbp-data.json', '', J('d/wbp-data.json')['q'], lambda x: (x['q'], x['o'], x['a'], x.get('e'), x.get('t'))
    # Miscellaneous and Previous-year folders: the options are written inside the question text, exactly as in the web data
    for name in ('d/misc-data.json', 'd/pvw-data.json'):
        for i, s in enumerate(J(name)):
            for j, f in enumerate(s['folders']):
                if f['kind'] == 'q':
                    yield name, f"{i}/{j} {s['title']} · {f['name']}", f['items'], lambda x: (x['h'], None, x['a'], x.get('b') or x.get('s'), x.get('s'))
    # Barron's weekly exercises
    for key, w in J('d/bssdata.json').items():
        yield 'd/bssdata.json', key, w['q'], lambda x: (
            x['s'] if 's' in x else f"{x['pre']} ______ {x['post']}", x.get('o'), x['a'], None, x.get('t'))
    for key, w in J('d/bwsdata.json').items():
        yield 'd/bwsdata.json', key, [w], lambda x: (x['x'].replace('\0', ' ______ '), x['d'], x['a'], x.get('in'), x.get('t'))
    for w in J('bdata'):
        for i, day in enumerate(w['days']):
            assert len(day['s']) == len(day['sa']), 'bdata: sentences and answers differ'
            rows = [{'s': s, 'a': a} for s, a in zip(day['s'], day['sa'])]
            yield 'bdata', f"week {w['n']} day {i + 1}", rows, lambda x, day=day: (x['s'], day['words'], x['a']['a'], None, day['t'])
        rv = w['rv']
        assert len(rv['items']) == len(rv['ans']), 'bdata: review items and answers differ'
        rows = [{'item': s, 'a': a} for s, a in zip(rv['items'], rv['ans'])]
        yield 'bdata', f"week {w['n']} review", rows, lambda x, rv=rv: (x['item'], rv['dx'], x['a'], None, None)

extra = [(name, grp, rows, get) for name, grp, rows, get in more_questions()]
for name, grp, rows, get in extra:
    for n, x in enumerate(rows):
        q, o, a, e, r = get(x)
        db.execute('insert into question(source,grp,pos,q,options,answer,explanation,ref,raw) values(?,?,?,?,?,?,?,?,?)',
                   (name, grp, n, text(q), text(o), text(a), text(e), text(r), text(x)))
dic = json.loads(data['iq-dict-data'])
for kind, key in (('entry', 'w'), ('lex', 'lex')):
    for word, x in dic[key].items():
        o = x if isinstance(x, dict) else {}
        db.execute('insert into dict values(?,?,?,?,?)', (word, kind, text(o.get('d')), text(o.get('b')),
                   json.dumps(x, ensure_ascii=False)))
db.commit()

for name, grp, rows in question_groups():
    got = [json.loads(r[0]) for r in db.execute('select raw from question where source=? and grp=? order by pos', (name, grp))]
    assert got == rows, 'questions differ in ' + name + ' ' + grp
for name, grp, rows, get in extra:
    got = [json.loads(r[0]) for r in db.execute('select raw from question where source=? and grp=? order by pos', (name, grp))]
    assert got == rows, 'questions differ in ' + name + ' ' + grp
total_q = sum(len(r) for _, _, r in question_groups()) + sum(len(r) for _, _, r, _ in extra)
assert db.execute('select count(*) from question').fetchone()[0] == total_q, 'question count differs'
for kind, key in (('entry', 'w'), ('lex', 'lex')):
    got = {w: json.loads(r) for w, r in db.execute('select word, raw from dict where kind=?', (kind,))}
    assert got == dic[key], 'dictionary differs: ' + kind
for row in db.execute('select source, count(*) from question group by source order by source'):
    print('questions', row)
print('questions total', total_q)
for row in db.execute('select kind, count(*) from dict group by kind'):
    print('dictionary', row)
no_answer = db.execute('select count(*) from question where answer is null').fetchone()[0]
print('questions without an answer in the data:', no_answer)

# checks: nothing lost, nothing changed
assert dict(db.execute('select name, body from source')) == data, 'a data block differs'
for name, text in data.items():
    got = [json.loads(r[0]) for r in db.execute('select raw from word where source=? order by pos', (name,))]
    assert got == word_list(text), 'words differ in ' + name
total = db.execute('select count(*) from word').fetchone()[0]
# every Word Smart / book list the app shows must be present
for name, least in (('data', 833), ('data2', 846)):
    n = db.execute('select count(*) from word where source=?', (name,)).fetchone()[0]
    assert n == least, f'{name}: expected {least} words, found {n}'
for name, n in db.execute('select source, count(*) from word group by source order by source'):
    print(f'{name:14} {n}')
print('blocks', len(data), '| word rows', total, '| distinct',
      db.execute('select count(distinct lower(w)) from word').fetchone()[0])
print('search check:', db.execute("select w from word_fts where word_fts match 'abun*' limit 3").fetchall())
print('WORDS.DB PASSED')
