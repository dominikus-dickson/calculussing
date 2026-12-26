{
// Pemanasan. Modal yang dipake terus sampe Chapter 10
const vt=t=>62+26*sin(t*1.5+.4)+14*sin(t*3.1), jr=(a,b)=>{let s=0;for(let i=0;i<60;i++)s+=vt(a+(b-a)*(i+.5)/60)*(b-a)/60;return s;};
const jam=(p,cx,cy,R,val,al)=>{const g=p.g;g.save();g.globalAlpha*=al;g.fillStyle='rgba(14,11,28,.62)';g.beginPath();g.arc(cx,cy,R,0,7);g.fill();for(let i=0;i<=12;i++){const a=PI*.8+PI*1.4*i/12;g.strokeStyle=i%2?AB:KR;g.lineWidth=i%2?1.5:2.5;g.beginPath();g.moveTo(cx+cos(a)*R*.84,cy+sin(a)*R*.84);g.lineTo(cx+cos(a)*R*.94,cy+sin(a)*R*.94);g.stroke();}const a=PI*.8+PI*1.4*jepit(val/120,0,1);g.strokeStyle=KN;g.lineWidth=4;g.beginPath();g.moveTo(cx-cos(a)*10,cy-sin(a)*10);g.lineTo(cx+cos(a)*R*.74,cy+sin(a)*R*.74);g.stroke();g.fillStyle=KR;g.beginPath();g.arc(cx,cy,6,0,7);g.fill();g.restore();};
const dash={langit:1,a:'Dashboard mobil, speedometer dan odometer',s:{t:0,sp:1,od:1},lt:26,l:(s,u)=>{s.t=u*.16;},d(p,s){const R=min(p.W*.2,p.H*.31),v=vt(s.t%4),km=jr(0,s.t);p.bintang();jam(p,p.W*.27,p.H*.4,R,v,s.sp);p.tp(round(v)+'',p.W*.27,p.H*.4+R*.66,{sf:1,s:26,c:KN,al:s.sp});p.tp('km per jam',p.W*.27,p.H*.4+R+20,{s:13,c:AB,al:s.sp});
  p.kotak('',.73,.38,{w:R*2,h:R*1.05,al:s.od});p.tp(km.toFixed(1),p.W*.73,p.H*.38+12,{sf:1,s:40,c:UN,al:s.od});p.tp('km total',p.W*.73,p.H*.38+R*.52+22,{s:13,c:AB,al:s.od});
  const y=p.H*.9;p.g.fillStyle='#18171A';p.g.fillRect(0,y,p.W,p.H);p.g.strokeStyle=KR;p.g.setLineDash([16,18]);p.g.lineDashOffset=s.t*420;p.g.lineWidth=2;p.g.globalAlpha=.6;p.g.beginPath();p.g.moveTo(0,y+12);p.g.lineTo(p.W,y+12);p.g.stroke();p.g.setLineDash([]);p.g.globalAlpha=1;p.mp(p.W*.42,y+2,0,.6,s.t*60);}};
const datar=t=>60;
bab({id:'p',n:'Pemanasan',t:'Modal awal',s:'Alat kecil yang bakal kepake terus. Gak ada kalkulus dulu, cuma biar nanti gak kesandung.'},[
{id:'p1',t:'Kalkulus itu buat apa',s:'Satu mobil, dua angka',
p:[
{k:'G',h:'Seluruh kalkulus itu soal hubungan dua angka di dashboard mobil.',n:'Speedometer dan odometer',v:dash,b:[
 T('Lupain rumus dulu. Bayangin lu lagi nyetir ke rumah temen. Di dashboard ada dua angka yang terus berubah.',{sp:1,od:1}),
 V('Kiri','Speedometer. Dia jawab lu **secepat apa sekarang**. Dia gak peduli lu udah jalan berapa jauh.',{sp:1,od:.15}),
 V('Kanan','Odometer. Dia jawab lu **udah sejauh apa**. Dia ngumpulin semuanya dan gak pernah turun.',{sp:.15,od:1}),
 T('Pertanyaan besarnya cuma dua. Kalo lu cuma dikasi angka kanan, bisa gak tau angka kiri? Dan kalo cuma dikasi angka kiri, bisa gak tau angka kanan?',{sp:1,od:1})]},
{k:'H',h:'Jarak itu area di bawah garis kecepatan.',n:'60 kali 2, terus pas gak bisa dikali',v:{x:[0,2.1],y:[0,120],a:'Grafik kecepatan terhadap waktu',s:{w:0,ar:0,n:0,al:0,nt:0},d(p,s){const f=t=>datar(t)*(1-s.w)+(62+26*sin(t*3+.4)+14*sin(t*6.2))*s.w;p.ax({x:[1,2],y:[30,60,90,120],nx:'jam',ny:'km per jam'});if(s.n<1)p.a(f,0,2,{al:s.ar});else p.riem(f,0,2,s.n,{m:'m',al:s.al});p.f(f,0,2);p.t('60 × 2 = 120 km',1,28,{al:s.nt,s:17});}},b:[
 T('Misal lu jalan stabil **60 km per jam** selama **2 jam**. Jaraknya gampang, 60 × 2 = 120 km.',{w:0,ar:0,nt:0}),
 T('Sekarang lihat gambarnya. Kotak di bawah garis itu tingginya 60, lebarnya 2. Area nya juga 60 × 2. Jadi **jarak sama dengan area di bawah garis kecepatan**. Inget ini, nanti kepake di Chapter 6.',{ar:1,nt:1}),
 T('Masalahnya, mobil beneran gak stabil. Naik, turun, macet, ngebut. Mau dikali berapa? 60? 90? 30? Rumus kecepatan kali waktu langsung mati di sini.',{w:1,nt:0,ar:.25}),
 T('Akalnya, **potong waktunya kecil kecil**. Dalam sepotong kecil, kecepatannya hampir gak sempet berubah, jadi boleh dianggap tetap. Tiap potong balik jadi kotak yang gampang.',{ar:0,n:6,al:1}),
 T('Makin tipis potongannya, makin pas. Kalimat ^^makin tipis, makin pas^^ itu yang nanti punya nama resmi, **limit**.',{n:40})]},
{k:'T',h:'Derivative sama integral itu saling kebalikan.',n:'Dua nama yang bakal lu denger terus',v:{x:[0,4],y:[0,1],a:'Grafik kecepatan di atas, grafik jarak di bawah',s:{t:1.2,m:0,ar:0},g:['t',.25,3.8],d(p,s){const g=p.g,Yv=t=>p.H*.42-vt(t)*p.H*.0031,D=jr(0,4),Yd=t=>p.H*.92-jr(0,t)/D*p.H*.36,gar=(f,c)=>{g.strokeStyle=c;g.lineWidth=4;g.beginPath();for(let i=0;i<=100;i++){const t=4*i/100;i?g.lineTo(p.X(t),f(t)):g.moveTo(p.X(t),f(t));}g.stroke();};
  g.globalAlpha*=s.ar*.45;g.fillStyle=UN;g.beginPath();g.moveTo(p.X(0),p.H*.42);for(let i=0;i<=60;i++){const t=s.t*i/60;g.lineTo(p.X(t),Yv(t));}g.lineTo(p.X(s.t),p.H*.42);g.fill();g.globalAlpha=1;
  for(const y of[p.H*.42,p.H*.92]){g.strokeStyle=AB;g.globalAlpha=.5;g.lineWidth=1.5;g.beginPath();g.moveTo(p.X(0),y);g.lineTo(p.X(4),y);g.stroke();g.globalAlpha=1;}gar(Yv,KN);gar(Yd,UN);g.setLineDash([3,6]);g.strokeStyle=KR;g.globalAlpha=.6;g.lineWidth=1.5;g.beginPath();g.moveTo(p.X(s.t),12);g.lineTo(p.X(s.t),p.H*.94);g.stroke();g.setLineDash([]);g.globalAlpha=1;
  const x=p.X(s.t),y=Yd(s.t),m=(Yd(s.t+.01)-Yd(s.t-.01))/(p.X(s.t+.01)-p.X(s.t-.01)),L=52/hypot(1,m);g.globalAlpha=s.m;g.strokeStyle=KN;g.lineWidth=5;g.beginPath();g.moveTo(x-L,y-L*m);g.lineTo(x+L,y+L*m);g.stroke();g.globalAlpha=1;
  for(const [Y,c]of[[Yv(s.t),KN],[y,UN]]){g.fillStyle=c;g.beginPath();g.arc(x,Y,7,0,7);g.fill();}p.tp('kecepatan '+round(vt(s.t)),20,24,{a:'start',c:KN,s:14});p.tp('jarak '+jr(0,s.t).toFixed(0)+' km',20,p.H*.52,{a:'start',c:UN,s:14});}},b:[
 T('Dua grafik ini mobil yang sama. Atas kecepatannya, bawah jaraknya. Tarik garis tegaknya buat lihat satu momen yang sama.',{t:1.2,m:0,ar:0}),
 V('Turun','Dari jarak ke kecepatan. Makin curam grafik jaraknya, makin ngebut mobilnya. Nyari kemiringan ini namanya [[derivative]].',{m:1,ar:0,t:2.1}),
 V('Naik','Dari kecepatan ke jarak. Kumpulin area di bawah grafik kecepatan, dapet jarak yang ditempuh. Nyari area ini namanya [[integral]].',{m:0,ar:1,t:3}),
 T('Bolak balik, kayak kali dan bagi. Hubungan ini punya nama keren di Chapter 6, **Fundamental Theorem of Calculus**. Tapi idenya udah lu pegang sekarang.',{m:1,ar:1})]}],
r:['**Derivative** jawab secepat apa berubahnya sekarang.','**Integral** jawab udah kekumpul berapa.','Dua duanya dikerjain pake satu akal, potong kecil kecil sampe pas. Itu **limit**.'],
q:[['Grafik jarak lu lagi mendatar. Artinya mobilnya?',['Berhenti','Ngebut','Mundur'],0,'Jaraknya gak nambah, jadi kecepatannya 0.',2,'Grafik mendatar artinya angkanya gak berubah.'],
 ['Mobil jalan 80 km per jam selama 3 jam. Area di bawah grafik kecepatannya?',['240','83','160'],0,'Kotaknya tinggi 80, lebar 3. Itu juga jaraknya, 240 km.',1,'Area kotak itu tinggi kali lebar.'],
 ['Cuma dikasi speedometer, mau tau jarak. Pake apa?',['Integral','Derivative','Gak bisa'],0,'Jarak itu area di bawah grafik kecepatan, jadi integral.',2]],
x:'Urutan MA2002 itu **function, limit, continuous, derivative, integral**. Tiap langkah butuh alat dari langkah sebelumnya. Sebelum itu, kita rapihin modal kecil dulu, mulai dari cara baca simbol.'},

{id:'p2',t:'Baca simbol matematika',s:'Biar slide gak kayak bahasa alien',
p:[
{k:'G',h:'Simbol itu cuma singkatan. Baca keras keras, langsung jadi kalimat biasa.',n:'Empat simbol paling sering muncul',v:{a:'Kartu simbol',s:{i:0},d(p,s){const A=[['∈','ada di dalem'],['⇒','kalo gitu pasti'],['⇔','bolak balik berlaku'],['|x|','jarak ke 0']];A.forEach(([a,b],i)=>{const f=.5+.5*max(0,1-abs(s.i-i)),x=.14+.24*i;p.kotak(a,x,.42,{sf:1,s:a.length>1?30:40,w:p.W*.2,h:p.H*.42,c:f>.8?KN:KR,g:f>.8?KN:null,al:.45+.55*f});p.tp(b,p.W/2,p.H*.84,{s:17,c:KR,al:max(0,1-abs(s.i-i)*2)});});}},j:2000,b:[
 V('$x\\in A$','Dibaca **x is an element of A**. x ada di dalem kumpulan A.',{i:0}),
 V('$P\\Rightarrow Q$','Dibaca **P implies Q**. Kalo P bener, Q pasti bener. Belum tentu kebalikannya.',{i:1}),
 V('$P\\Leftrightarrow Q$','Dibaca **P if and only if Q**. Dua arah, P bikin Q dan Q bikin P.',{i:2}),
 V('$|x|$','Dibaca **absolute value of x**. Jarak x ke 0, jadi gak pernah negatif.',{i:3}),
 T('Yang paling sering bikin orang salah di soal true or false itu **⇒**. Hujan ⇒ jalanan basah. Tapi jalanan basah belum tentu hujan, bisa aja ada yang nyuci mobil.',{i:1})]},
{k:'T',h:'Tiga kata yang nentuin segalanya. For every, there exists, dan if.',n:'Quantifier dan counterexample',v:{a:'Kumpulan titik, satu titik beda sendiri',s:{m:0,z:0},d(p,s){for(let i=0;i<24;i++){const x=.12+(i%8)*.108,y=.26+floor(i/8)*.24,b=i===13;p.bulat(x,y,p.H*.055,{isi:b&&s.z>.5?CO:KR,o:b&&s.z>.5?1:.25+.6*(s.m>=1?1:i===5?1:0)*1,c:b&&s.z>.5?CO:null});}p.tp(s.z>.5?'satu yang gagal udah cukup':s.m>=1?'semuanya harus':'satu aja cukup',p.W/2,p.H*.93,{c:KN,s:15});}},b:[
 V('for every','Harus berlaku buat **semua**, tanpa kecuali. Sering juga ditulis **for all** atau **for any**.',{m:1,z:0}),
 V('there exists','Cukup ada **satu** yang berhasil.',{m:0,z:0}),
 T('Akibatnya enak banget buat soal. Mau bilang kalimat **for every** itu **false**? Cukup kasih **satu** contoh yang gagal. Namanya [[counterexample]].',{m:1,z:1}),
 J('Kasih contoh yang berhasil **gak pernah** cukup buat buktiin kalimat for every. Sejuta contoh yang cocok pun belum jadi proof.',{z:1})]},
{k:'P',h:'Kebalikan dari satu kalimat itu beda dari kalimatnya.',n:'Converse dan contrapositive',v:{a:'Diagram P dan Q',s:{m:0},d(p,s){const m=round(s.m);p.kotak(m===2?'not Q':m===1?'Q':'P',.24,.48,{sf:1,s:30,w:p.W*.3,h:p.H*.36,g:m===1?CO:KN});p.kotak(m===2?'not P':m===1?'P':'Q',.76,.48,{sf:1,s:30,w:p.W*.3,h:p.H*.36,g:m===1?CO:KN});p.panah(.42,.48,.58,.48,{c:m===1?CO:KN,w:4});p.tp(['P ⇒ Q','Q ⇒ P, belum tentu','not Q ⇒ not P, pasti ikut bener'][m],p.W/2,p.H*.9,{s:15,c:m===1?CO:KN});}},b:[
 T('Ambil kalimat ini. **Kalo x = 3, maka $x^2=9$.** Ini bener.',{m:0}),
 V('Converse','Dibalik mentah mentah. Kalo $x^2=9$, maka x = 3. **Belum tentu**, bisa aja x = −3.',{m:1}),
 V('Contra positive','Dibalik dan dua duanya di-not. Kalo $x^2\\ne 9$, maka $x\\ne 3$. **Selalu ikut bener.**',{m:2}),
 T('Nanti di Chapter 4 ada theorem **differentiable ⇒ continuous**. Contrapositive nya langsung kepake. Gak continuous ⇒ gak differentiable. Tapi converse nya salah, dan itu jebakan favorit.',{m:2})]}],
r:['$P\\Rightarrow Q$ cuma satu arah. $\\Leftrightarrow$ dua arah.','**For every** dijatuhin pake satu **counterexample**.','Contrapositive selalu ikut bener, converse belum tentu.'],
q:[['Buat nunjukkin "for every x, $x^2>x$" itu false, lu butuh?',['Satu x yang gagal','Semua x gagal','Rumus umum'],0,'Satu counterexample cukup, misalnya x = 0.5, karena 0.25 lebih kecil dari 0.5.',1,'Kalimatnya bilang semua. Berapa yang harus bocor biar kalimatnya jatuh?'],
 ['"$P\\Rightarrow Q$" bener. Mana yang pasti bener juga?',['Kalo not Q, maka not P','Kalo Q, maka P','Kalo not P, maka not Q'],0,'Itu contrapositive nya, selalu senasib sama kalimat aslinya.',2,'Coba pake hujan dan jalanan basah.'],
 ['$x\\in A$ artinya?',['x ada di dalem A','x sama dengan A','A ada di dalem x'],0,'Dibaca x is an element of A.',0]],
x:'Simbol |x| tadi bakal kepake terus buat ngomong "deket". Kita kenalan bener bener sama dia sekarang.'},

{id:'p3',t:'|x| dan inequality',s:'Absolute value itu jarak',
p:[
{k:'G',h:'|x − a| itu jarak dari x ke a. Udah, itu doang.',n:'Garis angka dan jarak',v:{x:[-5,7],y:[-1,1],a:'Garis angka dengan titik x dan a',s:{x:3,a:0,r:0},g:['x',-4.8,6.8],d(p,s){p.ax({x:[-4,-2,0,2,4,6],y:null});if(s.r>0.05){p.r(s.a-s.r,-.22,s.a+s.r,.22,{c:KN,o:.28,w:0});p.d(s.a-s.r,0,{h:1});p.d(s.a+s.r,0,{h:1});}p.l(s.a,.42,s.x,.42,{c:BI,w:5});p.t('jarak '+nm(abs(s.x-s.a),1),(s.x+s.a)/2,.42,{dy:-14,c:BI});p.d(s.a,0,{c:KR,r:8});p.t('a',s.a,0,{dy:38});p.d(s.x,0,{c:BI,r:10});p.t('x',s.x,0,{dy:38,c:BI});}},b:[
 T('Taruh dua point di garis angka. $|x-a|$ itu panjang jalan dari x ke a. Jarak gak pernah negatif, mau x di kiri atau di kanan.',{x:3,a:0}),
 V('$|3|=3$','Dari 3 ke 0, jalannya 3 langkah.',{x:3,a:0}),
 V('$|-3|=3$','Dari −3 ke 0 juga 3 langkah. Makanya |−3| = 3.',{x:-3,a:0}),
 V('$|5-2|=3$','Jarak 5 ke 2 itu 3. Kalo dibalik, |2 − 5|, hasilnya tetep 3.',{x:5,a:2}),
 T('Kalo ada tulisan $|x+1|$, baca sebagai $|x-(-1)|$. Jadi itu jarak x ke **−1**, bukan ke 1.',{x:2,a:-1})]},
{k:'H',h:'|x − a| < r artinya x nginep di sekitar a, jaraknya kurang dari r.',n:'Buka tanda absolute value',v:{x:[-5,7],y:[-1,1],a:'Interval di garis angka',s:{x:2,a:0,r:3},g:['x',-4.8,6.8],d(p,s){p.ax({x:[-4,-2,0,2,4,6],y:null});const m=abs(s.x-s.a)<s.r;p.r(s.a-s.r,-.24,s.a+s.r,.24,{c:KN,o:.28,w:0});for(const q of[-1,1]){p.d(s.a+q*s.r,0,{h:1});p.t(nm(s.a+q*s.r),s.a+q*s.r,0,{dy:-24,c:KN});}p.d(s.a,0,{c:KR,r:7});p.d(s.x,0,{c:BI,r:10});p.t(m?'x masuk':'x di luar',s.x,0,{dy:42,c:BI});}},b:[
 L([r`|x|<3`,'Jarak x ke 0 kurang dari 3.',{a:0,r:3,x:2}],[r`-3<x<3`,'Jadi x kejepit di antara −3 dan 3. Ini bentuk yang udah dibuka.']),
 L([r`|x-2|<1`,'Jarak x ke 2 kurang dari 1.',{a:2,r:1,x:2.6}],[r`-1<x-2<1`,'Pola yang sama, isinya kejepit di antara −1 dan 1.'],[r`1<x<3`,'Tambah 2 di semua sisi. Pas sama gambarnya.']),
 L([r`|2x-6|<4`,'Ada angka 2 di depan x. Keluarin dulu.',{a:3,r:2,x:4}],[r`2|x-3|<4`,'Karena 2x − 6 = 2(x − 3), dan |2| = 2.'],[r`|x-3|<2`,'Bagi 2. Sekarang kebaca, jarak x ke 3 kurang dari 2.'],[r`1<x<5`,'']),
 J('Kebalikannya beda bentuk. $|x|>3$ artinya x **jauh** dari 0, jadi x > 3 **atau** x < −3. Dua potong terpisah, bukan satu yang kejepit.',{a:0,r:3,x:4.6})]},
{k:'T',h:'Dua aturan inequality yang paling sering kelewat.',n:'Kapan tandanya kebalik, dan triangle inequality',v:{x:[-6,6],y:[-1,1],a:'Dua angka di garis angka, dikali minus satu',s:{f:0,m:0},d(p,s){const q=1-2*s.f,a=2*q,b=4*q;p.ax({x:[-4,-2,0,2,4],y:null});if(s.m<.5){p.d(a,0,{c:BI,r:9});p.d(b,0,{c:CO,r:9});p.t(nm(a,1),a,0,{dy:-18,c:BI});p.t(nm(b,1),b,0,{dy:-18,c:CO});p.t(s.f>.5?'−2 > −4':'2 < 4',0,.75,{c:KN,s:18});}else{p.l(0,.3,3,.3,{c:BI,w:6});p.l(3,.3,-1+(1-s.k)*4,.55,{c:CO,w:6});p.t('|a + b| ≤ |a| + |b|',0,.86,{c:KN,s:17});}}},b:[
 V('Kali minus','Kalo dua sisi dikali atau dibagi angka **negatif**, tandanya **kebalik**. 2 < 4, tapi −2 > −4. Garis angkanya kayak dicerminin.',{f:1,m:0}),
 V('1 per x','Kalo dua duanya **positif**, 2 < 4 bikin $\\frac12>\\frac14$. Pembagi makin gede, hasil makin kecil.',{f:0,m:0}),
 D('For any $a,b\\in\\mathbb R$, $|a|-|b|\\le|a+b|\\le|a|+|b|$.','Namanya [[triangle inequality]]. Jalan muter gak pernah lebih pendek dari jalan lurus. Kalo a dan b searah, pas sama. Kalo berlawanan, |a + b| jadi lebih kecil.',{m:1}),
 BK('Full proof, triangle inequality',[[r`ab\le|ab|`,'Satu angka gak pernah lebih gede dari absolute value nya.'],[r`a^2+2ab+b^2\le|a|^2+2|a||b|+|b|^2`,'Kali 2, terus tambah $a^2+b^2$ di dua sisi. Inget $a^2=|a|^2$.'],[r`(a+b)^2\le(|a|+|b|)^2`,'Dua sisi ternyata kuadrat sempurna.'],[r`|a+b|\le|a|+|b|`,'Ambil akar dua sisi. Selesai yang kanan.'],[r`|a|=|(a+b)+(-b)|\le|a+b|+|b|`,'Buat yang kiri, pake hasil barusan. Pindahin |b|, dapet $|a|-|b|\\le|a+b|$.']])]}],
r:['$|x-a|$ itu **jarak** x ke a.','$|x-a|<r$ sama dengan $a-r<x<a+r$.','Kali negatif, tanda inequality **kebalik**.'],
q:[['$|x-5|<2$ artinya?',['$3<x<7$','$-2<x<2$','$x<7$'],0,'Jarak x ke 5 kurang dari 2, jadi dari 3 sampe 7.',1,'Pusatnya di 5. Mundur 2 dan maju 2.'],
 ['$|x+4|$ itu jarak x ke?',['−4','4','0'],0,'$|x+4|=|x-(-4)|$.',0,'Tulis dulu jadi bentuk |x − sesuatu|.'],
 ['$-2x<6$ artinya?',['$x>-3$','$x<-3$','$x>3$'],0,'Bagi −2, tandanya kebalik.',2,'Pembaginya negatif. Apa yang terjadi sama tandanya?'],
 ['$|a+b|$ paling gede bisa sama dengan?',['$|a|+|b|$','$|a|-|b|$','$|ab|$'],0,'Itu triangle inequality, pas kalo a dan b searah.',2]],
x:'Jarak ini bahasa utama Chapter 2. $|x-a|<\\delta$ dan $|f(x)-L|<\\epsilon$ dua duanya cuma ngomongin jarak.'},

{id:'p4',t:'Trig dari circle',s:'sin, cos, tan tanpa hafalan',
p:[
{k:'G',h:'Titik yang muter di circle. cos itu posisi datarnya, sin itu tingginya.',n:'Satu titik yang muter',v:{eq:1,x:[-1.6,1.6],y:[-1.15,1.15],a:'Unit circle dengan titik yang berputar',s:{t:PI/6,sc:.4,cc:.4},g:['t',0,2*PI,(x,y)=>(Math.atan2(y,x)+2*PI)%(2*PI)],d(p,s){const x=cos(s.t),y=sin(s.t),nol=v=>abs(v)<.005?0:v;p.ax({});p.par(cos,sin,0,2*PI,{w:2.5,al:.7});p.par(t=>.24*cos(t),t=>.24*sin(t),0,s.t,{c:KN,w:4});p.l(0,0,x,y,{w:3});p.l(0,0,x,0,{c:BI,w:6,al:.25+.75*s.cc});p.l(x,0,x,y,{c:CO,w:6,al:.25+.75*s.sc});p.d(x,y,{c:KN,r:9});if(abs(x)>.3)p.t('cos',x/2,0,{dy:y>=0?20:-10,c:BI,al:s.cc});if(abs(y)>.3)p.t('sin',x,y/2,{dx:x>=0?10:-10,dy:5,a:x>=0?'start':'end',c:CO,al:s.sc});p.tp('cos = '+nm(nol(x)),14,28,{a:'start',c:BI,s:16});p.tp('sin = '+nm(nol(y)),14,52,{a:'start',c:CO,s:16});p.tp(DJ(s.t),p.W-14,40,{a:'end',sf:1,s:36,c:KN});}},b:[
 T('Mulai dari ujung kanan circle, terus muter ke kiri. **Seberapa jauh lu muter** itu sudutnya. Sekarang lu ada di **30°**.',{t:PI/6,sc:.4,cc:.4}),
 V('$\\cos$','Posisi **datar** lu sekarang. Di 60°, lu cuma setengah langkah ke kanan. Kanan positif, kiri negatif.',{t:PI/3,cc:1,sc:0}),
 V('$\\sin$','**Tinggi** lu sekarang. Atas positif, bawah negatif.',{t:PI/3,cc:0,sc:1}),
 V('90°','Seperempat puteran. Lu di paling atas, jadi sin nya 1 dan cos nya 0.',{t:PI/2,cc:1,sc:1}),
 V('180°','Setengah puteran. Lu di ujung kiri, jadi cos nya −1 dan sin nya 0.',{t:PI}),
 V('360°','Muter penuh, balik ke tempat awal. Makanya nilai sin dan cos **ngulang terus**.',{t:2*PI})]},
{k:'H',h:'Cukup hafal dua segitiga, sisanya tinggal dicerminin.',n:'Nilai yang paling sering keluar',v:{eq:1,x:[-1.6,1.6],y:[-1.15,1.2],a:'Unit circle di sudut istimewa',s:{t:PI/6},d(p,s){const x=cos(s.t),y=sin(s.t),G=round(s.t*180/PI),N={0:['','1'],30:['1/2','√3/2'],45:['1/√2','1/√2'],60:['√3/2','1/2'],90:['1',''],120:['√3/2','−1/2']}[G];p.ax({});p.par(cos,sin,0,2*PI,{w:2.5,al:.7});for(const q of[0,30,45,60,90,120,180]){const u=q*PI/180,k=G===q;p.d(cos(u),sin(u),{r:4,al:.8});const c=cos(u),z=sin(u);if(!k&&!(G<90&&q<G))p.t(q+'°',c*1.09,z*1.09,{s:12.5,c:AB,a:abs(c)<.05?'middle':c>0?'start':'end',dy:q===0||q===180?-8:3});}
  p.par(t=>.2*cos(t),t=>.2*sin(t),0,s.t,{c:KN,w:3});p.l(0,0,x,y);p.l(0,0,x,0,{c:BI,w:6});p.l(x,0,x,y,{c:CO,w:6});p.d(x,y,{c:KN,r:9});p.t(G+'°',x*1.13,y*1.13,{s:20,c:KN,a:abs(x)<.05?'middle':x>0?'start':'end',dy:G===0?-10:5});if(N){p.t(N[1],x/2,0,{dy:21,s:16,c:BI});if(N[0])p.t(N[0],x,y/2,{dx:x>0?10:-10,dy:3,s:16,c:CO,a:x>0?'start':'end'});}p.tp('tinggi = sin',14,26,{a:'start',s:13,c:CO});p.tp('datar = cos',14,46,{a:'start',s:13,c:BI});}},b:[
 B(['Sudut','sin','cos','tan'],[['0°','0','1','0'],['30°','$\\frac12$','$\\frac{\\sqrt3}{2}$','$\\frac{1}{\\sqrt3}$'],['45°','$\\frac{1}{\\sqrt2}$','$\\frac{1}{\\sqrt2}$','1'],['60°','$\\frac{\\sqrt3}{2}$','$\\frac12$','$\\sqrt3$'],['90°','1','0','gak ada']],[{t:0},{t:PI/6},{t:PI/4},{t:PI/3},{t:PI/2}]),
 T('Cara cepet ngingetnya, baca kolom sin dari atas. $\\frac{\\sqrt0}{2},\\frac{\\sqrt1}{2},\\frac{\\sqrt2}{2},\\frac{\\sqrt3}{2},\\frac{\\sqrt4}{2}$. Kolom cos sama persis, cuma dibaca dari bawah.',{t:PI/4}),
 T('Lewat dari 90°, lu udah di sisi kiri, jadi cos nya **negatif**. Contoh $\\cos120^\\circ=-\\frac12$, karena titiknya cerminan dari 60°.',{t:2*PI/3})]},
{k:'T',h:'Radian itu cuma nama lain buat sudut yang sama.',n:'Kenapa di soal ada π',v:{eq:1,x:[-1.75,1.75],y:[-1.2,1.2],a:'Panjang busur sebagai radian',s:{t:PI/3,b:0},g:['t',.02,2*PI,(x,y)=>(Math.atan2(y,x)+2*PI)%(2*PI)],d(p,s){const x=cos(s.t),y=sin(s.t),G=round(s.t*180/PI),R={30:'π/6',45:'π/4',57:'1',60:'π/3',90:'π/2',120:'2π/3',180:'π',360:'2π'}[G]||nm(s.t);p.ax({});p.par(cos,sin,0,2*PI,{w:2,al:.45});p.par(cos,sin,0,s.t,{c:BI,w:8});p.par(t=>.26*cos(t),t=>.26*sin(t),0,s.t,{c:KN,w:4});p.l(0,0,1,0,{w:3,al:.7});p.l(0,0,x,y,{w:3});p.t('1',.55,0,{dy:20,s:15});p.d(x,y,{c:KN,r:8});const m=s.t/2;p.t(DJ(s.t),.42*cos(m),.42*sin(m),{dy:6,s:19,c:KN,a:cos(m)>.3?'start':cos(m)<-.3?'end':'center'});p.tp('sudut',14,24,{a:'start',s:13,c:AB});p.tp(DJ(s.t),14,54,{a:'start',sf:1,s:32,c:KN});p.tp('panjang busur',p.W-14,24,{a:'end',s:13,c:AB});p.tp(R,p.W-14,54,{a:'end',sf:1,s:32,c:BI});}},b:[
 T('Derajat ngitung **bukaan sudutnya**, yang kuning. Radian ngukur **panjang jalan di pinggirnya**, yang biru. Titiknya sama persis.',{t:PI/3}),
 F(r`180^\circ=\pi\ \text{ radian}`,'Ini satu satunya yang perlu dihafal. Setengah puteran.',{t:PI}),
 B(['Derajat','Radian','Caranya'],[['30°','$\\frac{\\pi}{6}$','180 ÷ 6'],['45°','$\\frac{\\pi}{4}$','180 ÷ 4'],['60°','$\\frac{\\pi}{3}$','180 ÷ 3'],['90°','$\\frac{\\pi}{2}$','180 ÷ 2'],['360°','$2\\pi$','180 × 2']],[{t:PI/6},{t:PI/4},{t:PI/3},{t:PI/2},{t:2*PI}]),
 T('Jadi tiap ketemu π di soal, **ganti aja π nya jadi 180°**. Contoh $\\frac{2\\pi}{3}$ jadi $\\frac{2\\times180^\\circ}{3}=120^\\circ$.',{t:2*PI/3}),
 J('Di ujian lu **tetep nulis radian**. Rumus kayak $\\frac{d}{dx}\\sin x=\\cos x$ cuma bener kalo x nya radian. Derajat buat ngebayangin, radian buat jawaban.',{t:1})]},
{k:'T',h:'Rumus trig yang bakal lu panggil terus.',n:'Identity dan empat function lainnya',v:{eq:1,x:[-1.4,2.4],y:[-1.05,1.5],a:'Segitiga di dalam unit circle',s:{t:.85,py:0,tn:0},d(p,s){const x=cos(s.t),y=sin(s.t);p.ax({});p.par(cos,sin,0,2*PI,{w:2.5,al:.6});p.l(0,0,x,0,{c:BI,w:5});p.l(x,0,x,y,{c:CO,w:5});p.l(0,0,x,y,{w:4});p.t('1',x/2,y/2,{dx:-12,dy:-6});p.l(1,0,1,tan(s.t),{c:KN,w:5,al:s.tn});p.l(x,y,1,tan(s.t),{d:1,al:s.tn});p.t('tan x',1,tan(s.t)/2,{dx:12,a:'start',c:KN,al:s.tn});p.t('sin² + cos² = 1',1.75,-.6,{c:KN,al:s.py});}},b:[
 F(r`\sin^2x+\cos^2x=1`,'Ini cuma Pythagoras. Sisi datar cos, sisi tegak sin, sisi miring 1.',{py:1,tn:0}),
 F(r`\tan x=\frac{\sin x}{\cos x},\quad \cot x=\frac{\cos x}{\sin x}`,'tan itu seberapa miring garis dari pusat ke titik lu, naiknya dibagi majunya. Gak ada kalo cos x = 0.',{py:0,tn:1}),
 F(r`\sec x=\frac{1}{\cos x},\quad \csc x=\frac{1}{\sin x}`,'Cuma singkatan dari satu per.'),
 F(r`1+\tan^2x=\sec^2x`,'Dari Pythagoras tadi, dibagi $\\cos^2x$. Kepake banget di Chapter 8.',{tn:1}),
 F(r`\sin(a+b)=\sin a\cos b+\cos a\sin b`,'Coba 30° sama 60°. $\\frac12\\cdot\\frac12+\\frac{\\sqrt3}{2}\\cdot\\frac{\\sqrt3}{2}=1$, dan $\\sin90^\\circ$ emang 1. Kepake di Chapter 4.'),
 F(r`\cos(a+b)=\cos a\cos b-\sin a\sin b`,'Perhatiin tandanya minus.'),
 F(r`\sin 2x=2\sin x\cos x`,'Isi a = b = x di rumus sin tadi. Tes di 30°, kiri $\\frac{\\sqrt3}{2}$, kanan $2\\cdot\\frac12\\cdot\\frac{\\sqrt3}{2}$, sama.'),
 F(r`\cos 2x=1-2\sin^2x=2\cos^2x-1`,'Isi a = b = x di rumus cos, dapet $\\cos^2x-\\sin^2x$. Terus ganti $\\cos^2x$ pake $1-\\sin^2x$, atau $\\sin^2x$ pake $1-\\cos^2x$. Ini penyelamat buat integral $\\sin^2x$.'),
 J('$\\sin^2x$ artinya $(\\sin x)^2$. Tapi $\\sin^{-1}x$ **bukan** $\\frac{1}{\\sin x}$. Itu inverse nya, nanti di Chapter 7.')]}],
r:['cos itu posisi datar, sin itu tinggi, di circle berjari jari 1.','$\\sin^2x+\\cos^2x=1$ itu Pythagoras.','180° itu π radian. Ketemu π di soal, ganti jadi 180° buat ngebayangin.'],
q:[['$\\sin30^\\circ$ berapa?',['$\\frac12$','$\\frac{\\sqrt3}{2}$','1'],0,'Di 30° tingginya setengah.',1,'30° itu baru muter dikit. Tingginya kecil atau gede?'],
 ['$\\cos\\pi$ berapa?',['−1','1','0'],0,'π itu 180°, setengah puteran. Lu ada di ujung kiri.',2,'Setengah puteran dari kanan, lu ada di mana?'],
 ['$1+\\tan^2x$ sama dengan?',['$\\sec^2x$','$\\cos^2x$','1'],0,'Pythagoras dibagi $\\cos^2x$.',3],
 ['$\\tan\\frac{\\pi}{2}$?',['Gak ada','0','1'],0,'$\\frac{\\pi}{2}$ itu 90°. cos nya 0, gak bisa dibagi 0.',1,'tan itu sin per cos. Di 90°, cos nya berapa?']],
x:'Tinggal satu modal lagi, aljabar yang bakal lu ulang ratusan kali di soal limit dan integral.'},

{id:'p5',t:'Aljabar yang kepake terus',s:'Factor, conjugate, gabung pecahan',
p:[
{k:'H',j:2600,h:'Selisih kuadrat. Gunting, puter, tempel.',n:'Dari mana (a − b)(a + b)',v:{eq:1,cepat:3.4,pb:26,x:[-1.1,7.5],y:[-.75,5.3],a:'Kotak a kuadrat dipotong b kuadrat, sisanya disusun jadi persegi panjang',s:{m:0},d(p,s){
 const a=5,b=2,h=a-b,m=s.m,st=(u,v)=>{const q=jepit((m-u)/(v-u),0,1);return q*q*(3-2*q);},pot=st(.1,.9),wr=st(1.1,1.8),gs=st(2.1,2.95),ak=st(3.1,3.9),g=p.g,UB=campur(UN,BI,wr);
 const kt=(x,y,w,t,c,sd)=>{g.save();g.translate(p.X(x),p.Y(y));g.rotate(sd);const X=abs(p.X(w)-p.X(0)),Y=abs(p.Y(t)-p.Y(0));g.fillStyle=c;g.globalAlpha*=.5;g.fillRect(-X/2,-Y/2,X,Y);g.restore();};
 const gr=(x,y,w,t,c,sd,al)=>{g.save();g.globalAlpha*=al;g.translate(p.X(x),p.Y(y));g.rotate(sd);const X=abs(p.X(w)-p.X(0)),Y=abs(p.Y(t)-p.Y(0));g.strokeStyle=c;g.lineWidth=2;g.strokeRect(-X/2,-Y/2,X,Y);g.restore();};
 // bekas kotak awal, biar keliatan asalnya
 if(pot>0){p.l(0,h,0,a,{d:1,w:2,c:AB,al:gs*.7});p.l(0,a,a,a,{d:1,w:2,c:AB,al:.7*pot});p.l(a,a,a,h,{d:1,w:2,c:AB,al:.7*pot});}
 // pojok b² yang dibuang
 p.r(h,h,a,a,{c:campur(UN,CO,pot),o:.5,w:pot>.05?1.5:0,al:1-gs});
 kt(a/2,h/2,a,h,UN,0);
 const bx=h/2+(a+b/2-h/2)*gs+sin(PI*gs)*.5,by=h+b/2+(h/2-h-b/2)*gs+sin(PI*gs)*1.1,sd=PI/2*gs;kt(bx,by,h,b,UB,sd);
 gr(a/2,h/2,a,h,UN,0,wr);gr(bx,by,h,b,UB,sd,wr);gr(a/2,a/2,a,a,UN,0,1-pot);
 if(ak>0){g.save();g.globalAlpha*=ak;g.strokeStyle=KN;g.lineWidth=3;g.strokeRect(p.X(0),p.Y(h),p.X(a+b)-p.X(0),p.Y(0)-p.Y(h));g.restore();}
 p.t('a²',a/2,a/2,{sf:1,s:40,dy:12,al:1-pot});p.t('b²',h+b/2,h+b/2,{sf:1,s:28,dy:9,al:pot*(1-gs)});
 p.t('a',a/2,0,{dy:20,s:17});p.t('a',0,a/2,{dx:-14,dy:6,s:17,al:1-pot});
 p.t('b',a,h+b/2,{dx:13,dy:6,s:17,al:pot*(1-gs)});p.t('b',h+b/2,a,{dy:-8,s:17,al:pot*(1-gs)});
 p.t('a − b',0,h/2,{dx:-8,dy:6,s:15,a:'end',al:wr});p.t('b',0,h+b/2,{dx:-14,dy:6,s:17,al:wr*(1-gs)});p.t('a − b',h/2,a,{dy:-8,s:15,al:wr*(1-gs)});
 p.t('b',a+b/2,0,{dy:20,s:17,al:gs});p.t('(a − b)(a + b)',(a+b)/2,h/2,{sf:1,s:30,dy:10,c:KN,al:ak});}},b:[
 L([r`a^2`,'Mulai dari kotak gede. Sisinya a, jadi luasnya a kali a.',{m:0}],
  [r`a^2-b^2`,'Gunting kotak kecil di pojok. Sisinya b, luasnya b². Yang kita cari itu luas **sisanya**.',{m:1}],
  [r`a(a-b)+b(a-b)`,'Sisanya dibelah dua. Ungu di bawah, biru di atas. Dua duanya punya sisi yang sama, yaitu a − b.',{m:2}],
  [r`(a-b)\text{ ketemu }(a-b)`,'Puter yang biru, tempel di samping yang ungu. Pas, karena tingginya sama.',{m:3}],
  [r`a^2-b^2=(a-b)(a+b)`,'Jadi satu persegi panjang. Tingginya a − b, lebarnya a + b. Luasnya **gak berubah**, cuma bentuknya yang pindah.',{m:4}]),
 F(r`5^2-2^2=(5-2)(5+2)`,'Coba pake angka. Kiri 25 − 4 = 21. Kanan 3 × 7 = 21. Sama.',{m:4})]},
{k:'H',j:2600,h:'Factor. Cari yang bisa dicoret.',n:'Pola lain yang sering muncul',v:{eq:1,yaw:-.62,pit:.42,x:[-1.1,7.5],y:[-.75,5.3],a:'Gambar tiap pola factor',s:{g:0,t:0,c:0},d(p,s){const al=i=>jepit(1-abs(s.g-i)*2,0,1),g=p.g;
 let k=al(0);if(k>0){const a=3,b=1.7,x=.9;p.r(x,0,x+a,a,{c:UN,al:k});p.r(x+a,0,x+a+b,a,{c:BI,al:k});p.r(x,a,x+a,a+b,{c:BI,al:k});p.r(x+a,a,x+a+b,a+b,{c:CO,al:k});p.t('a²',x+a/2,a/2,{sf:1,s:36,dy:11,al:k});p.t('ab',x+a+b/2,a/2,{sf:1,s:26,dy:8,al:k});p.t('ab',x+a/2,a+b/2,{sf:1,s:26,dy:8,al:k});p.t('b²',x+a+b/2,a+b/2,{sf:1,s:26,dy:8,al:k});p.t('a',x+a/2,0,{dy:20,s:17,al:k});p.t('b',x+a+b/2,0,{dy:20,s:17,al:k});p.t('a',x,a/2,{dx:-14,dy:6,s:17,al:k});p.t('b',x,a+b/2,{dx:-14,dy:6,s:17,al:k});}
 k=al(1);if(k>0){const a=2,b=.95,t=s.t*.45,M=[],bx=(x0,y0,z0,x1,y1,z1,c)=>{const q=a/2;[x0,y0,z0,x1,y1,z1]=[x0-q,y0-q,z0-q,x1-q,y1-q,z1-q];const f=(n,...P)=>M.push({p:P,n,c,al:k});f([1,0,0],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1],[x1,y0,z1]);f([-1,0,0],[x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0]);f([0,1,0],[x0,y1,z0],[x0,y1,z1],[x1,y1,z1],[x1,y1,z0]);f([0,-1,0],[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1]);f([0,0,1],[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]);f([0,0,-1],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0],[x1,y0,z0]);},h=a-b;
  bx(0,-t,0,a,h-t,a,UN);bx(0,h,-t,a,a,h-t,BI);bx(-t,h,h,h-t,a,a,CO);
  const S=min(p.H*.215,p.W*.165);p.tiga(M,{yaw:s.yaw,pit:s.pit,s:S,d:14,lt:k,x:p.W*.37,y:p.H*.5});
  [['a²',UN],['ab',BI],['b²',CO]].forEach(([q,c],i)=>{const y=p.H*(.32+.17*i);g.save();g.globalAlpha*=k;g.fillStyle=c;g.beginPath();g.roundRect(p.W*.7,y-13,16,16,4);g.fill();g.restore();p.tp(q+' × (a − b)',p.W*.7+24,y+1,{s:15,a:'start',al:k});});}
 k=al(2);if(k>0){p.kotak('−2',.36,.5,{sf:1,s:34,w:84,h:66,g:BI,al:k});p.kotak('−3',.64,.5,{sf:1,s:34,w:84,h:66,g:BI,al:k});p.tp('dikali jadi 6',p.W/2,p.H*.2,{s:17,c:KN,al:k});p.tp('ditambah jadi −5',p.W/2,p.H*.86,{s:17,c:KN,al:k});p.panah(.37,.36,.46,.24,{al:k,c:AB});p.panah(.63,.36,.54,.24,{al:k,c:AB});p.panah(.37,.64,.46,.77,{al:k,c:AB});p.panah(.63,.64,.54,.77,{al:k,c:AB});}
 k=al(3);if(k>0){g.save();g.globalAlpha*=k;p.lihat(-1,5.4,0,8.6);p.ax({x:[3],y:[6]});p.f(x=>x+3,-1,5.4,{c:UN});p.l(3,0,3,6,{d:1,w:2,c:AB});p.l(0,6,3,6,{d:1,w:2,c:AB});p.d(3,6,{h:1,c:KN,r:8});p.t('y = x + 3',4.5,7.5,{dx:-14,a:'end',s:16});p.t('bolong di x = 3',3,6,{dx:16,dy:16,a:'start',s:15,c:KN});g.restore();}}},b:[
 F(r`a^2+2ab+b^2=(a+b)^2`,'Kotak dengan sisi a + b. Isinya a², b², dan **dua** buah ab. Kalo tandanya minus, $a^2-2ab+b^2=(a-b)^2$.',{g:0,t:0}),
 F(r`a^3-b^3=(a-b)(a^2+ab+b^2)`,'Kubus gede dibuang kubus kecil di pojok. Sisanya tiga lempeng, dan tebalnya sama semua, a − b.',{g:1,t:1}),
 L([r`x^2-5x+6`,'Cari dua angka yang dikali 6, ditambah −5. Ketemu −2 dan −3.',{g:2}],[r`=(x-2)(x-3)`,'']),
 L([r`\frac{x^2-9}{x-3}=\frac{(x-3)(x+3)}{x-3}`,'Atasnya selisih kuadrat, 9 itu $3^2$.',{g:3}],[r`=x+3\quad(x\ne3)`,'Dicoret, tapi catatannya jangan ilang. Cuma sah kalo $x\\ne3$. Di gambar, titik itu bolong.'])]},
{k:'H',j:2400,h:'Conjugate. Cara ngusir akar.',n:'Kali atas bawah sama pasangannya',v:{a:'Tabel perkalian akar sama pasangannya',s:{m:0,c:0,n:0},d(p,s){const g=p.g,n=s.n>.5,A=n?'√(x + 4)':'√A',b=n?'2':'B',W=p.W,H=p.H,x0=W*.3,y0=H*.3,w=W*.31,h=H*.215,m=s.m,c=s.c;
 p.tp((n?'(√(x + 4) − 2)':'(√A − B)')+'  ×  '+(n?'(√(x + 4) + 2)':'(√A + B)'),W/2,H*.1,{sf:1,s:23});
 p.tp(A,x0+w/2,y0-9,{sf:1,s:21,c:BI});p.tp('+ '+b,x0+w*1.5,y0-9,{sf:1,s:21,c:BI});p.tp(A,x0-12,y0+h/2+7,{sf:1,s:21,c:CO,a:'end'});p.tp('− '+b,x0-12,y0+h*1.5+7,{sf:1,s:21,c:CO,a:'end'});
 const I=[[n?'x + 4':'A',0],[n?'+ 2√(x + 4)':'+ B√A',1],[n?'− 2√(x + 4)':'− B√A',1],[n?'− 4':'− B²',0]];
 I.forEach(([t,k],i)=>{const x=x0+(i%2)*w,y=y0+(i>>1)*h,z=jepit(m*4-i,0,1),r=k?1-c*.72:1;g.save();g.globalAlpha*=.35+.65*z;g.fillStyle=k?campur('#232226',CO,.10*(1-c)):campur('#232226',KN,.10+.16*c);g.beginPath();g.roundRect(x+3,y+3,w-6,h-6,10);g.fill();if(!k&&c>.05){g.globalAlpha*=c;g.strokeStyle=KN;g.lineWidth=2;g.stroke();}g.restore();p.tp(t,x+w/2,y+h/2+7,{sf:1,s:22,al:z*r});if(k&&c>.02){g.save();g.globalAlpha*=c;g.strokeStyle='#FF8A95';g.lineWidth=2.5;g.beginPath();g.moveTo(x+w*.16,y+h*.74);g.lineTo(x+w*.16+w*.68*c,y+h*.74-h*.48*c);g.stroke();g.restore();}});
 p.tp(n?'(x + 4) − 4 = x':'A − B²',W/2,H*.9,{sf:1,s:28,c:KN,al:c});}},b:[
 T('Pasangan dari $\\sqrt A-B$ itu $\\sqrt A+B$. Cuma tanda tengahnya yang dibalik.',{m:0,c:0,n:0}),
 T('Kali silang satu satu, dapet **empat kotak**.',{m:1}),
 T('Dua kotak yang masih ada akarnya kebetulan plus sama minus, jadi **saling ngilangin**. Sisanya $A-B^2$, bersih dari akar.',{c:1}),
 L([r`\frac{\sqrt{x+4}-2}{x}`,'Sekarang contohnya. Bikin atasnya bebas akar.',{n:1,m:0,c:0}],[r`=\frac{\sqrt{x+4}-2}{x}\cdot\frac{\sqrt{x+4}+2}{\sqrt{x+4}+2}`,'Ini cuma dikali 1, jadi nilainya gak berubah.',{m:1}],[r`=\frac{(x+4)-4}{x(\sqrt{x+4}+2)}`,'Atasnya tinggal $x+4-4$, yaitu x.',{c:1}],[r`=\frac{1}{\sqrt{x+4}+2}`,'x nya kecoret.']),
 J('$\\sqrt{x^2}$ itu $|x|$, **bukan** x. Coba x = −3. $\\sqrt{9}=3$, bukan −3.')]},
{k:'H',j:2400,h:'Pecahan bertingkat dan pangkat.',n:'Satuin penyebut, terus rapihin',v:{a:'Pecahan disamain penyebutnya, lalu aturan pangkat',s:{z:0,i:0},d(p,s){const W=p.W,H=p.H,g=p.g,P=jepit((s.z-2)*2,0,1),Q=1-P;
 if(Q>0){const k=jepit(s.z,0,1),x=W*.2,w=W*.6,h=H*.17,bt=(y,isi,c,t,bagi,al)=>{g.save();g.globalAlpha*=al;g.fillStyle='#232226';g.beginPath();g.roundRect(x,y,w,h,8);g.fill();g.fillStyle=c;g.globalAlpha*=.62;g.beginPath();g.roundRect(x,y,w*isi,h,8);g.fill();g.globalAlpha=al*Q;g.strokeStyle='#141416';g.lineWidth=2.5;for(let i=1;i<bagi;i++){g.beginPath();g.moveTo(x+w*i/bagi,y);g.lineTo(x+w*i/bagi,y+h);g.stroke();}g.restore();p.tp(t,x-14,y+h/2+8,{sf:1,s:25,a:'end',al});};
  bt(H*.1,1/2,BI,k>.5?'3/6':'1/2',k>.5?6:2,Q);bt(H*.35,1/3,CO,k>.5?'2/6':'1/3',k>.5?6:3,Q);const r=jepit(s.z-1,0,1);if(r>0)bt(H*.66,1/6,KN,'1/6',6,r*Q);p.tp('−',W*.85,H*.38,{sf:1,s:30,al:Q});p.tp('sisa satu potong',W*.8,H*.95,{s:13,c:KN,a:'end',al:r*Q});p.tp(k>.5?'potongannya sama gede, bisa dikurang':'potongannya beda gede, belum bisa dikurang',W/2,H*.61,{s:13,c:AB,al:Q*(1-r)});}
 if(P>0)[[['x','−n'],['1 / x','n']],[['x','1/2'],['√x','']],[['xᵃ × xᵇ',''],['x','a + b']]].forEach(([a,b],i)=>{const on=round(s.i)===i,y=.2+.3*i;p.kotak('',.27,y,{w:W*.36,h:H*.24,g:on?KN:null,al:P});p.panah(.47,y,.54,y,{c:on?KN:KR,al:P});p.kotak('',.74,y,{w:W*.36,h:H*.24,g:on?KN:null,al:P});if(i===2){p.pk('x','a',W*.2,H*y+9,{s:26,al:P});p.tp('×',W*.27,H*y+8,{s:15,c:AB,al:P});p.pk('x','b',W*.34,H*y+9,{s:26,al:P});}else p.pk(...a,W*.27,H*y+9,{s:26,al:P});b[1]?p.pk(...b,W*.74,H*y+9,{s:26,al:P}):p.tp(b[0],W*.74,H*y+9,{sf:1,s:26,al:P});});}},b:[
 T('Mulai dari yang gampang, $\\frac12-\\frac13$. Potongannya beda gede, jadi **samain dulu penyebutnya**.',{z:0}),
 T('Dua duanya dipotong jadi 6. $\\frac36-\\frac26=\\frac16$. Pecahan bertingkat caranya persis sama.',{z:2}),
 L([r`\frac{\frac{1}{x+h}-\frac1x}{h}`,'Atasnya dua pecahan. Satuin dulu.',{z:0}],[r`=\frac{\frac{x-(x+h)}{x(x+h)}}{h}`,'Penyebut bareng $x(x+h)$, kayak 6 tadi.',{z:1}],[r`=\frac{-h}{h\,x(x+h)}=\frac{-1}{x(x+h)}`,'Bagi h itu sama kayak kali $\\frac1h$.',{z:2}]),
 F(r`x^{-n}=\frac{1}{x^n}`,'Pangkat minus artinya **pindah ke bawah**.',{z:3,i:0}),
 F(r`x^{1/2}=\sqrt x,\quad x^{1/n}=\sqrt[n]{x},\quad x^{m/n}=\sqrt[n]{x^m}`,'Ubah akar jadi pangkat sebelum nyari derivative atau integral. Selalu.',{i:1}),
 F(r`x^ax^b=x^{a+b},\quad \frac{x^a}{x^b}=x^{a-b},\quad (x^a)^b=x^{ab}`,'Dikali, pangkatnya **ditambah**. Contoh $x^2\\cdot x^3=x^5$, karena $xx\\cdot xxx$.',{i:2}),
 J('$(a+b)^2$ **bukan** $a^2+b^2$. Dan $\\frac{1}{a+b}$ **bukan** $\\frac1a+\\frac1b$. Kalo ragu, tes pake angka gampang.')]}],
rs:{m:4},
r:['Ketemu 0/0, coba **factor**. Ada akar, coba **conjugate**. Pecahan bertingkat, **satuin penyebut**.','Coretan cuma sah kalo yang dicoret **bukan 0**.','$\\sqrt{x^2}=|x|$.'],
q:[['$\\frac{x^2-16}{x-4}$ buat $x\\ne4$?',['$x+4$','$x-4$','$x^2+4$'],0,'$(x-4)(x+4)$ dibagi $(x-4)$.',0,'Atasnya selisih kuadrat.'],
 ['Conjugate dari $\\sqrt{x+1}-3$?',['$\\sqrt{x+1}+3$','$\\sqrt{x-1}+3$','$3-\\sqrt{x+1}$'],0,'Cuma tanda tengahnya yang dibalik.',2],
 ['$\\sqrt{x^2}$ sama dengan?',['$|x|$','$x$','$\\pm x$'],0,'Akar gak pernah negatif.',2,'Coba isi x = −3.'],
 ['$\\frac{1}{\\sqrt x}$ sebagai pangkat?',['$x^{-1/2}$','$x^{1/2}$','$x^{-2}$'],0,'Akar jadi pangkat setengah, terus dibawah jadi minus.',3]],
x:'Modal lengkap. Sekarang masuk **Chapter 0**, dan kita bikin barang utama kalkulus, function.'}
],{derivative:'Secepat apa sesuatu berubah **pas di satu titik**. Slope dari tangent line.',integral:'Total yang kekumpul. Area di bawah curve, dihitung sebagai limit dari jumlah potongan tipis.',counterexample:'Satu contoh yang bikin kalimat "for every" jadi false.','triangle inequality':'$|a+b|\\le|a|+|b|$. Jalan muter gak pernah lebih pendek dari jalan lurus.',radian:'Ukuran sudut pake panjang jalan di pinggir circle berjari jari 1. π radian = 180°, jadi satu puteran penuh $2\\pi$.'});
SOAL.p=[
 ()=>{const a=acak(1,6),b=acak(1,5);const o=kocok([`$${a-b}<x<${a+b}$`,`$${-b}<x<${b}$`,`$${a}<x<${a+b}$`]);return [`$|x-${a}|<${b}$ artinya?`,o,o.indexOf(`$${a-b}<x<${a+b}$`),`Pusatnya ${a}, mundur ${b} dan maju ${b}.`];},
 ()=>{const a=acak(2,9),o=kocok([`$x+${a}$`,`$x-${a}$`,`$x^2+${a}$`]);return [`$\\frac{x^2-${a*a}}{x-${a}}$ buat $x\\ne${a}$?`,o,o.indexOf(`$x+${a}$`),'Selisih kuadrat, terus dicoret.'];},
 ()=>{const T=[['\\sin 0^\\circ','0'],['\\sin30^\\circ','\\frac12'],['\\sin45^\\circ','\\frac{1}{\\sqrt2}'],['\\sin60^\\circ','\\frac{\\sqrt3}{2}'],['\\sin90^\\circ','1'],['\\cos 0^\\circ','1'],['\\cos60^\\circ','\\frac12'],['\\cos90^\\circ','0'],['\\cos180^\\circ','-1'],['\\tan45^\\circ','1']],q=ambil(T),S=kocok([...new Set(['0','\\frac12','\\frac{\\sqrt3}{2}','1','-1'])].filter(v=>v!==q[1])).slice(0,2),o=kocok([q[1],...S]);return [`$${q[0]}$ berapa?`,o.map(v=>`$${v}$`),o.indexOf(q[1]),'Lihat posisi titiknya di circle berjari jari 1.'];}];
}
