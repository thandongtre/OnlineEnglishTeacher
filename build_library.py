import csv,json,re,sqlite3,html
D='OnlineEnglishTeacher/';LV='A1 A2 B1 B2 C1 C2'.split()
words={}
for f in ['cefr/cefrj-vocabulary-profile-1.5.csv','cefr/octanove-vocabulary-profile-c1c2-1.0.csv']:
    for r in csv.DictReader(open(f,encoding='utf-8-sig')):
        w=r['headword'].split('/')[0].strip();l=r['CEFR'];k=w.lower()
        if k not in words or LV.index(l)<LV.index(words[k][1]):words[k]=(w,l,r['pos'])
ipa={}
for line in open('ipa/data/en_US.txt',encoding='utf-8'):
    a=line.rstrip('\n').split('\t');ipa[a[0]]=a[1].split(',')[0]
db=sqlite3.connect('EVDictionaryGUI/EVDatabase.db');av={}
for w,h in db.execute('select word,html from av'):av.setdefault((w or '').lower(),h or '')
P={'noun':('n','danh từ'),'verb':('v','động từ'),'adjective':('a','tính từ'),'adverb':('r','phó từ')}
F={'n':'noun','v':'verb','a':'adj','r':'adv'};wn={}
for p,f in F.items():
    off={}
    for line in open(f'node_modules/wordnet-db/dict/data.{f}'):
        if line[0]!=' ':off[line[:8]]=line.split('| ',1)[1].split(';')[0].strip()
    for line in open(f'node_modules/wordnet-db/dict/index.{f}'):
        if line[0]!=' ':
            x=line.split();n=int(x[2]);wn[(x[0],p)]=off[x[-n]]
clean=lambda s:re.sub(r'\s+',' ',re.sub(r'\([^()]*\)','',html.unescape(re.sub('<[^>]+>','',s)))).strip(' ,;')
out={l:[] for l in LV}
for k,(w,l,pos) in words.items():
    h=av.get(k)
    if not h:continue
    code,vn=P.get(pos,('',''))
    secs=[s for s in re.split('<h2>',h.split('<h2>thành ngữ')[0])[1:]]
    secs.sort(key=lambda s:not(vn and vn in s.split('</h2>')[0]))
    if not secs:continue
    m=[];ex=[]
    for s in secs[:1]:
        body=s.split('</h2>',1)[-1]
        ex=[[clean(a),clean(b)] for a,b in re.findall(r'<li>([^<]+):<i>(.*?)</i>',body)]
        for x in re.sub(r'<ul style.*?</ul>','',body,flags=re.S).split('<li>')[1:]:
            c=clean(x)
            if c and c not in m:m.append(c)
    if not m:continue
    out[l].append([w,pos,ipa.get(k,''),'; '.join(m[:3])[:160],wn.get((k.replace(' ','_'),code),''),[e for e in ex if e[0] and e[1]][:5]])
tw=te=0
for l in LV:
    json.dump(out[l],open(D+f'lib_{l}.json','w'),ensure_ascii=False,separators=(',',':'))
    n=sum(len(x[5]) for x in out[l]);tw+=len(out[l]);te+=n;print(l,len(out[l]),n)
print('total',tw,te)
for w in ['book','happy','decide']:print(next(x for l in LV for x in out[l] if x[0]==w)[:5])
