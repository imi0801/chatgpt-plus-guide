"""Verify generated output at the actual GitHub project URL, without dependencies."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlsplit, unquote, parse_qsl
import json
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1] / 'docs'
import subprocess
BASE = subprocess.check_output(['node','-e',"import('./content/site.mjs').then(m=>process.stdout.write(m.site.baseUrl+'/'))"],cwd=Path(__file__).resolve().parents[1]).decode()
PREFIX = urlsplit(BASE).path
class Page(HTMLParser):
    def __init__(self, text):
        super().__init__(convert_charrefs=True)
        self.links=[]; self.assets=[]; self.canon=[]; self.ids=set(); self.h1=0
        self.robots=''; self.title=''; self.description=''; self.ctas=[]; self.merchants=[]; self.schemas=[]; self.refresh=''
        self.capture=None; self.buffer=''
        self.feed(text)
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if 'id' in a:
            assert a['id'] not in self.ids, f"Duplicate id: {a['id']}"
            self.ids.add(a['id'])
        if tag=='h1': self.h1+=1
        if tag=='title': self.capture='title'; self.buffer=''
        if tag=='script' and a.get('type')=='application/ld+json': self.capture='json'; self.buffer=''
        if tag=='meta' and a.get('name')=='robots': self.robots=a['content']
        if tag=='meta' and (a.get('http-equiv') or '').lower()=='refresh': self.refresh=a.get('content','')
        if tag=='meta' and a.get('name')=='description': self.description=a['content']
        if tag=='link' and a.get('rel')=='canonical': self.canon.append(a['href'])
        if tag=='link' and a.get('rel')=='stylesheet': self.assets.append(a['href'])
        if tag=='script' and a.get('src'): self.assets.append(a['src'])
        if tag=='a' and a.get('href'): self.links.append(a['href'])
        if tag=='a' and urlsplit(a.get('href','')).hostname=='okai66.com': self.merchants.append(a)
        if tag=='a' and 'data-cta' in a: self.ctas.append(a)
    def handle_data(self,data):
        if self.capture: self.buffer+=data
    def handle_endtag(self,tag):
        if tag=='title' and self.capture=='title': self.title=self.buffer; self.capture=None
        if tag=='script' and self.capture=='json': self.schemas.append(json.loads(self.buffer)); self.capture=None

pages={}
# B and A have different click contracts and need separate static cache keys.
assert (ROOT/'assets/main.js').read_bytes()==(ROOT.parent/'src/main-legacy.js').read_bytes()
assert (ROOT/'assets/main-v2.js').read_bytes()==(ROOT.parent/'src/main.js').read_bytes()
for file in ROOT.rglob('*.html'):
    relative=file.relative_to(ROOT).as_posix()
    url=BASE+relative.removesuffix('index.html')
    text=file.read_text()
    assert '__CTA__' not in text, relative
    p=Page(text); pages[url]=p
    assert p.h1==1 and p.title and p.description, relative
    if not p.refresh and 'noindex' not in p.robots:
        assert len(p.description)<=160, ('description too long', relative, len(p.description))
        assert len(p.title)<=60, ('title too long', relative, len(p.title))
    assert len(p.canon)==(0 if relative=='404.html' else 1), relative
    if p.refresh:
        # Merged page: meta refresh + canonical must both point at the surviving URL.
        assert 'noindex' in p.robots, ('redirect must be noindex', relative)
        target=p.refresh.split('url=',1)[1].strip()
        assert p.canon and p.canon[0]==target, ('redirect canonical must match target', relative, p.canon, target)
        assert target in pages or target.startswith(BASE), (relative, target)
        continue
    if p.canon: assert p.canon[0]==url, (url,p.canon)
    site_scripts=[urlsplit(urljoin(url,asset)).path for asset in p.assets if urlsplit(urljoin(url,asset)).path.startswith(PREFIX+'assets/') and urlsplit(asset).path.endswith('.js')]
    assert site_scripts==[PREFIX+'assets/main-v2.js'],(relative,'unexpected local scripts',site_scripts)
    if relative=='404.html': assert 'noindex' in p.robots
    entries=set()
    for a in p.merchants:
        u=urlsplit(a['href'])
        pairs=parse_qsl(u.query,keep_blank_values=True)
        q=dict(pairs)
        assert u.scheme=='https' and u.netloc=='okai66.com' and not u.fragment, relative
        assert len(pairs)==4 and set(q)=={'utm_source','utm_medium','utm_campaign','utm_content'}, relative
        assert q['utm_source']=='imi0801-plus-guide' and q['utm_medium']=='pages', relative
        assert a['data-to']==u.path and a['data-campaign']==q['utm_campaign'], relative
        assert a['data-position'] and a['data-intent'], relative
        assert a['data-entry']==q['utm_content'] and a['data-entry'] not in entries, relative
        entries.add(a['data-entry'])
    if relative=='chatgpt-plus-billing-address/index.html':
        assert [(a['data-cta'],a['data-to'],a['data-intent']) for a in p.ctas]==[
            ('article_top_recharge','/','open'),('article_mid','/plus-price','price'),
            ('article_end_recharge','/','open')]
        assert all(a['data-campaign']=='chatgpt-plus-billing-address' and
                   a['data-entry']==a['data-cta'] for a in p.ctas)
    for cta in p.ctas:
        u=urlsplit(cta['href'])
        expected_host='okai66.com'
        assert u.netloc==expected_host
        q=dict(parse_qsl(u.query))
        assert u.path in ('/','/plus-price'), (relative,cta)
        # 购买入口只允许带本站的来源参数，不带别的查询串
        assert set(q)<={'utm_source','utm_medium','utm_campaign','utm_content'} and q.get('utm_source')=='imi0801-plus-guide' and q.get('utm_medium')=='pages', (relative,cta)
        assert 'sponsored' in cta.get('rel','')
    for schema in p.schemas:
        graph=schema.get('@graph',[schema])
        for node in graph:
            if node.get('@type')=='Article':
                assert node['mainEntityOfPage']==url and node['dateModified']>=node['datePublished'], relative
            if node.get('@type')=='BreadcrumbList':
                assert node['itemListElement'][-1]['item']==url, ('breadcrumb tail', relative)

for url,p in pages.items():
    if p.refresh: continue
    for href in p.links+p.assets:
        target=urlsplit(urljoin(url,href))
        if target.netloc!=urlsplit(BASE).netloc: continue
        if href.startswith('http') and not target.path.startswith(PREFIX): continue  # sibling sites on the same host
        assert target.path.startswith(PREFIX), (url,href,'outside project')
        file=ROOT/unquote(target.path[len(PREFIX):])
        if target.path.endswith('/'): file=file/'index.html'
        assert file.is_file(), (url,href,'missing target')
        if target.fragment:
            target_url=target._replace(fragment='',query='').geturl()
            if target_url in pages: assert unquote(target.fragment) in pages[target_url].ids, (url,href,'missing anchor')

ns={'s':'http://www.sitemaps.org/schemas/sitemap/0.9'}
sitemap=ET.parse(ROOT/'sitemap.xml')
urls=[item.text for item in sitemap.findall('.//s:loc',ns)]
assert len(urls)==len(set(urls))
assert set(urls)=={url for url,p in pages.items() if 'noindex' not in p.robots}
titles=[p.title for p in pages.values()]
assert len(set(titles))==len(titles), 'Duplicate titles'
redirect_targets={p.refresh.split('url=',1)[1].strip() for p in pages.values() if p.refresh}
assert all(t in pages for t in redirect_targets), ('redirect target missing', redirect_targets-set(pages))
for route in ['archives/','tags/','sitemap/']:
    assert 'noindex' in pages[BASE+route].robots
print(f'PASS: {len(pages)} HTML pages; {sum(1 for p in pages.values() if p.refresh)} merged redirects; {len(urls)} canonical sitemap URLs; links, fragments, metadata, schemas, CTA destinations.')
