{
const LQ=x=>sqrt(max(0,1-x*x)), Q2=x=>x*x, Rn=(f,a,b,n,m)=>{n=max(1,round(n));const h=(b-a)/n;let s=0;for(let i=0;i<n;i++)s+=f(a+(i+(m==='r'?1:m==='m'?.5:0))*h)*h;return s;};
const VT=t=>40+38*sin(1.35*t-.7)+12*t, VJ=(t,n=60)=>Rn(VT,0,t,n,'m');
bab({id:'6',n:'Chapter 6',t:'Integrals',s:'Dulu lu hafalin. Sekarang kita bangun dari kotak kotak kecil, sampe rumusnya muncul sendiri.'},[
{id:'6-1',t:'Area problem',s:'Kenapa kita peduli sama luas',
p:[
{k:'G',h:'Luas di bawah graph kecepatan itu jaraknya.',n:'Kecepatan jadi jarak',v:{x:[0,2.6],y:[0,130],a:'Grafik kecepatan dengan luas di bawahnya',s:{w:0,t:.02,n:0},g:['t',.02,2],gt:'Geser waktu',d(p,s){p.ax({x:[1,2],y:[60,120],nx:'jam'});const c=1-s.w,f=x=>60*c+VT(x)*s.w;if(s.n>.5)p.riem(f,0,s.t,max(1,round(s.n)),{m:'m',c:UN});else p.a(f,0,s.t,{});p.f(f,0,2);p.l(s.t,0,s.t,f(s.t),{c:KN});p.d(s.t,f(s.t));const J1=60*c*s.t+VJ(s.t)*s.w;p.besar('udah jalan',nm(J1,0)+' km',{x:p.X(0)+14});p.t('kecepatan '+nm(f(s.t),0),s.t,f(s.t),{dy:-13,dx:s.t<.7?20:-10,a:s.t<.7?'start':'end',s:13});}},b:[
 T('Mobil jalan **60 km/jam** terus. Dua jam dapet 120 km. Itu $60\\times2$, persis **luas kotak** di bawah graph nya.',{t:2}),
 T('Sekarang kecepatannya naik turun. Gak ada satu angka yang bisa dikali 2.',{w:1,t:2}),
 T('Akalnya, potong waktunya jadi kecil kecil. Dalam potongan sekecil itu kecepatannya **hampir tetap**, jadi boleh pake kotak lagi.',{n:6}),
 T('Potong makin halus, jumlah kotaknya makin mirip luas aslinya. **Itu integral.** Jumlah dari potongan yang super kecil.',{n:44}),
 T('Gak cuma jarak. Kecepatan air masuk jadi volume, daya listrik jadi tagihan, laju untung jadi total untung. Semua yang bentuknya **laju kali waktu**.')]},
{k:'T',h:'Luas yang sisinya melengkung, didekatin dari dua arah.',n:'Ln dan Rn',v:{eq:1,x:[-.12,1.5],y:[-.1,1.08],a:'Seperempat lingkaran didekati kotak',s:{n:5,m:0},g:['n',1,50,x=>x*50],gt:'Geser buat nambah kotak',d(p,s){const n=round(s.n),m=s.m>.5?'r':'l';p.ax({x:[1],y:[1]});p.riem(LQ,0,1,n,{m,c:s.m>.5?BI:CO,o:.4});p.f(LQ,0,1,{n:300});p.besar((s.m>.5?'R':'L')+' dengan n = '+n,nm(Rn(LQ,0,1,n,m),3),{x:p.X(1.02),y:40,s:34});p.tp('aslinya π/4 = 0.785',p.X(1.02),108,{a:'start',s:12.5,c:AB});}},b:[
 T('Kotak gampang, segitiga gampang, polygon tinggal dipecah jadi segitiga. Yang susah itu **curve**. Contohnya seperempat circle, luasnya π/4.',{n:5}),
 V('Lₙ','Tinggi kotak diambil dari **ujung kiri** tiap potongan. Di curve yang turun, hasilnya **kegedean**. $L_{10}=0.826$.',{n:10,m:0}),
 V('Rₙ','Tinggi diambil dari **ujung kanan**. Hasilnya kekecilan. $R_{10}=0.726$.',{n:10,m:1}),
 T('Luas aslinya kejepit di antara dua itu. Makin banyak kotak, dua duanya nuju angka yang **sama**.',{n:50}),
 D('$L_n$ or $R_n$ approaches the area of the region, as $n\\to\\infty$.','')]},
{k:'H',h:'Contoh slide. Luas di bawah x² dari 0 sampe 1.',n:'Jumlahin sampe dapet 1/3',v:{x:[-.05,1.3],y:[-.06,1.12],a:'Kotak kanan di bawah x kuadrat',s:{n:4},pl:40,g:['n',1,60,x=>x*55],gt:'Geser buat nambah kotak',d(p,s){const n=round(s.n);p.ax({x:[1],y:[1]});p.riem(Q2,0,1,n,{m:'r'});p.f(Q2,0,1.05);p.besar('R dengan n = '+n,nm(Rn(Q2,0,1,n,'r'),4),{x:p.X(0)+14});}},b:[
 L([r`\text{base}=\tfrac1n,\quad\text{height}=\big(\tfrac in\big)^2`,'Potong $[0,1]$ jadi n. Kotak ke i, ujung kanannya di $\\frac in$.',{n:4}],[r`\text{area ke }i=\tfrac1n\cdot\tfrac{i^2}{n^2}=\tfrac{i^2}{n^3}`,''],[r`R_n=\tfrac{1^2+2^2+\cdots+n^2}{n^3}`,'Jumlahin semua.',{n:8}],[r`1^2+2^2+\cdots+n^2=\tfrac{n(n+1)(2n+1)}6`,'Rumus jumlah kuadrat, dibuktiin pake induction.'],[r`R_n=\tfrac{(n+1)(2n+1)}{6n^2}=\tfrac{(1+\frac1n)(2+\frac1n)}6`,'Bagi atas bawah sama $n^2$.',{n:20}],[r`n\to\infty:\ R_n\to\tfrac{1\cdot2}6=\tfrac13`,'$\\frac1n$ nya nuju 0.',{n:60}]),
 D('Let $\\{a_n\\}$ be a sequence. $\\lim\\limits_{n\\to\\infty}a_n=L$ means for any $\\epsilon>0$ there exists $N\\in\\mathbb N$ such that $n>N\\Rightarrow|a_n-L|<\\epsilon$. If $a_n=f(n)$ for all $n\\in\\mathbb N$ and $\\lim\\limits_{x\\to\\infty}f(x)=L$, then $\\lim\\limits_{n\\to\\infty}a_n=L$.','n cuma loncat di 1, 2, 3 dan seterusnya. Ganti n jadi x, terus hitung kayak biasa, l\'Hôpital juga boleh.'),
 T('Capek ya. Bayangin kalo tiap soal harus begini. Nanti di **FTC**, soal ini selesai satu baris.')]}],
rv:0,rs:{w:1,t:2,n:20},r:['Luas di bawah graph laju itu totalnya.','Potong, jadiin kotak, jumlahin, halusin.','Kiri dan kanan sama sama nuju angka yang sama.'],
q:[['50 km/jam selama 3 jam. Luas di bawah graph kecepatannya?',['150','53','50'],0,'Kotak 50 kali 3, dan itu jaraknya.',0],
 ['Curve nya **naik**. Rₙ kegedean atau kekecilan?',['Kegedean','Kekecilan'],0,'Ujung kanan paling tinggi di tiap potongan.',1,'Di curve naik, mana yang lebih tinggi, kiri apa kanan?'],
 ['Biar makin akurat, n nya?',['Dibikin makin gede','Dibikin makin kecil'],0,'Potongannya makin halus.',1]],
x:'Idenya udah dapet. Sekarang kasih nama dan notasi yang resmi.'},

{id:'6-2',t:'Definite integral',s:'Arti dari simbol ∫',
p:[
{k:'T',h:'Tiap huruf di simbol ini ada gambarnya.',n:'Dari Riemann sum ke ∫',v:{x:[-.2,4.4],y:[-.2,3.4],a:'Riemann sum dengan satu kotak disorot',s:{n:6,i:0},g:['n',2,70,x=>x*17],gt:'Geser buat nambah kotak',d(p,s){const f=x=>1.1+.55*x-.12*x*x+.5*sin(1.4*x),n=round(s.n),a=.5,b=4,h=(b-a)/n,k=min(n-1,floor(n*.6));p.ax({x:[[a,'a'],[b,'b']]});p.riem(f,a,b,n,{m:'m'});const x=a+k*h;p.r(x,0,x+h,f(x+h/2),{c:KN,o:.75});p.f(f,-.2,4.4);if(h>.2){p.t('Δx',x+h/2,0,{dy:19,c:KN,s:14});p.d(x+h/2,f(x+h/2),{c:KN,r:6});p.t('f(xᵢ*)',x+h/2,f(x+h/2),{dy:-13,c:KN,s:14});}p.besar('total',nm(Rn(f,a,b,n,'m'),3),{x:p.X(0)+12});}},b:[
 D('Let $f$ be a continuous function on $[a,b]$.  1. Divide $[a,b]$ into $n$ equal subintervals, each of length $\\Delta x=\\frac{b-a}n$.  2. Choose sample points $x_i^*\\in[x_{i-1},x_i]$.  3. Compute the Riemann sum $\\sum_{i=1}^nf(x_i^*)\\Delta x$.','',{n:6}),
 F(r`\int_a^bf(x)\,dx=\lim_{n\to\infty}\sum_{i=1}^nf(x_i^*)\,\Delta x`,'**Tinggi kali lebar, dijumlahin, dihalusin.** Udah, itu doang.',{n:30}),
 V('Σ','Tanda jumlahin. $\\sum_{i=1}^n$ artinya i jalan dari 1 sampe n, terus semuanya ditambah.'),V('xᵢ','Batas potongan ke i, $x_i=a+i\\Delta x$. Jadi $x_0=a$ dan $x_n=b$.'),V('xᵢ*','Titik yang lu pilih di potongan ke i, namanya **sample point**.'),
 V('∫','Huruf S yang ditarik panjang, dari kata **sum**.'),V('f(x)','Tinggi kotaknya. Namanya integrand.'),V('dx','Lebar kotaknya, yang udah super kecil.'),V('a, b','Lower limit dan upper limit. Mulai dan berhentinya.'),
 T('Sample point nya boleh diambil **di mana aja** di tiap potongan. Kiri, kanan, tengah, hasil limit nya sama selama f continuous.',{n:60}),
 J('Huruf x di situ cuma nama sementara. $\\int_0^1x^2dx=\\int_0^1t^2dt$. Hasilnya **angka**, gak ada x nya.')]},
{k:'T',h:'Yang di bawah x-axis dihitung minus.',n:'Net area',v:{x:[-.2,4.6],y:[-2,2.4],a:'Luas bertanda',s:{ab:0},d(p,s){const f=x=>1.7*sin(1.6*x-.3)+.25,Z=[.095,2.24,4.02];p.ax({x:[[.3,'a'],[4,'b']]});const g=x=>f(x)+(abs(f(x))-f(x))*s.ab;p.a(x=>max(0,f(x)),.3,4,{c:KN,o:.5});p.a(x=>min(0,f(x))*(1-2*s.ab),.3,4,{c:s.ab>.5?KN:BI,o:.5});p.f(g,-.2,4.6,{n:300});p.t('A₁',1.2,.75,{sf:1,s:28});p.t('A₂',3.15,-.75+1.5*s.ab,{sf:1,s:28,dy:8});p.t(s.ab>.5?'+':'−',2.75,-.75+1.5*s.ab,{s:24,dy:4});}},b:[
 F(r`\int_a^bf(x)\,dx=A_1-A_2`,'Di atas dikurang di bawah. Namanya **net area**. Di bawah, $f(x_i^*)$ nya negatif, jadi kotaknya juga minus.',{ab:0}),
 T('Kayak saldo. Masuk 5 juta, keluar 3 juta, bersihnya 2 juta.'),
 F(r`\int_a^b|f(x)|\,dx=A_1+A_2`,'Kalo mau **total luas** beneran, lipat dulu yang di bawah ke atas.',{ab:1}),
 J('Soal nanya "area of the region", pake yang ini. Soal nanya "evaluate the integral", pake yang pertama.'),
 L([r`\int_0^1\sqrt{1-x^2}\,dx=\tfrac\pi4`,'Kadang integral bisa dibaca dari gambar. Ini seperempat circle.'])]},
{k:'H',h:'Soal andalan. Ubah jumlahan panjang jadi integral.',n:'lim Σ jadi ∫',v:{x:[-.2,2.6],y:[0,1.15],a:'Mencocokkan bentuk jumlah dengan integral',s:{n:5,i:0},d(p,s){const f=x=>.12+.8*(x/2)**2.2,n=round(s.n),h=2/n;p.ax({x:[[0,'0'],[2,'2']],y:null});p.riem(f,0,2,n,{m:'r'});p.f(f,0,2.2);if(n<10)p.t('Δx = 2/n',h/2,0,{dy:19,c:KN,s:13,dx:38});const k=max(1,round(n*.6));p.d(k*h,f(k*h),{c:BI});p.t('xᵢ = 2i/n',k*h,f(k*h),{dx:-10,dy:-14,a:'end',c:BI,s:14});}},b:[
 F(r`\lim_{n\to\infty}\sum_{i=1}^n\Big(5+\frac{2i}n\Big)^{10}\frac2n`,'Contoh slide. Express as a definite integral.'),
 L([r`\Delta x=\tfrac2n\ \Rightarrow\ b-a=2`,'**Cari Δx dulu**, itu yang nempel di belakang.',{n:5}],[r`[a,b]=[0,2]\ \Rightarrow\ x_i=0+i\Delta x=\tfrac{2i}n`,'Pilih yang paling gampang, mulai dari 0.'],[r`f(x_i)=(5+x_i)^{10}\ \Rightarrow\ f(x)=(5+x)^{10}`,'Tiap ketemu $\\frac{2i}n$, ganti x.'],[r`=\int_0^2(5+x)^{10}\,dx`,'',{n:26}]),
 T('Boleh juga pilih $[5,7]$, jadinya $\\int_5^7x^{10}dx$. Nilainya sama, cuma gambarnya digeser.'),
 T('**Resepnya.** Δx dari ekornya, a pilih sendiri, terus cocokin $x_i=a+i\\Delta x$.')]}],
rs:{n:30},r:['$\\int_a^bf(x)\\,dx=\\lim\\limits_{n\\to\\infty}\\sum f(x_i^*)\\Delta x$.','Di atas axis plus, di bawah minus.','Ubah Σ ke ∫, mulai dari **Δx**.'],
q:[['Luas di atas 7, di bawah 3. $\\int_a^bf(x)dx$?',['4','10','3'],0,'7 − 3.',1],
 ['Dari gambar, $\\int_a^b|f(x)|dx$ nya?  Atas 7, bawah 3.',['10','4','7'],0,'Yang bawah dilipat ke atas.',1],
 ['$\\lim\\sum(1+\\frac{3i}n)^2\\frac3n$. Kalo a = 0, b nya?',['3','1','n'],0,'Δx = 3/n, jadi b − a = 3.',2,'Lihat Δx nya.'],
 ['$\\int_0^2x\\,dx$ dari gambar segitiga?',['2','4','1'],0,'Alas 2, tinggi 2, luasnya 2.',1]],
x:'Sebelum ngitung beneran, ada beberapa sifat yang bisa **dibaca dari gambar** dan bakal kepake terus.'},

{id:'6-3',t:'Sifat sifat integral',s:'Pecah, sambung, balik',
p:[
{k:'T',h:'Semua ini kelihatan dari gambar luas.',n:'Lima sifat sekeluarga',v:{x:[-.2,4.6],y:[-.3,3.4],a:'Sifat integral pada gambar',s:{i:0,c:2.2},g:['c',.8,3.8],gt:'Geser c',d(p,s){const f=x=>1.2+.5*x-.1*x*x+.45*sin(1.6*x),g=x=>.55+.25*x-.03*x*x,i=round(s.i),a=.5,b=4;p.ax({x:[[a,i===3?'b':'a'],[b,i===3?'a':'b'],...(i===1?[[s.c,'c']]:[])]});if(i===0){p.r(a,0,b,2,{c:KN,o:.45});p.t('c',a,1,{dx:-12,c:KN});p.t('b − a',2.25,0,{dy:19,c:KN,s:14});p.t('c(b − a)',2.25,1,{sf:1,s:26});}else if(i===1){p.a(f,a,s.c,{c:KN});p.a(f,s.c,b,{c:BI});p.f(f);p.l(s.c,0,s.c,f(s.c),{w:2});}else if(i===2){p.a(f,a,b,{c:UN,o:.35});p.a(g,a,b,{c:BI,o:.5});p.f(f);p.f(g,-.2,4.6,{c:BI});p.t('f',4.4,f(4.4),{dy:-12});p.t('g',4.4,g(4.4),{dy:-10,c:BI});}else if(i===3){p.a(f,a,b,{c:CO});p.f(f);p.panah(p.X(3.6)/p.W,.62,p.X(.9)/p.W,.62,{c:KR,w:4});}else{let M=0,m=9;for(let x=a;x<=b;x+=.02){M=max(M,f(x));m=min(m,f(x));}p.r(a,0,b,M,{c:CO,o:.18});p.r(a,0,b,m,{c:KN,o:.4});p.f(f);p.t('M',b,M,{dx:14,c:CO});p.t('m',b,m,{dx:14,dy:6,c:KN});}}},b:[
 V('Angka tetap','$\\int_a^bc\\,dx=c(b-a)$. Cuma kotak.',{i:0}),
 V('Disambung','$\\int_a^cf(x)\\,dx+\\int_c^bf(x)\\,dx=\\int_a^bf(x)\\,dx$. Dua potong ditempel. Berlaku walaupun c di luar $[a,b]$.',{i:1}),
 V('Dibandingin','$f\\ge g$ bikin $\\int_a^bf(x)\\,dx\\ge\\int_a^bg(x)\\,dx$. Yang lebih tinggi, luasnya lebih gede.',{i:2}),
 V('Dibalik','$\\int_b^af(x)\\,dx=-\\int_a^bf(x)\\,dx$. Jalan mundur, $\\Delta x$ nya jadi minus.',{i:3}),
 V('Dijepit','m itu minimum value dan M itu maximum value dari f di $[a,b]$. $m(b-a)\\le\\int_a^bf(x)\\,dx\\le M(b-a)$. Kotak paling pendek dan paling tinggi.',{i:4}),
 F(r`\int_a^b\big(f(x)+g(x)\big)dx=\int_a^bf(x)\,dx+\int_a^bg(x)\,dx`,'Tinggi kotaknya dijumlahin, jadi luasnya dijumlahin.'),
 F(r`\int_a^bcf(x)\,dx=c\int_a^bf(x)\,dx,\quad\int_a^af(x)\,dx=0`,''),
 J('$\\int f(x)g(x)\\,dx\\ne\\int f(x)\\,dx\\cdot\\int g(x)\\,dx$. Perkalian **gak** bisa dipecah.')]},
{k:'H',h:'Dua contoh slide.',n:'Pecah, dan jepit',v:{x:[-.15,1.35],y:[-.1,1.2],a:'Cos x dijepit dua fungsi',s:{},pl:40,d(p){const f=cos,g=x=>1-x*x/2;p.ax({x:[1],y:[1]});p.a(g,0,1,{c:BI,o:.35});p.a(f,0,1,{g,c:KN,o:.6});p.l(0,1,1.3,1,{c:CO,d:1});p.f(f,0,1.3);p.f(g,0,1.3,{c:BI,w:3});p.t('cos x',1.22,cos(1.22),{dy:-14,dx:6});p.t('1 − x²/2',1.05,g(1.05),{dx:-20,dy:30,c:BI,s:14});}},b:[
 L([r`\int_0^1(4+3x^2)\,dx=\int_0^14\,dx+3\int_0^1x^2\,dx`,'Pecah.'],[r`=4(1-0)+3\cdot\tfrac13=5`,'$\\frac13$ dari topik pertama.']),
 L([r`1-\tfrac{x^2}2\le\cos x\le1`,'Batas bawahnya dari $\\cos x=1-2\\sin^2\\frac x2$ dan $\\sin\\frac x2\\le\\frac x2$.'],[r`\int_0^1\big(1-\tfrac{x^2}2\big)dx=1-\tfrac12\cdot\tfrac13=\tfrac56`,''],[r`\tfrac56\le\int_0^1\cos x\,dx\le1`,'Belum tau nilainya, tapi udah tau **kira kira** di mana.']),
 T('Nilai aslinya $\\sin1\\approx0.841$. Memang di antara dua itu.')]}],
r:['Bisa disambung, dibalik (jadi minus), dipecah jumlahnya.','$m(b-a)\\le\\int_a^bf(x)\\,dx\\le M(b-a)$.','Perkalian gak bisa dipecah.'],
q:[['$\\int_1^5f(x)dx=8$ dan $\\int_1^3f(x)dx=5$. $\\int_3^5f(x)dx$?',['3','13','−3'],0,'8 − 5.',0,'Yang pertama itu gabungan dua potong.'],
 ['$\\int_2^7f(x)dx=4$. $\\int_7^2f(x)dx$?',['−4','4','0'],0,'Dibalik jadi minus.',0],
 ['$\\int_0^35\\,dx$?',['15','5','3'],0,'Kotak 5 kali 3.',0]],
x:'Sekarang momen paling penting di seluruh module. **Luas** dan **slope** ternyata dua sisi dari benda yang sama.'},

{id:'6-4',t:'FTC, Part I',s:'Turunan dari luas itu tinggi curve nya',
p:[
{k:'G',h:'Isi ember. Seberapa cepet naiknya? Secepet kerannya **sekarang**.',n:'Luas yang tumbuh',v:{x:[0,5],y:[-3.3,3],a:'Fungsi f di atas dan luas terakumulasi g di bawah',s:{x:.3},lt:14,g:['x',.05,4.8],l:(s,t)=>{s.x=.1+4.7*min(1,t/9%1.15);},d(p,s){const f=x=>1.15+.95*sin(1.35*x),G1=x=>1.15*x-.95/1.35*(cos(1.35*x)-1),y0=-3.1,k=2.7/G1(4.9);p.l(0,0,5,0,{c:AB,w:1.5});p.l(0,y0,5,y0,{c:AB,w:1.5});p.a(f,0,s.x,{c:UN,o:.55});p.f(f,0,5);p.l(s.x,0,s.x,f(s.x),{c:KN,w:5});p.f(x=>y0+k*G1(x),0,5,{c:UN,al:.25});p.f(x=>y0+k*G1(x),0,s.x,{c:UN});p.m(s.x,y0+k*G1(s.x),k*f(s.x),44);p.d(s.x,y0+k*G1(s.x),{c:KN});p.t('tinggi '+nm(f(s.x),1),s.x,f(s.x),{dy:-12,c:KN,s:14,a:s.x>3.8?'end':'center'});p.t('slope '+nm(f(s.x),1),s.x,y0+k*G1(s.x),{dx:s.x>3.2?-14:16,dy:s.x>3.2?26:14,a:s.x>3.2?'end':'start',c:KN,s:14});p.t('f',4.9,2.4,{sf:1,s:24});p.t('g',4.9,y0+.5,{sf:1,s:24,c:UN});}},b:[
 T('Atas itu keran, **f**. Seberapa deres airnya. Bawah itu ember, **g**. Seberapa banyak yang udah masuk, yaitu luas ungu dari a sampe x.',{x:1}),
 F(r`g(x)=\int_a^xf(t)\,dt`,'Ujung kanannya **x**, jadi luasnya tergantung x. Ini function.'),
 T('Keran lagi deres, ember naiknya curam.',{x:1.15}),T('Keran lagi kecil, ember naiknya landai.',{x:3.4}),
 T('Angka **tinggi** di atas dan **slope** di bawah **selalu sama**. Itu theorem nya.',{x:4.6})]},
{k:'T',h:'Kenapa bener? Geser x dikit, yang nambah cuma satu strip.',n:'g′(x) = f(x)',v:{x:[-.1,4.6],y:[-.3,3.2],a:'Strip tipis antara x dan x plus h',s:{h:1.1},g:['h',.06,1.6,x=>x-2],gt:'Tarik h',d(p,s){const f=x=>1+.42*x-.02*x*x+.18*sin(2*x),x=2,h=s.h;p.ax({x:[[.4,'a'],[x,'x'],...(h>.5?[[x+h,'x + h']]:[])]});p.a(f,.4,x,{c:UN,o:.4});let M=0,m=9;for(let q=x;q<=x+h;q+=.01){M=max(M,f(q));m=min(m,f(q));}p.r(x,0,x+h,M,{c:CO,o:.22});p.r(x,0,x+h,m,{c:KN,o:.55});p.f(f);p.t('M',x+h,M,{dx:14,dy:4,c:CO});p.t('m',x+h,m,{dx:14,dy:12,c:KN});p.t('g(x)',1.2,.6,{sf:1,s:26});}},b:[
 D('Suppose $f$ is continuous on $[a,b]$. Define $g(x)=\\int_a^xf(t)\\,dt$. Then $g$ is continuous on $[a,b]$, differentiable on $(a,b)$, and $g\'(x)=f(x)$ for every $x\\in(a,b)$.','**Fundamental Theorem of Calculus, Part I.**'),
 L([r`g(x+h)-g(x)=\int_x^{x+h}f(t)\,dt`,'Yang nambah cuma strip nya.',{h:1.1}],[r`m\cdot h\le\int_x^{x+h}f(t)\,dt\le M\cdot h`,'Buat $h>0$. Dijepit kotak pendek dan kotak tinggi. m dan M ada karena **Extreme Value Theorem**.'],[r`m\le\frac{g(x+h)-g(x)}h\le M`,'Bagi h. Kiri kanannya udah kelihatan kayak derivative.',{h:.5}],[r`h\to0:\ m\to f(x),\ M\to f(x)`,'Karena f **continuous**, m dan M nuju f(x).',{h:.12}],[r`g'(x)=f(x)`,'By Squeeze Theorem. Buat $h<0$ caranya sama, intervalnya jadi $[x+h,x]$.']),
 T('Lihat berapa banyak yang kepake. EVT, continuous, Squeeze, definisi derivative. **Ini alasan urutan chapter nya begitu.**'),
 F(r`\frac{d}{dx}\int_a^xf(t)\,dt=f(x)`,'Integral terus diturunin, balik ke awal.')]},
{k:'H',h:'Tiga tipe soal, dari yang gratis sampe yang jebakan.',n:'Batas atasnya x, terus x⁴',v:{a:'Pola turunan integral dengan batas fungsi',s:{i:0},d(p,s){const i=round(s.i);p.tp('∫',p.W*.24,p.H*.52,{sf:1,s:110});p.kotak(i?'x⁴':'x',.36,.2,{sf:1,s:28,g:KN});p.kotak('a',.31,.72,{sf:1,s:22,c:AB});p.tp('f(t) dt',p.W*.52,p.H*.48,{sf:1,s:38});p.kotak(i?'f(x⁴)':'f(x)',.8,i?.32:.45,{sf:1,s:26,g:KN});if(i)p.kotak('× 4x³',.8,.62,{sf:1,s:26,g:CO});p.tp('diturunin',p.W*.8,p.H*.9,{s:13,c:AB});}},b:[
 L([r`\frac{d}{dx}\int_0^x\sqrt{1+t^2}\,dt=\sqrt{1+x^2}`,'Ganti t jadi x. Batas bawahnya gak ngaruh.',{i:0}],[r`\frac{d}{dx}\int_\pi^x\sin(\cos(\sin t))\,dt=\sin(\cos(\sin x))`,'Sejelek apa pun, sama aja.']),
 L([r`\frac{d}{dx}\int_1^{x^4}\sec t\,dt`,'Batas atasnya **bukan x**. Misalin $u=x^4$.',{i:1}],[r`=\frac{du}{dx}\cdot\frac{d}{du}\int_1^u\sec t\,dt`,'Chain rule.'],[r`=4x^3\sec(x^4)`,'Masukin batasnya, **terus kali turunannya**.']),
 J('Lupa $4x^3$ nya itu kesalahan paling sering. Kalo batas yang ada x nya di **bawah**, balik dulu, jadi minus.'),
 L([r`\lim_{x\to0}\frac{\int_0^x\frac{t^2}{\sqrt{a+t}}dt}{x-\sin x}=1`,"Contoh slide, cari $a>0$. Bentuknya 0/0, jadi l'Hôpital."],[r`=\lim_{x\to0}\frac{\frac{x^2}{\sqrt{a+x}}}{1-\cos x}`,'Atasnya pake FTC.'],[r`=\frac1{\sqrt a}\lim_{x\to0}\frac{2x}{\sin x}=\frac2{\sqrt a}`,"Pisahin yang aman, l'Hôpital sekali lagi."],[r`\tfrac2{\sqrt a}=1\Rightarrow a=4`,''])]},
{k:'K',h:'Rata rata dari curve.',n:'Mean Value Theorem for Definite Integrals',v:{x:[-.2,4.6],y:[-.2,3.2],a:'Kotak dengan luas sama dengan luas di bawah kurva',s:{r:0},d(p,s){const f=x=>1.4+1.1*sin(1.5*x-.6)+.12*x,a=.5,b=4,A=Rn(f,a,b,200,'m')/(b-a);p.ax({x:[[a,'a'],[b,'b']]});p.a(f,a,b,{c:UN,o:.45*(1-s.r)+.12});p.r(a,0,b,A,{c:KN,o:.45,al:s.r});p.f(f);let c=0;for(let x=a;x<b;x+=.005)if((f(x)-A)*(f(x+.005)-A)<=0)c=x;p.d(c,A,{c:KN,al:s.r});p.l(c,0,c,A,{d:1,c:KN,al:s.r});p.t('c',c,0,{dy:19,c:KN,al:s.r});p.t('f(c)',b,A,{dx:18,dy:5,c:KN,s:14,al:s.r});}},b:[
 D('Suppose $f$ is continuous on $[a,b]$. There exists $c\\in(a,b)$ such that $\\int_a^bf(x)\\,dx=(b-a)f(c)$.','',{r:0}),
 T('Luas di bawah curve bisa diratain jadi **satu kotak** yang luasnya sama. Tingginya itu rata ratanya, dan curve nya pasti pernah persis setinggi itu.',{r:1}),
 T('Proof nya cuma MVT yang dipake ke g. $g\'(c)=\\frac{g(b)-g(a)}{b-a}$, dan $g\'(c)=f(c)$.')]}],
rs:{x:3.4},r:['$\\frac{d}{dx}\\int_a^xf(t)\\,dt=f(x)$, f harus continuous.','Batas atasnya u(x), kali **u′**.','Ada c dengan $\\int_a^bf(x)\\,dx=(b-a)f(c)$.'],
q:[['$\\frac{d}{dx}\\int_3^x\\cos(t^2)dt$?',['$\\cos(x^2)$','$2x\\cos(x^2)$','$\\cos(x^2)-\\cos9$'],0,'Ganti t jadi x. Batas atasnya cuma x.',2],
 ['$\\frac{d}{dx}\\int_0^{x^2}\\sin t\\,dt$?',['$2x\\sin(x^2)$','$\\sin(x^2)$','$\\cos(x^2)$'],0,'Kali turunan batasnya.',2,'Batas atasnya bukan x biasa.'],
 ['$g(x)=\\int_0^xf(t)\\,dt$. f(5) = 0. Slope g di 5?',['0','5','Belum tau'],0,'g′(5) = f(5).',0]],
x:'Part I bilang luas itu punya derivative yang udah kita kenal. Berarti luas itu **anti-derivative**. Tinggal dibalik, dan semua hitungan jadi satu baris.'},

{id:'6-5',t:'FTC, Part II',s:'Cara cepet yang selama ini lu hafal',
p:[
{k:'T',h:'Cari F yang turunannya f. Akhir dikurang awal.',n:'F(b) − F(a)',v:{x:[-.2,3.6],y:[-3.2,3.1],a:'Luas di atas sama dengan kenaikan F di bawah',s:{a:.6,b:2.8,c:0},g:['b',.9,3.3],gt:'Tarik b',d(p,s){const f=x=>1.3+.5*sin(2*x)+.1*x,F2=x=>1.3*x-.25*cos(2*x)+.05*x*x,y0=-3,k=.42,a=s.a,b=s.b,Y=x=>y0+k*F2(x)+.25+s.c;p.l(-.2,0,3.6,0,{c:AB,w:1.5});p.t('a',a,0,{dy:17,c:AB,s:13});p.t('b',b,0,{dy:17,c:AB,s:13});p.a(f,a,b,{o:.55});p.f(f,-.2,3.6);p.f(Y,-.2,3.6,{c:UN});p.l(a,Y(a),b,Y(a),{d:1,c:AB,w:2});p.l(b,Y(a),b,Y(b),{c:KN,w:6});p.d(a,Y(a),{r:6});p.d(b,Y(b),{r:6});p.t('F(b) − F(a) = '+nm(F2(b)-F2(a)),b,(Y(a)+Y(b))/2,{dx:b>2?-12:12,a:b>2?'end':'start',dy:5,c:KN,s:14});p.t('luas '+nm(F2(b)-F2(a)),(a+b)/2,.42,{sf:1,s:21});p.t('f',3.45,2.1,{sf:1,s:22});p.t('F',3.45,Y(3.45),{sf:1,s:22,c:UN,dy:-10});}},b:[
 D('Let $f$ be a continuous function on $[a,b]$. Suppose $F$ is continuous on $[a,b]$, differentiable on $(a,b)$, such that $F\'(x)=f(x)$ for all $x\\in(a,b)$. Then $\\int_a^bf(x)\\,dx=F(b)-F(a)$.','F disebut [[anti-derivative]] dari f. Ditulis juga $F(x)\\Big|_{x=a}^{x=b}$.'),
 T('Bayangin F itu **odometer** mobil. Total jarak perjalanan? Angka akhir dikurang angka awal. Gak perlu tau tiap detiknya ngapain.'),
 L([r`g(x)=\int_a^xf(t)\,dt`,'Dari Part I, $g\'=f$. Tapi $F\'=f$ juga.'],[r`F(x)=g(x)+C`,'Slope nya sama, jadi cuma beda konstanta. Itu **akibat MVT** di Chapter 5.'],[r`F(a)=0+C,\quad F(b)=\int_a^bf(t)\,dt+C`,''],[r`F(b)-F(a)=\int_a^bf(x)\,dx`,'C nya habis.']),
 T('Geser F naik turun sesuka lu, selisihnya **tetep**. Makanya di definite integral gak perlu + C.',{c:.8}),
 L([r`\int_0^1x^2\,dx=\tfrac{x^3}3\Big|_0^1=\tfrac13`,'Yang tadi butuh satu halaman, sekarang satu baris. 🔥'],[r`\int_0^{\pi/2}\cos x\,dx=\sin x\Big|_0^{\pi/2}=1`,'Contoh slide.'])]},
{k:'H',h:'Syarat continuous nya beneran penting.',n:'Jawaban yang mustahil',v:{x:[-1.6,1.6],y:[-1,9],a:'Satu per x kuadrat yang meledak di nol',s:{},d(p){const f=x=>1/(x*x);p.ax({x:[-1,1]});p.a(f,-1,-.05,{c:'#FF8A95',o:.35});p.a(f,.05,1,{c:'#FF8A95',o:.35});p.f(f,-1.6,-.05,{n:300});p.f(f,.05,1.6,{n:300});p.t('meledak di 0',0,-.35,{dy:22,c:'#FF8A95',s:14});}},b:[
 L([r`\int_{-1}^1\tfrac1{x^2}\,dx\overset?=-\tfrac1x\Big|_{-1}^1=-1-1=-2`,'Luas di atas axis kok **minus**? Mustahil.'],[r`\tfrac1{x^2}\text{ is not continuous on }[-1,1]`,'Ada 0 di dalemnya. FTC gak boleh dipake.']),
 J('Sebelum F(b) − F(a), lihat dulu, **ada titik yang bikin meledak gak di [a, b]?** Kalo ada, itu improper integral, topik terakhir chapter ini.'),
 L([r`\int_1^4\big(3\sqrt x-\tfrac2{x^2}\big)dx`,'Yang aman, di $[1,4]$ gak ada masalah.'],[r`=\Big(2x^{3/2}+\tfrac2x\Big)\Big|_1^4`,'Pangkat naik satu, bagi pangkat baru.'],[r`=(16+\tfrac12)-(2+2)=\tfrac{25}2`,'Pake kurung di dua duanya.'])]}],
r:['$\\int_a^bf(x)\\,dx=F(b)-F(a)$ dengan $F\'=f$.','Akhir dikurang awal, kayak odometer.','f wajib continuous di $[a,b]$.'],
q:[['$\\int_1^32x\\,dx$?',['8','9','10'],0,'9 − 1.',0,'F nya x².'],
 ['$\\int_0^\\pi\\sin x\\,dx$?',['2','0','−2'],0,'−cos π + cos 0 = 1 + 1.',0,'F nya −cos x.'],
 ['$\\int_{-2}^3\\frac1x\\,dx$ langsung F(b) − F(a)?',['Gak boleh','Boleh'],0,'Meledak di 0, dan 0 ada di dalem.',1]],
x:'Sekarang semua bergantung sama satu skill, **nyari F**. Kita kumpulin rumusnya.'},

{id:'6-6',t:'Indefinite integral',s:'Kebalikan dari differentiation',
p:[
{k:'T',h:'Jawabannya bukan satu function, tapi sekeluarga.',n:'Dari mana + C',v:{x:[-2.2,2.2],y:[-2.6,3.4],a:'Keluarga fungsi dengan turunan sama',s:{c:0,f:0},g:['c',-1.8,1.8,(x,y)=>y],gt:'Tarik naik turun',d(p,s){p.ax({x:[-1,1]});for(let c=-2;c<=2;c++)p.f(x=>.5*x*x+c-.5,-2.2,2.2,{w:2,al:.3*s.f});p.f(x=>.5*x*x+s.c-.5,-2.2,2.2);p.m(1.2,.72+s.c-.5,1.2,60);p.d(1.2,.72+s.c-.5,{c:KN});p.besar('C',nm(s.c,1),{x:p.X(0)+14});p.tp('slope di sini selalu sama',p.W/2,p.H-12,{s:13,c:KN});}},b:[
 T('Turunan $x^2$ itu 2x. Turunan $x^2+5$? 2x juga. Jadi kalo ditanya "yang turunannya 2x apa", jawabannya banyak.',{c:1.2}),
 D('$\\int f(x)\\,dx=F(x)+C$, where $C$ is an arbitrary constant and $\\frac{d}{dx}F(x)=f(x)$.','**Indefinite integral** itu seluruh keluarga anti-derivative nya.',{f:1,c:0}),
 T('Kenapa cuma beda + C dan gak ada yang aneh aneh lagi? Itu dijamin **MVT**. Kalo turunannya sama, jaraknya pasti tetap.'),
 J('$\\int_a^b$ itu **angka**. $\\int$ tanpa batas itu **function + C**. Lupa + C di indefinite, nilai lu ilang.'),
 T('Rumusnya cuma berlaku di satu interval. $\\frac1{x^2}$ putus di 0, jadi C di kiri dan di kanan boleh beda. Di slide disepakati nulisnya tetep $-\\frac1x+C$.')]},
{k:'T',h:'Semua rumus ini cuma tabel derivative dibaca dari kanan ke kiri.',n:'Rumus dasar',v:{a:'Panah bolak balik antara F dan f',s:{i:0},d(p,s){const L2=[['x³/3','x²'],['−cos x','sin x'],['sin x','cos x'],['tan x','sec² x'],['sec x','sec x tan x']],q=L2[jepit(round(s.i),0,4)];p.kotak(q[0]+' + C',.24,.5,{sf:1,s:26,g:UN,w:p.W*.4,h:70});p.kotak(q[1],.78,.5,{sf:1,s:26,g:KR,w:p.W*.36,h:70});p.panah(.34,.33,.7,.33,{c:CO,k:.22});p.panah(.7,.67,.34,.67,{c:KN,k:.22});p.tp('turunin',p.W*.52,p.H*.13,{c:CO,s:14});p.tp('integral',p.W*.52,p.H*.93,{c:KN,s:14});}},b:[
 F(r`\int x^r\,dx=\frac{x^{r+1}}{r+1}+C,\quad r\ne-1`,'Pangkat **naik** satu, terus dibagi pangkat baru. Kebalikan persis dari power rule.',{i:0}),
 B(['f','∫ f dx'],[['$k$','$kx+C$'],['$\\sin x$','$-\\cos x+C$'],['$\\cos x$','$\\sin x+C$'],['$\\sec^2x$','$\\tan x+C$'],['$\\sec x\\tan x$','$\\sec x+C$']],[{i:0},{i:1},{i:2},{i:3},{i:4}]),
 T('$r=-1$ gak boleh karena bagi 0. $\\int\\frac1xdx$ punya cerita sendiri di Chapter 7.'),
 L([r`\int(10x^4-2\sec^2x)\,dx`,'Contoh slide.'],[r`=10\cdot\tfrac{x^5}5-2\tan x+C`,''],[r`=2x^5-2\tan x+C`,'Satu C cukup buat semuanya.']),
 T('**Kebiasaan sakti.** Abis integral, turunin balik di kepala. Cocok sama soalnya? Berarti bener. Gak perlu nanya siapa siapa.')]}],
rs:{f:1},r:['$\\int f(x)\\,dx=F(x)+C$.','$\\int x^rdx=\\frac{x^{r+1}}{r+1}+C$, $r\\ne-1$.','Selalu cek dengan nurunin balik.'],
q:[['$\\int x^3dx$?',['$\\frac{x^4}4+C$','$3x^2+C$','$x^4+C$'],0,'Naik satu, bagi 4.',1],
 ['$\\int\\sin x\\,dx$?',['$-\\cos x+C$','$\\cos x+C$','$-\\sin x+C$'],0,'Turunan −cos x itu sin x.',1,'Turunin tiap pilihan.'],
 ['$\\int\\sqrt x\\,dx$?',['$\\frac23x^{3/2}+C$','$\\frac32x^{3/2}+C$','$\\frac1{2\\sqrt x}+C$'],0,'Pangkat 3/2, dibagi 3/2.',1]],
x:'Tabelnya cuma nyelesain yang polos. Buat function yang **numpuk**, kita balikin chain rule. Namanya substitution.'},

{id:'6-7',t:'Substitution rule',s:'Chain rule dibaca mundur',
p:[
{k:'T',h:'Cari yang di dalem, dan cek turunannya nongol di luar.',n:'u dan du',v:{a:'Mengubah integral x menjadi integral u',s:{i:0},d(p,s){const i=round(s.i);p.tp('∫',p.W*.09,p.H*.33,{sf:1,s:58});p.kotak('2x dx',.27,.26,{sf:1,s:25,g:i>0?CO:null});p.kotak('√( 1 − x² )',.66,.26,{sf:1,s:25,g:i>0?BI:null});p.panah(.27,.37,.36,.6,{c:CO,al:i>1?1:.15});p.panah(.66,.37,.64,.6,{c:BI,al:i>1?1:.15});p.tp('∫',p.W*.16,p.H*.77,{sf:1,s:58,al:i>1?1:.15});p.kotak('− du',.36,.7,{sf:1,s:25,g:CO,al:i>1?1:.15});p.kotak('√u',.64,.7,{sf:1,s:25,g:BI,al:i>1?1:.15});p.tp('u = 1 − x²',p.W*.66,p.H*.47,{c:BI,s:14,al:i>0?1:0});p.tp('du = −2x dx',p.W*.27,p.H*.47,{c:CO,s:14,al:i>0?1:0});}},b:[
 F(r`\int2x\sqrt{1-x^2}\,dx`,'Yang di dalem akar $1-x^2$. Turunannya $-2x$, dan di luar emang ada 2x. **Jackpot.**',{i:0}),
 L([r`u=1-x^2,\quad\frac{du}{dx}=-2x\Rightarrow du=-2x\,dx`,'',{i:1}],[r`\int2x\sqrt{1-x^2}\,dx=-\int\sqrt u\,du`,'Ganti **semua** x, termasuk dx nya.',{i:2}],[r`=-\tfrac23u^{3/2}+C`,''],[r`=-\tfrac23(1-x^2)^{3/2}+C`,'**Balikin ke x.**']),
 D('Suppose $u=g(x)$ is differentiable, whose range is an interval $I$, $g\'$ is continuous, and $f$ is continuous on $I$. Then $\\int f(g(x))g\'(x)\\,dx=\\int f(u)\\,du$.','Ini cuma chain rule dibaca dari kanan ke kiri.'),
 T('**Gimana milih u?** Yang di dalem akar, di dalem pangkat, di dalem sin, di penyebut. Terus cek, turunannya ada di luar gak, minimal beda angka doang.'),
 J('Kalo abis diganti masih ada x nyisa, u nya belum pas, atau x itu harus diganti juga pake u.')]},
{k:'H',h:'Dari yang gampang ke yang ada x nyisa.',n:'Empat pola',v:{x:[-1.1,1.1],y:[-1.4,1.4],a:'Grafik cos dan cos rapat',s:{a:1},g:['a',1,6,x=>1+(x+1.1)*2.3],gt:'Geser a',d(p,s){const a=s.a;p.ax({x:[-1,1],y:[1]});p.a(x=>cos(a*x),0,min(1,PI/2/a),{});p.f(x=>cos(a*x),-1.1,1.1,{n:300});p.besar('cos(ax), a =',nm(a,1),{});p.t('luas '+nm(sin(a*min(1,PI/2/a))/a),.1,-.35,{a:'start',c:UN});}},b:[
 L([r`\int\cos(ax)\,dx=\tfrac1a\sin(ax)+C,\quad a\ne0`,'u = ax. Gelombangnya a kali lebih rapat, jadi luasnya **1/a** kali. Hafalin, ini kepake tiap saat.',{a:3}]),
 L([r`\int\frac x{\sqrt{1-4x^2}}\,dx`,'$u=1-4x^2$, $du=-8x\\,dx$, jadi $x\\,dx=-\\frac18du$.'],[r`=-\tfrac18\int u^{-1/2}\,du=-\tfrac14\sqrt{1-4x^2}+C`,'Kurang angka doang, tinggal dibagi.']),
 L([r`\int x^3\cos(x^4+2)\,dx`,'$u=x^4+2$, $x^3dx=\\frac14du$.'],[r`=\tfrac14\int\cos u\,du=\tfrac14\sin(x^4+2)+C`,'']),
 L([r`\int x^5\sqrt{1+x^2}\,dx`,'$u=1+x^2$, $x\\,dx=\\frac12du$. Sisa $x^4$.'],[r`x^4=(x^2)^2=(u-1)^2`,'**Yang nyisa diganti juga pake u.**'],[r`=\tfrac12\int(u-1)^2\sqrt u\,du`,''],[r`=\tfrac12\int(u^{5/2}-2u^{3/2}+u^{1/2})\,du`,'Jabarin.'],[r`=\tfrac17u^{7/2}-\tfrac25u^{5/2}+\tfrac13u^{3/2}+C`,'Terus balikin $u=1+x^2$.'])]},
{k:'T',h:'Kalo ada batas, batasnya ikut ganti.',n:'Substitution di definite integral',v:{x:[-2.4,2.4],y:[-2.2,2.6],a:'Fungsi ganjil dan genap pada interval simetris',s:{o:1},d(p,s){const f=x=>.9*sin(1.5*x)*1.6,g=x=>.4+1.4*cos(.75*x),q=s.o;p.ax({x:[[-2,'−a'],[2,'a']]});if(q>.02){p.a(f,-2,0,{c:BI,o:.5*q});p.a(f,0,2,{c:KN,o:.5*q});p.f(f,-2.4,2.4,{al:q});p.t('−',-1,-.7,{s:26,al:q,dy:8});p.t('+',1,.7,{s:26,al:q,dy:8});}if(q<.98){p.a(g,-2,2,{c:KN,o:.5*(1-q)});p.f(g,-2.4,2.4,{al:1-q});p.t('sama',-1,.7,{al:1-q});p.t('sama',1,.7,{al:1-q});}}},b:[
 F(r`\int_a^bf(g(x))g'(x)\,dx=\int_{g(a)}^{g(b)}f(u)\,du`,'Batas x diganti batas u. **Gak perlu balikin ke x lagi.**'),
 L([r`\int_1^2\frac{dx}{(3-5x)^2}`,'u = 3 − 5x, du = −5 dx.'],[r`x=1\to u=-2,\quad x=2\to u=-7`,'Batasnya ikut ganti.'],[r`=-\tfrac15\int_{-2}^{-7}\tfrac{du}{u^2}=\tfrac1{5u}\Big|_{-2}^{-7}`,'Urutannya biarin, −2 dulu baru −7.'],[r`=-\tfrac1{35}+\tfrac1{10}=\tfrac1{14}`,'']),
 J('Udah ganti u tapi batasnya masih 1 dan 2. Ini kesalahan yang paling sering diambil nilainya.'),
 V('continuous dan odd','$\\int_{-a}^af(x)\\,dx=0$. Kiri dan kanan saling hapus.',{o:1}),V('continuous dan even','$\\int_{-a}^af(x)\\,dx=2\\int_0^af(x)\\,dx$.',{o:0}),
 T('Liat batasnya simetris, **cek continuous sama odd dulu**. $\\int_{-3}^3x^5\\cos x\\,dx=0$, tanpa ngitung apa apa. Tapi $\\frac1x$ di $[-1,1]$ meledak di 0, jadi walaupun odd gak boleh langsung 0.')]}],
rs:{i:2},r:['Pilih u yang turunannya nongol di luar.','Ganti semua x dan **dx**. Indefinite, balikin ke x.','Definite, **ganti batasnya**.','Simetris, continuous, dan odd, hasilnya 0.'],
q:[['$\\int(2x+3)^4dx$?',['$\\frac{(2x+3)^5}{10}+C$','$\\frac{(2x+3)^5}5+C$','$2(2x+3)^5+C$'],0,'Bagi 5, bagi 2.',1,'Turunan dalemnya 2, dibagi juga.'],
 ['$\\int x\\cos(x^2)dx$, u nya?',['$x^2$','$x$','$\\cos x$'],0,'Turunannya 2x, dan ada x di luar.',0],
 ['$\\int_0^2x(x^2+1)^3dx$ dengan $u=x^2+1$. Batas u?',['1 ke 5','0 ke 2','1 ke 4'],0,'x = 0 jadi 1, x = 2 jadi 5.',2],
 ['$\\int_{-2}^2x^3dx$?',['0','8','4'],0,'x³ odd.',2]],
x:'Tinggal satu masalah. Gimana kalo daerahnya **gak ada ujungnya**, atau curve nya meledak?'},

{id:'6-8',t:'Improper integral',s:'Daerah tanpa ujung, luasnya bisa terbatas',
p:[
{k:'G',h:'Panjangnya gak terbatas. Luasnya cuma 1.',n:'1/x² sampe infinity',v:{x:[0,12],y:[-.15,1.25],a:'Luas di bawah satu per x pangkat p dari satu sampai t',s:{t:2,p:2},g:['t',1.05,60,(x,y,s)=>x<11?x:60],gt:'Tarik t',cam:s=>[0,max(8,s.t*1.12),-.12,1.2],d(p,s){const f=x=>1/x**s.p,t=s.t,A=abs(s.p-1)<.01?log(t):(1-t**(1-s.p))/(s.p-1);p.ax({x:[1,[t,'t']]});p.a(f,1,t,{c:UN,o:.6});p.f(f,.8,max(8,t*1.12),{n:400});p.l(t,0,t,f(t),{c:KN});p.besar('luas sampe t = '+nm(t,0),nm(A,3),{x:p.W-170});}},b:[
 T('$\\frac1{x^2}$ dari 1 sampe t. Luasnya $1-\\frac1t$.',{t:4}),
 T('Tarik t sejauh jauhnya. Luasnya mentok di **1**, gak pernah lewat. Ekornya makin tipis lebih cepet dari pertambahan panjangnya.',{t:55}),
 F(r`\int_a^\infty f(x)\,dx=\lim_{t\to\infty}\int_a^tf(x)\,dx`,'Potong dulu di t, hitung biasa, **baru** t nya dibawa ke infinity.'),
 F(r`\int_{-\infty}^bf(x)\,dx=\lim_{t\to-\infty}\int_t^bf(x)\,dx`,'Kalo yang gak ada ujungnya di kiri, potong di t, terus t nya dibawa ke −∞.'),
 V('convergent','Limit nya ada, jadi luasnya angka beneran.'),V('divergent','Limit nya gak ada, atau lari ke ∞.')]},
{k:'T',h:'Ada dua sebab jadi improper.',n:'Batasnya ∞, atau curve nya meledak',v:{x:[1.4,5.6],y:[-.2,3.6],a:'Satu per akar x minus dua yang meledak di dua',s:{t:3.2},g:['t',2.01,4.6],gt:'Tarik t ke 2',d(p,s){const f=x=>1/sqrt(x-2);p.ax({x:[2,[s.t,s.t>2.25?'t':''],5]});p.l(2,-.2,2,3.6,{d:1,c:CO});p.a(f,s.t,5,{o:.55});p.f(f,2.02,5.6,{n:400});p.l(s.t,0,s.t,min(3.6,f(s.t)),{c:KN});p.besar('luas t sampe 5',nm(2*sqrt(3)-2*sqrt(s.t-2),3),{x:p.W-150});}},b:[
 D('Let $f$ be continuous on $(a,b]$, discontinuous at $a$ from the right. $\\int_a^bf(x)\\,dx=\\lim\\limits_{t\\to a^+}\\int_t^bf(x)\\,dx$.','Kalo rusaknya di b, pake $\\lim\\limits_{t\\to b^-}\\int_a^tf(x)\\,dx$.'),
 L([r`\int_2^5\frac1{\sqrt{x-2}}\,dx=\lim_{t\to2^+}\int_t^5\frac1{\sqrt{x-2}}\,dx`,'Meledak di 2, jadi mulai dari t sedikit di kanannya.',{t:3}],[r`=\lim_{t\to2^+}\big(2\sqrt3-2\sqrt{t-2}\big)`,'',{t:2.3}],[r`=2\sqrt3`,'Convergent. Tingginya gak terbatas, luasnya terbatas.',{t:2.01}]),
 T('Kalo rusaknya **di tengah**, pecah dua di titik rusaknya. Dua duanya harus convergent.'),
 L([r`\int_{-1}^8\frac{dx}{\sqrt[3]x}=\lim_{t\to0^-}\int_{-1}^t\frac{dx}{\sqrt[3]x}+\lim_{t\to0^+}\int_t^8\frac{dx}{\sqrt[3]x}`,'Rusaknya di 0.'],[r`=-\tfrac32+6=\tfrac92`,'$\\int x^{-1/3}dx=\\frac32x^{2/3}$.']),
 J('Tulis **lim** nya. Langsung masukin ∞ kayak angka itu nilainya dipotong walaupun jawabannya bener.')]},
{k:'H',h:'Rumus yang bakal lu pake terus. 1/xᵖ.',n:'p-integral',v:{x:[0,10],y:[-.1,1.2],a:'Perbandingan beberapa pangkat p',s:{p:2},g:['p',.6,3.4,(x,y)=>3.4-y*2.4],gt:'Tarik naik turun buat ganti p',d(p,s){p.ax({x:[1]});for(const q of[1.2,2,3])p.f(x=>1/x**q,.6,10,{w:2,al:.25});p.a(x=>1/x**s.p,1,10,{o:.55,c:s.p>1.005?UN:'#FF8A95'});p.f(x=>1/x**s.p,.6,10);p.besar('p = '+nm(s.p,1),s.p>1.005?nm(1/(s.p-1),2):'∞',{x:p.W-110,c:s.p>1.005?KN:'#FF8A95'});}},b:[
 L([r`\int_1^t\frac1{x^p}\,dx=\frac{t^{1-p}-1}{1-p}`,'Power rule biasa, $p\\ne1$.',{p:2}],[r`p>1:\ t^{1-p}\to0`,'Pangkatnya negatif, jadi ilang.'],[r`\int_1^\infty\frac1{x^p}\,dx=\frac1{p-1}`,'Convergent kalo **p > 1**.',{p:3}]),
 T('Kalo $p\\le1$, ekornya gak cukup cepet nipisnya. Luasnya jebol ke ∞. Yang p = 1 pake ln, nanti di Chapter 7.',{p:.8}),
 F(r`\int_{-\infty}^\infty f(x)\,dx=\int_{-\infty}^af(x)\,dx+\int_a^\infty f(x)\,dx`,'Dua ujung ∞, pecah di mana aja. Dua duanya harus convergent.',{p:2})]},
{k:'P',h:'Lubang doang atau lompat, tenang aja.',n:'Removable dan jump',v:{x:[-.2,4.4],y:[-.4,3.8],a:'Floor function dengan luas tiap kotak',s:{},d(p){p.ax({x:[1,2,3,4],y:[1,2,3]});[1,2,3].forEach((h,i)=>{p.r(h,0,h+1,h,{c:[BI,UN,KN][i],o:.45});p.t(String(h),h+.5,h/2,{sf:1,s:26,dy:8});p.l(h,h,h+1,h,{w:5});p.d(h,h,{r:6});p.d(h+1,h,{h:1,r:6,c:KR});});p.l(0,0,1,0,{w:5});}},b:[
 L([r`\int_1^4\lfloor x\rfloor\,dx=\int_1^21\,dx+\int_2^32\,dx+\int_3^43\,dx`,'Lompat di 2, 3, 4. Pecah di situ.'],[r`=1+2+3=6`,'Tinggal kotak.']),
 L([r`\int_0^2\frac{x^3-1}{x-1}\,dx=\int_0^2(x^2+x+1)\,dx`,'Lubang di x = 1. Satu titik gak punya lebar, jadi gak ngubah luas.'],[r`=\tfrac83+2+2=\tfrac{20}3`,'']),
 T('Slide bilang, kalo discontinuity nya removable dan jumlahnya terbatas, pake aja continuous extension nya.')]}],
rs:{t:55},r:['Improper kalo batasnya ∞ **atau** curve nya meledak.','Potong di t, hitung, baru limit.','$\\int_1^\\infty\\frac1{x^p}dx$ convergent kalo **p > 1**, nilainya $\\frac1{p-1}$.'],
q:[['$\\int_1^\\infty\\frac1{x^3}dx$?',['1/2','1/3','∞'],0,'1/(3 − 1).',2],
 ['$\\int_0^1\\frac1{\\sqrt x}dx$, improper karena?',['Meledak di 0','Batasnya ∞','Gak improper'],0,'1/√x lari ke ∞ di 0. Nilainya 2.',1],
 ['$\\int_{-1}^1\\frac1{x^2}dx$?',['Divergent','−2','2'],0,'Pecah di 0, dua sisinya ke ∞.',1,'Ada titik rusak di tengah.'],
 ['$\\int_1^\\infty\\frac1{\\sqrt x}dx$?',['Divergent','2','1/2'],0,'p = 1/2, gak lebih dari 1.',2]],
x:'**Chapter 6 kelar**, dan ini yang paling berat. Tersisa satu lubang, $\\int\\frac1xdx$ itu apa? Jawabannya ngelahirin ln dan $e^x$.'}
],{'riemann sum':'$\\sum f(x_i^*)\\Delta x$, jumlah luas kotak kotak.','definite integral':'$\\int_a^bf(x)\\,dx$, limit dari Riemann sum. Hasilnya angka, net area.','integrand':'Function yang di dalem tanda ∫.','net area':'Luas di atas axis dikurang luas di bawah axis.','Fundamental Theorem of Calculus':'I, $\\frac{d}{dx}\\int_a^xf(t)dt=f(x)$. II, $\\int_a^bf(x)dx=F(b)-F(a)$ dengan F′ = f.','anti-derivative':'F yang turunannya f.','indefinite integral':'$\\int f(x)\\,dx=F(x)+C$, seluruh keluarga anti-derivative.','substitution rule':'$\\int f(g(x))g\'(x)dx=\\int f(u)du$.','improper integral':'Integral yang batasnya ∞ atau curve nya meledak. Dihitung pake limit.','convergent':'Limit nya ada, hasilnya angka.','divergent':'Limit nya gak ada, atau ∞.'});
SOAL['6']=[
 ()=>{const n=acak(2,6),o=[`$\\frac{x^{${n+1}}}{${n+1}}+C$`,`$${n}x^{${n-1}}+C$`,`$x^{${n+1}}+C$`,`$\\frac{x^{${n+1}}}{${n}}+C$`],k=kocok(o);return [`$\\int x^{${n}}\\,dx$?`,k,k.indexOf(o[0]),`Pangkat naik jadi ${n+1}, terus dibagi ${n+1}.`];},
 ()=>{const c=acak(2,9),a=acak(-3,3),b=a+acak(1,6);return susun(`$\\int_{${a}}^{${b}}${c}\\,dx$?`,c*(b-a),[c*b,c,b-a],`Kotak ${c} × ${b-a}.`);},
 ()=>{const a=acak(0,4),b=a+acak(1,4);return susun(`$\\int_{${a}}^{${b}}2x\\,dx$?`,b*b-a*a,[b*b,2*(b-a),(b-a)**2],`x² dari ${a} ke ${b}, ${b*b} − ${a*a}.`);},
 ()=>{const k=acak(2,5),f=ambil(['\\sin','\\cos']),o=[`$${k}x^{${k-1}}${f}(x^{${k}})$`,`$${f}(x^{${k}})$`,`$${f}(${k}x^{${k-1}})$`],q=kocok(o);return [`$\\frac{d}{dx}\\int_0^{x^{${k}}}${f} t\\,dt$?`,q,q.indexOf(o[0]),`Masukin batasnya, terus kali turunan $x^{${k}}$.`];},
 ()=>{const a=acak(2,7),n=acak(2,5),o=[`$\\frac{(${a}x+1)^{${n+1}}}{${a*(n+1)}}+C$`,`$\\frac{(${a}x+1)^{${n+1}}}{${n+1}}+C$`,`$${a*n}(${a}x+1)^{${n-1}}+C$`],k=kocok(o);return [`$\\int(${a}x+1)^{${n}}\\,dx$?`,k,k.indexOf(o[0]),`Bagi ${n+1}, terus bagi ${a} karena turunan dalemnya.`];},
 ()=>{const p=ambil([2,3,4,5,6]);const o=[pch(1,p-1),pch(1,p),`${p}`],k=kocok(o);return [`$\\int_1^\\infty\\frac{1}{x^{${p}}}\\,dx$?`,k,k.indexOf(o[0]),`p > 1, hasilnya 1/(p − 1).`];},
 ()=>{const u=acak(5,14),v=acak(1,u-1);return susun(`$\\int_0^6f(x)dx=${u}$ dan $\\int_0^2f(x)dx=${v}$. $\\int_2^6f(x)dx$?`,u-v,[u+v,v-u,u],`${u} − ${v}.`);},
 ()=>{const [f,o]=ambil([['x^3',1],['x^5\\cos x',1],['\\sin x',1],['x^2',0],['x\\cos x',1],['x^4+1',0]]);return [`$\\int_{-2}^2${f}\\,dx$ sama dengan 0?`,['Iya','Gak'],o?0:1,o?'Function nya odd, kiri kanan saling hapus.':'Function nya even dan positif.'];}];
}
