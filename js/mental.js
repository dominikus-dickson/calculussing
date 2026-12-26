// Mental Math. Soalnya ada di folder mm, satu file per bagian. Tiap soal punya nomor tetap, yang udah muncul dicatat di Save.s.m
const MM={},MMT=[["Tahap 0", "Bekal", 1, 7], ["Tahap 1", "Limit dan continuous", 8, 12], ["Tahap 2", "Derivative", 13, 20], ["Tahap 3", "Makenya derivative", 21, 25], ["Tahap 4", "Integral", 26, 32], ["Tahap 5", "ln, e, dan inverse", 33, 38], ["Tahap 6", "Teknik integral", 39, 42], ["Tahap 7", "Luas, volume, dan ODE", 43, 46]];
// [nama, chapter, enaknya abis nomor berapa, gunanya]
const MMB=[null,
 ["Pecahan dan tanda minus", "Semua chapter", [], "Kepake tiap kali nulis F(b) − F(a)."],
 ["Pangkat dan akar", "Semua chapter", [1], "√x harus otomatis kebaca x¹ᐟ². Tanpa ini power rule macet."],
 ["Factor, jabarin, completing the square", "Ch 1, 5, 8", [1], "Pembuka 0/0, tabel tanda f′, partial fractions, sama trig sub."],
 ["Buka |x| dan inequality", "Ch 0, 2, 5", [1], "Muncul di ε δ, dan di dua class test lu."],
 ["Function, masukin angka dan bentuk", "Ch 0", [1, 2], "Composite itu bekal chain rule. Even dan odd itu bekal integral yang langsung 0."],
 ["Nilai trig", "Ch 0, 4, 7", [1], "Batas integral trig hampir selalu π/6, π/4, π/3. Mock final lu juga pake π/6 sama π/2."],
 ["Trig identity", "Ch 0, 8, 9", [6], "cos²t jadi (1 + cos 2t)/2 kepake di mock final Q4."],
 ["Limit masukin dan 0/0", "Ch 1", [3], "Tutorial 1 Q5 isinya delapan limit, banyak yang tipe ini."],
 ["Limit yang ada ∞ nya", "Ch 1, 2, 6", [8], "Cek tanda atas, cek tanda bawah. Kepake lagi di improper integral."],
 ["Keluarga sin x / x", "Ch 4", [6, 8], "Tutorial 3 Q1 persis ini."],
 ["Cari angka biar continuous", "Ch 3", [8], "Samain kiri, kanan, sama f(a)."],
 ["Cari δ", "Ch 2", [4], "Cuma bagian hitungannya. Nulis proof lengkap tetep butuh kertas."],
 ["Baca definisi derivative", "Ch 4", [8], "Limit yang keliatan ribet ternyata cuma f′(a) nyamar. Level 3 itu Extra Practices Q15."],
 ["Power rule", "Ch 4", [2], "Pondasi semua derivative."],
 ["Product dan quotient dari angka", "Ch 4", [1, 14], "Gak ada rumus function nya, jadi beneran ngetes rumusnya."],
 ["Turunan trig", "Ch 4", [6, 15], "Yang huruf depannya c dapet minus."],
 ["Chain rule", "Ch 4", [5, 14, 16], "Paling sering kelupaan kali turunan dalemnya. Kepake sampe Ch 10."],
 ["Differentiable di sambungan", "Ch 4", [4, 11, 14], "Area paling rendah di midterm lu. Cek nyambung dulu, baru cek slope kiri dan kanan."],
 ["Tangent line dan implicit", "Ch 4", [14, 17], "Tutorial 2 Q8 dan Tutorial 3 Q3."],
 ["Second derivative", "Ch 4, 5", [17], "Bekal concavity dan second derivative test."],
 ["Naik, turun, max, min", "Ch 5", [3, 14], "Tutorial 3 Q5 dan class test 3 Q2."],
 ["Syarat theorem kepenuhan gak?", "Ch 3, 5", [4, 9, 18], "Prof lu ngasih nilai buat ngecek syarat. Ini versi cepetnya."],
 ["Mean Value Theorem", "Ch 5", [14], "Cari c, atau batasin nilai."],
 ["Optimization kilat", "Ch 5", [21], "Versi satu langkah. Yang cerita panjang tetep di chapter nya."],
 ["l'Hôpital's Rule", "Ch 5", [10, 17], "Tutorial 4 Q1. Level 1 sengaja ngetes boleh dipake apa enggak."],
 ["Anti-derivative dasar", "Ch 6", [14, 16], "Tabel derivative dibaca mundur."],
 ["F(b) − F(a)", "Ch 6", [1, 6, 26], "Yang salah biasanya minusnya, bukan integralnya."],
 ["Sifat integral", "Ch 6", [5, 27], "Jawabannya keluar tanpa nyari F."],
 ["FTC Part I", "Ch 6", [17], "Tutorial 4 Q6. Jangan lupa kali turunan batasnya."],
 ["Riemann sum ke integral", "Ch 6", [27], "Bagian hitungan dari mock final Q4(a)."],
 ["Substitution kilat", "Ch 6", [17, 27], "Chain rule dibaca mundur."],
 ["Improper integral", "Ch 6", [9, 27], "Mock final Q1 pake 1/x² dari 1 ke ∞."],
 ["Hubungan ln dan e", "Ch 7", [2], "Saling ngebatalin, kali jadi tambah, pangkat turun. Dipake di Tutorial 4, 5, 6 dan mock final."],
 ["Turunan ln, eˣ, aˣ", "Ch 7", [17, 33], "Yang harus dibedain itu x nya di bawah atau di atas."],
 ["Integral yang jadi ln dan e", "Ch 7", [31, 34], "Atasnya turunan bawahnya, langsung ln."],
 ["x di pangkat", "Ch 7", [25, 34], "Ambil ln dulu. Tutorial 5 Q4 dan Q5."],
 ["Slope dari inverse", "Ch 7", [15], "Cari a dulu, terus dibalik. Mock final Q3(b) mainnya di sini."],
 ["Inverse trig", "Ch 7", [6, 17, 27], "2 sin⁻¹(x/2) itu inti mock final Q4(b)."],
 ["Pilih jurus", "Ch 8", [31, 35, 38], "Liat bentuknya, sebut jurusnya. Jangan ngitung."],
 ["By parts kilat", "Ch 8", [35, 39], "Satu ronde doang. Yang muter dua kali butuh kertas."],
 ["Potongan trig sub", "Ch 8", [3, 7, 38], "Dipecah jadi langkah kecil. Yang panjang gak masuk sini."],
 ["Partial fractions", "Ch 8", [3, 35], "Tutup satu factor, masukin akarnya."],
 ["Luas dan volume", "Ch 9", [27], "Yang dilatih itu nentuin ℓ(x), R, r, sama h."],
 ["Panjang dan kulit", "Ch 9", [17, 27], "Fokus ke isi akarnya. Itu yang nentuin soalnya selesai apa enggak."],
 ["Kenali ODE", "Ch 10", [33, 35], "Sebut jenisnya sama langkah pertamanya."],
 ["Growth, decay, logistic", "Ch 10", [33], "Ch 10 gak keluar di final kemaren, tapi pas buat jalur quant finance lu."]];
