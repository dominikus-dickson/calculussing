# jalanin tiap ada file yang berubah. Nomor versi naik sendiri, HP cuma ngunduh file yang berubah
import glob,hashlib,json,os,re,datetime
H=lambda f:hashlib.sha1(open(f,'rb').read()).hexdigest()[:10]
ambil=lambda:{f:H(f) for f in sorted(glob.glob('**/*',recursive=True)) if os.path.isfile(f) and f.split('.')[-1] in('html','css','js','woff2','png','webmanifest') and f not in('sw.js','js/versi.js')}
F=ambil();isi=hashlib.sha1(json.dumps(F).encode()).hexdigest()[:10]
try:J=json.load(open('versi.json'))
except FileNotFoundError:J={'n':5,'isi':''}
if J['isi']!=isi:
    t=datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=7)))
    J={'n':J['n']+1,'isi':isi,'tgl':f"{t.day} {'Jan Feb Mar Apr Mei Jun Jul Agu Sep Okt Nov Des'.split()[t.month-1]}, {t:%H.%M}"}
    json.dump(J,open('versi.json','w'))
open('js/versi.js','w').write(f"const VERSI={{n:'1.{J['n']}',tgl:'{J['tgl']}'}};\n")
F['js/versi.js']=H('js/versi.js');F['./']=F['index.html']
open('sw.js','w').write("const V='calculussing-1."+str(J['n'])+"-"+isi+"',F="+json.dumps(F)+""";
// ambil yang belum berubah dari simpanan lama, sisanya baru diunduh
async function pasang(){const c=await caches.open(V),L=[];for(const n of await caches.keys())if(n!==V&&n.startsWith('calculussing-')){const q=await caches.open(n),d=await q.match('daftar');L.push([q,d?await d.json():null]);}
  const beda=[];for(const f of Object.keys(F)){if(await c.match(f))continue;let ada=0;for(const [q,d] of L){if(d?d[f]!==F[f]:!/^(mm|pustaka)\\//.test(f))continue;const r=await q.match(f);if(r){await c.put(f,r);ada=1;break;}}if(!ada)beda.push(f);}
  for(let i=0;i<beda.length;i+=6)await Promise.all(beda.slice(i,i+6).map(async f=>{const r=await fetch(new Request(f,{cache:'reload'}));if(!r.ok)throw Error(f);await c.put(f,r);}));
  await c.put('daftar',new Response(JSON.stringify(F)));await self.skipWaiting();}
self.addEventListener('install',e=>e.waitUntil(pasang()));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('calculussing-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||e.request.url.includes('versi.json'))return;e.respondWith(caches.open(V).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)));});
""")
print('versi 1.%d'%J['n'],J['tgl'])
