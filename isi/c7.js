{
const cb=Math.cbrt, SN=(a,b,t)=>a+(b-a)*t;
// cermin di garis y = x. s.m 0 curve asli, 1 pantulan
const cermin=(p,f,a,b,m,o={})=>{p.par(t=>SN(t,f(t),m),t=>SN(f(t),t,m),a,b,{c:o.c||KN,w:o.w||4,al:o.al});};
bab({id:'7',n:'Chapter 7',t:'Inverse, ln, dan eˣ',s:'Dari pertanyaan sepele, "gimana cara ngebalikinnya", lahir ln, e, dan inverse trig.'},[
{id:'7-1',t:'Inverse functions',s:'Mesin yang jalan mundur',
p:[
{k:'T',h:'Bisa dibalik cuma kalo tiap output punya satu asal.',n:'One-to-one',v:{x:[-2.4,2.4],y:[-2.4,3],a:'Garis horizontal memotong kurva',s:{n:0,y:1.2},g:['y',-1.8,2.6,(x,y)=>y],gt:'Tarik garisnya',d(p,s){const n=round(s.n),f=n?x=>x*x*.8-.4:x=>1.5*cb(x);p.ax({});p.f(f,-2.4,2.4,{n:500});p.l(-2.4,s.y,2.4,s.y,{c:BI,w:3});const P=n?(s.y>=-.4?[-1,1].map(q=>q*sqrt((s.y+.4)/.8)):[]):[(s.y/1.5)**3];const V=P.filter(x=>abs(x)<2.4);V.forEach(x=>{p.d(x,s.y,{c:KN,r:8});p.l(x,s.y,x,0,{d:1,c:KN,w:2});});p.tp(n?(V.length>1?'dua asal, bingung':V.length?'satu asal':'gak kena'):'satu asal, aman',p.W/2,p.H-12,{c:n&&V.length>1?'#FF8A95':KN,s:14});}},b:[
 T('Mesin $\\sqrt[3]x$. Lu liat output nya, lu bisa nebak input nya **dengan pasti**.',{n:0,y:1.2}),
 T('Mesin $x^2$. Output nya 1, input nya 1 atau −1? Gak bisa ditebak.',{n:1,y:1.2}),
 D('$f$ is called a [[one-to-one]] function if $a\\ne b\\Rightarrow f(a)\\ne f(b)$ for any $a,b\\in D$.','Ceknya pake garis mendatar. Kalo tiap garis kena **paling banyak sekali**, one-to-one.'),
 F(r`f(a)=f(b)\ \Rightarrow\ a=b`,'Versi yang dipake buat **nulis bukti**. Isinya sama, cuma dibalik. Namanya contrapositive.'),
 L([r`f(x)=\sqrt[3]x:\ \sqrt[3]a=\sqrt[3]b`,'Contoh bukti dari slide.',{n:0}],[r`\Rightarrow(\sqrt[3]a)^3=(\sqrt[3]b)^3\Rightarrow a=b`,'Jadi one-to-one.'])]},
{k:'T',h:'Balikin arahnya, graph nya ngaca di garis y = x.',n:'f⁻¹ dan cermin y = x',v:{eq:1,x:[-2.6,3.4],y:[-2.2,3],a:'Fungsi dan pantulannya terhadap garis y sama dengan x',s:{m:0,X:.7},g:['X',-1.6,1],d(p,s){const f=x=>x**3+1,F1=x=>x**3+1;p.ax({x:[1,2],y:[1,2]});p.l(-2.2,-2.2,3,3,{d:1,c:AB,w:2});p.t('y = x',2.7,2.7,{dx:20,dy:14,c:AB,s:13});p.par(t=>t,F1,-1.47,1.26,{});cermin(p,F1,-1.47,1.26,s.m,{al:s.m>.02?1:0});const x=s.X,y=F1(x);p.d(x,y);p.d(y,x,{c:KN,al:s.m});p.l(x,y,y,x,{d:1,w:1.5,al:s.m*.7});p.t('(a, b)',x,y,{dx:-12,a:'end',s:14});p.t('(b, a)',y,x,{dx:12,dy:16,a:'start',s:14,c:KN,al:s.m});}},b:[
 D('Let $f$ be a one-to-one function with domain $A$ and range $B$. The inverse function $f^{-1}$ is defined by $f^{-1}(y)=x\\Leftrightarrow y=f(x)$, for any $x\\in A$ and $y\\in B$.','f bawa a ke b. $f^{-1}$ bawa b balik ke a.',{m:0}),
 T('Point $(a,b)$ jadi $(b,a)$. Nuker x sama y itu sama dengan **ngaca** di garis $y=x$.',{m:1}),
 F(r`f^{-1}(f(x))=x,\qquad f(f^{-1}(y))=y`,'Maju terus mundur, balik ke tempat asal.'),
 T('**Domain dan range nya tukeran.** Domain $f^{-1}$ itu range f.'),
 J('$f^{-1}(x)$ **bukan** $\\frac1{f(x)}$. Angka −1 di situ bukan pangkat.')]},
{k:'H',h:'Resep nyari f⁻¹. Tiga langkah.',n:'x³ + 2, dan yang domain nya dipotong',v:{eq:1,x:[-5,4.6],y:[-4.4,3.2],a:'Fungsi akar dan inversnya dengan domain terbatas',s:{w:0,m:1},d(p,s){p.ax({x:[-1,2],y:[-1,2]});p.l(-4.4,-4.4,3.2,3.2,{d:1,c:AB,w:2});const a=1-s.w;p.par(t=>t,t=>t**3+2,-1.85,1.05,{al:a});cermin(p,t=>t**3+2,-1.85,1.05,1,{al:a});p.par(t=>t,t=>sqrt(max(0,-1-t)),-5,-1,{al:s.w});cermin(p,t=>sqrt(max(0,-1-t)),-5,-1,1,{al:s.w});p.d(-1,0,{al:s.w});p.d(0,-1,{al:s.w,c:KN});}},b:[
 L([r`y=x^3+2`,'**1.** Tulis y = f(x).',{w:0}],[r`x=\sqrt[3]{y-2}`,'**2.** Pisahin x.'],[r`f^{-1}(x)=\sqrt[3]{x-2}`,'**3.** Tuker x dan y.']),
 L([r`g(x)=\sqrt{-1-x}`,'Domain $(-\\infty,-1]$, range $[0,\\infty)$.',{w:1}],[r`y^2=-1-x\Rightarrow x=-y^2-1`,''],[r`g^{-1}(x)=-x^2-1,\quad x\in[0,\infty)`,'Domain nya **wajib ditulis**, ambil dari range g.']),
 J('Kalo domain nya gak ditulis, $-x^2-1$ itu parabola penuh, dan itu bukan inverse nya. Nilainya ilang di sini.')]}],
rv:1,rs:{m:1},r:['One-to-one, tiap output punya **satu** asal.','$f^{-1}$ itu f yang dikaca di garis $y=x$.','Domain $f^{-1}$ sama dengan range f.'],
q:[['f(3) = 8. $f^{-1}(8)$?',['3','1/8','8'],0,'Balik ke asalnya.',1],
 ['$f(x)=2x+6$. $f^{-1}(x)$?',['$\\frac{x-6}2$','$\\frac1{2x+6}$','$\\frac x2-6$'],0,'y = 2x + 6, x = (y − 6)/2.',2,'Pisahin x dulu.'],
 ['$x^2$ di $\\mathbb R$ punya inverse?',['Gak','Punya, √x'],0,'Gak one-to-one, kecuali domain nya dipotong.',0]],
x:'Kalo f punya slope dan slope nya **bukan 0**, $f^{-1}$ pasti punya juga. Dan hubungannya cakep banget.'},

{id:'7-2',t:'Slope dari inverse',s:'Dikaca, jadi kebalikannya',
p:[
{k:'T',h:'Naik 2 maju 1, dikaca jadi naik 1 maju 2.',n:'(f⁻¹)′(b) = 1 / f′(a)',v:{eq:1,x:[-.4,4.4],y:[-.3,3.6],a:'Segitiga slope dan pantulannya',s:{X:1.35},g:['X',.6,1.8],d(p,s){const x=s.X,y=x*x,m=2*x;p.ax({x:[1,2,3],y:[1,2,3]});p.l(-.3,-.3,3.5,3.5,{d:1,c:AB,w:2});p.par(t=>t,t=>t*t,0,1.9,{});p.par(t=>t*t,t=>t,0,2.05,{c:KN});const u=.42;p.l(x,y,x+u,y,{c:BI,w:4});p.l(x+u,y,x+u,y+m*u,{c:CO,w:4});p.l(x-u*.7,y-m*u*.7,x+u,y+m*u,{w:2.5,d:1});p.l(y,x,y,x+u,{c:BI,w:4});p.l(y,x+u,y+m*u,x+u,{c:CO,w:4});p.l(y-m*u*.7,x-u*.7,y+m*u,x+u,{w:2.5,d:1,c:KN});p.d(x,y);p.d(y,x,{c:KN});p.t('slope '+nm(m),x,y,{dx:-12,dy:-6,a:'end',s:14});p.t('slope '+nm(1/m),y,x,{dx:4,dy:24,a:'start',s:14,c:KN});}},b:[
 T('Segitiga di curve putih, biru maju, merah naik. Dikaca, birunya jadi naik dan merahnya jadi maju. Slope nya **kebalik**.',{X:1.5}),
 D('Suppose $f$ is one-to-one and continuous on an interval $I$. If $f$ is differentiable at an interior point $a$ of $I$, and $f\'(a)\\ne0$, then $f^{-1}$ is differentiable at $b=f(a)$, and $(f^{-1})\'(b)=\\frac1{f\'(a)}$.',''),
 F(r`\frac{dx}{dy}=\frac1{dy/dx}`,'Versi yang gampang diinget.'),
 T('Kenapa $f\'(a)\\ne0$? Garis datar kalo dikaca jadi **tegak**, dan garis tegak gak punya slope.'),
 J('Slope nya diambil di **a**, bukan di b. $(f^{-1})\'(b)=\\frac1{f\'(a)}$ dengan $b=f(a)$. Ini yang paling sering ketuker.')]},
{k:'H',h:'Gak perlu tau rumus f⁻¹ nya.',n:'(f⁻¹)′(2) dua cara',v:{eq:1,x:[-.4,4.4],y:[-.3,3.6],a:'x kuadrat dan akar x di titik dua',s:{m:1,e:0},d(p,s){if(s.e>.5){p.ax({x:[1,2],y:[1,2]});p.l(-.3,-.3,3.4,3.4,{d:1,c:AB,w:1.5});p.par(t=>t,t=>t**3+t,0,1.25,{});p.par(t=>t**3+t,t=>t,0,1.4,{c:KN});p.m(1,2,4,60,{c:KR,w:2.5,d:1});p.m(2,1,.25,70);p.d(1,2);p.d(2,1,{c:KN});p.t('slope 4',1,2,{dx:-14,dy:4,a:'end',s:15});p.t('slope 1/4',2,1,{dy:28,dx:10,c:KN,s:15});p.t('(1, 2)',1,2,{dx:14,dy:14,a:'start',s:13});p.t('(2, 1)',2,1,{dy:-16,c:KN,s:13});return;}p.l(-.3,-.3,3.4,3.4,{d:1,c:AB,w:1.5});p.t('slope 2√2',sqrt(2),2,{dx:-14,a:'end',s:15});p.t('slope 1/(2√2)',2,sqrt(2),{dy:30,dx:16,c:KN,s:15});p.ax({x:[[sqrt(2),'√2'],2],y:[[sqrt(2),'√2'],2]});p.par(t=>t,t=>t*t,0,1.9,{});p.par(t=>t*t,t=>t,0,2.05,{c:KN});p.m(sqrt(2),2,2*sqrt(2),55,{c:KR,w:2.5,d:1});p.m(2,sqrt(2),1/(2*sqrt(2)),70);p.d(sqrt(2),2);p.d(2,sqrt(2),{c:KN});}},b:[
 T('$f(x)=x^2$ di $[0,2]$. Cari $(f^{-1})\'(2)$.',{e:0}),
 L([r`f^{-1}(x)=\sqrt x,\ (f^{-1})'(x)=\tfrac1{2\sqrt x}`,'**Cara 1**, cari rumusnya dulu.'],[r`(f^{-1})'(2)=\tfrac1{2\sqrt2}`,'']),
 L([r`f(a)=2\Rightarrow a=\sqrt2`,'**Cara 2.** Cari a nya dulu.'],[r`f'(\sqrt2)=2\sqrt2`,''],[r`(f^{-1})'(2)=\frac1{f'(\sqrt2)}=\tfrac1{2\sqrt2}`,'Sama.']),
 L([r`f(x)=x^3+x,\quad(f^{-1})'(2)=?`,'Yang ini **cuma bisa cara 2**. Coba pisahin x nya, pusing sendiri.',{e:1}],[r`f(1)=2,\quad f'(x)=3x^2+1`,'$f\'(x)>0$, jadi f increasing dan one-to-one. **Tulis ini dulu.** Terus a = 1, ketemu dengan nebak.'],[r`(f^{-1})'(2)=\tfrac1{f'(1)}=\tfrac14`,''])]},
{k:'P',h:'Continuous dan one-to-one, pasti naik terus atau turun terus.',n:'Tiga theorem pendukung',v:{x:[-3,3],y:[-3,3],a:'Satu per x yang one to one tapi tidak monoton',s:{n:0},d(p,s){const a=1-s.n,b=s.n;p.ax({});p.f(x=>.25*x**3+.3*x-.2,-3,3,{al:a});p.f(x=>1/x,-3,-.3,{al:b});p.f(x=>1/x,.3,3,{al:b});p.d(-1,-1,{c:CO,al:b});p.d(1,1,{c:CO,al:b});}},b:[
 D('Let $f$ be continuous function on an interval $I$. Then $f$ is one-to-one if and only if it is monotonic, i.e., either increasing or decreasing.','Kalo sempet belok, ada tinggi yang kelewat dua kali. Itu **IVT**.',{n:0}),
 D('Suppose $f$ is one-to-one and continuous on an interval $I$. Then the inverse function $f^{-1}$ is also continuous.','Jalan gak putus dikaca, ya tetep gak putus.'),
 J('Kata **interval** nya penting. $\\frac1x$ one-to-one di $\\mathbb R\\setminus\\{0\\}$, tapi bukan increasing dan bukan decreasing di situ. Domain nya kebelah dua.',{n:1}),
 BK('Proof rumus slope nya',[[r`(f^{-1})'(b)=\lim_{y\to b}\frac{f^{-1}(y)-f^{-1}(b)}{y-b}`,'Definisi derivative.'],[r`=\lim_{x\to a}\frac{x-a}{f(x)-f(a)}`,'y = f(x). $f^{-1}$ continuous, jadi y → b bikin x → a. One-to-one, jadi x gak pernah sama dengan a.'],[r`=\frac1{f'(a)}`,'Limit dari kebalikannya, dan $f\'(a)\\ne0$.']])]}],
r:['$(f^{-1})\'(b)=\\frac1{f\'(a)}$, dengan $b=f(a)$.','Cari **a** dulu, baru hitung f′(a).','Continuous di interval dan one-to-one, pasti monotonic.'],
q:[['f(2) = 5, f′(2) = 3. $(f^{-1})\'(5)$?',['1/3','3','1/5'],0,'Kebalikan slope di a = 2.',0],
 ['$f(x)=x^3+2$. $(f^{-1})\'(3)$?',['1/3','1/27','3'],0,'f(1) = 3, f′(1) = 3.',1,'f(a) = 3, a nya berapa?'],
 ['f′(a) = 0. Slope $f^{-1}$ di f(a)?',['Gak ada','0','1'],0,'Garis datar dikaca jadi tegak.',0]],
x:'Rumus ini langsung kepake. Trig itu muter terus, jadi harus **dipotong dulu** biar bisa dibalik.'},

{id:'7-3',t:'Inverse trig',s:'Dari angka balik ke sudut',
p:[
{k:'T',h:'sin gak one-to-one, jadi kita ambil sepotong aja.',n:'sin⁻¹ dan cos⁻¹',v:{eq:1,x:[-4.6,4.6],y:[-2.1,3.5],a:'Sin dipotong lalu dicerminkan',s:{c:0,p:0,m:0,tk:0},d(p,s){if(s.tk>.5){const c3=sqrt(3);p.lihat(-.9,2.7,-.6,1.7,0,1);p.l(0,0,c3,0,{c:BI,w:5});p.l(c3,0,c3,1,{c:CO,w:5});p.l(0,0,c3,1,{w:4});p.par(t=>.42*cos(t),t=>.42*sin(t),0,PI/6,{c:KN,w:4});p.t('30°',.62,.16,{dy:5,dx:4,c:KN,s:17});p.t('1',c3,.5,{dx:14,dy:6,c:CO,s:20});p.t('2',c3/2,.5,{dx:-8,dy:-12,s:20});p.t('sin 30° = ½',-.75,1.42,{a:'start',s:16});p.t('sin⁻¹ ½ = 30°',-.75,1.15,{a:'start',s:16,c:KN});return;}const q=s.c>.5,f=q?cos:sin,a=q?0:-PI/2,b=q?PI:PI/2;p.ax({x:q?[[PI,'180°\nπ']]:[[-PI/2,'−90°\n−π/2'],[PI/2,'90°\nπ/2']],y:[-1,1]});p.f(f,-4.6,4.6,{w:3,al:1-.75*s.p});p.f(f,a,b,{c:KR,w:5,al:s.p});if(s.m>.02){p.l(-2,-2,3.4,3.4,{d:1,c:AB,w:1.5,al:s.m});cermin(p,f,a,b,s.m,{w:5});}p.t(q?'cos⁻¹ x':'sin⁻¹ x',q?-1:1,q?PI:PI/2,{dy:q?4:-12,dx:q?-12:16,a:q?'end':'start',c:KN,al:s.m,s:14});}},b:[
 T('Garis mendatar kena sin **berkali kali**. Jadi gak punya inverse.',{c:0}),
 T('Potong. Ambil dari −90° sampe 90° aja, yaitu $-\\frac\\pi2$ sampe $\\frac\\pi2$. Di situ naik terus, dan semua tinggi dari −1 sampe 1 kebagian.',{p:1}),
 D('Let $x\\in[-1,1]$. The unique number $y\\in[-\\frac\\pi2,\\frac\\pi2]$ such that $\\sin y=x$ is denoted by $y=\\sin^{-1}x$ or $y=\\arcsin x$.','Bacanya, **"sudut berapa yang sin nya x"**.',{m:1}),
 T('Contoh. Sudut berapa yang sin nya $\\frac12$? **30°**. Jadi $\\sin^{-1}\\frac12=\\frac\\pi6$, karena 30° itu $\\frac\\pi6$ radian.',{tk:1}),
 D('Let $x\\in[-1,1]$. The unique number $y\\in[0,\\pi]$ such that $\\cos y=x$ is denoted by $y=\\cos^{-1}x$.','cos dipotong di tempat lain, karena di $[-\\frac\\pi2,\\frac\\pi2]$ dia gak one-to-one.',{c:1,tk:0}),
 J('$\\sin^{-1}x$ bukan $\\frac1{\\sin x}$. Terus $\\sin^{-1}(\\sin\\pi)=0$, bukan π (180°), karena jawabannya harus dari −90° sampe 90°.',{c:0})]},
{k:'H',h:'Derivative nya ternyata gak ada trig nya sama sekali.',n:'Dari segitiga',v:{eq:1,x:[-.35,1.6],y:[-.25,1.1],a:'Segitiga siku siku dengan sudut y',s:{y:.7,tg:0},g:['y',.12,1.4,(a,b)=>Math.atan2(max(.01,b),max(.01,a))],gt:'Tarik sudutnya',d(p,s){if(s.tg>.5){const y=min(s.y,.78),h=tan(y);p.l(0,0,1,0,{c:BI,w:5});p.l(1,0,1,h,{c:CO,w:5});p.l(0,0,1,h,{w:4});p.par(t=>.2*cos(t),t=>.2*sin(t),0,y,{c:KN,w:4});p.t('y',.28*cos(y/2),.28*sin(y/2),{dy:4,c:KN,sf:1,s:22});p.t('x = '+nm(h),1,h/2,{dx:10,dy:4,a:'start',c:CO});p.t('1',.5,0,{dy:20,c:BI,s:15});p.t('√(1 + x²) = '+nm(sqrt(1+h*h)),.5,h/2,{dx:-10,dy:-12,a:'end',s:14});return;}const c=cos(s.y),h=sin(s.y);p.l(0,0,c,0,{c:BI,w:5});p.l(c,0,c,h,{c:CO,w:5});p.l(0,0,c,h,{w:4});p.par(t=>.2*cos(t),t=>.2*sin(t),0,s.y,{c:KN,w:4});p.t('y',.28*cos(s.y/2),.28*sin(s.y/2),{dy:4,c:KN,sf:1,s:22});p.t('x = '+nm(h),c,h/2,{dx:10,dy:4,a:'start',c:CO});p.t('√(1 − x²) = '+nm(c),c/2,0,{dy:20,c:BI,s:14});p.t('1',c/2,h/2,{dx:-10,dy:-8});}},b:[
 L([r`y=\sin^{-1}x\ \Rightarrow\ \sin y=x`,'Balikin ke yang kita kenal. Gambarnya segitiga dengan sisi miring 1.',{y:.7}],[r`\frac{dy}{dx}=\frac1{dx/dy}=\frac1{\cos y}`,'Rumus slope inverse.'],[r`\cos y=\sqrt{1-\sin^2y}=\sqrt{1-x^2}`,'Plus, karena $y\\in[-\\frac\\pi2,\\frac\\pi2]$ bikin $\\cos y\\ge0$. **Itu gunanya potongan tadi.**'],[r`\frac{d}{dx}\sin^{-1}x=\frac1{\sqrt{1-x^2}},\quad x\in(-1,1)`,'',{y:1.2}]),
 L([r`y=\tan^{-1}x\ \Rightarrow\ \tan y=x`,'Sekarang tan. Segitiganya ganti, sisi bawahnya yang 1.',{tg:1,y:.7}],[r`\frac{dy}{dx}=\frac1{\sec^2y}=\frac1{1+\tan^2y}=\frac1{1+x^2}`,'']),
 L([r`\frac{d}{dx}\sin^{-1}(3x)=\frac3{\sqrt{1-9x^2}}`,'Jangan lupa **chain rule**.',{tg:0}])]},
{k:'T',h:'tan⁻¹ jinak, dan daftar lengkapnya.',n:'Enam rumus',v:{x:[-6,6],y:[-2.2,2.2],a:'Grafik arctan dengan dua asymptote',s:{X:0},g:['X',-5.5,5.5],d(p,s){p.ax({});p.t('90° (π/2)',-5.8,PI/2,{a:'start',dy:20,c:CO,s:14});p.t('−90° (−π/2)',5.8,-PI/2,{a:'end',dy:-10,c:CO,s:14});p.l(-6,PI/2,6,PI/2,{d:1,c:CO,w:2});p.l(-6,-PI/2,6,-PI/2,{d:1,c:CO,w:2});p.f(atan,-6,6);const m=1/(1+s.X**2);p.m(s.X,atan(s.X),m,60);p.d(s.X,atan(s.X));p.t('slope '+nm(m),s.X,atan(s.X),{dy:s.X>0?28:-18,c:KN,s:14});}},b:[
 D('The unique number $y\\in(-\\frac\\pi2,\\frac\\pi2)$ such that $\\tan y=x$ is denoted by $y=\\tan^{-1}x$.','Domain nya semua $\\mathbb R$. Naik terus tapi mentok di $\\pm\\frac\\pi2$, jadi $\\lim\\limits_{x\\to\\infty}\\tan^{-1}x=\\frac\\pi2$.',{X:4}),
 B(['f','f′'],[['$\\sin^{-1}x$','$\\frac1{\\sqrt{1-x^2}}$'],['$\\cos^{-1}x$','$-\\frac1{\\sqrt{1-x^2}}$'],['$\\tan^{-1}x$','$\\frac1{1+x^2}$'],['$\\cot^{-1}x$','$-\\frac1{1+x^2}$'],['$\\sec^{-1}x$','$\\frac1{x\\sqrt{x^2-1}}$'],['$\\csc^{-1}x$','$-\\frac1{x\\sqrt{x^2-1}}$']]),
 T('Dua yang pertama buat $-1<x<1$. $\\sec^{-1}$ dan $\\csc^{-1}$ buat $|x|>1$.'),
 T('Yang huruf depannya **c** dapet minus lagi. Tiga pasang, cuma tiga yang dihafal.',{X:0}),
 F(r`\sin^{-1}x+\cos^{-1}x=\tfrac\pi2`,'Turunannya saling habis, jadi jumlahnya constant. Cek di x = 0. Itu **akibat MVT** lagi. Sama juga $\\tan^{-1}x+\\cot^{-1}x=\\frac\\pi2$.'),
 T('Potongan buat yang lain. $\\cot^{-1}x$ hasilnya di $(0,\\pi)$. $\\csc^{-1}x$ hasilnya di $(0,\\frac\\pi2]\\cup(\\pi,\\frac{3\\pi}2]$. Terus $\\sec^{-1}x+\\csc^{-1}x$ sama dengan $\\frac\\pi2$ kalo $x\\ge1$, dan $\\frac{5\\pi}2$ kalo $x\\le-1$.'),
 T('$\\sec^{-1}$ dipotong di $[0,\\frac\\pi2)\\cup[\\pi,\\frac{3\\pi}2)$ di slide, biar $\\tan y\\ge0$ dan rumusnya gak butuh $|x|$.'),
 T('**Baca dari kanan ke kiri.** $\\int\\frac1{1+x^2}dx=\\tan^{-1}x+C$ dan $\\int\\frac1{\\sqrt{1-x^2}}dx=\\sin^{-1}x+C$. Dua ini kepake terus di Chapter 8.')]}],
rv:1,rs:{y:1},r:['$\\sin^{-1}x$ itu **sudut** di $[-\\frac\\pi2,\\frac\\pi2]$ yang sin nya x.','$(\\sin^{-1}x)\'=\\frac1{\\sqrt{1-x^2}}$, $(\\tan^{-1}x)\'=\\frac1{1+x^2}$.','Kebalikannya langsung jadi rumus integral.'],
q:[['$\\sin^{-1}\\frac12$?',['π/6, yaitu 30°','π/3, yaitu 60°','5π/6, yaitu 150°'],0,'Sudut dari −90° sampe 90° yang sin nya ½.',0],
 ['$\\int\\frac1{1+x^2}dx$?',['$\\tan^{-1}x+C$','$\\ln(1+x^2)+C$','$\\sin^{-1}x+C$'],0,'Baca tabel dari kanan.',2],
 ['$\\frac{d}{dx}\\tan^{-1}(2x)$?',['$\\frac2{1+4x^2}$','$\\frac1{1+4x^2}$','$\\frac2{1+2x^2}$'],0,'x diganti 2x, terus kali 2.',1,'Chain rule.'],
 ['$\\cos^{-1}(-1)$?',['π, yaitu 180°','−π, yaitu −180°','0'],0,'Range nya [0, π], dari 0° sampe 180°.',0]],
x:'Sekarang lubang dari Chapter 6. **Function apa yang turunannya $\\frac1x$?** Kita bikin sendiri.'},

{id:'7-4',t:'ln, si luas 1/x',s:'Logaritma lahir dari integral',
p:[
{k:'G',h:'ln x itu luas. Beneran, itu definisinya.',n:'Luas di bawah 1/t',v:{x:[0,6.2],y:[-1.6,2.6],a:'Luas di bawah satu per t dari satu sampai x',s:{x:1},lt:10,g:['x',.2,6],d(p,s){const x=s.x;p.ax({x:[1,2,3,4,5],y:[1]});p.a(t=>1/t,min(1,x),max(1,x),{c:x>=1?KN:BI,o:.6});p.f(t=>1/t,.36,6.2,{n:300});p.f(log,.2,6.2,{c:UN,al:.35,n:300});p.f(log,min(1,x),max(1,x),{c:UN,n:200});p.l(x,0,x,1/x,{c:x>=1?KN:BI,w:3});p.d(x,log(x),{c:UN,r:7});p.besar('ln '+nm(x),nm(log(x)),{x:p.X(1.7)});p.t('1/t',.55,1.9,{dx:14,a:'start'});p.t('ln x',5.6,log(5.6),{dy:24,c:UN});}},b:[
 D('The natural logarithmic function is defined by $\\ln x=\\int_1^x\\frac1t\\,dt$, $(x>0)$.','Power rule gagal di $\\frac1x$. Jadi kita **bikin** function nya dari luas. FTC jamin turunannya $\\frac1x$.',{x:2.7}),
 V('ln 1 = 0','Belum jalan, luasnya kosong.',{x:1}),V('x > 1','Luas ke kanan, positif.',{x:4}),V('0 < x < 1','Jalan mundur, jadi **negatif**.',{x:.35}),
 T('$\\frac{d}{dx}\\ln x=\\frac1x>0$, jadi increasing. $\\frac{d^2}{dx^2}\\ln x=-\\frac1{x^2}<0$, jadi concave down. Naik terus tapi makin males, dan tetep nuju ∞.',{x:6}),
 J('$\\ln x$ cuma buat $x>0$. $\\ln0$ gak ada, dan $\\lim\\limits_{x\\to0^+}\\ln x=-\\infty$.',{x:.22})]},
{k:'T',h:'Semua hukum logaritma muncul gratis.',n:'ln(ab), ln(aʳ), dan 1/x',v:{x:[-4.4,4.4],y:[-2.4,2.4],a:'Grafik ln nilai mutlak x',s:{l:0,X:1.6,hk:1},g:['X',-4,4],d(p,s){const K=round(s.hk);if(K===1){const f=t=>1/t;p.lihat(-.35,6.9,-.16,1.3);p.ax({x:[1,2,6]});p.a(f,1,2,{c:KN,o:.55});p.a(f,2,6,{c:CO,o:.5});p.f(f,.78,6.8,{n:300});p.t('ln 2',1.5,.3,{sf:1,s:22,dy:6});p.t('ln 3',3.5,.12,{sf:1,s:22,dy:6});p.t('1/t',1,1,{dx:16,dy:-4,a:'start'});p.t('semuanya ln 6 = ln 2 + ln 3',2.4,.85,{a:'start',s:14,c:KN});return;}if(K===2){p.lihat(-.3,4.6,-1.7,3.2);p.ax({x:[1]});p.f(x=>log(3*x),.07,4.5,{c:CO,n:300});p.f(log,.2,4.5,{n:300});for(const x of[1,2,3,4])p.l(x,log(x),x,log(3*x),{c:KN,w:3});p.t('ln 3',2,log(2)+.55,{dx:8,a:'start',c:KN,s:14,dy:4});p.t('ln(3x)',4.4,log(13.2),{a:'end',dy:-12,c:CO});p.t('ln x',4.4,log(4.4),{a:'end',dy:26});return;}const x=abs(s.X)<.15?.15:s.X;p.ax({x:[-1,1]});p.f(log,.08,4.4,{n:300});p.f(x=>log(-x),-4.4,-.08,{n:300,al:s.l,c:BI});if(x>0||s.l>.5){p.m(x,log(abs(x)),1/x,55);p.d(x,log(abs(x)));p.t('slope '+nm(1/x),x,log(abs(x)),{dy:-12,dx:x>0?-12:12,a:x>0?'end':'start',c:KN,s:14});}p.t('ln x',3.8,log(3.8),{dy:-12});p.t('ln(−x)',-3.8,log(3.8),{dy:-12,c:BI,al:s.l});}},b:[
 F(r`\ln(ax)=\ln a+\ln x`,'Kali jadi tambah. Contoh, luas 1 sampe 6 dipotong di 2. Kuning ln 2. Merah lebih lebar tapi lebih pendek, luasnya pas ln 3. Semua yang di dalem ln harus positif.',{hk:1}),F(r`\ln(x^r)=r\ln x,\quad\ln\tfrac ab=\ln a-\ln b`,'Pangkat turun jadi kali, bagi jadi kurang.'),
 L([r`\frac{d}{dx}\big[\ln(ax)-\ln x\big]=\frac a{ax}-\frac1x=0`,'Kenapa bener. Turunannya 0, artinya jarak dua curve nya gak berubah.',{hk:2}],[r`\ln(ax)-\ln x=\ln a-\ln1=\ln a`,'Jadi constant, cek di x = 1. Trik ini lagi.']),
 J('$\\ln(a+b)\\ne\\ln a+\\ln b$. Ini dosa paling umum di logaritma.'),
 D('For any $x\\ne0$, $\\frac{d}{dx}\\ln|x|=\\frac1x$ and $\\int\\frac1x\\,dx=\\ln|x|+C$.','Sisi kiri itu kaca nya. Slope nya negatif, sama persis dengan $\\frac1x$ di situ.',{l:1,X:-1.6,hk:0}),
 J('$\\int_a^b\\frac1x\\,dx=\\ln|b|-\\ln|a|$ cuma boleh kalo a dan b **tandanya sama**. Kalo 0 ada di tengah, itu improper integral.'),
 T('**Absolute value nya wajib.** Lengkap sudah tabel integral, power rule plus ini buat pangkat −1.')]},
{k:'H',h:'Pola emas. Atasnya turunan bawahnya.',n:'∫ tan x dan ∫ sec x',v:{x:[-1.5,1.5],y:[-2.4,3.6],a:'Tan x dan antiturunannya',s:{w:0},d(p,s){const a=1-s.w,b=s.w;p.ax({x:[]});p.f(tan,-1.4,1.4,{al:a});p.f(x=>-log(cos(x)),-1.5,1.5,{c:KN,al:a});p.t('tan x',1.15,2.2,{dx:-26,al:a});p.t('−ln |cos x|',-.4,1.5,{al:a,c:KN,s:14});p.f(x=>1/cos(x),-1.35,1.35,{al:b});p.f(x=>log(abs(1/cos(x)+tan(x))),-1.45,1.45,{c:KN,al:b});p.t('sec x',0,1,{dy:-14,al:b});p.t('ln |sec x + tan x|',.55,-1,{al:b,c:KN,s:14,dx:26});}},b:[
 F(r`\int\frac{f'(x)}{f(x)}\,dx=\ln|f(x)|+C`,'u = f(x), jadinya $\\int\\frac1udu$.'),
 L([r`\int\tan x\,dx=\int\frac{\sin x}{\cos x}\,dx`,'Turunan cos itu −sin, dan ada di atas.',{w:0}],[r`=-\ln|\cos x|+C`,'']),
 L([r`\int\sec x\,dx=\int\frac{\sec x(\sec x+\tan x)}{\sec x+\tan x}\,dx`,'Trik yang gak kepikiran, kali atas bawah sama barang yang sama.',{w:1}],[r`u=\sec x+\tan x,\ du=(\sec x\tan x+\sec^2x)dx`,'Atasnya **persis** du.'],[r`=\ln|\sec x+\tan x|+C`,'Hafalin, gak perlu diturunin tiap kali.'])]},
{k:'H',h:'Perkalian ribet? Ambil ln dulu, baru turunin.',n:'Logarithmic differentiation',v:{a:'Langkah logarithmic differentiation',s:{i:0},d(p,s){const i=round(s.i),T4=['kali, bagi, pangkat','ambil ln','tambah, kurang, kali','turunin gampang'];T4.forEach((t,k)=>{const on=k===i;p.kotak(t,.5,.14+k*.24,{sf:1,s:23,g:on?KN:null,c:on?KN:KR,al:k<=i?1:.35,w:p.W*.66});if(k<3)p.panah(.5,.215+k*.24,.5,.305+k*.24,{w:2,al:k<i?1:.3});});}},b:[
 F(r`y=\frac{(x^2+1)\sqrt{x+3}}{x-1},\quad x>1`,'Contoh slide. Pake quotient rule bisa, tapi nangis.',{i:0}),
 L([r`\ln y=\ln(x^2+1)+\tfrac12\ln(x+3)-\ln(x-1)`,'Kali jadi tambah, bagi jadi kurang, pangkat turun.',{i:2}],[r`\frac1y\frac{dy}{dx}=\frac{2x}{x^2+1}+\frac1{2(x+3)}-\frac1{x-1}`,'Kiri itu **implicit differentiation**.',{i:3}],[r`\frac{dy}{dx}=\Big(\frac{2x}{x^2+1}+\frac1{2(x+3)}-\frac1{x-1}\Big)y`,'Kali y, terus tulis balik y nya.']),
 T('Kalo tandanya bisa minus, ambil $\\ln|y|$ dulu. Gak bisa dipake di tempat y = 0.')]}],
rs:{x:4},r:['$\\ln x=\\int_1^x\\frac1tdt$, jadi $\\frac{d}{dx}\\ln|x|=\\frac1x$.','$\\int\\frac{f\'}fdx=\\ln|f|+C$.','Perkalian ribet, ambil ln dulu.'],
q:[['$\\int\\frac{2x}{x^2+1}dx$?',['$\\ln(x^2+1)+C$','$\\tan^{-1}x+C$','$2\\ln x+C$'],0,'Atasnya turunan bawahnya.',2],
 ['$\\frac{d}{dx}\\ln(5x)$?',['1/x','5/x','1/(5x)'],0,'5 · 1/(5x). ln 5 cuma konstanta.',1,'ln(5x) = ln 5 + ln x.'],
 ['$\\int_1^2\\frac1xdx$?',['ln 2','1/2','1'],0,'ln 2 − ln 1.',0],
 ['ln 6 sama dengan?',['ln 2 + ln 3','ln 2 · ln 3','ln 5 + 1'],0,'Kali jadi tambah.',1]],
x:'ln naik terus, jadi one-to-one, jadi bisa **dibalik**. Balikannya itu function paling terkenal di dunia.'},

{id:'7-5',t:'Exponential function',s:'Function yang slope nya dirinya sendiri',
p:[
{k:'G',h:'Tinggi 3? Slope nya 3. Tinggi 10? Slope nya 10.',n:'Apa itu e',v:{x:[-2.4,2.6],y:[-.8,9],a:'Grafik e pangkat x dengan slope sama dengan tingginya',s:{X:0,m:0,ar:0},lt:11,g:['X',-2,2.15],l:(s,t)=>{s.X=.1+1.9*sin(t*.8-1.2);},d(p,s){if(s.ar>.5){const f=t=>1/t,e=exp(1);p.lihat(-.25,4.3,-.18,1.4);p.ax({x:[1,2,3]});p.a(f,1,e,{o:.55});p.f(f,.72,4.2,{n:300});p.l(e,0,e,1/e,{w:3,c:KN});p.t('1',1.7,.24,{sf:1,s:34,dy:4});p.t('e = 2.718…',e,1/e,{dy:-14,dx:8,a:'start',c:KN});p.t('1/t',1,1,{dx:16,dy:-4,a:'start'});return;}const y=exp(s.X);p.ax({x:[1,2],y:[1,3]});p.f(exp,-2.4,2.3);p.f(log,.45,2.6,{c:UN,w:3,al:s.m,n:200});p.l(-.8,-.8,2.6,2.6,{d:1,c:AB,w:1.5,al:s.m});p.l(s.X,0,s.X,y,{c:CO,w:4});p.m(s.X,y,y,75);p.d(s.X,y);p.t('tinggi '+nm(y,1),s.X,y/2,{dx:10,a:'start',c:CO,s:14});p.t('slope '+nm(y,1),s.X,y,{dx:-14,dy:-8,a:'end',c:KN,s:14});}},b:[
 D('The Euler\'s number $e$ is the number such that $\\ln e=1$.','Mulai dari t = 1, jalan ke kanan di bawah $\\frac1t$. Berhenti di mana biar luasnya pas 1? Berhentinya di 2.71828 sekian. **IVT** jamin ada, one-to-one jamin cuma satu.',{X:1,ar:1}),
 D('Let $x\\in\\mathbb R$. There is a unique $y\\in\\mathbb R^+$ so that $\\ln y=x$. It is denoted by $y=\\exp x$ or $y=e^x$.','$e^x$ itu **ln yang dikaca**.',{m:1,ar:0}),
 F(r`\ln(e^x)=x,\qquad e^{\ln y}=y\ (y>0)`,'Saling ngebatalin.'),
 L([r`y=e^x\Rightarrow x=\ln y`,'Turunannya pake rumus inverse.',{m:0}],[r`\frac{dy}{dx}=\frac1{dx/dy}=\frac1{1/y}=y=e^x`,'**Turunannya dirinya sendiri.**']),
 T('Artinya makin banyak, makin cepet nambah. Bunga majemuk, virus, video viral, semuanya begini. Itu bahan Chapter 10.')]},
{k:'T',h:'Pangkat apa pun bisa ditulis pake e.',n:'aˣ dan xᵃ',v:{x:[-2.6,2.6],y:[-.5,6],a:'Grafik a pangkat x dengan a bisa diubah',s:{a:2},g:['a',.3,5,(x,y,s)=>jepit(y,.3,5)],gt:'Tarik naik turun buat ganti a',d(p,s){const a=s.a,f=x=>exp(x*log(a));p.ax({x:[1],y:[1]});for(const q of[.5,2,4])p.f(x=>q**x,-2.6,2.6,{w:2,al:.2});p.f(f,-2.6,2.6);p.m(0,1,log(a),75);p.d(0,1);p.besar('a = '+nm(a,1),'slope di 0 = '+nm(log(a)),{s:26});}},b:[
 D('The exponential function of base $a>0$ is defined by $a^x=e^{x\\ln a}$, $x\\in\\mathbb R$.','Sebelum ini $2^{\\sqrt2}$ itu gak ada artinya. Sekarang ada.',{a:2}),
 F(r`\frac{d}{dx}a^x=a^x\ln a`,'Chain rule, turunan $x\\ln a$ itu ln a. Kalo a = e, ln a = 1, makanya e **spesial**.',{a:2.718}),
 F(r`e^x\cdot e^y=e^{x+y},\quad e^{-x}=\tfrac1{e^x},\quad(e^x)^y=e^{xy}`,'Hukum pangkat, dibuktiin dari hukum ln.'),
 F(r`\frac{d}{dx}x^a=ax^{a-1},\quad a\in\mathbb R,\ x>0`,'Power rule akhirnya sah buat **semua** pangkat, termasuk $x^\\pi$.'),
 B(['Bentuk','Turunannya'],[['$x^5$, x di bawah','$5x^4$'],['$5^x$, x di atas','$5^x\\ln5$'],['$x^x$, dua duanya','ambil ln dulu']]),
 J('$\\frac{d}{dx}5^x$ **bukan** $x5^{x-1}$. Lihat dulu x nya di mana.')]},
{k:'H',h:'x di bawah dan di atas? Ambil ln.',n:'xˣ, dan limit bentuk pangkat',v:{x:[0,2.1],y:[-.2,4],a:'Grafik x pangkat x',s:{X:1,e:0},g:['X',.02,1.9],d(p,s){if(s.e>.5){const h=x=>abs(x)<1e-4?exp(1):(1+x)**(1/x),u=s.X*.45;p.lihat(-.75,2.6,-.4,5.4);p.ax({x:[1,2],y:[2,[exp(1),'e']]});p.l(-.75,exp(1),2.6,exp(1),{d:1,c:CO,w:2});p.f(h,-.72,2.5,{n:300});p.d(u,h(u),{c:BI});p.d(-u,h(-u),{c:BI});p.d(0,exp(1),{h:1});p.pk('(1 + x)','1/x',p.X(1.9),p.Y(h(1.9))+34,{s:24});p.t('nuju 2.718…',2.6,exp(1),{a:'end',dy:-12,c:CO,s:15});return;}const f=x=>x<=0?1:exp(x*log(x));p.ax({x:[1,2],y:[1]});p.f(f,.0005,1.95,{n:500});p.m(s.X,f(s.X),f(s.X)*(log(s.X)+1),60);p.d(0,1,{h:1});p.d(s.X,f(s.X));p.t('xˣ',1.75,f(1.75),{dx:-16,dy:-8,sf:1,s:24});}},b:[
 L([r`y=x^x\Rightarrow\ln y=x\ln x`,'Contoh slide.',{X:1}],[r`\frac1y\frac{dy}{dx}=\ln x+1`,'Product rule di kanan.'],[r`\frac{d}{dx}x^x=(\ln x+1)x^x`,'']),
 F(r`\lim_{x\to a}f(x)^{g(x)}=\exp\big(\lim_{x\to a}g(x)\ln f(x)\big),\ f(x)>0`,'exp itu continuous, jadi lim boleh masuk. Ini cara buat limit yang x nya di pangkat.'),
 L([r`\lim_{x\to0^+}x^x=\exp\Big(\lim_{x\to0^+}\frac{\ln x}{1/x}\Big)`,'$x\\ln x$ itu 0 × ∞, ubah ke pecahan.',{X:.3}],[r`=\exp\Big(\lim_{x\to0^+}\frac{1/x}{-1/x^2}\Big)=\exp(0)=1`,"l'Hôpital. Jadi $0^0$ di sini 1.",{X:.03}]),
 L([r`\lim_{x\to0}(1+x)^{1/x}=\exp\Big(\lim_{x\to0}\frac{\ln(1+x)}x\Big)`,'Contoh slide.',{e:1,X:1}],[r`=\exp\Big(\lim_{x\to0}\frac{1/(1+x)}1\Big)=e`,'Ini rumus bunga yang dihitung tiap saat.',{e:1,X:.2}])]},
{k:'P',h:'Kabel yang ngegantung itu cosh.',n:'Hyperbolic functions',v:{x:[-2.4,2.4],y:[-3.6,4.6],a:'Grafik cosh dan sinh',s:{w:1},d(p,s){if(s.w>.5){p.lihat(-2.4,2.4,-.6,4.6);const T=Math.cosh(1.9);p.l(-2.4,0,2.4,0,{c:AB,w:2});for(const x of[-1.9,1.9]){p.l(x,0,x,T+.35,{c:AB,w:7});p.d(x,T,{r:5,c:KR});}p.f(Math.cosh,-1.9,1.9,{c:KN,w:4});p.f(x=>1+(T-1)*x*x/3.61,-1.9,1.9,{c:AB,d:1,w:2});p.t('kabel, cosh x',0,1,{dy:26,c:KN});p.t('parabola',.95,2.6,{a:'end',dx:-30,c:AB,s:13});return;}p.ax({x:[1],y:[1]});p.f(x=>exp(x)/2,-2.4,2.2,{c:AB,d:1,w:2});p.f(x=>exp(-x)/2,-2.2,2.4,{c:AB,d:1,w:2});p.f(Math.cosh,-2.2,2.2,{c:KN});p.f(Math.sinh,-2.1,2.2,{c:BI});p.t('cosh x',-1.9,3.4,{dx:36,c:KN});p.t('sinh x',-1.5,-2.1,{dx:44,c:BI});}},b:[
 T('Pegang kalung di dua ujungnya, terus liat lengkungannya. Mirip parabola, tapi bukan. Itu **cosh**. Kabel listrik di jalan juga.',{w:1}),
 F(r`\sinh x=\frac{e^x-e^{-x}}2,\quad\cosh x=\frac{e^x+e^{-x}}2`,'Setengah dari $e^x$ digabung sama kacanya. Garis putus putus itu dua setengahnya.',{w:0}),
 F(r`\cosh^2t-\sinh^2t=1`,'Mirip trig, cuma tandanya minus. Point $(\\cosh t,\\sinh t)$ ada di **hyperbola** $x^2-y^2=1$, makanya namanya begitu.'),
 F(r`\frac{d}{dx}\sinh x=\cosh x,\quad\frac{d}{dx}\cosh x=\sinh x`,'Gak ada minusnya sama sekali.'),
 F(r`\frac{d}{dx}\sinh^{-1}x=\frac1{\sqrt{1+x^2}}`,'Pake rumus slope inverse, caranya sama persis kayak $\\sin^{-1}$.'),
 F(r`\frac{d}{dx}\cosh^{-1}x=\frac1{\sqrt{x^2-1}},\quad x>1`,'cosh dipotong di $[0,\\infty)$ dulu biar one-to-one.')]}],
rs:{X:1},r:['$e^x$ itu inverse dari ln, dan $\\frac{d}{dx}e^x=e^x$.','$a^x=e^{x\\ln a}$, turunannya $a^x\\ln a$.','x di pangkat, ambil **ln** dulu.'],
q:[['$\\frac{d}{dx}e^{3x}$?',['$3e^{3x}$','$e^{3x}$','$3xe^{3x-1}$'],0,'Chain rule.',0],
 ['$\\frac{d}{dx}2^x$?',['$2^x\\ln2$','$x2^{x-1}$','$2^x$'],0,'x nya di atas.',1,'x nya di atas atau di bawah?'],
 ['$e^{2\\ln3}$?',['9','6','8'],0,'$e^{\\ln9}$.',0,'2 ln 3 = ln 9.'],
 ['$\\int e^{5x}dx$?',['$\\frac15e^{5x}+C$','$5e^{5x}+C$','$e^{5x}+C$'],0,'Bagi turunan dalemnya.',1]],
x:'**Chapter 7 kelar.** Kotak alat lu sekarang lengkap, power, trig, ln, e, inverse trig. Chapter 8 soal **ngeracik** semuanya buat integral yang susah.'}
],{'one-to-one':'Tiap output cuma punya satu input. $f(a)=f(b)\\Rightarrow a=b$.','inverse function':'$f^{-1}(y)=x\\Leftrightarrow y=f(x)$. Bukan $\\frac1{f(x)}$.','monotonic':'Increasing terus atau decreasing terus.','ln':'$\\ln x=\\int_1^x\\frac1tdt$. Inverse dari $e^x$.',"euler's number":'e, angka yang ln nya 1. Kira kira 2.718.','exponential function':'$e^x$, inverse dari ln. Turunannya dirinya sendiri.','logarithmic differentiation':'Ambil ln dulu dua sisi, baru diturunin.','sinh':'$\\frac{e^x-e^{-x}}2$.','cosh':'$\\frac{e^x+e^{-x}}2$.','arcsin':'$\\sin^{-1}x$, sudut di $[-\\frac\\pi2,\\frac\\pi2]$ yang sin nya x.'});
SOAL['7']=[
 ()=>{const a=acak(1,6),m=acak(2,9),b=acak(1,9);return susun(`f(${a}) = ${b} dan f′(${a}) = ${m}. $(f^{-1})'(${b})$?`,1/m,[m,1/(b===m?b+1:b),a],`$\\frac1{f'(${a})}$.`,v=>{const d=round(1/v);return abs(v)<1&&abs(1/v-d)<1e-9?`1/${d}`:nm(v);});},
 ()=>{const a=acak(2,9),o=[`$${a}e^{${a}x}$`,`$e^{${a}x}$`,`$${a}xe^{${a}x}$`],k=kocok(o);return [`$\\frac{d}{dx}e^{${a}x}$?`,k,k.indexOf(o[0]),`Chain rule, kali ${a}.`];},
 ()=>{const a=acak(2,9),o=[`$${a}^x\\ln ${a}$`,`$x\\cdot${a}^{x-1}$`,`$${a}^x$`],k=kocok(o);return [`$\\frac{d}{dx}${a}^x$?`,k,k.indexOf(o[0]),`x nya di pangkat, jadi kali ln ${a}.`];},
 ()=>{const a=acak(2,9),b=acak(2,9);return susun(`ln ${a} + ln ${b} = ln berapa?`,a*b,[a+b,a*b+1,abs(a-b)||1],`Kali jadi tambah, jadi balikannya ${a} × ${b}.`);},
 ()=>{const a=acak(2,5),n=acak(2,3);return susun(`$e^{${n}\\ln ${a}}$?`,a**n,[a*n,a+n,a**n+a],`$${n}\\ln ${a}=\\ln ${a**n}$.`);},
 ()=>{const T5=[['\\sin^{-1}\\frac12','π/6'],['\\sin^{-1}1','π/2'],['\\tan^{-1}1','π/4'],['\\cos^{-1}0','π/2'],['\\cos^{-1}\\frac12','π/3'],['\\tan^{-1}\\sqrt3','π/3'],['\\tan^{-1}0','0'],['\\cos^{-1}(-1)','π']],q=ambil(T5),L6=['0','π/6','π/4','π/3','π/2','π'].filter(z=>z!==q[1]),o=kocok([q[1],...kocok(L6).slice(0,3)]);return [`$${q[0]}$?`,o,o.indexOf(q[1]),`Sudut berapa yang cocok, di potongan yang bener.`];},
 ()=>{const a=acak(2,8),o=[`$\\ln|x+${a}|+C$`,`$\\frac{1}{(x+${a})^2}+C$`,`$${a}\\ln|x|+C$`],k=kocok(o);return [`$\\int\\frac{1}{x+${a}}\\,dx$?`,k,k.indexOf(o[0]),`Atasnya 1, persis turunan bawahnya.`];}];
}
