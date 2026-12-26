// Setting. Pilihannya ikut kesimpen bareng progress, di Save.s.o
const GEAR='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18.81 10.37L21.51 10.71L21.51 13.29L18.81 13.63L17.97 15.66L19.64 17.81L17.81 19.64L15.66 17.97L13.63 18.81L13.29 21.51L10.71 21.51L10.37 18.81L8.34 17.97L6.19 19.64L4.36 17.81L6.03 15.66L5.19 13.63L2.49 13.29L2.49 10.71L5.19 10.37L6.03 8.34L4.36 6.19L6.19 4.36L8.34 6.03L10.37 5.19L10.71 2.49L13.29 2.49L13.63 5.19L15.66 6.03L17.81 4.36L19.64 6.19L17.97 8.34Z"/><circle cx="12" cy="12" r="2.9"/></svg>';
const Atur={
  kunci:0,get o(){return Save.s.o||{};},
  set(k,v){Save.s.o={...Save.s.o,[k]:v};Save.put();this.pasang();},
  pasang(){document.documentElement.style.setProperty('--z',[.92,1,1.15][this.o.z??1]||1);},
  jalan(){return this.o.auto!==0;},
  // sudut. Topik yang ngajarin radian dikunci di derajat
  rad(){return this.o.sudut==='rad'&&!this.kunci;},
  pi(s,d,tex){const n=+d;if(!n)return '0';let a=n,b=180;while(b)[a,b]=[b,a%b];const x=n/a,y=180/a,m=s?(tex?'-':'−'):'',k=x===1?'':x;if(![1,2,3,4,6,12].includes(y))return m+nm(n*PI/180)+(tex?'\\text{ rad}':' rad');
    return m+(tex?(y===1?`${k}\\pi`:`\\frac{${k}\\pi}{${y}}`):`${k}π${y===1?'':'/'+y}`);},
  teks(s){if(typeof s!=='string'||!s.includes('°')||!this.rad())return s;if(/π|\\pi/.test(s))return s.replace(/^(.+?°) \((.+)\)$/,'$2 ($1)');return s.replace(/([−-]?)(\d+(?:\.\d+)?)°(?!C)/g,(_,m,d)=>this.pi(m,d));},
  soal(q){if(!this.rad()||!/\^\\circ/.test(q[1]))return q;const f=s=>s.replace(/(-)?(\d+)\^\\circ/g,(_,m,d)=>this.pi(m,d,1)),w=/ Radian nya \$(\S+?)=.*\$\.$/.exec(q[3]);return [q[0],f(q[1]),q[2].map(f),w?f(q[3].slice(0,w.index))+` Dalam derajat $${w[1]}$.`:f(q[3])];}
};
// tulisan kecil yang muncul sebentar
function pesan(t){document.querySelector('.pesan')?.remove();const e=el('div','kabar pesan');e.setAttribute('role','status');e.textContent=t;document.body.append(e);setTimeout(()=>e.remove(),2800);}
const TGL=q=>{const d=new Date(q);return `${d.getDate()} ${'Jan Feb Mar Apr Mei Jun Jul Agu Sep Okt Nov Des'.split(' ')[d.getMonth()]} ${d.getFullYear()}`;};
const isiProgress=s=>`${TOPIK.filter(t=>(s.t[t.id]||0)>=99).length}/${TOPIK.length} topik, ${Object.values(s.m).reduce((a,m)=>a+(m.g||[]).reduce((b,g)=>b+Bit.hitung(g||''),0),0)} soal Mental Math`;
const Cadang={
  async simpan(){const d=new Date(),nama=`Calculussing backup ${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}.json`,isi=JSON.stringify({app:'calculussing',tgl:Date.now(),s:Save.s}),f=new File([isi],nama,{type:'application/json'});
    try{
      if(window.claude?.use){const u=await claude.use('downloads');if(!u){pesan('Backup gak bisa dari sini. Progress lu aman di akun Claude.');return 0;}await u.save({filename:nama,data:f});}
      else if(matchMedia('(pointer:coarse)').matches&&navigator.canShare?.({files:[f]}))await navigator.share({files:[f]});
      else{const a=el('a');a.href=URL.createObjectURL(f);a.download=nama;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),20000);}
    }catch(e){if(e?.name!=='AbortError')pesan('Backup nya gagal. Coba sekali lagi.');return 0;}
    Save.s.bk=Date.now();Save.put();return 1;},
  baca(t){try{const j=JSON.parse(t);if(j?.app!=='calculussing'||j.s?.v!==1||j.s.fmt!==3)return null;return {tgl:+j.tgl||0,s:Save.bersih(j.s)};}catch{return null;}}
};
function setting(){
  const app=$('#app');app.innerHTML='';const p=el('main','lat atur masuk');app.append(p);gulir();
  const kepala=el('header','ath',`<button class="bulat" aria-label="Balik ke peta">${PANAH}</button><h1>Setting</h1>`);kepala.firstChild.onclick=()=>go('peta');p.append(kepala);
  const grup=(j,...k)=>{const g=el('section','',`<h2>${j}</h2>`),c=el('div','ak');c.append(...k);g.append(c);p.append(g);};
  const pilihan=(t,k,awal,L)=>{const b=el('div','ab',`<span>${t}</span>`),s=el('div','seg');s.setAttribute('role','radiogroup');s.setAttribute('aria-label',t);const cek=()=>[...s.children].forEach((e,i)=>e.setAttribute('aria-checked',L[i][1]===(Atur.o[k]??awal)));
    L.forEach(([n,v])=>{const e=el('button','',n);e.setAttribute('role','radio');e.onclick=()=>{Atur.set(k,v);cek();};s.append(e);});cek();b.append(s);return b;};
  const baris=(t,kanan,f,c='')=>{const b=el(f?'button':'div','ab '+c,`<span>${t}</span>`),s=el('small');s.textContent=kanan||'';b.append(s);if(f)b.onclick=()=>f(s);return b;};
  const sakelar=el('button','ab','<span>Gambar jalan sendiri</span><i class="skl"></i>');sakelar.setAttribute('role','switch');const sk=()=>sakelar.setAttribute('aria-checked',Atur.jalan());sk();sakelar.onclick=()=>{Atur.set('auto',Atur.jalan()?0:1);sk();};
  grup('Belajar',pilihan('Ukuran tulisan','z',1,[['Kecil',0],['Normal',1],['Gede',2]]),sakelar,pilihan('Sudut','sudut','der',[['90°','der'],['π/2','rad']]));
  // progress
  const pil=el('input');pil.type='file';pil.accept='.json,application/json';pil.hidden=true;p.append(pil);
  pil.onchange=async()=>{const f=pil.files[0];pil.value='';if(!f)return;const j=f.size<4e6?Cadang.baca(await f.text()):null;if(!j){pesan('File itu bukan backup Calculussing.');return;}
    const k=el('div');k.setAttribute('role','dialog');k.setAttribute('aria-label','Restore backup');k.innerHTML=`<small class="kc">${j.tgl?'Backup '+TGL(j.tgl):'Backup'}</small><h2>Mau diapain?</h2><p class="kd">${isiProgress(j.s)}</p>`;
    const pakai=(s,t)=>{Save.s=s;Save.put();Atur.pasang();lembarTutup();go('setting');pesan(t);};
    const a=el('button','utama','Gabungin<small>Yang paling jauh yang kepake</small>'),b=el('button','sisi lbr','Ganti semua sama backup'),c=el('button','sisi lbr','Batal');
    a.onclick=()=>pakai(Save.gabung(Save.s,j.s,1),'Progress udah digabung.');b.onclick=()=>pakai({...j.s,rst:Date.now()},'Progress udah diganti.');c.onclick=lembarTutup;k.append(a,b,c);lembar(k);};
  const nol=(judul,isi,f)=>{const k=el('div');k.setAttribute('role','dialog');k.setAttribute('aria-label','Ulang '+judul);k.innerHTML=`<h2>Ulang ${judul}?</h2><p class="kd">${isi} balik ke nol, dan gak bisa dibalikin kalo belum ada backup.</p>`;const a=el('button','sisi lbr bhy','Ulang '+judul),b=el('button','sisi lbr','Batal');
    a.onclick=()=>{f();Save.s.rst=Date.now();Save.put();lembarTutup();go('setting');pesan(judul+' udah balik ke nol.');};b.onclick=lembarTutup;k.append(a,b);lembar(k);};
  const ulang=()=>{const k=el('div');k.setAttribute('role','dialog');k.setAttribute('aria-label','Ulang dari awal');k.innerHTML='<h2>Ulang yang mana?</h2>';const u=el('div','dt');let ada=0;const S=Save.s;
    const buang=b=>b.topik.forEach(t=>{delete S.t[t.id];for(const q in S.b)if(q.startsWith(t.id+'/'))delete S.b[q];});
    const tb=(n,sub,f,isi)=>{ada++;const e=el('button','',`<span>${n}<small>${sub}</small></span>`);e.onclick=()=>nol(n,isi,f);u.append(e);};
    BAB.forEach(b=>{const n=b.topik.filter(kelar).length;if(b.topik.some(t=>S.t[t.id]))tb(b.n,`${b.t}, ${n}/${b.topik.length} topik`,()=>buang(b),'Progress topik sama latihannya');});
    const mmn=Object.keys(S.m).length,mt=()=>{S.m={};delete S.ma;delete S.h;S.best=0;};if(mmn||S.best)tb('Mental Math',`${mmn} bagian udah dibuka`,mt,'Level, soal yang udah muncul, sama rekor sprint');
    if(ada>1)tb('Semuanya',isiProgress(S),()=>{BAB.forEach(buang);S.b={};S.n=0;delete S.akhir;mt();},'Semua progress');
    if(!ada)k.append(el('p','kd','Belum ada progress, jadi gak ada yang perlu diulang.'));k.append(u);const c=el('button','sisi lbr','Batal');c.onclick=lembarTutup;k.append(c);lembar(k);};
  grup('Progress',baris('Backup',Save.s.bk?'terakhir '+TGL(Save.s.bk):'belum pernah',async s=>{if(await Cadang.simpan())s.textContent='terakhir '+TGL(Save.s.bk);}),baris('Restore','',()=>pil.click()),baris('Ulang dari awal','',ulang,'bhy'));
  const V=[baris('Versi',VERSI.n)];if(Baru.bisa){const c=baris('Cek update',Baru.teks,()=>Baru.cek(1));c.lastChild.className='versi';V.push(c);}
  grup('App',...V);
}
