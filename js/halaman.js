// Halaman topik. Gambar di atas ikut berubah sesuai bagian yang lagi dibaca
const JENIS={G:'Gambaran',T:'Teori',H:'Hitungan',P:'Perdalam',K:'Kepake',R:'Rangkum'},MASUK={G:'Lihat gambaran',T:'Masuk teori',H:'Masuk hitungan',P:'Perdalam',K:'Kepake di mana',R:'Rangkum'};
const PANAH='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 5-7 7 7 7"/></svg>';
function halamanTopik(t){const P=t.p.map(p=>p);P.push({k:'R',h:'Yang harus nempel.',v:t.p[t.rv||0].v,rs:t.rs,r:t.r,q:t.q,x:t.x});return P;}
const TX=tx;
function isiBalok(b){const tx=s=>TX(Atur.teks(s));const L=(rows)=>rows.map(([f,a,s],i)=>`<li class="lk"${s?` data-s="${i}"`:''}><div class="rm">${rumus(f,1)}</div>${a?`<p>${tx(a)}</p>`:''}</li>`).join('');
  switch(b.b){
    case'T':return `<p class="tk">${tx(b.t)}</p>`;
    case'H':return `<h2 class="sub">${tx(b.t)}</h2>`;
    case'V':return `<button class="r"><span class="v${polos(b.v).length>5?' pj':''}">${tx(b.v)}</span><span>${tx(b.t)}</span></button>`;
    case'F':return `<div class="kf"><div class="rm">${rumus(b.f,1)}</div>${b.t?`<p>${tx(b.t)}</p>`:''}</div>`;
    case'D':return `<div class="df"><small>Di slide</small><p class="en">${tx(b.en)}</p>${b.t?`<p>${tx(b.t)}</p>`:''}</div>`;
    case'J':return `<div class="jb"><small>Jebakan</small><p>${tx(b.t)}</p></div>`;
    case'L':return `<ol class="lg">${L(b.r)}</ol>`;
    case'B':return `<div class="gt"><table><thead><tr>${b.h.map(h=>`<th>${tx(h)}</th>`).join('')}</tr></thead><tbody>${b.r.map((q,i)=>`<tr${b.s?` data-s="${i}" tabindex="0"`:''}>${q.map(c=>`<td>${tx(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    case'P':return `<details class="pf"><summary>${tx(b.t)}</summary><ol class="lg">${L(b.r)}</ol></details>`;
    case'G':return `<label class="gs"><span>${tx(b.t)}</span><input type="range" min="${b.a}" max="${b.z}" step="${b.st}"></label>`;}
  return '';}
// Rumus yang kepanjangan dikecilin dikit biar gak perlu digeser
function pasRumus(h){h.querySelectorAll('.rm').forEach(e=>{e.style.fontSize='';const w=e.clientWidth,k=e.firstElementChild;if(!w||!k)return;const q=e.scrollWidth;if(q>w+1)e.style.fontSize=max(.66,w/q*.985)*100+'%';});}
function topik(id,mulai){
  const t=TOPIK.find(q=>q.id===id);if(!t){go('peta');return()=>{};}
  Atur.kunci=t.id==='p4';const HAL=halamanTopik(t),app=$('#app');app.innerHTML='';
  const root=el('div','topik'),kp=el('header','kepala'),pg=el('div','panggung'),is=el('main','isi'),kk=el('footer','kaki');
  kp.innerHTML=`<div class="baris"><button class="bulat" aria-label="Balik ke peta">${PANAH}</button><h2>${t.t}</h2></div><div class="jalur" role="tablist"></div>`;root.append(kp,pg,is,kk);app.append(root);
  let i=0,z,v,p,run=0,last=0,tm=0,hidup=1,items=[],ak=-1,awal={},cur={},tuju={},tk=0,mulaiT=0,drag=0,auto=0,muncul=1,geserSendiri=0,yaw=0,pit=0,hint=null;
  const sky=()=>langit(t.bab);
  // gerak halus ke keadaan tujuan
  const tick=now=>{if(!hidup)return;const d=min(.04,(now-last)/1000)||.016;last=now;let sibuk=0;const e=1-exp(-d*(v.cepat||5.2));
    for(const k in tuju){const a=cur[k],b=tuju[k];if(typeof b!=='number'||typeof a!=='number'){cur[k]=b;continue;}const s=abs(b-a);if(s>max(1e-4,abs(b)*4e-4)){cur[k]=a+(b-a)*e;sibuk=1;}else cur[k]=b;}
    if(tk<1){tk=min(1,tk+d/(v.lama||1.1));sibuk=1;}if(muncul<1){muncul=min(1,muncul+d/.55);sibuk=1;}
    const u=(now-mulaiT)/1000;if(v.l&&!drag&&!calm&&Atur.jalan()&&u<(v.lt||9)){v.l(cur,u);sibuk=1;}
    lukis();if(sibuk)requestAnimationFrame(tick);else run=0;};
  const gas=()=>{if(!run&&hidup){run=1;last=performance.now();requestAnimationFrame(tick);}};
  const lukis=()=>{if(!p||!v)return;cur.k=tk<.5?2*tk*tk:1-pow2(-2*tk+2)/2;cur.yaw=yaw;cur.pit=pit;p.mulai(cur);p.g.save();const m=1-(1-muncul)*(1-muncul);p.g.globalAlpha=m;p.g.translate(p.W/2,p.H/2+(1-m)*14);const sc=z.k==='P'?.84+.16*m:1;p.g.scale(sc,sc);p.g.translate(-p.W/2,-p.H/2);try{v.d(p,cur);p.tutup();}catch(e){console.error('Gambar '+t.id+' '+i,e);}p.g.restore();if(gsInput)sinkron();};
  const pow2=q=>q*q;let gsInput=null,gsKey='';const sinkron=()=>{if(document.activeElement!==gsInput||!drag)gsInput.value=cur[gsKey];};
  const pilih=(k,keras)=>{if(k===ak&&!keras)return;ak=k;items.forEach((q,n)=>q.e.classList.toggle('on',n===k));const s={...awal};for(let n=0;n<=k;n++)Object.assign(s,items[n].s);for(const q in s)if(!(q in cur))cur[q]=s[q];tuju=s;tk=0;mulaiT=performance.now();if(calm){Object.assign(cur,s);tk=1;}gas();};
  // sinkron sama bacaan, dipakai kalau halamannya panjang
  const skrol=()=>{if(!geserSendiri||!items.length)return;const A=innerWidth>=900?is.getBoundingClientRect().top:pg.getBoundingClientRect().bottom,b=innerHeight-90,g=A+(b-A)*.42;let n=0;items.forEach((q,k)=>{if(q.e.getBoundingClientRect().top<g)n=k;});const ujung=innerWidth>=900?is.scrollTop+is.clientHeight>=is.scrollHeight-6:app.scrollTop+app.clientHeight>=app.scrollHeight-6;if(ujung)n=items.length-1;pilih(n);};
  const mulaiGeser=()=>{geserSendiri=1;auto=0;clearTimeout(tm);};
  function buka(n,arah){clearTimeout(tm);i=jepit(n,0,HAL.length-1);z=HAL[i];v=z.v||{d(){}};drag=0;ak=-1;geserSendiri=0;hint=null;gsInput=null;yaw=v.yaw??-.5;pit=v.pit??.35;
    awal={...(v.s||{})};if(z.k==='R'&&z.rs)Object.assign(awal,z.rs);else if(z.k==='R'&&t.p[t.rv||0].b)for(const b of t.p[t.rv||0].b)Object.assign(awal,b.s&&!Array.isArray(b.s)?b.s:{});if(z.s)Object.assign(awal,z.s);cur={...awal};tuju={...awal};
    Save.s.t[t.id]=max(Save.s.t[t.id]||0,i===HAL.length-1?99:i+1);Save.s.akhir=t.id;Save.put();
    const j=kp.querySelector('.jalur');j.innerHTML='';HAL.forEach((h,q)=>{const b=el('button','',JENIS[h.k]);b.setAttribute('role','tab');if(q===i)b.setAttribute('aria-current','step');b.onclick=()=>q!==i&&buka(q,q<i?-1:1);j.append(b);});
    const cj=j.children[i];if(j.scrollWidth>j.clientWidth+2)j.scrollLeft=cj.offsetLeft-j.clientWidth/2+cj.offsetWidth/2;
    is.innerHTML=`<h1>${tx(z.h)}</h1>`;items=[];
    if(z.k==='R')rangkum();else for(const b of z.b){const w=el('div','bk',isiBalok(b));is.append(w);
      if(b.b==='L'||(b.b==='B'&&b.s)){const rr=[...w.querySelectorAll(b.b==='L'?'.lk':'tbody tr')];rr.forEach((e,q)=>{const s=b.b==='L'?b.r[q][2]:b.s[q];if(s)items.push({e,s});});}
      else if(b.b==='G'){gsInput=w.querySelector('input');gsKey=b.k;gsInput.value=cur[b.k]??b.a;gsInput.oninput=()=>{mulaiGeser();drag=1;const x=+gsInput.value;cur[b.k]=x;tuju={...tuju,[b.k]:x};gas();};gsInput.onchange=()=>drag=0;}
      else if(b.b!=='P'&&b.b!=='H'&&b.s!==0)items.push({e:w.firstElementChild,s:b.s||{},w:!!b.s});}
    items.forEach((q,n)=>{q.e.addEventListener('click',e=>{if(e.target.closest('.ist,a,summary'))return;auto=0;clearTimeout(tm);pilih(n,1);});});
    is.classList.remove('masuk');void is.offsetWidth;is.classList.add('masuk');is.scrollTop=0;gulir();pasRumus(is);const ini=i;setTimeout(()=>hidup&&ini===i&&pasRumus(is),420);document.fonts?.ready.then(()=>hidup&&ini===i&&pasRumus(is));
    kk.innerHTML='';if(i){const b=el('button','sisi','Balik');b.onclick=()=>buka(i-1,-1);kk.append(b);}
    const akhir=i===HAL.length-1,nt=TOPIK[t.i+1],g=el('button','utama');
    if(akhir){if(nt){const bb=nt.bab!==t.bab;g.classList.add('pindah');g.style.setProperty('--langit',css(nt.bab,'110deg'));g.innerHTML=`Pindah topik, ${nt.t}<small>${bb?`Masuk ${BAB[nt.bab].n}, ${BAB[nt.bab].t}`:`${BAB[t.bab].n}, topik ${nt.i-BAB[t.bab].topik[0].i+1} dari ${BAB[t.bab].topik.length}`}</small>`;g.onclick=()=>tirai(nt.bab,0,0,()=>go('t-'+nt.id),'geser');}else{g.innerHTML='Balik ke peta<small>Ini topik terakhir</small>';g.onclick=tutup;}}
    else{const h=HAL[i+1];g.innerHTML=`${h.k===z.k?JENIS[h.k]+' berikutnya':MASUK[h.k]}<small>${h.k==='R'?'Intinya, terus cek bentar':polos(h.n||h.h)}</small>`;g.onclick=()=>buka(i+1,1);}
    kk.append(g);
    panggung();muncul=calm?1:0;tk=calm?1:0;mulaiT=performance.now();
    const muat=()=>innerWidth>=900?is.scrollHeight<=is.clientHeight+8:app.scrollHeight<=app.clientHeight+8;
    if(items.length&&!calm&&Atur.jalan()&&z.k!=='R'){auto=1;let q=0;const kelihatan=()=>{const e=items[q]?.e.getBoundingClientRect();return e&&e.top<innerHeight-110;};const maju=()=>{if(!auto||!hidup||geserSendiri)return;if(q<items.length&&(muat()||kelihatan())){pilih(q++);tm=setTimeout(maju,z.j||1900);}else if(q>=items.length){auto=0;items.forEach(e=>e.e.classList.remove('on'));}};tm=setTimeout(maju,650);}
    else if(items.length&&z.k!=='R')pilih(calm?items.length-1:0);
    gas();}
  function rangkum(){const u=el('ul','inti',z.r.map(q=>`<li>${tx(q)}</li>`).join(''));is.append(u);const kq=el('div','cekk');is.append(kq);let n=0;const Q=z.q.slice(0,3);
    const tanya=()=>{const q=Q[n];kq.innerHTML='';kq.append(soalBox(q,t.id+'/'+z.q.indexOf(q),{ulang:q[4]===undefined?null:()=>buka(q[4],-1),lanjut:n<Q.length-1?()=>{n++;tanya();}:null,no:`Cek bentar, ${n+1} dari ${Q.length}`}));};if(Q.length)tanya();
    if(z.x)is.append(el('div','abis',`<small>Abis ini ngapain</small><p>${tx(z.x)}</p>`));}
  function panggung(){pg.innerHTML='';pg.classList.toggle('pendek',!!z.pd||z.k==='R');const k=sky().s;pg.style.background=v.langit?`linear-gradient(180deg,${k[0]},${k[1]} 62%,${k[2]})`:`linear-gradient(180deg,${campur(k[0],'#0F0F11',.32)},${campur(k[1],'#0F0F11',.38)})`;
    p=pena(pg,v,{s:v.langit?k:[campur(k[0],'#0F0F11',.32),campur(k[1],'#0F0F11',.38),k[2]],h:sky().h});
    if(v.g||v.o3){const c=p.c;c.style.cursor=v.o3?'move':'ew-resize';let px=0,py=0;hint=el('span','tarik',v.gt||(v.o3?'Bisa diputer':'Bisa ditarik'));pg.append(hint);const hh=hint;setTimeout(()=>hh.classList.add('pergi'),4200);
      c.onpointerdown=e=>{mulaiGeser();drag=1;hint?.remove();hint=null;px=e.clientX;py=e.clientY;c.setPointerCapture(e.pointerId);if(v.g)gs(e);};
      const gs=e=>{const b=c.getBoundingClientRect(),[k,a,z1,f]=v.g,mx=p.ix(e.clientX-b.left),my=p.iy(e.clientY-b.top),x=jepit(f?f(mx,my,cur):mx,a,z1);cur[k]=x;tuju={...tuju,[k]:x};gas();};
      c.onpointermove=e=>{if(!drag)return;if(v.g)gs(e);else{yaw-=(e.clientX-px)*.01;if(e.pointerType==='mouse')pit=jepit(pit+(e.clientY-py)*.006,-.2,1.3);px=e.clientX;py=e.clientY;gas();}};c.onpointerup=c.onpointercancel=()=>drag=0;}}
  const tutup=()=>tirai(t.bab,innerWidth/2,innerHeight*.4,()=>go('peta'));
  kp.querySelector('.bulat').onclick=tutup;const ro=new ResizeObserver(()=>{lukis();pasRumus(is);});ro.observe(pg);
  const w1=()=>mulaiGeser(),ev=[['wheel',w1],['touchmove',w1]];ev.forEach(([a,b])=>addEventListener(a,b,{passive:true}));app.addEventListener('scroll',skrol,{passive:true});is.addEventListener('scroll',skrol,{passive:true});
  const key=e=>{if(/INPUT|TEXTAREA/.test(document.activeElement?.tagName))return;if(e.key==='ArrowRight'&&i<HAL.length-1)buka(i+1,1);if(e.key==='ArrowLeft'&&i)buka(i-1,-1);};addEventListener('keydown',key);
  buka(mulai??(kelar(t)?0:min(HAL.length-1,max(0,(Save.s.t[t.id]||1)-1))));
  return()=>{hidup=0;Atur.kunci=0;clearTimeout(tm);ro.disconnect();ev.forEach(([a,b])=>removeEventListener(a,b));app.removeEventListener('scroll',skrol);removeEventListener('keydown',key);};
}
// Satu soal. Salah pertama dapet petunjuk, bukan jawaban
function soalBox(q,qid,o={}){let [tanya,ops,a,w,,h]=q;const b=el('div','sb');{const u=ops.map((_,i)=>i);for(let i=u.length-1;i>0;i--){const j=floor(Math.random()*(i+1));[u[i],u[j]]=[u[j],u[i]];}a=u.indexOf(a);ops=u.map(i=>ops[i]);}let coba=0,beres=0;const pj=ops.some(s=>polos(s).length>(/\$/.test(s)?9:11));
  b.innerHTML=`${o.no?`<small>${o.no}</small>`:''}${o.g||''}<p class="soal">${tx(tanya)}</p><div class="opsi${pj?' panjang':ops.length===2?' dua':ops.length===4?' dua':''}">${ops.map(s=>`<button>${tx(s)}</button>`).join('')}</div><div class="kata2" aria-live="polite"></div>`;
  const B=[...b.querySelectorAll('.opsi button')],k=b.querySelector('.kata2');
  const tutup=ok=>{beres=1;B[a].className='ok';k.innerHTML=`<p><b>${ok?'Bener.':'Jawabannya itu.'}</b> ${tx(w)}</p>`;if(qid){Save.s.b[qid]=ok&&!coba?min(3,(Save.s.b[qid]||0)+1):-1;Save.s.n++;Save.put();}if(o.lanjut){const n=el('button','sisi',o.tl||'Soal berikutnya');n.onclick=()=>o.lanjut(ok&&!coba);k.append(n);}o.hasil?.(ok&&!coba);k.scrollIntoView({block:'nearest',behavior:calm?'auto':'smooth'});};
  B.forEach((e,i)=>e.onclick=()=>{if(beres)return;if(i===a){tutup(1);return;}e.className='no';e.disabled=true;coba++;if(coba>=2||ops.length===2){tutup(0);return;}
    k.innerHTML=`<p><b>Belum.</b> ${h?tx(h):'Coba lagi, pelan pelan.'}</p>`;const w2=el('div','duo');if(o.ulang){const u=el('button','sisi','Lihat lagi bagiannya');u.onclick=o.ulang;w2.append(u);}const l=el('button','sisi','Langsung kasi tau');l.onclick=()=>tutup(0);w2.append(l);k.append(w2);k.scrollIntoView({block:'nearest',behavior:calm?'auto':'smooth'});});
  return b;}