const MMU=[33,18,17,27,22];// urutan saran
const muatMM=p=>MM[p]?Promise.resolve(MM[p]):new Promise((y,n)=>{const s=el('script');s.src='mm/'+p+'.js';s.onload=()=>MM[p]?y(MM[p]):n();s.onerror=()=>{s.remove();n();};document.head.append(s);});
const mmS=p=>{const q=Save.s.m[p];return {l:q?.l||1,d:q?.d||0,r:q?.r||'',g:[0,1,2].map(i=>q?.g?.[i]||'')};};
const mmLulus=p=>mmS(p).d===7,mmMuncul=()=>Object.keys(Save.s.m).reduce((a,p)=>a+mmS(p).g.reduce((b,s)=>b+Bit.hitung(s),0),0);
const mmSaran=()=>{const a=Save.s.ma;return a&&!mmLulus(a)?a:MMU.find(p=>!mmLulus(p))||MMB.findIndex((b,p)=>p&&!mmLulus(p));};
const hariIni=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();};
// gambar satu soal, balikin hasilnya lewat selesai(bener, detik)
function tampil(host,q,selesai){const t0=performance.now();let kunci=0;host.innerHTML=`<div class="mq"><p>${tx(q.t)}</p></div><div class="opsi dua mo">${q.o.map(s=>`<button>${tx(s)}</button>`).join('')}</div><div class="mw"></div>`;const O=host.querySelector('.opsi'),P=host.querySelector('.mq p'),B=[...O.children];
    const pas=()=>{P.style.fontSize='';O.classList.remove('panjang');O.classList.add('dua');const w=host.querySelector('.mq').clientWidth;if(P.scrollWidth>w+1)P.style.fontSize=max(.58,w/P.scrollWidth*.98)*100+'%';if(B.some(b=>b.scrollWidth>b.clientWidth+1||(b.textContent.length>16&&!b.querySelector('.katex')))||B.length===3&&B.some(b=>b.textContent.length>9)){O.classList.remove('dua');O.classList.add('panjang');}B.forEach(b=>{b.style.fontSize='';if(b.scrollWidth>b.clientWidth+1)b.style.fontSize=max(.6,(b.clientWidth-20)/(b.scrollWidth-20)*.98)*100+'%';});};pas();document.fonts?.ready.then(()=>host.contains(O)&&pas());
    const jawab=i=>{if(kunci||!B[i])return;kunci=1;const ok=i===q.b;B[q.b].classList.add('ok');if(!ok)B[i].classList.add('no');B.forEach(b=>b.disabled=true);selesai(ok,(performance.now()-t0)/1000,host.querySelector('.mw'));};B.forEach((b,i)=>b.onclick=()=>jawab(i));document.onkeydown=e=>{if('1234'.includes(e.key)&&!e.ctrlKey&&!e.metaKey)jawab(+e.key-1);else if(e.key==='Enter')host.querySelector('.mw .utama')?.click();};}
