// Alat dasar, warna, teks dengan rumus, dan simpan progress
const $=(s,r=document)=>r.querySelector(s);
const el=(t,c='',h='')=>{const e=document.createElement(t);if(c)e.className=c;e.innerHTML=h;return e;};
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const KR='#F7F0E4',KN='#FFC24A',CO='#FF8066',BI='#7CC8F2',UN='#B79CFF',AB='#A7A3BE';
// sudut radian ditulis jadi derajat
const DJ=x=>Math.round(x*180/Math.PI)+'°';
// yang digulir cuma #app, badan halamannya diem biar gak bisa ketarik lewat ujung
const gulir=(y=0,halus)=>$('#app').scrollTo({top:y,behavior:halus&&!calm?'smooth':'auto'});
const jepit=(v,a,b)=>Math.max(a,Math.min(b,v));
const nm=(v,n=2)=>{const t=(+v).toFixed(n);return (/\./.test(t)?t.replace(/\.?0+$/,''):t).replace(/^-0$/,'0').replace('-','−');};
const campur=(a,b,t)=>{const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),x=p(a),y=p(b);return '#'+x.map((v,i)=>Math.round(v+(y[i]-v)*t).toString(16).padStart(2,'0')).join('');};
const PI=Math.PI,{sin,cos,tan,exp,log,sqrt,abs,atan,min,max,round,floor,hypot}=Math;

// $...$ jadi rumus, **...** tebal, ^^...^^ kuning, [[...]] istilah yang bisa dipencet
const rumus=(t,big)=>window.katex?katex.renderToString(t,{displayMode:!!big,throwOnError:false,strict:false}):t;
const KAMUS={};
const tx=s=>{const M=[];return String(s).replace(/\$([^$]+)\$/g,(_,m)=>{M.push(rumus((/\\(int|lim|frac|sum)/.test(m)?'\\displaystyle ':'')+m));return '\u0001'+(M.length-1)+'\u0002';}).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\^\^(.+?)\^\^/g,'<b class="k">$1</b>').replace(/\[\[(.+?)\]\]/g,(_,w)=>`<button class="ist" data-w="${w.toLowerCase()}">${w}</button>`).replace(/\u0001(\d+)\u0002/g,(_,i)=>M[i]);};
const polos=s=>String(s).replace(/\*\*|\^\^|\[\[|\]\]/g,'').replace(/\$([^$]+)\$/g,(_,m)=>m.replace(/\\(,|;|!|left|right|displaystyle)/g,'').replace(/\\frac\{([^}]*)\}\{([^}]*)\}/g,'$1/$2').replace(/\\to/g,'→').replace(/\\infty/g,'∞').replace(/\\int/g,'∫').replace(/\\sqrt\{([^}]*)\}/g,'√$1').replace(/\\pi/g,'π').replace(/\\theta/g,'θ').replace(/\\varepsilon/g,'ε').replace(/\\delta/g,'δ').replace(/\^2/g,'²').replace(/\^3/g,'³').replace(/\^\{?-1\}?/g,'⁻¹').replace(/\\(sin|cos|tan|ln|lim)/g,'$1 ').replace(/[\\{}]/g,''));

// Langit 12 bab, dari matahari terbenam sampai terbit
const SENJA=[
  {s:['#40244F','#B0475A','#FFA25E'],h:['#8A3550','#55253F']},{s:['#35224F','#8F3A60','#F47C5C'],h:['#742F50','#47213D']},
  {s:['#2A1F4A','#6E3262','#CF5A63'],h:['#5C2C52','#3A1F3C']},{s:['#201C44','#4E2E62','#9A4A6C'],h:['#472A50','#2E1D3A']},
  {s:['#171936','#33305E','#6A4574'],h:['#352C52','#241F3B']},{s:['#0D1128','#1D2750','#41508C'],h:['#27305E','#191F40']},
  {s:['#131B38','#33487A','#8C93C0'],h:['#34457C','#222E5A']},{s:['#2A3768','#A5648A','#FFBB85'],h:['#6A4A7C','#43345F']}];
