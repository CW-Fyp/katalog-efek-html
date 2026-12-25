import sys,hashlib,urllib.request,difflib,time
sys.path.insert(0,'tools'); import indexnow as N
baru=open('sitemap.xml').read(); print('repo',len(baru),hashlib.sha256(baru.encode()).hexdigest()[:12],flush=True)
print('ip',urllib.request.urlopen('https://api.ipify.org',timeout=20).read().decode().rsplit('.',2)[0]+'.x.x',flush=True)
def lama(n):
    r=urllib.request.urlopen(urllib.request.Request(N.BASE+'sitemap.xml',headers=N.UA),timeout=20);return r.status,r.read().decode()
for i in range(4):
  for nama,f in (('tanpa v',lama),('dengan v',N.ambil)):
    st,isi=f(int(time.time())); print(i,nama,st,len(isi),isi==baru,repr(isi[:300]) if isi!=baru else '',flush=True)
    if isi!=baru: print([x for x in difflib.unified_diff(baru.split('\n'),isi.split('\n'),lineterm='',n=0)][:8],flush=True)
  time.sleep(15)
