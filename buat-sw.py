# jalanin tiap ada file yang berubah, biar HP tau ada versi baru
import glob,hashlib,json,os
F=sorted(f for f in glob.glob('**/*',recursive=True) if os.path.isfile(f) and f.split('.')[-1] in('html','css','js','woff2','png','webmanifest') and f!='sw.js')
v=hashlib.sha1(b''.join(open(f,'rb').read() for f in F)).hexdigest()[:10]
open('sw.js','w').write("const V='calculussing-"+v+"',F="+json.dumps(['./']+F)+""";
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('calculussing-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)));});
""")
