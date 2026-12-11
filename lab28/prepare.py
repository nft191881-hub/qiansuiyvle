from pathlib import Path as P
import re,json,shutil,hashlib

CURRENCY_CODE = 'CNY'
CURRENCY_SYMBOL = '¥'

D=P('public');S=P('source');C=S/'src/controllers'
def data(x):
 x=re.sub(r'([,{]\s*)([a-zA-Z0-9_]+)\s*:',r'\1"\2":',x)
 return json.loads(re.sub(r',\s*([}\]])',r'\1',x))
session=(C/'sessioncontroller.ts').read_text()
games=dict(re.findall('gi === "(\\d+)"\\) {\\s+gamename = "([^"]+)"',session));games['67']='shaolin-soccer'
seed={g:json.loads(j)['dt'] for g,j in re.findall("VALUES \\('([^']+)', '(.*)'\\)",(S/'seed2.sql').read_text()+(S/'seed3.sql').read_text())}
# These clients also ship a complete stationary reel layout in their response examples.
for game in ('cash-mania', 'shaolin-soccer'):
 example=next((S/'src/jsons'/game).glob('notcash*.ts')).read_text()
 fields=re.search(r'\bsi:\s*(\{.*?\n\s*\}),\s*\n', example, re.S)[1]
 fields=re.sub(r':\s*(saldo|cs|ml)\s*,', lambda m: ': '+{'saldo':'10000','cs':'0.02','ml':'1'}[m[1]]+',', fields)
 seed[game]={'si':data(fields)}
titles=dict(re.findall(r'"(\d+)": "([^"]+)"',session))
names='虎虎生财 牛牛生财 龙年大吉 兔年福运 鼠鼠生财 比基尼天堂 丛林宝藏 双喜临门 象财神 龙虎争霸 蝶恋花 幸运三叶草 小鸡快跑 发财树 超级射手 忍者狸猫 伊瓜苏之翼 金猪报财 现金狂热 狂野匪徒 僵尸危机 王者宝藏 阿兹特克宝藏 泰国水市 冰火双娇 阿波罗赏金 赏金女王 三只小猪 少林足球'.split()
r=(S/'src/routes.ts').read_text()
portrait_covers=json.loads(P("portrait-covers.json").read_text())
catalog=[]
for (i,g),zh in zip(games.items(),names):
 p=D/i
 if not p.exists():continue
 k={'bikine-paradise':'bikini-paradise','butterfly-blossom':'btrfly-blossom'}.get(g,g)
 imgs=sorted(p.rglob('*.jpg'),key=lambda f:f.stat().st_size,reverse=True)
 portrait=p/portrait_covers[i]
 covers=[portrait] if portrait.is_file() else sorted(p.glob('*.jpg'))
 audio=sorted(p.rglob('*.mp3'),key=lambda f:f.stat().st_size,reverse=True)
 def urls(a):return ['/'+str(x.relative_to(D)) for x in a]
 catalog.append(dict(id=i,n=zh,en=titles.get(i,g.replace('-',' ').title()),cover=urls(covers or imgs)[0],images=urls(list(dict.fromkeys(covers+imgs))),audio=urls(audio),mode=k in seed))
 if k not in seed:continue
 ctl=re.search('/'+g+'/v2/GameInfo/Get", (\\w+)\\.',r)[1]
 f=C/(re.search('import '+ctl+' from "./controllers/([^"]+)"',r)[1]+'.ts')
 t=f.read_text().split('res.send({',1)[1].split('})',1)[0]
 try:info=data('{'+(re.sub(r"//[^\n]*","",t)+"}").replace('user[0].saldo','10000').replace('jsonformatado.dt.si','null').replace('jsonformatado.dt','null'))['dt']
 except Exception as e:print(g,e,t[:120]);info=dict(cs=[0.1],ml=[1],mxl=10,cc=CURRENCY_CODE,bl=10000)
 info['cc']=CURRENCY_CODE
 info['ls']=seed[k];si=info['ls']['si'];si.update(bl=10000,blb=10000,blab=10000)
 if i == '101':
  # The Apollo client displays one ways count per reel and their product.
  rows = len(si['rl']) // 6
  si.update(nowpr=[rows] * 6, now=rows ** 6)
 samples=[]
 for file in (S/'src/jsons'/k).glob('*perda*.ts'):
  for m in re.finditer(r'\b(?:orl|rl)"?\s*:\s*(\[[0-9,\s]+\])',file.read_text()):
   a=data(m[1])
   if len(a)==len(si.get('rl') or []) and a not in samples:samples.append(a)
   if len(samples)>=15:break
 (p/'fixture.js').write_text('window.demoData='+json.dumps([g,info,samples])+';')
 html=(S/'dist/public'/i/'index.html').read_text()
 html=re.sub(r'<script src="https://cdn.socket.io.*?</script>\s*<script>.*?</script>','',html,flags=re.S)
 html=html.replace('<head>',"""<head><meta http-equiv="Content-Security-Policy" content="default-src 'self' data: blob: 'unsafe-inline' 'unsafe-eval';connect-src 'self' data: blob:;object-src 'none';form-action 'none'"><script src="/%s/fixture.js"></script><script src="/demo.js"></script>"""%i)
 fixture_revision=hashlib.sha256((p/'fixture.js').read_bytes()).hexdigest()[:12]
 html=html.replace(f'/{i}/fixture.js"', f'/{i}/fixture.js?v={fixture_revision}"')
 demo_revision=hashlib.sha256((D/'demo.js').read_bytes()).hexdigest()[:12]
 (p/'index.html').write_text(html.replace('<script src="/demo.js">', f'<script src="/demo.js?v={demo_revision}">'))
 print(i,g,len(samples),si.get('nst'))
(D/'catalog.js').write_text('window.games='+json.dumps(catalog,ensure_ascii=False))
assert len(catalog)==28
raw=session.split('res.send({')[3].split('})')[0]
raw=raw.replace('user[0].atk','"demo"').replace('gid: gi','gid: 0').replace('`game-api/${gamename}/`','""')
session_info=data('{'+raw+'}')['dt']
session_info.update(cc=CURRENCY_CODE, cs=CURRENCY_SYMBOL)
session_asset=D/'session.js'
session_asset.write_text('window.sessionData='+json.dumps(session_info)+';')
session_revision=hashlib.sha256(session_asset.read_bytes()).hexdigest()[:12]
for f in D.glob('*/fixture.js'):
 h=f.parent/'index.html'
 h.write_text(h.read_text().replace('<script src="/demo.js?', f'<script src="/session.js?v={session_revision}"></script><script src="/demo.js?'))

# Mobile browsers retain static resources across deployments.
for page in ['index.html', 'classic.html']:
 path = D / page
 markup = path.read_text()
 for resource in ('catalog.js', 'theme/lobby.js', 'theme/lobby.css'):
  if f'"/{resource}"' in markup:
   revision = hashlib.sha256((D / resource).read_bytes()).hexdigest()[:12]
   markup = markup.replace(f'"/{resource}"', f'"/{resource}?v={revision}"')
 path.write_text(markup)