function mental(){
  const app=$('#app');let hidup=1,tmr=0,jam=0;const layar=(...k)=>{app.innerHTML='';const p=el('main','lat masuk');p.append(...k);app.append(p);gulir();return p;};
  const dalam=v=>document.body.classList.toggle('dalam',v);
  const tombol=(c,h,f)=>{const b=el('button',c,h);b.onclick=f;return b;};
  // daftar bagian
  const menu=()=>{dalam(false);clearInterval(jam);clearTimeout(tmr);document.onkeydown=null;const s=Save.s.ma&&!mmLulus(Save.s.ma)?Save.s.ma:0,lw=MMB.map((b,p)=>p&&mmS(p).d?p:0).filter(Boolean),K=[el('h1','','Mental Math')];
    if(s)K.push(tombol('utama',`Lanjut, ${MMB[s][0]}<small>Level ${mmS(s).l}</small>`,()=>main(s,mmS(s).l)));
    if(lw.length>1)K.push(tombol('sisi lbr','Campur yang udah lewat',()=>campur(lw)));
    K.push(tombol('sisi lbr',`Sprint 60 detik${Save.s.best?`, rekor lu ${Save.s.best}`:''}`,()=>sprint(lw.length?lw:[1,2,33])));
    const w=el('div','tahap');MMT.forEach(([a,t,x,y])=>{const L=[];for(let p=x;p<=y;p++)L.push(p);const d=el('details','',`<summary><span>${t}<small>${a}</small></span><em>${L.filter(mmLulus).length}/${L.length}</em></summary>`);if((s||1)>=x&&(s||1)<=y)d.open=true;
      L.forEach(p=>{const q=mmS(p),b=tombol('mmb'+(p===s?' saranin':''),`<span>${tx(MMB[p][0])}<small>${MMB[p][1]}</small></span><i class="lv">${[0,1,2].map(i=>`<u class="${q.d>>i&1?'y':q.l===i+1&&q.r?'j':''}"></u>`).join('')}</i>`,()=>buka(p));b.setAttribute('aria-label',`${MMB[p][0]}, level yang udah lewat ${[0,1,2].filter(i=>q.d>>i&1).length} dari 3`);d.append(b);});w.append(d);});
    layar(...K,w);};
  const buka=async p=>{const q=mmS(p),k=el('div'),[t,ch,pr,w]=MMB[p],bl=pr.filter(x=>!mmS(x).d);k.setAttribute('role','dialog');k.setAttribute('aria-label',t);k.innerHTML=`<small class="kc">${ch}</small><h2>${t}</h2><p class="kd">${w}</p>${bl.length?`<p class="kd">Enaknya lewatin dulu <b>${bl.map(x=>MMB[x][0]).join(', ')}</b>. Mau langsung juga boleh.</p>`:''}`;const u=el('div','dt');
    ['Satu langkah','Dua langkah','Gabungan dan jebakan'].forEach((s,i)=>{const ini=q.l===i+1,n=Bit.hitung(q.g[i]);u.append(tombol(ini?'saranin':'',`<i class="${q.d>>i&1?'ya':n?'jln':''}"></i><span>Level ${i+1}<small>${s}${n?`, ${n} soal udah muncul`:''}</small></span>`,()=>{lembarTutup();main(p,i+1);}));});k.append(u);lembar(k);muatMM(p).catch(()=>{});};
  const tunggu=()=>{dalam(true);layar(el('p','','Sebentar, soalnya lagi diambil.'));};
  const gagal=f=>{layar(el('h1','','Soalnya gak kebuka'),el('p','','Koneksinya mungkin putus. Coba lagi.'),tombol('utama','Coba lagi',f),tombol('sisi lbr','Balik',menu));};
  // ambil satu soal yang belum pernah muncul, dan sebisa mungkin beda bentuk dari yang barusan
  let akhir='';const ambilSoal=(p,l,mau)=>{const A=MM[p][l-1],g=mmS(p).g[l-1],B=[];for(let i=0;i<A.length;i++)if(!Bit.ada(g,i))B.push(i);if(!B.length)return null;let C=mau===undefined?B.filter(i=>p+'.'+l+'.'+A[i][0]!==akhir):B.filter(i=>A[i][0]===mau);if(!C.length)C=B;const i=ambil(C),q=Atur.soal(A[i]);akhir=p+'.'+l+'.'+q[0];
    const s=mmS(p);s.g[l-1]=Bit.isi(s.g[l-1],i);Save.s.m[p]=s;const h=hariIni();Save.s.h=Save.s.h?.d===h?{d:h,n:Save.s.h.n+1}:{d:h,n:1};Save.put();const o=kocok(q[2].map((_,k)=>k));return {p,l,f:q[0],t:q[1],o:o.map(k=>q[2][k]),b:o.indexOf(0),w:q[3]};};
  const kepala=(judul,sub,tutup)=>{const h=el('header','mk',`<button class="bulat" aria-label="Berhenti">${PANAH}</button><div><b>${judul}</b><small>${sub}</small></div><span class="ms"></span>`);h.firstChild.onclick=tutup;return h;};
  // satu sesi. ganti() ngasih soal berikutnya atau null
  const sesi=(judul,sub,soal,abis,catat)=>{let str=0,n=0,b=0,dt=0,tadi=null;const h=kepala(judul,sub,()=>n?rekap():menu()),ts=el('div','hit'),is=el('div','mi'),kk=el('div','mt'),R=[];layar(h,ts,is,kk);const dot=()=>ts.innerHTML=Array.from({length:10},(_,i)=>`<i class="${R[i]===undefined?'':R[i]?'y':'x'}"></i>`).join('');dot();
    const rekap=()=>{clearTimeout(tmr);const p=layar(el('h1','',`${b} dari ${n} bener`),el('p','',`Rata rata ${nm(dt/n,1)} detik per soal. ${b/n>=.8?'Udah enteng, gas ke level atasnya.':'Pelan pelan aja, bentuknya bakal kebaca sendiri.'}`),tombol('utama','Balik ke Mental Math',menu));dalam(false);return p;};
    const lanjut=()=>{if(!hidup)return;const q=soal();if(!q){abis({n,b,dt});return;}kk.innerHTML='';if(tadi){const s=tadi;kk.append(tombol('mtadi','Cara soal tadi',()=>{const k=el('div');k.setAttribute('role','dialog');k.innerHTML=`<small class="kc">Soal tadi</small><p class="mtq">${tx(s.t)}</p><p class="kd">Jawabannya ${tx(s.o[s.b])}</p><p>${tx(s.w)}</p>`;k.append(tombol('sisi lbr','Oke',lembarTutup));lembar(k);}));}
      tampil(is,q,(ok,d,w)=>{n++;dt+=min(d,60);if(ok){b++;str++;}else str=0;R.push(ok);if(R.length>10)R.shift();dot();h.querySelector('.ms').textContent=str>2?str+' beruntun':'';tadi=q;const naik=catat?.(ok,q,{n,b,dt});
        if(ok)tmr=setTimeout(naik||lanjut,480);else{w.innerHTML=`<p>${tx(q.w)}</p>`;w.append(tombol('utama','Lanjut',naik||lanjut));w.scrollIntoView({block:'nearest',behavior:calm?'auto':'smooth'});}});};lanjut();};
  const main=async(p,l)=>{tunggu();try{await Promise.all([muatMM(p),Save.siap]);}catch{gagal(()=>main(p,l));return;}if(!hidup)return;Save.s.ma=p;const s0=mmS(p);if(s0.l!==l){s0.l=l;s0.r='';}Save.s.m[p]=s0;Save.put();let salah=[],k=0;
    sesi(MMB[p][0],'Level '+l,()=>{k++;const i=salah.findIndex(x=>x.k<=k);return ambilSoal(p,l,i<0?undefined:salah.splice(i,1)[0].f);},()=>habis(p,l),(ok,q,z)=>{if(!ok)salah.push({f:q.f,k:k+3});const s=mmS(p);s.r=(s.r+(ok?1:0)).slice(-10);let f=null;if(!(s.d>>l-1&1)&&s.r.length===10&&[...s.r].filter(c=>c==='1').length>=8){s.d|=1<<l-1;if(l<3){s.l=l+1;s.r='';}f=()=>lewat(p,l,z);}Save.s.m[p]=s;Save.put();return f;});};
  const lewat=(p,l,z)=>{const nx=l<3?0:mmSaran(),K=[el('h1','',l<3?`Level ${l} lewat`:`${MMB[p][0]} beres`),el('p','',`8 dari 10 soal terakhir bener, rata rata ${nm(z.dt/z.n,1)} detik per soal.`)];
    if(l<3)K.push(tombol('utama',`Naik ke Level ${l+1}<small>${['','','Dua langkah','Gabungan dan jebakan'][l+1]}</small>`,()=>main(p,l+1)));else if(nx>0)K.push(tombol('utama',`Lanjut ke ${MMB[nx][0]}`,()=>main(nx,mmS(nx).l)));
    K.push(tombol('sisi lbr',`Spam Level ${l} lagi`,()=>main(p,l)),tombol('sisi lbr','Balik ke daftar',menu));layar(...K);};
  const habis=(p,l)=>{const K=[el('h1','','Soalnya abis'),el('p','',`Semua ${MM[p][l-1].length} soal Level ${l} di ${MMB[p][0]} udah pernah lu liat. Gw gak bakal muter diem diem.`)];if(l<3)K.push(tombol('utama',`Ke Level ${l+1}`,()=>main(p,l+1)));K.push(tombol('sisi lbr','Ulang level ini dari awal',()=>{const s=mmS(p);s.g[l-1]='';Save.s.m[p]=s;Save.put();main(p,l);}),tombol('sisi lbr','Balik ke daftar',menu));layar(...K);};
  const lv=p=>{const d=mmS(p).d,A=[1,2,3].filter(i=>d>>i-1&1);return A.length?ambil(A):1;};
  const campur=async lw=>{tunggu();const P=kocok(lw).slice(0,8);try{await Promise.all([...P.map(muatMM),Save.siap]);}catch{gagal(()=>campur(lw));return;}if(hidup)sesi('Campur',P.length+' bagian',()=>{for(const p of kocok(P)){for(const l of kocok([1,2,3].filter(i=>mmS(p).d>>i-1&1))){const q=ambilSoal(p,l);if(q)return q;}}return null;},menu);};
  const sprint=async lw=>{tunggu();const P=kocok(lw).slice(0,8);try{await Promise.all([...P.map(muatMM),Save.siap]);}catch{gagal(()=>sprint(lw));return;}if(!hidup)return;let sk=0,left=60;const h=kepala('Sprint','60 detik',menu),a=el('div','spr','<b>60</b><span>0 bener</span>'),is=el('div','mi');layar(h,a,is);
    const nx=()=>{if(!hidup||left<=0)return;let q=null;for(const p of kocok(P)){q=ambilSoal(p,min(2,lv(p)));if(q)break;}if(!q){left=0;return;}tampil(is,q,ok=>{if(ok){sk++;a.lastChild.textContent=sk+' bener';}tmr=setTimeout(nx,ok?200:1100);});};nx();
    jam=setInterval(()=>{left--;a.firstChild.textContent=max(0,left);if(left<=0){clearInterval(jam);clearTimeout(tmr);const rk=sk>(Save.s.best||0);if(rk){Save.s.best=sk;Save.put();}layar(el('h1','',sk+' bener'),el('p','',rk?'Rekor baru.':'Rekor lu masih '+(Save.s.best||0)+'.'),tombol('utama','Sekali lagi',()=>sprint(lw)),tombol('sisi lbr','Balik ke daftar',menu));}},1000);};
  menu();const ul=()=>{if(hidup&&!document.body.classList.contains('dalam')&&!$('#lembar').childElementCount)menu();};document.addEventListener('progress',ul);
  return()=>{hidup=0;clearTimeout(tmr);clearInterval(jam);document.onkeydown=null;dalam(false);document.removeEventListener('progress',ul);};
}
