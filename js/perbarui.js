// Update app di HP. Dicek tiap app dibuka, dipasang sendiri kalo udah siap
const Baru={reg:null,siap:0,teks:'',tulis(t){Baru.teks=t;document.querySelectorAll('.versi').forEach(e=>e.textContent=t||Baru.dasar());},dasar:()=>`Versi ${VERSI.n}, ${VERSI.tgl}`,
  async cek(ketuk){if(!Baru.reg)return;if(ketuk)Baru.tulis('Lagi cek versi baru');try{const j=await(await fetch('versi.json?'+Date.now(),{cache:'no-store'})).json(),n='1.'+j.n;if(n===VERSI.n){if(ketuk){Baru.tulis(`Versi ${VERSI.n}, udah paling baru`);setTimeout(()=>Baru.tulis(''),2500);}return;}Baru.tulis(`Lagi ngunduh versi ${n}`);await Baru.reg.update();}catch{if(ketuk){Baru.tulis('Gak ada internet');setTimeout(()=>Baru.tulis(''),2500);}}},
  pakai(){location.reload();}};
if(navigator.serviceWorker&&!window.claude){const ada=!!navigator.serviceWorker.controller;let sekali=0;
  navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>{Baru.reg=r;Baru.cek();}).catch(()=>{});navigator.storage?.persist?.();
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)Baru.cek();});
  navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!ada||sekali)return;sekali=1;if(!document.body.classList.contains('dalam')&&document.querySelector('.peta'))return Baru.pakai();
    const b=el('button','kabar','Versi baru siap. <b>Pake sekarang</b>');b.onclick=Baru.pakai;document.body.append(b);});}