const rata=(a,b)=>SENJA.map((_,i)=>{const t=1-abs(i-5)/5;return {s:a.s.map((c,k)=>campur(c,b.s[k],t)),h:a.h.map((c,k)=>campur(c,b.h[k],t))};});
const dua=L=>Array.from({length:12},(_,i)=>{const t=i/11*7,k=min(6,floor(t)),u=t-k;return {s:L[k].s.map((c,j)=>campur(c,L[k+1].s[j],u)),h:L[k].h.map((c,j)=>campur(c,L[k+1].h[j],u))};});
const LANGIT=dua(rata({s:['#262426','#4A4544','#A0958A'],h:['#4B4644','#302D2D']},{s:['#141415','#242325','#4C4846'],h:['#2E2C2D','#1E1D1E']}));
const langit=i=>LANGIT[jepit(i,0,11)];
const css=(i,arah='180deg')=>{const [a,b,c]=langit(i).s;return `linear-gradient(${arah},${a},${b} 58%,${c})`;};

// Tirai langit waktu masuk topik dan pindah topik
function tirai(i,x,y,isi,arah){
  const t=$('#tirai');if(calm){isi();return;}const g=arah==='geser';
  t.style.transition='none';t.style.background=css(i);t.style.clipPath=g?'inset(0 0 0 100%)':`circle(0px at ${x}px ${y}px)`;t.getBoundingClientRect();
  t.style.transition='clip-path .5s cubic-bezier(.3,0,.2,1)';t.style.clipPath=g?'inset(0 0 0 0)':`circle(150% at ${x}px ${y}px)`;
  setTimeout(()=>{isi();requestAnimationFrame(()=>requestAnimationFrame(()=>{t.style.transition='clip-path .5s cubic-bezier(.3,0,.2,1)';t.style.clipPath=g?'inset(0 100% 0 0)':'circle(0px at 50% 30%)';}));},520);
}

