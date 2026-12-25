// Kamus. Tiap istilah punya satu kelompok. Yang gak disebut di sini masuk Calculus
const KMP='set,element,subset,open interval,closed interval,function,domain,codomain,range,image,graph,composite,one-to-one,even,odd,piecewise,polynomial,degree,rational function,slope,radian,conjugate,completing the square,triangle inequality,counterexample'.split(',');
const KMA="cosh,sinh,floor,heaviside function,bernoulli's equation,singular solution,logistic function,carrying capacity,half-life,velocity,instantaneous velocity,speed,acceleration,annulus,frustum,reduction formula,universal trigonometric substitution".split(',');
const KMJ=k=>KMP.includes(k)?'Prereq':KMA.includes(k)?'Extra':'Calculus';
const KMN=k=>k==='ln'?k:k==='ode'?'ODE':k==='linear ode'?'Linear ODE':/theorem|^bernoulli|^heaviside|^euler|^riemann|^l'h/.test(k)?k.replace(/(^| )(?!of )([a-z])/g,(_,a,b)=>a+b.toUpperCase()).replace("L'hô","L'Hô").replace('Sum','sum').replace('Number','number').replace('Function','function').replace('Equation','equation'):k[0].toUpperCase()+k.slice(1);
let kmF='All';
function kamus(){const app=$('#app');app.innerHTML='';const p=el('main','lat masuk kms','<h1>Kamus</h1><div class="atas"><input id="cari" type="search" placeholder="Cari istilah" aria-label="Cari istilah"><div class="saring" role="group" aria-label="Filter"></div></div><div class="km"></div>'),h=p.querySelector('.km'),I=p.querySelector('input'),S=p.querySelector('.saring'),A=el('div','abjad'),G=el('div','gelem');G.hidden=true;A.setAttribute('aria-hidden','true');app.append(p,A,G);
  const kk=Object.keys(KAMUS).filter(k=>k!=='direct substitution').sort((a,b)=>a.localeCompare(b));let H=[];
  const isi=()=>{const q=I.value.trim().toLowerCase(),L=kk.filter(k=>(kmF==='All'||KMJ(k)===kmF)&&(!q||k.includes(q)));H=[...new Set(L.map(k=>k[0].toUpperCase()))];
    h.innerHTML=H.map(c=>`<div class="hf" data-h="${c}">${c}</div>`+L.filter(k=>k[0].toUpperCase()===c).map(k=>`<div class="kt"><b>${KMN(k)}</b>${kmF==='All'&&KMJ(k)!=='Calculus'?`<small>${KMJ(k)}</small>`:''}<p>${tx(KAMUS[k])}</p></div>`).join('')).join('')||'<p class="kd">Gak ketemu.</p>';A.innerHTML=H.map(c=>`<span>${c}</span>`).join('');
    S.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===kmF));tanda();};
  // deretan huruf, dipencet atau ditarik
  const atur=()=>{const a=app.getBoundingClientRect(),t=p.querySelector('.atas').offsetHeight;A.style.top=a.top+t+8+'px';A.style.height=a.height-t-16+'px';};
  let kini='';const nyala=c=>{if(c===kini)return;kini=c;[...A.children].forEach(s=>s.classList.toggle('on',s.textContent===c));};
  const tanda=()=>{const b=p.querySelector('.atas').getBoundingClientRect().bottom+30;let c=H[0]||'';for(const e of h.querySelectorAll('.hf'))if(e.getBoundingClientRect().top<b)c=e.dataset.h;kini=null;nyala(c);};
  const pergi=y=>{const B=[...A.children];if(!B.length)return;const a=B[0].getBoundingClientRect(),z=B[B.length-1].getBoundingClientRect(),i=jepit(floor((y-a.top)/((z.bottom-a.top)/B.length)),0,B.length-1),c=H[i],e=h.querySelector(`[data-h="${c}"]`);app.scrollTop+=e.getBoundingClientRect().top-p.querySelector('.atas').getBoundingClientRect().bottom;kini=null;nyala(c);G.textContent=c;G.hidden=false;const r=B[i].getBoundingClientRect();G.style.top=(r.top+r.bottom)/2+'px';};
  let tarik=0;A.onpointerdown=e=>{e.preventDefault();tarik=1;A.setPointerCapture(e.pointerId);pergi(e.clientY);};A.onpointermove=e=>{if(tarik)pergi(e.clientY);};A.onpointerup=A.onpointercancel=()=>{tarik=0;G.hidden=true;};
  const gs=()=>{if(!tarik)tanda();};app.addEventListener('scroll',gs,{passive:true});
  ['All','Calculus','Prereq','Extra'].forEach(f=>{const b=el('button','',f);b.onclick=()=>{kmF=f;isi();gulir();};S.append(b);});I.oninput=()=>{isi();gulir();};
  isi();gulir();atur();const ro=new ResizeObserver(()=>{atur();tanda();});ro.observe(app);return()=>{ro.disconnect();app.removeEventListener('scroll',gs);};}
