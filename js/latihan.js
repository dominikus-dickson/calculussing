// Latihan. Soal konsep diambil dari topik yang udah dibuka, soal hitungan diacak angkanya
const acak=(a,b)=>a+floor(Math.random()*(b-a+1)),kocok=a=>a.map(v=>[Math.random(),v]).sort((x,y)=>x[0]-y[0]).map(v=>v[1]),ambil=a=>a[acak(0,a.length-1)];
const SOAL={};// per id chapter, daftar fungsi pembuat soal [tanya, pilihan, index benar, alasan]
// pecahan yang udah disederhanain, biar jawabannya gak pernah dibuletin
const pch=(a,b)=>{let x=abs(a),y=abs(b);while(y)[x,y]=[y,x%y];const n=(a<0)!==(b<0)?'-':'';a=abs(a)/x;b=abs(b)/x;return b===1?(n?'−':'')+a:`$${n}\\frac{${a}}{${b}}$`;};
const susun=(t,b,salah,w,f=nm)=>{const u=[...new Set([...salah,b+1,b-1,b*2+1].map(v=>f(v)))].filter(s=>s!==f(b)).slice(0,2),o=kocok([f(b),...u]);return [t,o,o.indexOf(f(b)),w];};
// ulang kalau angkanya kebetulan bikin pilihan kembar
const bikin=g=>{let z;for(let i=0;i<12;i++){z=g();if(z[1].length>1&&new Set(z[1]).size===z[1].length)break;}return z;};
function latihan(){
  const app=$('#app');
  const bank=bs=>{const B=[];bs.forEach(b=>b.topik.forEach(t=>t.q.forEach((q,i)=>B.push({q,id:t.id+'/'+i,t}))));return B;};
  const menu=()=>{app.innerHTML='';const p=el('main','lat masuk'),ada=BAB.filter(b=>b.topik.some(kelar)),ak=ada.find(b=>b.topik.some(t=>t.id===Save.s.akhir))||ada[ada.length-1];
    p.innerHTML='<h1>Latihan</h1>';
    if(ak){const g=el('button','utama',`${ak.t}<small>${ak.n}, 6 soal</small>`);g.onclick=()=>main([ak],6);p.append(g);if(ada.length>1){const c=el('button','sisi lbr','Campur semua yang udah lewat');c.onclick=()=>main(ada,8);p.append(c);}}
    p.append(el('h2','','Semua chapter'));
    BAB.forEach(b=>{const n=b.topik.filter(kelar).length,e=el('button','paket',`<span>${b.n}, ${b.t}</span><small>${n}/${b.topik.length}</small>`);e.onclick=()=>main([b],6);p.append(e);});app.append(p);gulir();};
  const main=(bs,n)=>{const buka=bs.some(b=>b.topik.some(kelar)),B=kocok(bank(bs).filter(x=>!buka||kelar(x.t))).sort((a,b)=>(Save.s.b[a.id]??0)-(Save.s.b[b.id]??0)),gen=bs.flatMap(b=>SOAL[b.id]||[]),ng=gen.length?min(3,floor(n/2)):0,Ls=kocok([...B.slice(0,n-ng),...Array.from({length:ng},()=>({q:bikin(ambil(gen))}))]),N=[];
    const tanya=i=>{app.innerHTML='';const x=Ls[i],p=el('main','lat masuk');p.append(el('div','hit',Ls.map((_,k)=>`<i class="${k<i?(N[k]?'y':'x'):''}"></i>`).join('')));p.append(soalBox(x.q,x.id,{no:x.t?x.t.t:'Hitungan cepat',ulang:x.t?()=>go('t-'+x.t.id,x.q[4]||0):null,tl:i<Ls.length-1?'Soal berikutnya':'Lihat hasil',hasil:ok=>{N[i]=ok;p.querySelectorAll('.hit i')[i].className=ok?'y':'x';},lanjut:()=>i<Ls.length-1?tanya(i+1):hasil()}));app.append(p);gulir();};
    const hasil=()=>{const b=N.filter(Boolean).length,sl=Ls.filter((x,i)=>!N[i]&&x.t).map(x=>x.t)[0],bagus=b>=Ls.length*.7,nt=berikut();app.innerHTML='';const p=el('main','lat masuk',`<h1>${b} dari ${Ls.length} langsung bener</h1><p>${bagus?`Udah nempel.`:`Belum nempel semua, itu wajar.`}</p>`),g=el('button','utama',bagus?(nt?'Lanjut ke '+nt.t:'Balik ke peta'):'Buka '+(sl?sl.t:'peta'));g.onclick=()=>bagus?go(nt?'t-'+nt.id:'peta'):go(sl?'t-'+sl.id:'peta',0);const u=el('button','sisi lbr','Ulang, soalnya beda');u.onclick=()=>main(bs,n);const m=el('button','sisi lbr','Balik ke daftar latihan');m.onclick=menu;p.append(g,u,m);app.append(p);gulir();};tanya(0);};
  menu();return()=>{};
}