// Progress. Kesimpen di akun kalau bisa, kalau gak di browser ini
// m itu mental math. Per bagian, l level sekarang, d level yang udah lulus, g soal yang udah pernah muncul, r 10 jawaban terakhir
const gabungMM=(a={},b={},baru)=>{const o={};for(const k of new Set([...Object.keys(a),...Object.keys(b)])){const x=a[k],y=b[k];if(!x||!y){o[k]=x||y;continue;}const n=baru?y:x;o[k]={l:n.l,d:(x.d||0)|(y.d||0),r:n.r,g:[0,1,2].map(i=>Bit.atau(x.g?.[i]||'',y.g?.[i]||''))};}return o;};
const Bit={B:'0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_',v(s,i){return max(0,this.B.indexOf(s[i]||'0'));},ada(s,n){return this.v(s,floor(n/6))>>(n%6)&1;},isi(s,n){const k=floor(n/6),a=[...s.padEnd(k+1,'0')];a[k]=this.B[this.v(s,k)|1<<n%6];return a.join('');},atau(a,b){let o='';for(let i=0;i<max(a.length,b.length);i++)o+=this.B[this.v(a,i)|this.v(b,i)];return o;},hitung(s){let n=0;for(let i=0;i<s.length;i++)for(let v=this.v(s,i);v;v&=v-1)n++;return n;}};
const Save={
  s:{v:1,fmt:3,at:0,t:{},b:{},m:{},best:0,n:0},ref:null,q:0,kirim:0,lagi:0,
  naik(d){if(!d||d.v!==1)return null;if(d.fmt===3)return d;const o={v:1,fmt:3,at:d.at||0,t:{},b:{},m:{},best:d.best||0,n:d.n||0};
    for(const [a,b] of [['apa','p1'],['function','0-2'],['tangent','1-1'],['limit','1-2'],['derivative','4-1']])if(d.done?.[a])o.t[b]=99;return o;},
  // dua catatan progress jadi satu, yang paling jauh menang. rst itu kapan terakhir sengaja diulang, catatan sebelum itu gak ikut
  gabung(a,d,paksa){if(!paksa){if((a.rst||0)>(d.at||0))return a;if((d.rst||0)>(a.at||0))return d;}const baru=(d.at||0)>(a.at||0),t={...a.t};for(const k in d.t||{})t[k]=max(t[k]||0,d.t[k]);return {...(baru?a:d),...(baru?d:a),t,m:gabungMM(a.m,d.m,baru),b:{...(d.b||{}),...(a.b||{})},best:max(d.best||0,a.best||0),n:max(d.n||0,a.n||0),...(a.rst||d.rst?{rst:max(a.rst||0,d.rst||0)}:{})};},
  // isi file backup dibaca satu satu, yang aneh dibuang
  bersih(d){const A=v=>+v||0,O=(o,f,y=()=>1)=>Object.fromEntries(Object.entries(o&&typeof o==='object'?o:{}).filter(([k])=>y(k)).map(([k,v])=>[k,f(v)])),T=new Set(TOPIK.map(t=>t.id)),o=d.o||{},s={v:1,fmt:3,at:A(d.at),t:O(d.t,v=>jepit(A(v),0,99),k=>T.has(k)),b:O(d.b,v=>jepit(A(v),-1,3),k=>T.has(k.split('/')[0])),m:O(d.m,m=>({l:jepit(A(m?.l)||1,1,3),d:A(m?.d)&7,r:String(m?.r||'').replace(/[^01]/g,'').slice(-10),g:[0,1,2].map(i=>String(m?.g?.[i]||'').replace(/[^0-9A-Za-z_-]/g,'').slice(0,40))}),k=>!!MMB[k]),best:A(d.best),n:A(d.n),o:{z:[0,1,2].includes(o.z)?o.z:1,auto:o.auto===0?0:1,sudut:o.sudut==='rad'?'rad':'der'}};
    if(T.has(d.akhir))s.akhir=d.akhir;if(MMB[d.ma])s.ma=+d.ma;if(d.bk)s.bk=A(d.bk);return s;},
  lokal(){try{localStorage.setItem('pulau',JSON.stringify(this.s));}catch{}},
  load(){try{const j=this.naik(JSON.parse(localStorage.getItem('pulau')||'null'));if(j)Object.assign(this.s,j);}catch{}this.s.m=this.s.m||{};},
  put(){this.s.at=Date.now();this.lokal();clearTimeout(this.q);this.q=setTimeout(()=>this.push(),1200);},
  // satu kiriman sekali jalan, sisanya nunggu giliran
  async push(){clearTimeout(this.q);if(!this.ref)return;if(this.kirim){this.lagi=1;return;}this.kirim=1;try{await this.ref.set(JSON.parse(JSON.stringify(this.s)));}catch(e){console.warn('Progress belum kesimpen ke akun',e);}this.kirim=0;if(this.lagi){this.lagi=0;this.q=setTimeout(()=>this.push(),1200);}},
  async cloud(){try{if(!window.claude?.use)return;const [db,user]=await Promise.all([claude.use('db'),claude.use('user')]);if(!db||!user)return;const id=await user.id();if(!id)return;
      const ref=db.doc('data/users/'+id+'/main'),snap=await ref.get();if(!snap.exists&&snap.metadata?.fromCache)return;const d=this.naik(snap.exists?snap.data():null);
      if(d){this.s=this.gabung(this.s,d);Atur.pasang();this.lokal();}
      this.ref=ref;if(this.s.at&&(!d||this.s.at>(d.at||0)||JSON.stringify(d.m||{})!==JSON.stringify(this.s.m)))this.push();if(d)document.dispatchEvent(new Event('progress'));
    }catch(e){console.warn('Akun belum kebaca, progress disimpen di browser ini',e);}}
};
document.addEventListener('visibilitychange',()=>{if(document.hidden)Save.push();});

// Daftar isi. Tiap file di folder isi manggil bab()
const BAB=[],TOPIK=[];
function bab(o,topik,kamus={}){o.i=BAB.length;o.topik=topik;BAB.push(o);topik.forEach(t=>{t.bab=o.i;t.i=TOPIK.length;TOPIK.push(t);});for(const k in kamus)KAMUS[k.toLowerCase()]=kamus[k];}
const kelar=t=>(Save.s.t[t.id]||0)>=99;
const berikut=()=>TOPIK.find(t=>!kelar(t))||null;

// Balok isi halaman. s itu keadaan gambar waktu balok ini lagi dibaca
const T=(t,s)=>({b:'T',t,s}),V=(v,t,s)=>({b:'V',v,t,s}),F=(f,t,s)=>({b:'F',f,t,s}),D=(en,t,s)=>({b:'D',en,t,s}),L=(...r)=>({b:'L',r}),B=(h,r,s)=>({b:'B',h,r,s}),
  BK=(t,r)=>({b:'P',t,r}),J=(t,s)=>({b:'J',t,s}),G=(k,a,b,st,t)=>({b:'G',k,a,z:b,st,t}),H=(t,s)=>({b:'H',t,s}),r=String.raw;
