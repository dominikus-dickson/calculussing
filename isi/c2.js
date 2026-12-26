{
// gambar lorong epsilon delta. o.f function, a titik, L limit
const lorong=(p,s,o)=>{const f=o.f,a=o.a,L=o.L,e=s.e,d=s.d,[x0,x1,y0,y1]=o.k;p.ax({x:[[a,o.na||nm(a)]],y:[[L,o.nl||nm(L)]]});
  p.r(x0,L-e,x1,L+e,{c:CO,o:.16,w:0,al:s.ep??1});p.l(x0,L+e,x1,L+e,{c:CO,w:2,d:1,al:s.ep??1});p.l(x0,L-e,x1,L-e,{c:CO,w:2,d:1,al:s.ep??1});p.t('L + ε',x1,L+e,{a:'end',dy:-7,c:CO,s:14,al:s.ep??1});p.t('L − ε',x1,L-e,{a:'end',dy:18,c:CO,s:14,al:s.ep??1});
  const al=s.dl??1;p.r(a-d,y0,a+d,y1,{c:BI,o:.16,w:0,al});p.l(a-d,y0,a-d,y1,{c:BI,w:2,d:1,al});p.l(a+d,y0,a+d,y1,{c:BI,w:2,d:1,al});const kv=(q,a0,b0,z)=>{if(o.putus){p.f(q,a0,a-1e-6,z);p.f(q,a,b0,z);}else p.f(q,a0,b0,z);};kv(f,x0,x1,{w:3,al:.6});
  let bocor=0;const g=p.g;for(let i=0;i<120;i++){const x=a-d+2*d*(i+.5)/120,b=abs(f(x)-L)>=e;if(b)bocor=1;}if(al>.3){kv(x=>abs(f(x)-L)<e?f(x):NaN,a-d,a+d,{c:KN,w:6,n:240,al});kv(x=>abs(f(x)-L)>=e?f(x):NaN,a-d,a+d,{c:'#FF4D5E',w:6,n:240,al});}
  if(o.bol!==0)p.d(a,L,{h:1,r:6,c:KR});if(o.st!==0&&al>.3)p.tp(bocor?(o.bc||'bocor, δ kegedean'):'aman, semua masuk lorong',p.W/2,22,{c:bocor?'#FF8A95':KN,s:15,al});return bocor;};
const lin={f:x=>4*x-5,a:3,L:7,k:[1.6,4.4,2,12.4]}, kd={f:x=>x*x,a:3,L:9,k:[0,5,0,20]}, um={f:x=>.5*x*x+.35*x+.6+.25*sin(2*x),a:1.6,L:0,k:[-.2,3.4,-.2,6],na:'a',nl:'L'};um.L=um.f(1.6);
bab({id:'2',n:'Chapter 2',t:'Precise limits',s:'Kata "deket" diganti angka beneran. Ini bagian yang paling bikin orang nyerah, jadi kita pelan pelan.'},[
{id:'2-1',t:'Definisi ε dan δ',s:'Dikasi toleransi, cari jaraknya',
p:[
{k:'G',h:'Bayangin pabrik baut. Pembeli nentuin toleransi, lu nentuin seberapa teliti mesinnya.',n:'Tantangan dan jawaban',v:{x:um.k.slice(0,2),y:um.k.slice(2),a:'Lorong epsilon dan delta',s:{e:1.2,d:.9,ep:0,dl:0},d(p,s){lorong(p,s,um);}},b:[
 T('ε dibaca **epsilon**, δ dibaca **delta**. Dua duanya cuma nama buat angka positif, biasanya kecil.'),
 T('Pembeli minta baut 10 cm, melesetnya harus **kurang dari ε**. Lu yang harus nyetel mesin. Setelan mesinnya boleh meleset kurang dari **δ**, biar semua bautnya lolos.',{ep:0,dl:0}),
 V('ε','**Tantangannya.** Seberapa deket f(x) harus ke L. Ini lorong **mendatar**, tebalnya ditentuin orang lain.',{ep:1,e:1.2,dl:0}),
 V('δ','**Jawaban lu.** Seberapa deket x harus ke a. Ini lorong **tegak**, lu yang pilih.',{dl:1,d:.36}),
 T('Kalo pembeli makin rewel, ε nya dikecilin. Lu harus tetep bisa jawab, biasanya dengan δ yang lebih kecil.',{e:.5,d:.17}),
 T('**Limit ada** kalo lu selalu bisa jawab, buat tantangan **sekecil apa pun**. Sekali aja lu gak bisa jawab, limit nya bukan L.',{e:.25,d:.085})]},
{k:'T',h:'Definisi resminya, dibaca kata per kata.',n:'For every ε there exists δ',v:{x:um.k.slice(0,2),y:um.k.slice(2),a:'Bagian definisi limit pada grafik',s:{e:.9,d:.28,ep:0,dl:0},g:['d',.05,1.2,x=>abs(x-1.6)],gt:'Tarik lebar δ',d(p,s){lorong(p,s,um);}},b:[
 D('Let $f$ be a function defined on an open interval containing $a$, except possibly at $a$. $\\lim\\limits_{x\\to a}f(x)=L$ if for every $\\epsilon>0$ there exists a number $\\delta>0$ such that $0<|x-a|<\\delta\\ \\Rightarrow\\ |f(x)-L|<\\epsilon$.','Rumusnya harus jalan di kiri dan kanan a. Di a sendiri boleh kosong.'),
 V('for every ε > 0','Tantangan apa pun, bukan cuma satu. Lu gak boleh milih ε sendiri.',{ep:1,dl:0}),
 V('there exists δ > 0','Cukup nemu **satu** δ yang berhasil. Yang lebih kecil dari itu otomatis berhasil juga.',{dl:1}),
 V('0 < |x − a|','x **gak sama** dengan a. Ini alasan limit gak peduli nilai di a.'),
 V('|x − a| < δ','x ada di dalem lorong tegak.',{d:.28}),
 V('⇒ |f(x) − L| < ε','Pasti f(x) ada di dalem lorong mendatar. Coba lebarin δ nya, curve nya **bocor** jadi merah.',{d:.7}),
 J('δ depends on ε, but does not depend on x. Jadi jawaban lu boleh ada ε nya, **gak boleh** ada x nya.',{d:.28})]},
{k:'P',h:'Kapan limit nya gagal? Pas ada satu ε yang gak bisa dijawab.',n:'Heaviside diuji',v:{x:[-2,2],y:[-1,2.2],a:'Heaviside gagal uji epsilon',s:{e:.7,d:.9},g:['d',.06,1.6,x=>abs(x)],gt:'Tarik lebar δ',d(p,s){lorong(p,s,{f:x=>x<0?0:1,a:0,L:.5,k:[-2,2,-1,2.2],na:'0',nl:'½',putus:1,bol:0,bc:'bocor, δ sekecil apa pun'});}},b:[
 T('Coba klaim $\\lim\\limits_{x\\to0}H(x)=\\frac12$. Dikasi ε = 0.7, gampang, semua masuk lorong.',{e:.7,d:.9}),
 T('Sekarang ε = 0.3. Lorongnya dari 0.2 sampe 0.8. Curve nya ada di 0 dan 1, dua duanya di luar. Kecilin δ sekecil apa pun, tetep bocor.',{e:.3,d:.9}),
 T('Ketemu **satu** ε yang gagal, jadi klaimnya jatuh. Negasi dari definisi limit itu ini. **There exists ε > 0 such that for every δ > 0**, ada x dengan $0<|x-a|<\\delta$ tapi $|f(x)-L|\\ge\\epsilon$.',{d:.2})]}],
rs:{e:.5,d:.17,ep:1,dl:1},r:['ε itu tantangan, dikasi orang. δ itu jawaban, lu yang cari.','$0<|x-a|<\\delta\\Rightarrow|f(x)-L|<\\epsilon$.','Harus bisa jawab **semua** ε. Gagal satu, gugur.'],
q:[['Siapa yang dipilih duluan?',['ε','δ','x'],0,'For every ε, there exists δ. ε dateng duluan.',1,'Siapa yang ngasi tantangan?'],
 ['δ = 0.1 berhasil buat suatu ε. δ = 0.05 gimana?',['Berhasil juga','Belum tentu','Gagal'],0,'Lorong tegaknya lebih sempit, jadi pasti masih aman.',1],
 ['Kenapa ada "0 <" di $0<|x-a|<\\delta$?',['Biar x gak sama dengan a','Biar δ positif','Biar ε positif'],0,'Limit gak peduli nilai tepat di a.',1],
 ['Jawaban $\\delta=\\frac{\\epsilon}{x+3}$ boleh?',['Gak boleh','Boleh'],0,'δ gak boleh tergantung x.',1]],
x:'Paham gambarnya dulu itu udah setengah jalan. Sekarang kita latihan **nyari δ nya** pake aljabar.'},

{id:'2-2',t:'Nyari δ',s:'Kerja mundur, tulis maju',
p:[
{k:'H',h:'Mulai dari yang paling gampang. Garis datar.',n:'lim c = c',v:{x:[-1,4],y:[0,4],a:'Fungsi konstan, lalu garis y sama dengan x',s:{e:.7,d:.8,q:0},g:['d',.1,2.2,x=>abs(x-1.5)],d(p,s){if(s.q>.5)lorong(p,s,{f:x=>x,a:1.5,L:1.5,k:[-1,4,-.5,3.5],na:'a',nl:'a'});else lorong(p,s,{f:x=>2,a:1.5,L:2,k:[-1,4,0,4],na:'a',nl:'c'});}},b:[
 T('Show that $\\lim\\limits_{x\\to a}c=c$. Curve nya datar di tinggi c, jadi selalu ada di tengah lorong.',{d:.8}),
 L([r`\text{Let }\epsilon>0.\ \text{Choose }\delta=1.`,'Angka positif apa aja boleh, karena gak ada yang bisa bocor.',{d:1}],[r`0<|x-a|<\delta\ \Rightarrow\ |c-c|=0<\epsilon`,'Selesai. Ini proof lengkapnya.',{d:2}]),
 L([r`\lim_{x\to a}x=a:\ \text{Let }\epsilon>0.\ \text{Choose }\delta=\epsilon.`,'Yang kedua paling gampang. Garisnya naik 1 tiap maju 1.',{q:1,e:.7,d:1.3}],[r`0<|x-a|<\delta\ \Rightarrow\ |x-a|<\delta=\epsilon`,'Slope nya 1, jadi δ sama persis dengan ε. Pas banget nyentuh pojok lorongnya.',{q:1,e:.7,d:.699}])]},
{k:'H',h:'Contoh slide. Garis miring dengan slope 4.',n:'lim (4x − 5) = 7 di x nuju 3',v:{x:lin.k.slice(0,2),y:lin.k.slice(2),a:'Garis 4x minus 5 dengan lorong',s:{e:2.4,d:1},g:['d',.08,1.3,x=>abs(x-3)],gt:'Tarik lebar δ',d(p,s){lorong(p,s,lin);p.tp('ε = '+nm(s.e,1)+'   δ = '+nm(s.d),p.W/2,44,{s:14,c:KR});}},b:[
 T('Slope nya 4. Tiap x geser 1, tingginya geser 4. Jadi biar tingginya meleset kurang dari ε, x cuma boleh meleset kurang dari **seperempatnya**.',{e:2.4,d:1}),
 T('**Coret coretan dulu**, kerja mundur dari yang kita mau.',{d:.6}),
 L([r`|(4x-5)-7|<\epsilon`,'Target akhirnya.'],[r`\Leftrightarrow|4x-12|<\epsilon`,'Rapihin dalemnya.'],[r`\Leftrightarrow4|x-3|<\epsilon`,'Munculin $|x-3|$. Ini **kunci** semua soal ε δ.'],[r`\Leftrightarrow|x-3|<\tfrac{\epsilon}{4}`,'Nah, δ nya ketemu.',{d:.6}]),
 T('**Baru tulis proof nya**, maju ke depan.'),
 L([r`\text{Let }\epsilon>0.\ \text{Choose }\delta=\tfrac{\epsilon}{4}.`,'Selalu mulai dari sini.'],[r`0<|x-3|<\delta\ \Rightarrow\ |(4x-5)-7|=4|x-3|`,'Mulai dari yang diketahui.'],[r`<4\delta=\epsilon`,'Nyampe ke yang diminta.',{e:1.2,d:.3}]),
 J('Coret coretan **bukan** proof. Yang dinilai itu bagian maju, dari Let ε > 0 sampe < ε.')]},
{k:'T',h:'Kerangka yang sama buat hampir semua soal.',n:'Empat langkah tetap',v:{a:'Kerangka pembuktian',s:{i:0},d(p,s){['Let ε > 0','Choose δ = …','0 < |x − a| < δ','⇒ |f(x) − L| < ε'].forEach((t,i)=>{const on=round(s.i)===i;p.kotak(t,.5,.15+.235*i,{w:p.W*.72,h:p.H*.17,sf:1,s:22,g:on?KN:null,c:on?KN:KR,al:i<=round(s.i)?1:.4});if(i<3)p.panah(.5,.24+.235*i,.5,.3+.235*i,{al:i<round(s.i)?1:.3,w:2});});}},b:[
 V('1','**Let ε > 0.** Lu nerima tantangan. Jangan pernah tulis angka khusus buat ε.',{i:0}),
 V('2','**Choose δ = …** Isi hasil coret coretan lu. Boleh ada ε, gak boleh ada x.',{i:1}),
 V('3','**Suppose 0 < |x − a| < δ.** Modal yang boleh dipake.',{i:2}),
 V('4','Hitung $|f(x)-L|$, munculin $|x-a|$, ganti sama δ, sampe ketemu **< ε**.',{i:3}),
 T('Slope yang lebih curam butuh δ yang lebih kecil. Buat $mx+b$ dengan $m\\ne0$, jawabannya selalu $\\delta=\\frac{\\epsilon}{|m|}$.')]}],
rv:1,rs:{e:1.2,d:.3},r:['Kerja **mundur** buat nyari δ, tulis **maju** buat proof nya.','Kuncinya munculin $|x-a|$ di dalem $|f(x)-L|$.','Garis dengan slope m, $\\delta=\\epsilon/|m|$.'],
q:[['$\\lim\\limits_{x\\to2}(3x+1)=7$. δ yang pas?',['ε/3','3ε','ε + 3'],0,'$|3x+1-7|=3|x-2|$.',1,'Slope nya berapa?'],
 ['Proof ε δ yang bener mulai dari?',['Let ε > 0','Let δ > 0','$|f(x)-L|<\\epsilon$'],0,'ε itu tantangan yang diterima duluan.',2],
 ['Buat $f(x)=c$, δ yang boleh?',['Angka positif apa aja','Cuma ε','Cuma 1'],0,'Garis datar gak pernah bocor.',0],
 ['$\\lim\\limits_{x\\to1}(5-2x)=3$. $|f(x)-L|$ sama dengan?',['$2|x-1|$','$-2|x-1|$','$|x-1|$'],0,'$|2-2x|=2|x-1|$. Absolute value gak negatif.',1]],
x:'Garis lurus gampang karena slope nya tetap. Kalo curve nya melengkung, slope nya berubah. Itu yang bikin perlu trik **min**.'},

{id:'2-3',t:'δ buat x²',s:'Trik min yang selalu ditanya',
p:[
{k:'H',h:'Contoh slide. Ada |x + 3| yang ganggu.',n:'lim x² = 9 di x nuju 3',v:{x:kd.k.slice(0,2),y:kd.k.slice(2),a:'Kurva x kuadrat dengan lorong',s:{e:4.5,d:1.6},g:['d',.1,2.6,x=>abs(x-3)],gt:'Tarik lebar δ',d(p,s){lorong(p,s,kd);p.tp('ε = '+nm(s.e,1)+'   δ = '+nm(s.d),p.W/2,44,{s:14});}},b:[
 L([r`|x^2-9|=|x-3|\cdot|x+3|`,'Factor. $|x-3|$ bagus, itu yang dikontrol δ. Tapi $|x+3|$ ikut berubah ubah.',{d:1.6}],[r`=|x-3|\cdot|(x-3)+6|`,'Trik. Tulis $x+3$ pake $x-3$ juga.'],[r`\le|x-3|\cdot(|x-3|+6)`,'Triangle inequality.'],[r`<\delta(\delta+6)`,'Dua duanya udah kepegang δ.',{d:.9}]),
 T('Jadi cukup cari δ yang bikin $\\delta(\\delta+6)\\le\\epsilon$. Persamaan kuadrat? Gak usah. Kita **sepakatin dulu** kalo δ gak boleh lebih dari 1.'),
 L([r`\delta\le1\ \Rightarrow\ \delta+6\le7`,'Sekarang faktor yang ganggu paling gede 7.',{d:1}],[r`\delta\cdot7\le\epsilon\ \Leftarrow\ \delta\le\tfrac{\epsilon}{7}`,'Syarat kedua.',{d:.64}],[r`\delta=\min\{1,\tfrac{\epsilon}{7}\}`,'Ambil yang lebih kecil, biar **dua duanya** kepenuhi.',{e:4.5,d:.64}])]},
{k:'H',h:'Proof lengkapnya, siap ditulis di kertas ujian.',n:'Dari Let sampe < ε',v:{x:kd.k.slice(0,2),y:kd.k.slice(2),a:'Kurva x kuadrat, delta mengikuti epsilon',s:{e:6},g:['e',.5,9,(x,y)=>abs(y-9)],gt:'Tarik tinggi ε',d(p,s){s.d=min(1,s.e/7);lorong(p,s,kd);p.tp('δ = min{1, ε/7} = '+nm(s.d),p.W/2,44,{s:14});}},b:[
 L([r`\text{Let }\epsilon>0.\ \text{Choose }\delta=\min\{1,\tfrac{\epsilon}{7}\}.`,'',{e:6}],[r`0<|x-3|<\delta\ \Rightarrow\ |x^2-9|=|x-3||x+3|`,''],[r`=|x-3|\cdot|(x-3)+6|\le|x-3|(|x-3|+6)`,'Triangle inequality.'],[r`<\delta(\delta+6)\le\delta\cdot7`,'Karena $\\delta\\le1$.',{e:3}],[r`\le\epsilon`,'Karena $\\delta\\le\\frac{\\epsilon}{7}$.',{e:1.5}]),
 T('Tarik ε nya. Pas ε gede, δ mentok di 1. Pas ε kecil, δ ngikut ε/7. Itu gunanya **min**, dua kondisi ditutup sekaligus.',{e:8}),
 T('Angka 1 itu bebas. Lu boleh sepakat δ ≤ 2, nanti pembaginya jadi 8. Dua duanya bener.')]},
{k:'P',h:'Pola umumnya.',n:'Kapan pake min',v:{a:'Pola pembuktian dengan dua faktor',s:{i:0},d(p,s){const i=round(s.i);p.kotak('|f(x) − L|',.5,.16,{sf:1,s:24,g:i===0?KN:null});p.tp('=',p.W*.5,p.H*.35,{s:18});p.kotak('|x − a|',.27,.52,{sf:1,s:24,g:i===1?KN:BI});p.kotak('sisanya',.73,.52,{sf:1,s:24,g:i===2?KN:CO});p.tp('dikontrol δ',p.W*.27,p.H*.72,{s:14,c:BI});p.tp(i>=2?'dibatesin dulu, δ ≤ 1':'masih berubah ubah',p.W*.73,p.H*.72,{s:13,c:CO});p.kotak('δ = min{1, ε / M}',.5,.9,{sf:1,s:20,c:KN,al:i===3?1:.25});}},b:[
 T('Pecah $|f(x)-L|$ jadi $|x-a|$ kali **sisanya**.',{i:0}),
 V('|x − a|','Udah kepegang, < δ.',{i:1}),
 V('Sisanya','Kalo cuma angka, langsung selesai kayak garis lurus. Kalo masih ada x, batesin dulu pake δ ≤ 1 sampe dapet batas atas M.',{i:2}),
 V('Jawaban','$\\delta=\\min\\{1,\\frac{\\epsilon}{M}\\}$.',{i:3}),
 L([r`\lim_{x\to2}(x^2+x)=6`,'Contoh latihan.'],[r`|x^2+x-6|=|x-2||x+3|`,'Factor, pasti ada $x-2$.'],[r`|x-2|<1\Rightarrow1<x<3\Rightarrow|x+3|<6`,'Batesin sisanya, M = 6.'],[r`\delta=\min\{1,\tfrac{\epsilon}{6}\}`,''])]}],
rs:{e:3,d:.43},r:['Pecah jadi $|x-a|$ kali sisanya.','Sisanya dibatesin dulu pake **δ ≤ 1**.','Akhirnya $\\delta=\\min\\{1,\\epsilon/M\\}$.'],
q:[['Kenapa pake min, bukan ε/7 aja?',['δ juga harus ≤ 1 biar sisanya kebatas','Biar rapi','Biar δ positif'],0,'Angka 7 cuma sah kalo δ ≤ 1.',0,'Dari mana datengnya angka 7?'],
 ['$\\lim\\limits_{x\\to3}x^2=9$, ε = 14. δ nya?',['1','2','14'],0,'min{1, 14/7} = min{1, 2} = 1.',1,'Hitung ε/7, terus bandingin sama 1.'],
 ['$|x-5|<1$. Batas atas $|x+5|$?',['11','6','10'],0,'4 < x < 6, jadi x + 5 < 11.',2,'x paling gede berapa?']],
x:'Definisi yang sama tinggal dimodif dikit buat **one-sided** dan **infinite** limits.'},

{id:'2-4',t:'Versi one-sided dan infinite',s:'Ganti lorongnya',
p:[
{k:'T',h:'One-sided. Lorong tegaknya cuma separuh.',n:'Hilangin satu sisi',v:{x:[0,6],y:[-1.2,2.4],a:'Akar x minus 2 dengan lorong satu sisi',s:{e:.9,m:1},g:['e',.25,1.5,(x,y)=>abs(y)],gt:'Tarik tinggi ε',d(p,s){const f=x=>sqrt(max(0,x-2)),d=s.e*s.e;p.ax({x:[2,3,4,5],y:[1]});p.r(0,-s.e,6,s.e,{c:CO,o:.16,w:0});p.l(0,s.e,6,s.e,{c:CO,w:2,d:1});p.l(0,-s.e,6,-s.e,{c:CO,w:2,d:1});p.r(2,-1.2,2+d,2.4,{c:BI,o:.2,w:0});p.l(2+d,-1.2,2+d,2.4,{c:BI,w:2,d:1});p.f(f,2,6,{n:300});p.f(f,2,2+d,{c:KN,w:6,n:200});p.d(2,0,{r:6});p.t('δ = ε²',2+d/2,-1,{c:BI,dy:-2});}},b:[
 D('Right hand limit. For every $\\epsilon>0$ there exists $\\delta>0$ such that $0<x-a<\\delta\\Rightarrow|f(x)-L|<\\epsilon$.','Tanda absolute value di x ilang. x − a harus **positif**, jadi x di kanan.'),
 D('Left hand limit. Ganti jadi $0<a-x<\\delta$.','a − x positif, jadi x di kiri.'),
 T('Contoh slide, $\\lim\\limits_{x\\to2^+}\\sqrt{x-2}=0$. Cuma bisa dari kanan, karena di kiri 2 akarnya gak ada.',{e:.9}),
 L([r`\sqrt{x-2}<\epsilon\ \Leftrightarrow\ 0\le x-2<\epsilon^2`,'Kerja mundur. Kuadratin dua sisi.'],[r`\text{Let }\epsilon>0.\ \text{Choose }\delta=\epsilon^2.`,'',{e:.7}],[r`0<x-2<\delta\ \Rightarrow\ |\sqrt{x-2}-0|=\sqrt{x-2}`,'Akar gak pernah negatif, jadi absolute value nya lepas.'],[r`<\sqrt\delta=\epsilon`,'Selesai.',{e:1.2}])]},
{k:'T',h:'Infinite limit. Lorong mendatarnya diganti garis M.',n:'Setinggi apa pun, bisa dilewatin',v:{x:[-2,2],y:[-1,15],a:'Grafik satu per x kuadrat dengan garis M',s:{m:3},g:['m',1,14,(x,y)=>y],gt:'Tarik tinggi M',d(p,s){const f=x=>1/(x*x),d=1/sqrt(s.m);p.ax({x:[-1,1]});p.r(-d,-1,d,15,{c:BI,o:.18,w:0});p.l(-d,-1,-d,15,{c:BI,w:2,d:1});p.l(d,-1,d,15,{c:BI,w:2,d:1});p.l(-2,s.m,2,s.m,{c:CO,w:3});p.t('M',2,s.m,{dy:-8,a:'end',c:CO});for(const q of[-1,1]){p.f(f,q<0?-2:.01,q<0?-.01:2,{n:300});p.f(f,q<0?-d:.01,q<0?-.01:d,{c:KN,w:6,n:200});}p.t('δ = 1/√M',0,-.6,{c:BI,s:14});}},b:[
 D('$\\lim\\limits_{x\\to a}f(x)=\\infty$ if for every $M>0$ there exists $\\delta>0$ such that $0<|x-a|<\\delta\\Rightarrow f(x)>M$.','Tantangannya sekarang **tinggi**, bukan toleransi. Sebut M segede apa pun, curve nya harus bisa ngelewatin.',{m:3}),
 T('Buat $-\\infty$, tantangannya $M<0$ dan ujungnya $f(x)<M$.'),
 L([r`\frac{1}{x^2}>M\ \Leftrightarrow\ 0<|x|<\tfrac{1}{\sqrt M}`,'Contoh slide, $\\lim\\limits_{x\\to0}\\frac{1}{x^2}=\\infty$. Kerja mundur.',{m:5}],[r`\text{Let }M>0.\ \text{Choose }\delta=\tfrac{1}{\sqrt M}.`,'',{m:9}],[r`0<|x|<\delta\ \Rightarrow\ \tfrac{1}{x^2}>\tfrac{1}{\delta^2}=M`,'Selesai.',{m:13}])]},
{k:'P',h:'Dua tabel kecil yang nyambungin semuanya.',n:'Tinggal ganti dua potong',v:{x:[-3.2,3.2],y:[-2.4,2.4],a:'Dua potong definisi dan gambarnya',s:{i:0,j:0},d(p,s){const i=round(s.i),j=round(s.j),A=['0 < |x − a| < δ','0 < x − a < δ','0 < a − x < δ','x > N'][i],Z=['|f(x) − L| < ε','f(x) > M','f(x) < M'][j],W=p.W,H=p.H,N=.4;
  p.lihat(-3.2,3.2,-2.1,3.1);const x0=i===0||i===2?-1:i===3?N:0,x1=i===3?3.2:i===2?0:1,L=.35,e=.6,M=j===1?.6:-.6,y0=j===0?L-e:j===1?M:-2.1,y1=j===0?L+e:j===1?2.1:M;
  p.ax({x:i===3?[[N,'N']]:i===1?[[0,'a'],[1,'a + δ']]:i===2?[[-1,'a − δ'],[0,'a']]:[[-1,'a − δ'],[0,'a'],[1,'a + δ']]});
  p.r(x0,-2.1,x1,2.1,{c:BI,o:.2,w:0});p.r(-3.2,y0,3.2,y1,{c:CO,o:.18,w:0});for(const x of i===3?[N]:[x0,x1])p.l(x,-2.1,x,2.1,{c:BI,d:1,w:2});if(j===0){p.l(-3.2,L+e,3.2,L+e,{c:CO,d:1,w:2});p.l(-3.2,L-e,3.2,L-e,{c:CO,d:1,w:2});p.t('L',3.2,L,{a:'end',dy:5,c:CO,s:15});}else{p.l(-3.2,M,3.2,M,{c:CO,d:1,w:2});p.t('M',3.2,M,{a:'end',dy:j===1?-7:18,c:CO,s:15});}
  const sg=j===2?-1:1,f=i===3?(j===0?x=>L+.6*Math.exp(-(x-N)*.9)*cos(3*(x-N)):x=>sg*(.6+(x-N)*.55)):(j===0?x=>L+.55*x:x=>sg*.6/abs(x)),ca=i===1?.02:i===3?-.6:-3.2,cb=i===2?-.02:3.2,q=(u,v,z)=>{if(i!==3&&j&&u<0&&v>0){p.f(f,u,-.02,z);p.f(f,.02,v,z);}else p.f(f,u,v,z);};q(ca,cb,{w:3,al:.55,n:300});q(x0===0?.02:x0,x1===0?-.02:x1,{c:KN,w:6,n:300});if(i!==3&&j===0)p.d(0,L,{h:1,r:6,c:KR});
  p.kotak(A,.25,.09,{sf:1,s:19,g:BI,w:W*.42,h:34,bg:'#19181C'});p.tp('⇒',W/2,H*.09+6,{s:19});p.kotak(Z,.75,.09,{sf:1,s:19,g:CO,w:W*.42,h:34,bg:'#19181C'});}},b:[
 T('Semua definisi limit bentuknya sama. **Kalo x di sini, maka f(x) di sana.** Biru itu jatah x, coral itu tujuan f(x). Tinggal ganti potongannya.',{i:0,j:0}),
 B(['Arah x','Syarat x'],[['$x\\to a$','$0<|x-a|<\\delta$'],['$x\\to a^+$','$0<x-a<\\delta$'],['$x\\to a^-$','$0<a-x<\\delta$'],['$x\\to\\infty$','$x>N$']],[{i:0},{i:1},{i:2},{i:3}]),
 B(['Tujuan f(x)','Kesimpulan'],[['L','$|f(x)-L|<\\epsilon$'],['$\\infty$','$f(x)>M$'],['$-\\infty$','$f(x)<M$']],[{j:0},{j:1},{j:2}]),
 T('Baris $x\\to\\infty$ artinya x makin gede tanpa batas. For every $\\epsilon>0$ there exists $N$ such that $x>N\\Rightarrow|f(x)-L|<\\epsilon$. Ini juga exercise di slide.',{i:3,j:0}),
 T('Contoh, $\\lim\\limits_{x\\to a^+}f(x)=\\infty$. For every M > 0 there exists δ > 0 such that $0<x-a<\\delta\\Rightarrow f(x)>M$. Ini exercise yang ada di slide.',{i:1,j:1})]}],
r:['Kanan $0<x-a<\\delta$, kiri $0<a-x<\\delta$.','Infinite limit, ε diganti M, ujungnya $f(x)>M$.','Kerangkanya gak pernah berubah.'],
q:[['$\\lim\\limits_{x\\to a^-}f(x)=L$. Syarat x nya?',['$0<a-x<\\delta$','$0<x-a<\\delta$','$|x-a|<\\delta$'],0,'x di kiri a, jadi a − x yang positif.',0],
 ['$\\lim\\limits_{x\\to5^+}\\sqrt{x-5}=0$. δ nya?',['ε²','√ε','ε'],0,'$\\sqrt{x-5}<\\epsilon$ artinya $x-5<\\epsilon^2$.',0,'Kuadratin dua sisi.'],
 ['$\\lim\\limits_{x\\to0}\\frac{1}{x^2}=\\infty$, M = 100. δ nya?',['0.1','1','10'],0,'$1/\\sqrt{100}$.',1]],
x:'Definisi ini gunanya apa selain bikin pusing? Buat **buktiin limit laws** yang selama ini kita pake gratis.'},

{id:'2-5',t:'Kenapa limit laws bener',s:'Bagi bagi jatah ε',
p:[
{k:'T',h:'Sum law. Jatah ε nya dibagi dua.',n:'Ide yang kepake di mana mana',v:{x:[-2,2],y:[-1,1],a:'Jatah epsilon dibagi dua',s:{s:0,m:0},d(p,s){const y=.35;p.l(-1.8,y,1.8,y,{c:AB,w:12,al:.35});p.l(-1.8,y,-1.8+3.6*(s.s>.5?.5:1),y,{c:KN,w:12});if(s.s>.5)p.l(.03,y,1.8,y,{c:CO,w:12});p.t(s.s>.5?'ε/2 buat f':'seluruh jatah ε',s.s>.5?-.9:0,y,{dy:-20,c:KN});if(s.s>.5)p.t('ε/2 buat g',.9,y,{dy:-20,c:CO});if(s.m>.5){p.l(-1.2,-.5,1.2,-.5,{c:KN,w:9});p.l(-.6,-.72,.6,-.72,{c:CO,w:9});p.t('δ₁',1.2,-.5,{dx:20,dy:5,c:KN});p.t('δ₂',.6,-.72,{dx:20,dy:5,c:CO});p.l(-.6,-.95,.6,-.95,{c:BI,w:5});p.t('δ = min{δ₁, δ₂}',0,-.95,{dy:-6+22,c:BI,s:13});}}},b:[
 D('Suppose $\\lim\\limits_{x\\to a}f(x)=L$ and $\\lim\\limits_{x\\to a}g(x)=M$. Then $\\lim\\limits_{x\\to a}(f(x)+g(x))=L+M$.',''),
 T('Total melesetnya f + g gak bakal lebih dari meleset f **ditambah** meleset g. Itu triangle inequality. Jadi kasih f jatah ε/2, kasih g jatah ε/2. Totalnya aman, di bawah ε.',{s:1}),
 T('f minta $\\delta_1$, g minta $\\delta_2$. Dua duanya harus puas, jadi ambil yang **lebih kecil**.',{m:1}),
 BK('Full proof, sum law',[[r`\text{Let }\epsilon>0.`,''],[r`0<|x-a|<\delta_1\Rightarrow|f(x)-L|<\tfrac\epsilon2`,'Ada, karena limit f sama dengan L.'],[r`0<|x-a|<\delta_2\Rightarrow|g(x)-M|<\tfrac\epsilon2`,'Ada, karena limit g sama dengan M.'],[r`\delta=\min\{\delta_1,\delta_2\}`,''],[r`|(f(x)+g(x))-(L+M)|`,'Kumpulin f sama L, g sama M.'],[r`\le|f(x)-L|+|g(x)-M|`,'Triangle inequality.'],[r`<\tfrac\epsilon2+\tfrac\epsilon2=\epsilon`,'']]),
 BK('Full proof, difference law',[[r`f(x)-g(x)=f(x)+(-1)g(x)`,'Tulis ulang jadi penjumlahan.'],[r`\lim_{x\to a}(f(x)-g(x))=L+(-1)M=L-M`,'Sum law plus constant multiple.']]),
 BK('Full proof, constant multiple',[[r`c=0:\ \lim 0=0`,'Udah beres.'],[r`c\ne0:\ |cf(x)-cL|<\epsilon\Leftrightarrow|f(x)-L|<\tfrac{\epsilon}{|c|}`,'Kerja mundur.'],[r`0<|x-a|<\delta\Rightarrow|f(x)-L|<\tfrac{\epsilon}{|c|}`,'Pake tantangan ε/|c| ke f.'],[r`\Rightarrow|cf(x)-cL|=|c||f(x)-L|<\epsilon`,'']])]},
{k:'P',h:'Product law. Triknya, perkalian diubah jadi kuadrat.',n:'AB dari dua kuadrat',v:{eq:1,x:[-.3,4.6],y:[-.3,3.3],a:'Kotak A tambah B kuadrat',s:{m:0},d(p,s){const a=2,b=1;p.r(0,0,3,3,{c:UN,o:.3});for(const [x,y,w,h]of[[0,1,1,2],[1,2,2,1],[2,0,1,2],[0,0,2,1]])p.r(x,y,x+w,y+h,{c:KN,o:.32*s.m,al:s.m});p.r(1,1,2,2,{c:'#17131C',o:.8*s.m,w:0,al:s.m});p.t('A + B',0,1.5,{dx:-10,a:'end',al:1-s.m});p.t('A',1,0,{dy:20,c:BI,s:17});p.t('B',2.5,0,{dy:20,c:CO,s:17});p.t('A',0,2,{dx:-13,dy:6,c:BI,s:17,al:s.m});p.t('B',0,.5,{dx:-13,dy:6,c:CO,s:17,al:s.m});for(const [x,y]of[[.5,2],[2,2.5],[2.5,1],[1,.5]])p.t('AB',x,y,{dy:6,s:16,al:s.m});p.t(s.m>.5?'4 kotak AB':'(A + B)²',3.95,1.6,{c:KN,s:15});p.t('A − B',1.5,1.5,{s:12,dy:4,al:s.m});}},b:[
 F(r`AB=\tfrac14\big[(A+B)^2-(A-B)^2\big]`,'Kotak gede dikurang kotak kecil di tengah, sisanya empat persegi panjang AB.',{m:1}),
 T('Jadi cukup buktiin satu hal. **Kalo f nuju L, maka $f^2$ nuju $L^2$.** Sisanya tinggal sum law.'),
 BK('Full proof, product law',[[r`\lim f=0\Rightarrow\lim f^2=0`,'Lemma 1. Minta $|f(x)|<\\sqrt\\epsilon$, dapet $|f(x)|^2<\\epsilon$.'],[r`g=f-L\Rightarrow f^2=g^2+2Lg+L^2`,'Lemma 2. $\\lim g=0$, jadi $\\lim g^2=0$.'],[r`\lim f^2=0+2L\cdot0+L^2=L^2`,''],[r`\lim(fg)=\tfrac14\big[(L+M)^2-(L-M)^2\big]=LM`,'Pake identity di atas.']]),
 BK('Full proof, quotient law',[[r`\lim g=1\Rightarrow\lim\tfrac1g=1`,'Lemma. Targetnya $\\frac{|g(x)-1|}{|g(x)|}<\\epsilon$.'],[r`|g(x)-1|<\tfrac12\Rightarrow g(x)>\tfrac12`,'Tantangan pertama ke g, biar penyebutnya gak mepet 0. Dapet $\\delta_1$.'],[r`|g(x)-1|<\tfrac\epsilon2`,'Tantangan kedua. Dapet $\\delta_2$.'],[r`\tfrac{|g(x)-1|}{|g(x)|}<\tfrac{\epsilon/2}{1/2}=\epsilon`,'Dengan $\\delta=\\min\\{\\delta_1,\\delta_2\\}$.'],[r`f_1=\tfrac fM,\ g_1=\tfrac gM\Rightarrow\lim g_1=1`,'Buat M umum yang gak 0, bagi dulu sama M.'],[r`\lim\tfrac fg=\lim f_1\cdot\tfrac{1}{g_1}=\tfrac LM\cdot1=\tfrac LM`,''] ])]},
{k:'P',h:'Inequality ikut kebawa ke limit nya. Tapi tandanya melunak.',n:'Dan proof Squeeze yang salah',v:{x:[-2,2],y:[-1,4],a:'Dua fungsi, yang satu selalu di atas',s:{t:.9},g:['t',0,1.6,(x,y)=>max(0,y-1)],gt:'Tarik jaraknya',d(p,s){const g=x=>.4*x*x+1-.2,f=x=>g(x)+s.t+.5*x*x*.8;p.ax({x:[[0,'a']]});p.f(f,-2,2,{c:CO});p.f(g,-2,2,{c:BI});p.d(0,f(0),{h:1,c:CO});p.d(0,g(0),{h:1,c:BI});p.t('L',0,f(0),{dx:18,dy:-6,c:CO});p.t('M',0,g(0),{dx:18,dy:20,c:BI});}},b:[
 D('Suppose $f(x)\\ge g(x)$ for all $x$ in an open interval containing $a$, except possibly at $a$. If $\\lim\\limits_{x\\to a}f(x)=L$ and $\\lim\\limits_{x\\to a}g(x)=M$, then $L\\ge M$.','',{t:.9}),
 BK('Full proof, kenapa inequality kebawa',[[r`\text{Suppose }f(x)\ge0\text{ for }0<|x-a|<r,\ \lim_{x\to a}f(x)=L`,'Buktiin dulu yang simpel, L ≥ 0.'],[r`\text{Assume }L<0.\ \text{Take }\epsilon=-L>0.`,'Anggep kebalikannya dulu.'],[r`0<|x-a|<\delta\Rightarrow|f(x)-L|<-L\Rightarrow f(x)<0`,'Dari definisi limit.'],[r`0<|x-a|<\min\{r,\delta\}\Rightarrow0\le f(x)<0`,'Gak mungkin. Jadi $L\\ge0$.'],[r`h(x)=f(x)-g(x)\ge0\Rightarrow L-M\ge0`,'Pake hasil tadi ke h.']]),
 BK('Full proof, f = g di sekitar a bikin limit nya sama',[[r`f(x)=g(x)\text{ for }0<|x-a|<r`,''],[r`0<|x-a|<\delta_1\Rightarrow|f(x)-L|<\epsilon`,'Dari limit f.'],[r`\delta=\min\{r,\delta_1\}`,'Dua syarat, ambil yang kecil.'],[r`0<|x-a|<\delta\Rightarrow|g(x)-L|=|f(x)-L|<\epsilon`,'Jadi limit g juga L. Ini theorem yang dipake waktu nyoret 0/0.']]),
 J('Kalo $f(x)>g(x)$, kesimpulannya **tetep** $L\\ge M$, bukan $L>M$. Contoh $x^2>0$ buat $x\\ne0$, tapi limit nya dua duanya 0.',{t:0}),
 T('Dari sini banyak yang nulis proof Squeeze begini. $f\\le g$ jadi $L\\le M$, $g\\le h$ jadi $M\\le L$, berarti M = L. **Slide bilang ini proof yang salah.** Kenapa? Karena dia udah nganggep $\\lim g$ **ada**, padahal itu yang mau dibuktiin.'),
 BK('Full proof, Squeeze Theorem',[[r`0<|x-a|<r\Rightarrow f(x)\le g(x)\le h(x)`,'Daerah tempat g kejepit.'],[r`0<|x-a|<\delta_1\Rightarrow-\epsilon<f(x)-L`,'Dari limit f.'],[r`0<|x-a|<\delta_2\Rightarrow h(x)-L<\epsilon`,'Dari limit h.'],[r`\delta=\min\{r,\delta_1,\delta_2\}`,'Tiga syarat, ambil paling kecil.'],[r`-\epsilon<f(x)-L\le g(x)-L\le h(x)-L<\epsilon`,'g kejepit juga di lorong ε.'],[r`\Rightarrow|g(x)-L|<\epsilon`,'Jadi limit g **ada** dan sama dengan L.']])]}],
rs:{s:1,m:1},r:['Jatah ε boleh dibagi, δ diambil **min** nya.','Inequality $>$ di function jadi $\\ge$ di limit.','Squeeze harus buktiin limit nya **ada**, gak boleh nganggep duluan.'],
q:[['f minta $\\delta_1=0.3$, g minta $\\delta_2=0.1$. δ buat f + g?',['0.1','0.3','0.4'],0,'Ambil yang lebih kecil, dua duanya puas.',0],
 ['$f(x)>0$ buat semua $x\\ne a$ dan limit nya L. Pasti?',['$L\\ge0$','$L>0$','$L=0$'],0,'Contoh $x^2$ di 0, limit nya 0.',2,'Coba $f(x)=x^2$ di a = 0.'],
 ['Proof Squeeze lewat $L\\le M\\le L$ salah karena?',['Nganggep $\\lim g$ ada','Tandanya kebalik','Lupa ε'],0,'Itu justru yang harus dibuktiin.',2]],
x:'**Chapter 2 kelar**, bagian paling abstrak udah lewat. Chapter 3 balik ke jalan lagi. Kapan jalannya **nyambung tanpa putus**?'}
],{'epsilon':'$\\epsilon$, toleransi buat f(x). Tantangan yang dikasi ke lu.','delta':'$\\delta$, jarak buat x. Jawaban lu, tergantung ε, gak tergantung x.','precise definition of limit':'For every $\\epsilon>0$ there exists $\\delta>0$ such that $0<|x-a|<\\delta\\Rightarrow|f(x)-L|<\\epsilon$.'});
SOAL['2']=[
 ()=>{const m=acak(2,9),b=acak(1,9),a=acak(1,5),o=kocok([`ε/${m}`,`${m}ε`,`ε + ${m}`]);return [`$\\lim\\limits_{x\\to${a}}(${m}x+${b})=${m*a+b}$. δ nya?`,o,o.indexOf(`ε/${m}`),`$|f(x)-L|=${m}|x-${a}|$, jadi δ = ε/${m}.`];},
 ()=>{const M=acak(2,9),e=ambil([M*.5,M,M*2,M*3]),d=min(1,e/M);return susun(`δ = min{1, ε/${M}}. Kalo ε = ${nm(e)}, δ nya?`,d,[e/M===d?1.5:e/M,e,.25],`ε/${M} = ${nm(e/M)}. Ambil yang lebih kecil dari itu sama 1.`);},
 ()=>{const a=acak(2,6);return susun(`$|x-${a}|<1$. $|x+${a}|$ paling gede di bawah?`,2*a+1,[2*a,a+1,2*a-1],`x < ${a+1}, jadi x + ${a} < ${2*a+1}.`);}];
}
