#!/usr/bin/env python3
"""Tambah/kemas kini SEO + SMO pada semua halaman akar, dan jana sitemap.xml + robots.txt.
Selamat dijalankan berulang kali (blok ditanda <!--seo-->...<!--/seo-->). Jalankan dari akar repo."""
import re,glob,html,json,datetime,os
BASE='https://cw-fyp.github.io/katalog-efek-html/'
IMG=BASE+'img/og.jpg'
def og_for(p):
    n=p[:-5]
    if n.startswith('belajar'): return 'belajar','Belajar web dan pengaturcaraan, percuma'
    if n.startswith(('rujukan','fungsi')) or n in ('efek-ui','idea-projek','idea-ralat'): return 'rujukan','Rujukan fungsi, komponen UI dan idea projek'
    if n=='efek': return 'efek','224 efek dan animasi dengan demo hidup'
    if n=='kamus': return 'kamus','Kamus istilah web'
    if n in ('kamus-ralat','ralat-http'): return 'belajar','Belajar web dan pengaturcaraan, percuma'
    if n=='sumber-percuma': return 'sumber','Sumber belajar percuma'
    if n=='mula': return 'mula','Mula dari sini: laluan belajar'
    return None,None
today=datetime.date.today().isoformat()
def g(rx,s,d=''):
    m=re.search(rx,s,re.S);return html.unescape(m.group(1)).strip() if m else d
urls=[];report=[]
for p in sorted(glob.glob('*.html')):
    s=open(p,encoding='utf-8').read()
    title=g(r'<title>(.*?)</title>',s);desc=g(r'<meta name="description" content="(.*?)"',s)
    page=BASE if p=='index.html' else BASE+p
    k,alt=og_for(p);IMG_P=BASE+f'img/og/{k}.jpg' if k else IMG;ALT=alt or 'Katalog Web: belajar dan bina laman web'
    s=re.sub(r'<!--seo-->.*?<!--/seo-->\n?','',s,flags=re.S)
    if k: s=s.replace(IMG,IMG_P)
    tags=[]
    def add(cond,t):
        if not cond: tags.append(t)
    q=lambda x:html.escape(x,quote=True)
    add('rel="canonical"' in s,f'<link rel="canonical" href="{page}">')
    add('property="og:url"' in s,f'<meta property="og:url" content="{page}">')
    add('property="og:site_name"' in s,'<meta property="og:site_name" content="Katalog Web">')
    add('property="og:image"' in s,f'<meta property="og:image" content="{IMG_P}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="{q(ALT)}">')
    add('property="og:title"' in s,f'<meta property="og:title" content="{q(title)}">')
    add('property="og:description"' in s,f'<meta property="og:description" content="{q(desc)}">')
    add('name="twitter:card"' in s,'<meta name="twitter:card" content="summary_large_image">')
    add('name="twitter:title"' in s,f'<meta name="twitter:title" content="{q(title)}">')
    add('name="twitter:description"' in s,f'<meta name="twitter:description" content="{q(desc)}">')
    add('name="twitter:image"' in s,f'<meta name="twitter:image" content="{IMG_P}">')
    typ='WebSite' if p=='index.html' else ('LearningResource' if p.startswith(('belajar','mula','kamus','rujukan','sumber','makmal','idea','fungsi','ralat')) else 'WebPage')
    ld={'@context':'https://schema.org','@type':typ,'name':title,'description':desc,'url':page,'inLanguage':'ms','isAccessibleForFree':True,'publisher':{'@type':'Organization','name':'Katalog Web'}}
    if typ=='LearningResource': ld['learningResourceType']='Tutorial';ld['educationalLevel']='Beginner'
    if p!='index.html': ld['isPartOf']={'@type':'WebSite','name':'Katalog Web','url':BASE}
    tags.append('<script type="application/ld+json">'+json.dumps(ld,ensure_ascii=False)+'</script>')
    block='<!--seo-->'+''.join(tags)+'<!--/seo-->\n'
    s=s.replace('</head>',block+'</head>',1)
    open(p,'w',encoding='utf-8').write(s)
    if p!='404.html': urls.append((page,'1.0' if p=='index.html' else '0.7'))
    if len(desc)>170 or len(desc)<40: report.append((p,'description '+str(len(desc))))
    if not re.search(r'<h1',s): report.append((p,'tiada h1'))
with open('sitemap.xml','w') as f:
    f.write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+''.join(f'<url><loc>{u}</loc><lastmod>{today}</lastmod><priority>{pr}</priority></url>\n' for u,pr in urls)+'</urlset>\n')
open('robots.txt','w').write(f'User-agent: *\nAllow: /\nSitemap: {BASE}sitemap.xml\n')
print(len(urls),'halaman; isu:',report)
