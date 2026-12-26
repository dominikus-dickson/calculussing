{
const TT=(p,f,g,a,x0,x1,o={})=>{p.f(f,x0,a-1e-6,o);p.f(g,a+1e-6,x1,o);};
// jalan dengan tiga macam kerusakan. n 0 mulus, 1 lubang, 2 lompat, 3 ke langit
const jl=x=>.35*sin(1.3*x)+1.2, jn=n=>n===2?(x=>jl(x)-.75):jl;
bab({id:'3',n:'Chapter 3',t:'Continuous functions',s:'Jalan yang gak putus. Kedengeran sepele, tapi hampir semua theorem sesudah ini minta syarat ini.'},[
{id:'3-1',t:'Continuous di satu point',s:'Nilai asli sama dengan nilai tujuan',
p:[
{k:'G',h:'Mobilnya bisa lewat tanpa lompat?',n:'Lubang, lompat, dan mulus',v:{langit:1,x:[-3.2,3.2],y:[-.6,3.4],a:'Mobil melewati jalan yang mulus, berlubang, dan putus',s:{n:0,X:-2.6},cepat:2.4,lama:1.4,d(p,s){p.bintang();p.bulan(.88,40,14);const n=round(s.n),g=jn(n),L=x=>x<0?jl(x):g(x);p.tanah(x=>(n===1&&abs(x)<.09)?-3:L(x));if(n===1){p.f(jl,-3.2,-.09,{w:6});p.f(jl,.09,3.2,{w:6});}else if(n===2)TT(p,jl,g,0,-3.4,3.4,{w:6});else p.f(jl,-3.4,3.4,{w:6});
  p.mobil(L,x=>(L(x+.02)-L(x-.02))/.04,s.X,{s:.6});p.tp(['mulus','ada lubang di a','putus, jalannya lompat'][n],p.W/2,p.H-16,{c:n?'#FF8A95':KN,s:15});}},b:[
 V('Mulus','Mobilnya lewat a tanpa kejadian apa apa. Ini yang namanya **continuous at a**.',{n:0,X:2.4}),
 V('Lubang','Jalannya deket a normal, tapi **pas di a** kosong. Mobilnya mentok.',{n:1,X:-.7}),
 V('Lompat','Jalan sebelah kanan ada di tinggi yang beda. Mentok juga.',{n:2,X:-.7}),
 T('Limit nanya **jalannya nuju ke tinggi berapa**. Nilai f(a) nanya **di a sendiri tingginya berapa**. Continuous artinya dua jawaban itu sama.',{n:0,X:0}),
 T('Kabar baiknya, ini persis [[direct substitution property]] dari Chapter 1. Kalo function nya continuous di a, limit nya tinggal **masukin a**.')]},
{k:'T',h:'Definisinya satu baris, isinya tiga syarat.',n:'Tiga syarat yang dicek satu satu',v:{x:[-.4,4],y:[-.4,3.6],a:'Tiga syarat continuous pada satu titik',s:{h:1,d:1,i:0},d(p,s){const f=x=>.35*(x-2)**2+.35*(x-2)+1.6;p.ax({x:[[2,'a']],y:[[1.6,'L']]});p.l(0,1.6,2,1.6,{d:1,c:BI,al:s.i>1.5?1:.2});p.f(f,-.4,4);p.d(2,1.6,{h:1,r:8,c:KR});for(const q of[-1,1])p.d(2+q*s.d,f(2+q*s.d),{c:BI,r:7,al:s.d>.03?1:0});p.d(2,1.6+s.h,{c:KN,r:7});p.t('f(a)',2,1.6+s.h,{dx:24,dy:-6,c:KN});}},b:[
 D('If $\\lim\\limits_{x\\to a}f(x)=f(a)$, then $f$ is continuous at $a$. If $f$ is not continuous at $a$, it is discontinuous at $a$.',''),
 V('(i)','$f(a)$ is well defined. Point nya harus **ada**, a di dalem domain.',{h:1.2,d:1,i:0}),
 V('(ii)','$\\lim\\limits_{x\\to a}f(x)$ exists. Dua arah nuju **satu angka** yang sama.',{d:.06,i:1}),
 V('(iii)','$\\lim\\limits_{x\\to a}f(x)=f(a)$. Dua angka tadi harus **sama**. Titik kuning nutup lubangnya.',{h:0,i:2}),
 J('Banyak yang cuma ngecek (ii). Limit nya ada, terus langsung bilang continuous. Di soal, tulis **f(a) nya juga**, terus bandingin.'),
 T('Versi ε δ nya. For any ε > 0 there exists δ > 0 such that $|x-a|<\\delta\\Rightarrow|f(x)-f(a)|<\\epsilon$. Perhatiin, $0<$ nya **ilang**. Di x = a sendiri juga harus bener, dan emang selalu bener karena $|f(a)-f(a)|=0$.')]},
{k:'H',h:'Cara jawab soal piecewise.',n:'Cari c biar continuous',v:{x:[-1,5],y:[-1,8],a:'Fungsi dua potong dengan parameter c',s:{c:0,ok:0},g:['c',-.5,2.4,(x,y)=>(y-1)/2],gt:'Tarik c nya',d(p,s){const l=x=>s.c*x+1,q=x=>x*x-1,b=abs(s.c-1)<.02;p.ax({x:[2],y:[3]});p.f(l,-1,2,{c:BI});p.f(q,2,3.1,{c:KR});p.d(2,l(2),{h:!b,c:b?KN:BI});p.d(2,3,{c:b?KN:KR});p.besar('c',nm(s.c,2),{x:p.W-90,c:b?KN:KR});p.tp(b?'nyambung':'putus',p.W-72,96,{c:b?KN:'#FF8A95',s:14});}},b:[
 T('$f(x)=cx+1$ kalo $x<2$, dan $f(x)=x^2-1$ kalo $x\\ge2$. Cari c supaya f continuous di 2.',{c:0}),
 L([r`\lim_{x\to2^-}f(x)=\lim_{x\to2^-}(cx+1)=2c+1`,'Dari kiri pake rumus kiri.',{c:.4}],[r`\lim_{x\to2^+}f(x)=\lim_{x\to2^+}(x^2-1)=3`,'Dari kanan pake rumus kanan.'],[r`f(2)=2^2-1=3`,'x = 2 masuk ke rumus yang ada tanda sama dengannya.'],[r`2c+1=3\ \Rightarrow\ c=1`,'Tiga angka harus sama.',{c:1}]),
 T('Tiga hal yang selalu ditulis di jawaban, **kiri, kanan, f(a)**.')]}],
rs:{h:0,d:.06,i:2},rv:1,r:['Continuous at a artinya $\\lim\\limits_{x\\to a}f(x)=f(a)$.','Tiga syarat, f(a) ada, limit nya ada, dua duanya sama.','Piecewise, cek kiri, kanan, f(a).'],
q:[['$\\lim\\limits_{x\\to3}f(x)=5$ dan $f(3)=4$. f di 3?',['Discontinuous','Continuous','Belum tau'],0,'Limit nya ada, f(3) ada, tapi 5 ≠ 4. Gagal di syarat (iii).',1,'Bandingin dua angkanya.'],
 ['f continuous di 2 dan $f(2)=7$. $\\lim\\limits_{x\\to2}f(x)$?',['7','2','Belum tau'],0,'Continuous artinya limit nya sama dengan f(2).',1],
 ['f(x) = 2x buat x < 1, dan c buat x ≥ 1. c berapa biar continuous?',['2','1','0'],0,'Dari kiri nuju 2, jadi c = 2.',2,'Limit dari kiri berapa?'],
 ['Limit nya ada, tapi f(a) gak terdefinisi. Continuous di a?',['Gak','Iya'],0,'Syarat (i) gagal.',1]],
x:'Continuous udah jelas. Kalo **gak** continuous, ada tiga jenis rusak yang dikasi nama di slide, dan namanya sering ditanya.'},

{id:'3-2',t:'Jenis jenis putus',s:'Removable, infinite, jump',
p:[
{k:'T',h:'Tiga jenis rusak yang punya nama.',n:'Removable, infinite, jump',v:{x:[-2.4,2.4],y:[-1,4.6],a:'Tiga jenis discontinuity',s:{a:1,b:0,c:0,z:0,w:0},d(p,s){if(s.w>.5){p.ax({x:[[0,'a']]});const u=x=>2+1.4*sin(1/(x*.5));p.f(u,-2.4,-.03,{n:2400,w:1.8});p.f(u,.03,2.4,{n:2400,w:1.8});p.tp('goyang terus, gak nuju ke mana mana',p.W/2,24,{s:14,c:KN});return;}p.ax({x:[[0,'a']]});const f=x=>.3*x*x+.4*x+1.4;if(s.a>.02){p.f(f,-2.4,2.4,{al:s.a});p.d(0,1.4,{h:1,al:s.a});p.d(0,3,{al:s.a,c:KN});}
  if(s.b>.02){p.l(0,-1,0,4.6,{d:1,c:CO,al:s.b});const g=x=>.35/(x*x);p.f(g,-2.4,-.02,{al:s.b,n:300});p.f(g,.02,2.4,{al:s.b,n:300});if(s.z>.5){p.d(0,1,{c:KN,r:8});p.t('f(0) = 1',0,1,{dx:16,dy:6,a:'start',c:KN});}}
  if(s.c>.02){TT(p,x=>.3*x+1,x=>.3*x+2.7,0,-2.4,2.4,{al:s.c});p.d(0,1,{h:1,al:s.c});p.d(0,2.7,{al:s.c});p.l(.12,1.15,.12,2.5,{c:CO,d:1,al:s.c});}}},b:[
 V('Removable','Limit nya **ada**, tapi f(a) kosong atau salah tempat. Cukup benerin satu titik.',{a:1,b:0,c:0}),
 D('$\\lim\\limits_{x\\to a}f(x)$ exists, but $f(a)$ is undefined, or $f(a)\\ne\\lim\\limits_{x\\to a}f(x)$.','Namanya **removable discontinuity**.'),
 V('Infinite','Minimal satu sisi lari ke $\\infty$ atau $-\\infty$. Garis $x=a$ jadi **asymptote**.',{a:0,b:1,c:0,z:0}),
 T('Buat rational function $P(x)/Q(x)$ yang udah gak punya factor yang sama, ini kejadian **tepat** di $Q(a)=0$.'),
 V('Jump','Limit kiri ada, limit kanan ada, tapi **beda angka**. Contohnya Heaviside di 0.',{a:0,b:0,c:1}),
 T('Contoh slide, $f(x)=\\frac1{x^2}$ kalo $x\\ne0$ dan $f(0)=1$. Nilai f(0) ada, tapi tetep discontinuous karena limit nya gak ada.',{a:0,b:1,c:0,z:1}),
 T('Tiga ini **bukan semuanya**. $\\sin\\frac1x$ di 0 goyang terus, jadi gak masuk kelompok mana pun.',{w:1}),
 J('Yang bisa ditambal cuma removable. Jump sama infinite gak bisa, mau diisi angka berapa pun f(a) nya, limit nya tetep **gak ada**.',{a:1,b:0,c:0,z:0,w:0})]},
{k:'H',h:'Nambal removable. Namanya continuous extension.',n:'Isi lubangnya pake limit nya',v:{x:[-2,5],y:[-1.5,6],a:'Lubang di x sama dengan 2 yang ditambal',s:{t:0},d(p,s){const f=x=>x+1;p.ax({x:[2],y:[3]});p.f(f,-2,5);p.d(2,3,{h:1,r:9});p.d(2,3+2.2*(1-s.t),{c:KN,r:8,al:min(1,s.t*4)});p.l(0,3,2,3,{d:1,c:KN,al:s.t});}},b:[
 L([r`f(x)=\frac{x^2-x-2}{x-2}`,'Contoh slide. f(2) gak ada karena pembaginya 0.',{t:0}],[r`=\frac{(x-2)(x+1)}{x-2}=x+1,\quad x\ne2`,'Factor atasnya, baru kecoret.'],[r`\lim_{x\to2}f(x)=3`,'Limit nya ada, jadi **removable**.'],[r`f_1(x)=\begin{cases}f(x)&x\ne2\\3&x=2\end{cases}`,'Isi lubangnya pake 3.',{t:1}]),
 D('$f_1$ is called the continuous extension of $f$ at $a$.','Function yang sama, cuma satu titiknya dibenerin.')]},
{k:'T',h:'Setengah nyambung juga ada namanya. One-sided continuity.',n:'Continuous di interval',v:{x:[-1.4,4.4],y:[-1.6,4],a:'Floor function berbentuk tangga',s:{n:0,l:0},d(p,s){p.ax({x:[1,2,3,4],y:[1,2,3]});for(let n=-1;n<=3;n++){p.l(n,n,n+1,n,{w:5});p.d(n,n,{r:6});p.d(n+1,n,{h:1,r:6,c:KR});}if(s.n>.02){p.panah(p.X(2.8)/p.W,p.Y(2.45)/p.H,p.X(2.1)/p.W,p.Y(2.1)/p.H,{c:KN,al:s.n});p.t('kanan nuju 2, sama',2,2,{dx:-14,dy:-6,a:'end',c:KN,s:13,al:s.n});}if(s.l>.02){p.panah(p.X(1.2)/p.W,p.Y(.5)/p.H,p.X(1.85)/p.W,p.Y(.9)/p.H,{c:CO,al:s.l});p.t('kiri nuju 1, beda',2,1,{dx:14,dy:5,a:'start',c:CO,s:13,al:s.l});}}},b:[
 T('Floor function $\\lfloor x\\rfloor$ itu **bilangan bulat terbesar yang gak lebih dari x**. $\\lfloor1.2\\rfloor=1$, $\\lfloor3\\rfloor=3$, $\\lfloor-\\pi\\rfloor=-4$.',{n:0,l:0}),
 V('Dari kanan','$\\lim\\limits_{x\\to a^+}f(x)=f(a)$, namanya **continuous from the right**. Tangga ini lolos di 2.',{n:1}),
 V('Dari kiri','$\\lim\\limits_{x\\to a^-}f(x)=f(a)$, namanya **continuous from the left**. Tangga ini gagal di 2.',{l:1}),
 D('$f$ is continuous at $a$, if and only if $f$ is continuous from the left at $a$ and from the right at $a$.','Dua duanya harus lolos.'),
 B(['Interval','Syaratnya'],[['$(a,b)$','continuous di tiap $x\\in(a,b)$'],['$[a,b]$','itu, tambah **kanan di a**, **kiri di b**'],['$[a,b)$','itu, tambah kanan di a'],['$(a,b]$','itu, tambah kiri di b']]),
 T('Kenapa di ujung cukup satu sisi? Karena di sebelah luarnya emang gak dilihat.')]}],
r:['**Removable**, limit ada, bisa ditambal.','**Infinite**, minimal satu sisi ke $\\pm\\infty$.','**Jump**, kiri dan kanan ada tapi beda.','Di $[a,b]$, ujung ujungnya cukup satu sisi.'],
q:[['$\\frac{x^2-9}{x-3}$ di x = 3. Jenisnya?',['Removable','Infinite','Jump'],0,'Kecoret jadi x + 3, limit nya 6.',1,'Coba di factor dulu.'],
 ['$\\frac{1}{(x-1)^2}$ di x = 1?',['Infinite','Removable','Jump'],0,'Dua sisi ke ∞.',0],
 ['$\\lfloor-1.5\\rfloor$ berapa?',['−2','−1','−1.5'],0,'Bulat terbesar yang gak lebih dari −1.5.',2,'Yang gak lebih dari, bukan yang paling deket.'],
 ['Kiri nuju 4, kanan nuju 1. Jenisnya?',['Jump','Removable','Infinite'],0,'Dua duanya ada, tapi beda.',0]],
x:'Ngecek satu satu capek. Untungnya hampir semua function yang lu kenal udah **otomatis** continuous. Kita buktiin sekali, pake selamanya.'},

{id:'3-3',t:'Continuous gratis',s:'Polynomial, composite, root',
p:[
{k:'T',h:'Kayak main lego. Potongannya continuous, hasilnya juga.',n:'Dari c dan x ke semua polynomial',v:{a:'Susunan fungsi continuous dari yang paling dasar',s:{i:0},d(p,s){const R=[['c','x'],['x²','x³','xⁿ'],['3x²','−5x','7'],['3x² − 5x + 7'],['P(x) / Q(x)']],i=s.i;R.forEach((q,j)=>{const al=jepit(i-j+1,0,1);q.forEach((t,k)=>p.kotak(t,.5+(k-(q.length-1)/2)*.27,.9-j*.195,{sf:1,s:21,al,g:round(i)===j?KN:null,w:q.length>1?p.W*.2:p.W*.44}));if(j)p.panah(.5,.9-(j-1)*.195-.075,.5,.9-j*.195+.075,{al:al*.8,w:2});});}},b:[
 D('Let $f$ and $g$ be functions continuous at $a$. Then $cf$, $f+g$, $f-g$, $fg$ are continuous at $a$, and $f/g$ is continuous at $a$, if $g(a)\\ne0$.','Langsung dari limit laws. Misalnya $\\lim(f+g)=\\lim f+\\lim g=f(a)+g(a)$.',{i:0}),
 V('c dan x','Dua lego paling dasar. Dua duanya continuous, udah dibuktiin pake δ = 1 dan δ = ε.',{i:0}),
 V('xⁿ','Kali x sama x berkali kali.',{i:1}),V('cxⁿ','Kali angka.',{i:2}),V('Polynomial','Jumlahin semua. **Continuous di seluruh $\\mathbb R$**.',{i:3}),
 V('Rational','Bagi dua polynomial. **Continuous on its domain**, yaitu di mana $Q(a)\\ne0$.',{i:4}),
 J('"Continuous on its domain" itu bukan "continuous di semua tempat". $\\frac1x$ continuous di domain nya, tapi 0 emang bukan anggota domain nya.')]},
{k:'T',h:'Limit boleh masuk ke dalem function yang continuous.',n:'Composite dan substitution',v:{pl:20,x:[0,10],y:[0,6],a:'Mesin f lalu g',s:{t:0},d(p,s){const xs=[1.2,5,8.8],nm3=['x','f(x)','g(f(x))'],c=[BI,CO,KN];p.kotak('f',.31,.42,{sf:1,s:30,w:56,h:56,g:CO});p.kotak('g',.69,.42,{sf:1,s:30,w:56,h:56,g:KN});nm3.forEach((q,i)=>{p.t(q,xs[i],4.9,{c:c[i],sf:1,s:24});p.l(xs[i],1.4,xs[i],4.3,{c:c[i],al:.5,w:3});const d=.25+1.15*(1-s.t);for(const z of[-1,1])p.d(xs[i],2.85+z*d*(i===1?.8:i===2?1.1:1),{c:c[i],r:7});p.t(['a','b','g(b)'][i],xs[i],.7,{c:c[i],s:16});p.d(xs[i],2.85,{h:1,r:5,c:c[i]});});p.panah(.17,.42,.23,.42);p.panah(.38,.42,.44,.42);p.panah(.55,.42,.61,.42);p.panah(.76,.42,.82,.42);}},b:[
 D('Suppose $\\lim\\limits_{x\\to a}f(x)=b$ and $g$ is continuous at $b$. Then $\\lim\\limits_{x\\to a}g(f(x))=g(b)$.','Inputnya nuju b, dan g gak lompat di b, jadi outputnya nuju g(b).',{t:1}),
 F(r`\lim_{x\to a}g(f(x))=g\Big(\lim_{x\to a}f(x)\Big)`,'Kalo g continuous, lim boleh **pindah ke dalem**.'),
 L([r`\lim_{x\to2}\sqrt{x^2+5}=\sqrt{\lim_{x\to2}(x^2+5)}`,'Akar itu continuous, jadi lim masuk.'],[r`=\sqrt9=3`,'']),
 T('Akibatnya, kalo f continuous di a dan g continuous di f(a), maka $g\\circ f$ continuous di a.'),
 H('Substitution, ganti nama variable'),
 F(r`\lim_{x\to a}f(x)=\lim_{h\to0}f(a+h)`,'Tulis $h=x-a$, jadi $x=a+h$. x nuju a itu **sama aja** dengan h nuju 0. Ini bakal kepake terus di derivative.'),
 T('Akibatnya, $f$ is continuous at $a\\ \\Leftrightarrow\\ \\lim\\limits_{h\\to0}f(a+h)=f(a)$.'),
 D('Suppose $\\lim\\limits_{x\\to a}f(x)=b$ and $\\lim\\limits_{y\\to b}g(y)=c$, and $f(x)\\ne b$ for all $x$ in an open interval containing $a$ except at $a$. Then $\\lim\\limits_{x\\to a}g(f(x))=c$.','Versi buat g yang **belum tentu** continuous di b. Syarat $f(x)\\ne b$ dipake biar nilai g tepat di b gak ikut kebaca.'),
 BK('Full proof, limit composite',[[r`\text{Let }\epsilon>0.`,''],[r`|y-b|<\delta_2\Rightarrow|g(y)-g(b)|<\epsilon`,'Karena g continuous di b.'],[r`0<|x-a|<\delta\Rightarrow|f(x)-b|<\delta_2`,'Karena $\\lim f=b$. $\\delta_2$ dipake sebagai tantangan buat f.'],[r`0<|x-a|<\delta\Rightarrow|g(f(x))-g(b)|<\epsilon`,'Sambungin, dengan $y=f(x)$.']])]},
{k:'P',h:'Root function juga continuous, dibuktiin pake δ.',n:'Kenapa δ harus gak lebih dari a',v:{x:[0,5],y:[0,2.6],a:'Grafik akar x dan lorong',s:{d:1.2,q:0},g:['d',.1,2,x=>abs(x-2)],gt:'Tarik lebar δ',d(p,s){const f=sqrt;p.ax({x:[[2,'a']],y:[[sqrt(2),'√a']]});p.r(2-s.d,0,2+s.d,2.6,{c:BI,o:.18,w:0});p.l(2-s.d,0,2-s.d,2.6,{c:BI,d:1,w:2});p.l(2+s.d,0,2+s.d,2.6,{c:BI,d:1,w:2});p.f(f,0,5,{n:300});p.f(f,max(0,2-s.d),2+s.d,{c:KN,w:6,n:200});p.d(2,sqrt(2),{r:6});p.t('δ',2+s.d/2,.2,{c:BI});if(s.q>0){const e=.5,r=sqrt(2);p.r(0,r-e,5,r+e,{c:CO,o:.16,w:0,al:s.q});p.l(0,r-e,5,r-e,{c:CO,d:1,w:2,al:s.q});p.l(0,r+e,5,r+e,{c:CO,d:1,w:2,al:s.q});p.t('√a + ε',5,r+e,{a:'end',dy:-7,c:CO,s:14,al:s.q});p.t('√a − ε',5,r-e,{a:'end',dy:18,c:CO,s:14,al:s.q});}}},b:[
 D('The root function $\\sqrt[n]{x}$ is continuous on $(-\\infty,\\infty)$ if $n$ is odd, and on $[0,\\infty)$ if $n$ is even.','Lanjutannya, semua power function $x^r$ dengan $r\\in\\mathbb Q$ continuous on its domain.'),
 T('Yang dibuktiin di slide itu $\\sqrt x$ di $a>0$. Ada satu masalah kecil. Di kiri 0, akarnya gak ada, jadi lorong δ nya gak boleh nyebrang. Makanya **δ ≤ a**.',{d:2,q:0}),
 L([r`|\sqrt x-\sqrt a|=\frac{|x-a|}{\sqrt x+\sqrt a}`,'Targetnya masuk lorong ε, yang coral. Rationalize, trik dari Chapter 1.',{q:1,d:1.5}],[r`<\frac{\delta}{\sqrt x+\sqrt a}\le\frac{\delta}{\sqrt a}`,'$\\sqrt x\\ge0$, jadi dibuang pun penyebutnya cuma makin kecil.'],[r`\text{Let }\epsilon>0.\ \text{Choose }\delta=\min\{a,\epsilon\sqrt a\}.`,'Dua syarat, ambil yang lebih kecil. Pola min yang sama kayak Chapter 2.',{q:1,d:.7}],[r`0<|x-a|<\delta\Rightarrow|\sqrt x-\sqrt a|<\frac{\delta}{\sqrt a}\le\epsilon`,'Karena $\\delta\\le\\epsilon\\sqrt a$. Selesai.'])]}],
r:['Polynomial continuous di $\\mathbb R$, rational dan root continuous **on its domain**.','Kalo g continuous, $\\lim g(f(x))=g(\\lim f(x))$.','$\\lim\\limits_{x\\to a}f(x)=\\lim\\limits_{h\\to0}f(a+h)$.'],
q:[['$\\frac{x}{x^2-4}$ continuous di mana?',['Semua kecuali ±2','Semua','Semua kecuali 2'],0,'Rational continuous di domain nya. $x^2-4=0$ di ±2.',0,'Kapan pembaginya 0?'],
 ['$\\lim\\limits_{x\\to3}\\sqrt{x+1}$?',['2','4','√3'],0,'Akar continuous, jadi langsung $\\sqrt4$.',1],
 ['$\\lim\\limits_{x\\to5}f(x)$ sama dengan?',['$\\lim\\limits_{h\\to0}f(5+h)$','$\\lim\\limits_{h\\to5}f(h+5)$','$f(5)$ pasti'],0,'x = 5 + h. Yang ketiga cuma bener kalo f continuous.',1]],
x:'Tinggal satu keluarga yang belum dibuktiin, **trig**. Buktinya lewat gambar circle, dan ini modal buat derivative nya sin nanti.'},

{id:'3-4',t:'Trig itu continuous',s:'Dari satu gambar circle',
p:[
{k:'G',h:'Panjang tegaknya selalu kalah sama busurnya.',n:'Kenapa sin x nuju 0',v:{eq:1,x:[-.25,1.5],y:[-.15,1.1],a:'Lingkaran satuan dengan sudut x',s:{x:1,b:0},g:['x',.05,1.4,(a,b)=>Math.atan2(max(0,b),a)],gt:'Tarik sudutnya',d(p,s){const x=s.x,C=cos(x),S=sin(x);p.ax({y:null});p.par(cos,sin,0,PI/2,{w:2,al:.5});p.l(0,0,C,S,{w:3});p.par(cos,sin,0,x,{c:BI,w:6});p.l(C,0,C,S,{c:CO,w:6});p.d(C,S);p.t('sin x = '+nm(S),C,0,{dy:22,c:CO});p.t('x = '+nm(x)+'  ('+DJ(x)+')',cos(x/2),sin(x/2),{dx:12,a:'start',c:BI});p.t('1',C/2,S/2,{dx:-6,dy:-8});}},b:[
 T('Circle jari jari 1. Panjang **busurnya** x, karena sudutnya pake radian. Panjang **tegaknya** sin x.',{x:1}),
 F(r`0<\sin x<x,\quad0<x<\tfrac\pi2`,'Garis lurus tegak lurus ke lantai itu jalan paling pendek. Busurnya muter dulu, jadi lebih panjang.',{x:.7}),
 T('Kecilin sudutnya. x nuju 0, dan sin x kejepit di antara 0 dan x. Pake **Squeeze Theorem**, $\\lim\\limits_{x\\to0^+}\\sin x=0$.',{x:.12}),
 T('Dari kiri, buat $-\\frac\\pi2<x<0$, tandanya kebalik semua, $x<\\sin x<0$. Jadi $\\lim\\limits_{x\\to0}\\sin x=0=\\sin0$. **sin continuous di 0**.')]},
{k:'H',h:'cos dijepit antara 1 − x² dan 1.',n:'cos x nuju 1',v:{x:[-1.5,1.5],y:[-.6,1.4],a:'Cos terjepit antara satu minus x kuadrat dan satu',s:{z:1},cam:(s)=>[-1.5*s.z,1.5*s.z,1-1.6*s.z,1+.4*s.z],d(p,s){p.a(x=>1,-1.5,1.5,{g:x=>1-x*x,c:UN,o:.25});p.f(x=>1,-1.5,1.5,{c:BI,w:3});p.f(x=>1-x*x,-1.5,1.5,{c:CO,w:3});p.f(cos,-1.5,1.5,{c:KN,w:5});p.d(0,1,{h:1});p.t('1',1.35*s.z,1,{dy:-8,c:BI});p.t('cos x',-1.1*s.z,cos(1.1*s.z),{dx:-6,dy:-12,c:KN});p.t('1 − x²',.8*s.z,1-.64*s.z*s.z,{dx:-20,dy:24,c:CO});}},b:[
 L([r`\text{Let }x\in(-\tfrac\pi2,\tfrac\pi2).`,'Kita cuma butuh x di deket 0. Di sini cos x selalu positif.',{z:1}],[r`\sin^2x+\cos^2x=1`,'Identity yang udah kita punya dari Pemanasan.',{z:1}],[r`\sin^2x\le x^2`,'Dari halaman sebelumnya.'],[r`\cos^2x\le\cos x`,'Di interval ini $0<\\cos x\\le1$, dikuadratin gak mungkin jadi lebih gede.'],[r`1\le x^2+\cos x\ \Rightarrow\ \cos x\ge1-x^2`,'Gabungin tiga tiganya.'],[r`1-x^2\le\cos x\le1`,'Kejepit.',{z:.45}],[r`\lim_{x\to0}\cos x=1=\cos0`,'Squeeze Theorem. **cos continuous di 0**.',{z:.2}])]},
{k:'P',h:'Dari continuous di 0, ke continuous di mana mana.',n:'Pake sin(a + h)',v:{x:[-.5,6.6],y:[-1.4,1.4],a:'Titik di grafik sin bergeser ke sembarang a',s:{a:0,h:.5},g:['a',0,6],gt:'Geser a',d(p,s){p.ax({x:[[PI,'180°\nπ'],[2*PI,'360°\n2π']],y:[-1,1]});p.f(sin,-.5,6.6,{w:3});p.f(sin,s.a-s.h,s.a+s.h,{c:KN,w:7});p.d(s.a,sin(s.a));p.t('a',s.a,sin(s.a),{dy:-14});}},b:[
 T('Trik nya, tulis $x=a+h$. Pertanyaan di a yang mana aja berubah jadi pertanyaan di **0**.',{a:0}),
 F(r`\sin(a+h)=\sin a\cos h+\cos a\sin h`,'Rumus ini juga dibuktiin di slide, ada di bawah.'),
 L([r`\lim_{x\to a}\sin x=\lim_{h\to0}\sin(a+h)`,'Substitution.',{a:1.2}],[r`=\sin a\cdot\lim_{h\to0}\cos h+\cos a\cdot\lim_{h\to0}\sin h`,'sin a dan cos a itu angka tetap.',{a:2.6}],[r`=\sin a\cdot1+\cos a\cdot0=\sin a`,'Selesai, di a berapa pun.',{a:4.2,h:.25}]),
 T('cos sama caranya, pake $\\cos(a+h)=\\cos a\\cos h-\\sin a\\sin h$.'),
 BK('Dari mana rumus cos(a + b)',[[r`A(\cos a,\sin a),\ B(\cos b,-\sin b)`,'Dua point di circle, sudut di antaranya a + b.'],[r`A'(\cos(a+b),\sin(a+b)),\ B'(1,0)`,'Puter gambarnya sampe B ada di (1, 0). Jaraknya gak berubah.'],[r`|AB|^2=|A'B'|^2`,''],[r`(\cos a-\cos b)^2+(\sin a+\sin b)^2`,'Sisi kiri. Jabarin.'],[r`=2-2(\cos a\cos b-\sin a\sin b)`,'Dua kali identity jadi 2.'],[r`[\cos(a+b)-1]^2+\sin^2(a+b)=2-2\cos(a+b)`,'Sisi kanan.'],[r`\cos(a+b)=\cos a\cos b-\sin a\sin b`,'Samain.'],[r`\sin(a+b)=\cos\big((\tfrac\pi2-a)+(-b)\big)`,'Karena $\\sin x=\\cos(\\frac\\pi2-x)$.'],[r`=\cos(\tfrac\pi2-a)\cos(-b)-\sin(\tfrac\pi2-a)\sin(-b)`,'Pake rumus cos barusan.'],[r`=\sin a\cos b+\cos a\sin b`,'$\\cos(\\frac\\pi2-a)=\\sin a$, $\\sin(\\frac\\pi2-a)=\\cos a$, $\\cos(-b)=\\cos b$, $\\sin(-b)=-\\sin b$.']])]},
{k:'T',h:'Sisanya cuma pembagian.',n:'tan, sec, cot, csc',v:{x:[-4.9,4.9],y:[-4,4],a:'Grafik tan dan cot dengan asymptote',s:{t:1,tg:0},d(p,s){p.ax({x:s.t>.5?[[-PI/2,'−90°'],[PI/2,'90°']]:[[-PI,'−180°'],[PI,'180°']]});const q=s.t;if(q>.02){for(const a of[-1.5,-.5,.5,1.5])p.l(a*PI,-4,a*PI,4,{d:1,c:CO,w:2,al:q});for(const k of[-1,0,1])p.f(tan,(k-.5)*PI+.03,(k+.5)*PI-.03,{al:q,n:200,w:3.5});}if(q<.98){for(const a of[-1,0,1])p.l(a*PI,-4,a*PI,4,{d:1,c:CO,w:2,al:1-q});for(const k of[-1,0])p.f(x=>1/tan(x),k*PI+.03,(k+1)*PI-.03,{al:1-q,n:200,w:3.5});}if(s.tg>.5){p.l(PI/3,0,PI/3,sqrt(3),{c:KN,d:1,w:2});p.d(PI/3,sqrt(3),{c:KN,r:8});p.t('60°',PI/3,0,{dy:20,dx:-4,a:'end',c:KN,s:14});p.t('√3',PI/3,sqrt(3),{dx:-12,dy:-4,a:'end',c:KN,s:17});}p.kotak(q>.5?'tan x':'cot x',.12,.1,{sf:1,s:22,bg:'#19181C'});}},b:[
 V('tan, sec','Dibagi cos x. Rusak di $\\cos x=0$, yaitu $\\pm\\frac\\pi2,\\pm\\frac{3\\pi}2,\\dots$ (90°, 270°, dan seterusnya).',{t:1}),
 V('cot, csc','Dibagi sin x. Rusak di $\\sin x=0$, yaitu $0,\\pm\\pi,\\pm2\\pi,\\dots$ (0°, 180°, 360°).',{t:0}),
 D('$\\sin x$, $\\cos x$, $\\tan x$, $\\cot x$, $\\sec x$ and $\\csc x$ are continuous on the domain.',''),
 T('Jadi $\\lim\\limits_{x\\to\\pi/3}\\tan x$ tinggal dimasukin. $\\frac\\pi3$ itu 60°, jadi jawabannya $\\sqrt3$.',{t:1,tg:1})]}],
rs:{x:.4},r:['$0<\\sin x<x$ buat x kecil positif, dari gambar circle.','$1-x^2\\le\\cos x\\le1$.','Semua trig function continuous on its domain.'],
q:[['$\\lim\\limits_{x\\to\\pi}\\cos x$?',['−1','0','1'],0,'cos continuous, jadi langsung cos π.',2],
 ['tan x discontinuous di?',['$\\frac\\pi2$','$\\pi$','0'],0,'cos (π/2) = 0.',3,'Kapan cos x = 0?'],
 ['Buat $0<x<\\frac\\pi2$, mana yang bener?',['$\\sin x<x$','$\\sin x>x$','$\\sin x=x$'],0,'Tegaknya lebih pendek dari busurnya.',0]],
x:'Sekarang hadiahnya. Kalo jalannya continuous, lu gak bisa pindah dari bawah ke atas air **tanpa lewat permukaan**. Itu theorem besar pertama lu.'},

{id:'3-5',t:'Intermediate Value Theorem',s:'Pasti ada akar, tanpa nyari akarnya',
p:[
{k:'G',h:'Dari bawah air ke atas air, pasti lewat permukaan.',n:'Gambaran IVT',v:{langit:1,x:[0,6],y:[-2.2,2.4],a:'Jalur dari bawah permukaan ke atas permukaan',s:{X:.3,p:0},cepat:2,lama:1.6,d(p,s){p.bintang(30,.35);p.r(-1,-3,7,0,{c:'#22356E',o:.75,w:0});p.l(-1,0,7,0,{c:BI,w:2.5});const f=x=>-1.6+.55*x+.7*sin(1.5*x+.2)*.8;p.f(f,.3,s.X,{c:KN,w:5});p.f(f,.3,5.7,{w:3,al:.3});p.d(s.X,f(s.X),{r:9});p.d(.3,f(.3),{r:6,c:CO});p.d(5.7,f(5.7),{r:6,c:BI});p.t('f(a) < 0',.3,f(.3),{dx:12,dy:24,a:'start',c:CO});p.t('f(b) > 0',5.7,f(5.7),{dx:-6,dy:-14,a:'end',c:BI});let r0=0;for(let x=.3;x<5.7;x+=.01)if(f(x)<0&&f(x+.01)>=0){r0=x;break;}p.d(r0,0,{h:1,r:10,al:s.X>r0?1:0});p.t('c',r0,0,{dy:-16,c:KN,al:s.X>r0?1:0});}},b:[
 T('Lu mulai di bawah air, $f(a)<0$. Lu berakhir di atas air, $f(b)>0$.',{X:.6}),
 T('Jalurnya **gak putus**. Mau muter muter gimana juga, minimal sekali lu nembus permukaan. Di situ $f(c)=0$.',{X:5.7}),
 T('Kita gak tau c nya di mana. Kita cuma tau **pasti ada**. Itu udah cukup buat bilang persamaannya punya solusi.')]},
{k:'T',h:'Theorem nya, dan kenapa dua syaratnya wajib.',n:'Syarat yang gak boleh dilewat',v:{x:[-.3,4.3],y:[-2.4,2.8],a:'Intermediate value theorem dan contoh gagalnya',s:{n:0},d(p,s){const n=round(s.n);p.ax({x:[[.5,'a'],[3.7,'b']]});const f=x=>-1.4+.95*(x-.5)*(.6+.12*x)+.25*sin(3*x);if(n===0){p.f(f,.5,3.7);let r0=0;for(let x=.5;x<3.7;x+=.01)if(f(x)<0&&f(x+.01)>=0)r0=x;p.d(r0,0,{h:1,r:9});p.t('c',r0,0,{dy:-15,c:KN});p.d(.5,f(.5),{c:CO});p.d(3.7,f(3.7),{c:BI});}
  if(n===1){p.f(x=>-1.3+.2*x,.5,2);p.f(x=>.6+.35*x,2,3.7);p.d(2,-.9,{h:1});p.d(2,1.3);p.d(.5,-1.2,{c:CO});p.d(3.7,1.9,{c:BI});p.tp('lompat, 0 kelewat',p.W/2,24,{c:'#FF8A95'});}
  if(n===2){const g=x=>.4*(x-2.1)**2+.5;p.f(g,.5,3.7);p.d(.5,g(.5),{c:BI});p.d(3.7,g(3.7),{c:BI});p.tp('dua duanya positif, gak ada janji',p.W/2,24,{c:'#FF8A95'});}
  if(n===3){const g=x=>1.5*sin(2.6*(x-.5)-.8);p.f(g,.5,3.7);p.d(.5,g(.5),{c:CO});p.d(3.7,g(3.7),{c:BI});for(let k=0;k<3;k++)p.d(.5+(k*PI+.8)/2.6,0,{h:1});p.tp('tiga c, tetep bener',p.W/2,24,{c:KN});}}},b:[
 D('Let $f$ be a continuous function on closed interval $[a,b]$. Suppose $f(a)<0$ and $f(b)>0$, or $f(a)>0$ and $f(b)<0$. Then there exists $c\\in(a,b)$ such that $f(c)=0$.','Simple version.',{n:0}),
 V('Continuous on [a, b]','Kalo ada lompatan, 0 nya bisa kelewat.',{n:1}),
 V('Tandanya beda','Kalo dua ujungnya positif, bisa aja curve nya gak pernah turun ke 0.',{n:2}),
 V('Yang gak dijanjiin','Lokasi c, dan **jumlahnya**. Bisa ada tiga.',{n:3}),
 J('Tandanya sama gak berarti **gak ada** akar. Artinya theorem ini cuma gak bisa ngomong apa apa.',{n:2})]},
{k:'H',h:'Contoh slide. Tunjukin persamaan ini punya real root.',n:'4x³ − 6x² + 3x − 2 = 0',v:{x:[-.3,2.3],y:[-4,14],a:'Grafik polinomial derajat tiga yang memotong sumbu x',s:{a:0,b:2},d(p,s){const f=x=>4*x**3-6*x*x+3*x-2;p.ax({x:[1,2]});p.f(f,-.3,2.2);p.r(s.a,-4,s.b,14,{c:KN,o:.12,w:0});p.d(s.a,f(s.a),{c:CO});p.d(s.b,f(s.b),{c:BI});p.t('f('+nm(s.a,3)+') = '+nm(f(s.a)),s.a,f(s.a),{a:'start',dx:10,dy:22,c:CO});p.t('f('+nm(s.b,3)+') = '+nm(f(s.b)),s.b,f(s.b),{a:'end',dx:-12,dy:s.b<1.7?-14:0,c:BI});}},b:[
 L([r`f(x)=4x^3-6x^2+3x-2`,'Pindahin semua ke satu sisi dulu.',{a:0,b:2}],[r`f\text{ is a polynomial}\Rightarrow f\text{ continuous on }\mathbb R`,'**Selalu tulis alasan continuous nya.** Ini kena nilai.'],[r`f(0)=-2<0,\quad f(2)=12>0`,'Coba angka gampang sampe tandanya beda.'],[r`\text{Then there exists }c\in(0,2)\text{ such that }f(c)=0.`,'By Intermediate Value Theorem.']),
 H('Bonus, nyempitin akarnya'),
 T('$f(1)=-1$, masih negatif. Jadi akarnya di antara **1 dan 2**.',{a:1,b:2}),
 T('$f(1.5)=2.5$, positif. Jadi di antara **1 dan 1.5**. Dibelah dua terus begini, lu bisa dapet akarnya seteliti apa pun.',{a:1,b:1.5}),
 T('Lanjut dikit lagi, $f(1.25)\\approx0.19$. Akarnya sedikit di bawah itu.',{a:1.125,b:1.25})]},
{k:'P',h:'Versi umumnya, dan karet yang ditarik.',n:'Bukan cuma 0, angka berapa pun',v:{x:[0,1],y:[-.35,1.35],a:'Posisi karet setelah ditarik',s:{sc:0},pl:44,d(p,s){const f=x=>-.24+1.5*x+.05*sin(5*x),k=round(s.sc);let c=0;for(let x=0;x<1;x+=.002)if(f(x)<x)c=x;
  if(k===0){p.lihat(-.5,5.5,-1,5);const h=x=>.55+.75*x+.5*sin(1.7*x),n=2.6;let z=.6;for(let x=.6;x<5;x+=.005)if(h(x)<n)z=x;p.ax({x:[[.6,'a'],[z,'c'],[5,'b']],y:[[h(.6),'f(a)'],[n,'N'],[h(5),'f(b)']]});p.l(0,n,5.5,n,{c:KN,d:1,w:2.5});p.l(z,0,z,n,{c:KN,d:1,w:2});p.f(h,.6,5);p.d(.6,h(.6),{c:CO});p.d(5,h(5),{c:BI});p.d(z,n,{h:1,r:9});return;}
  if(k===1){p.lihat(-.36,1.34,0,1);const A=.8,Z=.26;p.l(0,A,1,A,{c:BI,w:12});p.l(f(0),Z,f(1),Z,{c:CO,w:12});for(let i=0;i<=8;i++){const x=i/8;p.l(x,A-.05,f(x),Z+.05,{c:AB,w:1.5,al:.5});p.d(x,A,{r:3.5,c:'#19181C'});p.d(f(x),Z,{r:3.5,c:'#19181C'});}p.l(c,A-.03,c,Z+.03,{c:KN,w:4});p.d(c,A,{c:KN,r:7});p.d(c,Z,{c:KN,r:7});p.t('sebelum ditarik, panjang 1',.5,A,{dy:-16,s:14,c:BI});p.t('sesudah ditarik',.5,Z,{dy:30,s:14,c:CO});p.t('gak pindah',c,.53,{dx:10,a:'start',s:14,c:KN});return;}
  const g2=k===3?1:0;p.ax({x:[[c,'c'],1],y:[1]});if(!g2){p.f(f,0,1,{c:CO});p.f(x=>x,0,1,{c:AB,d:1,w:2.5});p.t('y = x, posisi asal',.98,.8,{a:'end',dy:14,c:AB,s:13});p.t('f(x), posisi baru',.72,f(.72),{dx:-14,dy:-14,a:'end',c:CO,s:14});p.l(c,0,c,c,{c:KN,d:1,w:2});p.d(c,c,{h:1,r:9});}else{p.f(x=>f(x)-x,0,1,{c:KN});p.d(c,0,{h:1,r:9});p.t('g(0) < 0',0,f(0),{dx:12,dy:16,a:'start',c:CO,s:14});p.t('g(1) > 0',1,f(1)-1,{dx:-6,dy:-14,a:'end',c:BI,s:14});p.t('g(x) = f(x) − x',.5,.75,{c:KN,s:16});}}},b:[
 D('Let $f$ be a continuous function on closed interval $[a,b]$. Suppose that $f(a)\\ne f(b)$ and $N$ is between $f(a)$ and $f(b)$. Then there exists $c\\in(a,b)$ such that $f(c)=N$.','General version. Buktinya satu baris, pake simple version ke $g(x)=f(x)-N$.',{sc:0}),
 T('**Contoh slide.** Karet panjang 1 ditarik, ujung kiri ke kiri, ujung kanan ke kanan. Buktiin ada satu titik yang **balik ke tempat asalnya**.',{sc:1}),
 L([r`f(x)=\text{posisi titik }x\text{ setelah ditarik}`,'f continuous karena karetnya gak putus.',{sc:2}],[r`f(0)<0,\quad f(1)>1`,'Ujungnya ketarik keluar.'],[r`g(x)=f(x)-x`,'Kita cari $f(c)=c$, jadi bikin yang harus jadi 0.',{sc:3}],[r`g(0)<0,\quad g(1)>0`,'g continuous juga.'],[r`\text{There exists }c\in(0,1)\text{ such that }g(c)=0.`,'By IVT.'],[r`f(c)=c`,'Titik c gak pindah.',{sc:1}])]}],
rv:1,rs:{n:0},r:['Continuous di $[a,b]$ dan tandanya beda, pasti ada $c\\in(a,b)$ dengan $f(c)=0$.','Cuma bilang **ada**, bukan di mana atau berapa banyak.','Mau tunjukin $f(c)=c$? Bikin $g(x)=f(x)-x$.'],
q:[['$f(1)=3$, $f(4)=-2$, f continuous. Pasti ada akar di (1, 4)?',['Pasti','Belum tentu','Gak ada'],0,'Tandanya beda dan f continuous.',1],
 ['$f(1)=3$, $f(4)=2$, f continuous. Akar di (1, 4)?',['Belum tentu','Pasti gak ada','Pasti ada'],0,'Tandanya sama, IVT gak ngomong apa apa.',1,'Tandanya beda gak?'],
 ['$x^3+x-1=0$ punya akar di interval mana?',['(0, 1)','(1, 2)','(−1, 0)'],0,'f(0) = −1, f(1) = 1.',2,'Hitung f di ujung ujungnya.'],
 ['Kata yang wajib ada sebelum pake IVT?',['f is continuous on [a, b]','f is increasing','f is differentiable'],0,'Tanpa itu theorem nya gak jalan.',1]],
x:'**Chapter 3 kelar.** Limit udah, jalan mulus udah. Sekarang dua duanya digabung buat jawab pertanyaan dari halaman pertama, **seberapa miring di satu point**. Itu derivative.'}
],{'continuous':'$\\lim\\limits_{x\\to a}f(x)=f(a)$. Nilai asli sama dengan nilai tujuan.','direct substitution property':'Limit nya tinggal masukin a, $\\lim\\limits_{x\\to a}f(x)=f(a)$.','removable discontinuity':'Limit nya ada, tapi f(a) kosong atau beda. Bisa ditambal.','infinite discontinuity':'Minimal satu sisi lari ke $\\infty$ atau $-\\infty$.','jump discontinuity':'Limit kiri dan kanan ada tapi beda.','floor':'$\\lfloor x\\rfloor$, bilangan bulat terbesar yang gak lebih dari x.','Intermediate Value Theorem':'f continuous di [a, b] dan tanda f(a), f(b) beda. Pasti ada c di (a, b) dengan f(c) = 0.','composite':'$g(f(x))$. Kerjain f dulu, hasilnya masuk ke g.'});
SOAL['3']=[
 ()=>{const a=acak(1,6),m=acak(2,5),b=acak(1,6);return susun(`f(x) = ${m}x + ${b} buat x < ${a}, dan c buat x ≥ ${a}. c biar continuous?`,m*a+b,[m*a,m+b,a+b],`Dari kiri nuju ${m}(${a}) + ${b} = ${m*a+b}.`);},
 ()=>{const a=acak(2,9);const [f,j,w]=ambil([[`\\frac{x^2-${a*a}}{x-${a}}`,0,`Kecoret jadi x + ${a}, limit nya ${2*a}.`],[`\\frac{1}{x-${a}}`,1,`Satu sisi ke ∞, sisi lain ke −∞.`],[`\\lfloor x\\rfloor`,2,`Kiri nuju ${a-1}, kanan nuju ${a}.`]]);return [`$${f}$ di x = ${a}. Jenis putusnya?`,['Removable','Infinite','Jump'],j,w];},
 ()=>{const n=acak(1,9),k=acak(1,9)/10,x=-(n+k);return susun(`$\\lfloor${x.toFixed(1)}\\rfloor$ berapa?`,-n-1,[-n,n,-n-2],`Bulat terbesar yang gak lebih dari ${nm(x)}.`);},
 ()=>{const b=ambil([0,1]),u=acak(1,9),v=acak(1,9);return [`f continuous di [0, 2], f(0) = ${nm(-u)}, f(2) = ${nm(b?v:-v)}. Pasti ada akar di (0, 2)?`,['Pasti','Belum tentu'],b?0:1,b?'Tandanya beda, by IVT.':'Tandanya sama, IVT gak bisa dipake.'];},
 ()=>{const a=acak(1,5),k=acak(2,6);return susun(`$\\lim\\limits_{x\\to${a}}\\sqrt{x${k*k-a?(k*k>a?'+':'-')+abs(k*k-a):''}}$?`,k,[k*k,k+1,k-1],`Akar continuous, masukin langsung, $\\sqrt{${k*k}}$.`);}];
}
