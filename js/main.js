// Pindah layar dan lembar bawah
let tutupLama=null;
function lembar(k){const M=$('#lembar');M.innerHTML='';M.append(k);M.hidden=false;M.onclick=e=>{if(e.target===M)lembarTutup();};k.querySelector('button')?.focus({preventScroll:true});}
function lembarTutup(){const M=$('#lembar');M.hidden=true;M.innerHTML='';}
const LAYAR={peta,latihan,mental,kamus,setting};
function go(n,...a){lembarTutup();const tp=/^t-(.+)$/.exec(n||'');if(!tp&&!LAYAR[n])n='peta';tutupLama?.();tutupLama=null;document.querySelectorAll('#nav [data-go]').forEach(b=>b.dataset.go===n?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));document.body.classList.toggle('dalam',!!tp);if(location.hash.slice(1)!==n)history.replaceState(null,'','#'+n);tutupLama=tp?topik(tp[1],...a):LAYAR[n](...a);}
document.querySelectorAll('#nav [data-go]').forEach(b=>b.onclick=()=>go(b.dataset.go));
// istilah bisa dipencet di mana aja
document.addEventListener('click',e=>{const w=e.target.closest('.ist');if(!w)return;e.stopPropagation();const k=el('div'),d=KAMUS[w.dataset.w];k.setAttribute('role','dialog');k.innerHTML=`<small class="kc">Istilah</small><h2>${w.dataset.w}</h2><p class="kd">${d?tx(d):'Belum ada di kamus.'}</p><button class="sisi lbr">Oke</button>`;k.querySelector('button').onclick=lembarTutup;lembar(k);},true);
addEventListener('keydown',e=>{if(e.key==='Escape')lembarTutup();});
// tahan tarikan di ujung atas dan bawah, biar halamannya gak ikut ketarik
{let x=0,y=0;document.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY;},{passive:true});
document.addEventListener('touchmove',e=>{if(e.touches.length>1)return;const dx=e.touches[0].clientX-x,dy=e.touches[0].clientY-y;if(abs(dx)>abs(dy))return;let s=e.target.nodeType===1?e.target:e.target.parentElement;while(s&&s!==document.body&&!(s.scrollHeight>s.clientHeight+1&&/auto|scroll/.test(getComputedStyle(s).overflowY)))s=s.parentElement;
  if((!s||s===document.body||(dy>0&&s.scrollTop<=0)||(dy<0&&s.scrollTop+s.clientHeight>=s.scrollHeight-1))&&e.cancelable)e.preventDefault();},{passive:false});}
addEventListener('hashchange',()=>go(location.hash.slice(1)));
addEventListener('load',()=>{Save.load();Atur.pasang();Baru.lapor();go(location.hash.slice(1)||'peta');Save.siap=Promise.race([Save.cloud(),new Promise(r=>setTimeout(r,5000))]);});
