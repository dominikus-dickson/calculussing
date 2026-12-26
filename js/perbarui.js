// Update app di HP. Dicek tiap app dibuka, dipasang sendiri kalo udah siap
const Baru={reg:null,siap:0,teks:'',tulis(t){Baru.teks=t;document.querySelectorAll('.versi').forEach(e=>e.textContent=t);},bisa:!!navigator.serviceWorker&&!window.claude,
  // abis naik versi, kasih tau sekali
  lapor(){try{const l=localStorage.getItem('versi');localStorage.setItem('versi',VERSI.n);if(l&&l!==VERSI.n)pesan('Udah update ke v'+VERSI.n+'.');}catch{}},
  async cek(ketuk){if(!Baru.reg)return;if(ketuk)Baru.tulis('cek dulu');try{const j=await(await fetch('versi.json?'+Date.now(),{cache:'no-store'})).json(),n='1.'+j.n;if(n===VERSI.n){if(ketuk){Baru.tulis('udah terbaru');setTimeout(()=>Baru.tulis(''),2500);}return;}Baru.tulis(`unduh v${n}`);await Baru.reg.update();}catch{if(ketuk){Baru.tulis('lagi offline');setTimeout(()=>Baru.tulis(''),2500);}}},
  pakai(){location.reload();}};
if(Baru.bisa){const ada=!!navigator.serviceWorker.controller;let sekali=0;
  navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>{Baru.reg=r;Baru.cek();}).catch(()=>{});navigator.storage?.persist?.();
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)Baru.cek();});
  navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!ada||sekali)return;sekali=1;if(!document.body.classList.contains('dalam')&&!$('#lembar').childElementCount&&document.querySelector('.peta,.atur'))return Baru.pakai();
    const b=el('button','kabar','Versi baru siap. <b>Pake sekarang</b>');b.onclick=Baru.pakai;document.body.append(b);});}
