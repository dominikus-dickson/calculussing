{
const K2=x=>x*x, W=x=>.14*x*x+.2*x+.6, dW=x=>.28*x+.2;
const gir=(p,X,Y,R,a,c,t,n)=>{const g=p.g;g.save();g.translate(X,Y);g.save();g.rotate(a);g.fillStyle=c;g.beginPath();for(let i=0;i<n*4;i++){const q=i*2*PI/(n*4)-.02,r2=i%4<2?R:R-R*.0-7;g.lineTo(r2*cos(q),r2*sin(q));}g.closePath();g.fill();g.fillStyle='rgba(18,14,34,.55)';g.beginPath();g.arc(0,0,R*.62,0,7);g.fill();g.fillStyle=c;for(let i=0;i<3;i++){g.save();g.rotate(i*PI/3);g.fillRect(-R*.62,-3,R*1.24,6);g.restore();}g.fillStyle=KR;g.beginPath();g.arc(R*.8,0,4,0,7);g.fill();g.restore();g.restore();p.tp(t,X,Y+R+24,{sf:1,s:24,c});};
const FO=q=>3*sin(q)*cos(q)/(sin(q)**3+cos(q)**3), fx=q=>FO(q)*cos(q), fy=q=>FO(q)*sin(q);
bab({id:'4',n:'Chapter 4',t:'Derivatives',s:'Satu angka yang bilang seberapa miring curve nya di satu point. Dari sini semua hitungan jadi cepet.'},[
{id:'4-1',t:'Definition of derivative',s:'Slope tangent line, resmi',
p:[
{k:'G',h:'Limit itu jawaban dari 0/0 di Chapter 1.',n:'Slope PQ waktu h nuju 0',v:{x:[-.3,3.1],y:[-.7,8.4],a:'Kurva x kuadrat dengan titik P dan Q sejauh h',s:{a:1,h:1.5,m:0},g:['h',.01,1.85,(x,y,s)=>x-s.a],gt:'Tarik h',d(p,s){const a=s.a,b=a+s.h,m=2*a+s.h;p.ax({x:[[a,'a'],...(s.h>.35?[[b,'a + h']]:[])],y:[[a*a,'a²'],...(s.h>.35?[[b*b,'(a + h)²']]:[])]});p.f(K2,-.3,3.1);p.m(a,a*a,2*a,120,{al:s.m});p.l(a-.5,a*a-.5*m,b+.3,b*b+.3*m,{d:1});p.l(a,a*a,b,a*a,{c:BI,w:5});p.l(b,a*a,b,b*b,{c:CO,w:5});if(s.h>.35)p.t('h',(a+b)/2,a*a,{dy:20,c:BI});p.d(b,b*b,{c:BI});p.d(a,a*a);p.t('P',a,a*a,{dx:-14,dy:-8});p.besar('slope PQ',nm(m,2),{x:p.X(0)+14});},pl:62},b:[
 T('P di $x=a$. Q di $x=a+h$, jaraknya **h**. Naiknya $f(a+h)-f(a)$, majunya **h**.',{h:1.5}),
 F(r`m_{PQ}=\frac{(a+h)^2-a^2}{h}=\frac{2ah+h^2}{h}=2a+h`,'h nya kecoret selama h gak 0.',{h:.8}),
 T('Kecilin h nya. Angkanya nuju $2a$. Di sini a = 1, jadi nuju **2**. Itu slope [[tangent line]] nya.',{h:.05,m:1}),
 T('Dulu di Chapter 1 kita pake x dan nuju 1. Sekarang pake h dan nuju 0. Isinya **sama persis**, cuma nama jaraknya diganti.')]},
{k:'T',h:'Definisinya. Ini salah satu yang paling sering diminta tulis di ujian.',n:'Rumus, bentuk kedua, dan garisnya',v:{x:[-.3,4.6],y:[-.3,3.4],a:'Kurva umum dengan garis singgung di a',s:{a:.9,h:2.6,i:0,m:0},g:['h',.02,3,(x,y,s)=>x-s.a],gt:'Tarik h',d(p,s){const a=s.a,b=a+s.h;p.ax({x:[[a,'a'],...(s.h>.5?[[b,'a + h']]:[])]});p.f(W,-.3,4.6);const m=(W(b)-W(a))/s.h;p.l(a,W(a),b,W(a),{c:BI,w:s.i===2?7:4});p.l(b,W(a),b,W(b),{c:CO,w:s.i===1?7:4});p.l(a-.6,W(a)-.6*m,b+.4,W(b)+.4*m,{d:1,al:1-s.m});p.m(a,W(a),dW(a),150,{al:s.m});p.d(a,W(a));p.d(b,W(b),{c:BI});if(s.h>.6){p.t('h',(a+b)/2,W(a),{dy:W(b)>W(a)?18:-10,c:BI});p.t('f(a + h) − f(a)',b,(W(a)+W(b))/2,{dx:-10,dy:4,a:'end',c:CO,s:13});}}},b:[
 D('The derivative of a function $f$ at $a$ is the limit $\\lim\\limits_{h\\to0}\\frac{f(a+h)-f(a)}{h}$, denoted by $f\'(a)$.','Tangent line itu garis yang searah sama curve nya di satu point. Slope dari tangent line ini namanya derivative. Tapi derivative cuma ada **kalo limit nya exists**.',{h:2.6}),
 V('f(a+h) − f(a)','Naiknya. Hasil baru dikurang hasil lama.',{i:1}),
 V('h','Majunya. Boleh positif, boleh negatif, gak boleh 0.',{i:2}),
 V('lim h → 0','Point kedua dideketin ke P sampe garisnya jadi tangent line.',{i:0,h:.1,m:1}),
 T('Kalo $f\'(a)$ exists, f disebut [[differentiable]] at a.'),
 F(r`f'(a)=\lim_{x\to a}\frac{f(x)-f(a)}{x-a}`,'Bentuk kedua, hasilnya sama. Enak dipake kalo atasnya gampang di factor.'),
 F(r`y=f'(a)(x-a)+f(a)`,'**Tangent line** di x = a. Slope nya f\'(a), lewat point (a, f(a)). Hafalin yang ini.'),
 J('f\'(a) itu **angka**. Tangent line itu **persamaan garis**. Soal minta yang mana, baca lagi.')]},
{k:'H',h:'Contoh slide. Cari f′(3) dari f(x) = x² − 8x + 9.',n:'Dari definisi sampe tangent line',v:{x:[-.6,7.6],y:[-10,10],a:'Parabola dan garis singgung y sama dengan minus dua x',s:{h:3,m:0},g:['h',.05,4,x=>x-3],gt:'Tarik h',d(p,s){const f=x=>x*x-8*x+9;p.ax({x:[3],y:[-6]});p.f(f,-.6,7.6);const b=3+s.h,m=-2+s.h;p.l(1.6,-6-1.4*m,b+.8,-6+m*(s.h+.8),{d:1,al:1-s.m*.7});p.m(3,-6,-2,190,{al:s.m});p.d(b,f(b),{c:BI});p.d(3,-6);p.besar('slope PQ',nm(m,2),{x:p.W-110});p.t('y = −2x',-.5,1,{dy:-13,a:'start',c:KN,al:s.m});}},b:[
 L([r`f'(3)=\lim_{h\to0}\frac{f(3+h)-f(3)}{h}`,'Selalu mulai dari definisi, lengkap sama lim nya.',{h:3}],[r`f(3+h)=(3+h)^2-8(3+h)+9`,'Ganti **semua** x sama 3 + h, pake kurung.'],[r`=9+6h+h^2-24-8h+9=-6-2h+h^2`,'Jabarin.'],[r`f(3)=9-24+9=-6`,''],[r`f'(3)=\lim_{h\to0}\frac{-2h+h^2}{h}`,'Yang gak ada h nya **pasti habis**. Kalo masih sisa, ada yang salah hitung.',{h:1.5}],[r`=\lim_{h\to0}(-2+h)=-2`,'Coret h, baru masukin 0.',{h:.08,m:1}],[r`y=-2(x-3)+(-6)=-2x`,'Tangent line di x = 3.']),
 T('Slope −2, artinya di x = 3 curve nya lagi **turun**, tiap maju 1 kira kira turun 2.')]},
{k:'P',h:'Pas rumus cepet gak bisa dipake, balik ke definisi.',n:'Curve yang goyang tanpa henti di 0',v:{x:[-.42,.42],y:[-.17,.17],a:'Grafik x kuadrat sin satu per x di sekitar nol',s:{z:1,h:.36,g:0},cam:(s)=>[-.42*s.z,.42*s.z,-.17*s.z**1.6,.17*s.z**1.6],d(p,s){const f=x=>x?x*x*sin(1/x):0;p.ax({x:[]});p.f(x=>x*x,-.42,.42,{c:BI,w:2,d:1});p.f(x=>-x*x,-.42,.42,{c:BI,w:2,d:1});p.f(f,-.42*s.z,.42*s.z,{n:1400,w:2.5});p.l(0,0,s.h*s.z,f(s.h*s.z),{c:KN,w:3,al:1-s.g});p.l(-.42*s.z,0,.42*s.z,0,{c:KN,w:4,al:s.g});p.d(0,0);}},b:[
 T('$f(x)=x^2\\sin\\frac1x$ kalo $x\\ne0$, dan $f(0)=0$. Cari $f\'(0)$. Di 0 rumusnya beda, jadi **wajib** pake definisi.',{z:1}),
 L([r`f'(0)=\lim_{h\to0}\frac{h^2\sin\frac1h-0}{h}=\lim_{h\to0}h\sin\tfrac1h`,'',{z:.55}],[r`|h\sin\tfrac1h|=|h|\cdot|\sin\tfrac1h|\le|h|`,'sin selalu di antara −1 dan 1. Pake absolute value karena h bisa negatif.'],[r`-|h|\le h\sin\tfrac1h\le|h|`,'Dibuka lagi.'],[r`\lim_{h\to0}(-|h|)=0=\lim_{h\to0}|h|`,'Dua pengapitnya nuju 0.',{z:.3}],[r`f'(0)=0`,'By Squeeze Theorem. Tangent line di 0 itu x-axis.',{g:1}]),
 T('Pola ujian. Ada $\\sin\\frac1x$ dikali sesuatu yang nuju 0, langsung kepikiran **Squeeze**.')]}],
rv:1,rs:{h:.1,m:1},r:['$f\'(a)=\\lim\\limits_{h\\to0}\\frac{f(a+h)-f(a)}{h}$, kalo limit nya exists.','$f\'(a)$ itu slope tangent line di x = a.','Tangent line, $y=f\'(a)(x-a)+f(a)$.'],
q:[['$f(2)=5$, $f\'(2)=3$. Tangent line di x = 2?',['$y=3(x-2)+5$','$y=5(x-2)+3$','$y=3x+5$'],0,'Slope nya f′(2), lewat (2, 5).',1,'Yang jadi slope yang mana?'],
 ['$\\lim\\limits_{h\\to0}\\frac{(3+h)^2-9}{h}$ itu derivative dari?',['$x^2$ di 3','$x^2$ di 9','$x^3$ di 3'],0,'f(3 + h) = (3 + h)², f(3) = 9.',1,'Cocokin sama f(a + h) − f(a).'],
 ['f(x) = x² + x. $\\frac{f(1+h)-f(1)}{h}$ sama dengan?',['3 + h','2 + h','3'],0,'(1 + 2h + h² + 1 + h − 2)/h = 3 + h.',2,'Jabarin (1 + h)² + (1 + h).'],
 ['f′(a) ada kalo?',['Limit nya exists','f(a) ada','f continuous di a'],0,'Continuous aja belum cukup, nanti ketemu di |x|.',1]],
x:'Sekarang baru dapet slope di **satu** point. Kalo dihitung di semua point sekaligus, hasilnya function baru.'},

{id:'4-2',t:'f′ sebagai function',s:'Slope di semua tempat sekaligus',
p:[
{k:'K',h:'Contoh paling gampang dibayangin, kecepatan.',n:'Posisi 1/(1 + t)',v:{x:[-.3,6],y:[-.1,1.35],a:'Posisi partikel terhadap waktu',s:{t:0,m:0},g:['t',0,5.6],gt:'Geser waktu',d(p,s){const f=t=>1/(1+t);p.ax({x:[2,4],nx:'t',ny:'s(t)'});p.f(f,0,6);p.d(s.t,f(s.t),{r:8});p.m(s.t,f(s.t),-1/(1+s.t)**2,95);p.besar('velocity',nm(-1/(1+s.t)**2,2)+' m/s',{x:p.W-170});const y=1.24;}},b:[
 T('Posisi sebuah partikel di garis lurus $s(t)=\\frac1{1+t}$. Kecepatan di satu detik itu slope di detik itu, $s\'(a)$. Namanya **instantaneous velocity**.',{t:0}),
 L([r`s'(2)=\lim_{h\to0}\frac{\frac1{3+h}-\frac13}{h}`,'Dari definisi.',{t:2}],[r`=\lim_{h\to0}\frac{-h}{3(3+h)}\cdot\frac1h`,'Samain penyebut, $\\frac{3-(3+h)}{3(3+h)}$.'],[r`=\lim_{h\to0}\frac{-1}{3(3+h)}=-\frac19\ \text{m/s}`,'']),
 T('Tandanya minus artinya geraknya ke **arah negatif**. **Speed** itu $|s\'(a)|$, jadi $\\frac19$. Velocity punya arah, speed enggak.',{t:4})]},
{k:'T',h:'Kumpulin slope nya, jadiin graph baru.',n:'Dari f ke f′',v:{x:[-2.6,2.6],y:[-4.6,4.6],a:'Grafik f di atas dan f aksen di bawah',s:{X:-2.2},lt:12,lama:.8,g:['X',-2.4,2.4],l:(s,t)=>{s.X=-2.3+4.6*(t/8%1);},d(p,s){const f=x=>.42*x**3-1.55*x,d=x=>1.26*x*x-1.55,U=2.4,B1=-2.6,x=s.X,k=.42;p.l(-2.6,U,2.6,U,{c:AB,w:1.2,al:.6});p.l(-2.6,B1,2.6,B1,{c:AB,w:1.2,al:.6});p.f(q=>U+f(q),-2.6,2.6);p.m(x,U+f(x),d(x),64);p.d(x,U+f(x),{r:6});p.f(q=>B1+k*d(q),-2.6,2.6,{c:KN,al:.25});p.f(q=>B1+k*d(q),-2.6,x,{c:KN});p.l(x,U+f(x),x,B1+k*d(x),{d:1,w:1.5,al:.5});p.d(x,B1+k*d(x),{c:KN,r:7});p.t('f',-2.45,U+1.2,{sf:1,s:26});p.t('f ′',-2.45,B1-.9,{sf:1,s:26,c:KN});p.t('slope '+nm(d(x),1),x,B1+k*d(x),{dy:-16,dx:x<-1.7?-6:x>1.8?6:0,a:x<-1.7?'start':x>1.8?'end':'center',c:KN,s:14});}},b:[
 D('The derivative of $f$ is the function $f\'$ : $f\'(x)=\\lim\\limits_{h\\to0}\\frac{f(x+h)-f(x)}{h}$, if the limit exists.','Tiap x dikasih slope nya sendiri. Kumpulannya itu function baru.'),
 V('f nanjak','slope positif, f′ di **atas** x-axis.',{X:-1.9}),V('f rata','slope 0, f′ **kena** x-axis. Bisa motong, bisa cuma nyentuh.',{X:-1.11}),V('f turun','slope negatif, f′ di **bawah**.',{X:0}),
 J('Tinggi graph f′ itu bukan tinggi f. f bisa lagi di bawah, tapi kalo lagi nanjak, f′ nya positif.',{X:1.5}),
 F(r`f'(x)=\frac{dy}{dx}=\lim_{\Delta x\to0}\frac{\Delta y}{\Delta x}`,'$\\Delta y$ itu naiknya, $\\Delta x$ itu majunya. $\\frac{dy}{dx}$ itu **satu simbol**, bukan pembagian.'),
 T('$f\'(a)$ juga ditulis $\\frac{dy}{dx}\\Big|_{x=a}$. Terus $\\frac{d}{dx}$ itu perintah, "cari derivative dari yang di kanannya". Prosesnya namanya [[differentiation]].')]},
{k:'H',h:'Dua contoh slide, 1/x dan √x.',n:'Trik samain penyebut dan rationalize',v:{x:[0,5],y:[-1.4,3],a:'Akar x dan satu per x dengan turunannya',s:{w:0,X:1},g:['X',.3,4.6],d(p,s){p.ax({x:[1,2,3,4],y:[1,2]});const a=s.w;p.f(x=>1/x,.33,5,{al:1-a});p.f(sqrt,0,5,{al:a,n:300});const f=x=>a>.5?sqrt(x):1/x,d=x=>a>.5?.5/sqrt(x):-1/x/x;p.f(d,.3,5,{c:KN,w:3,d:1,al:.8});p.m(s.X,f(s.X),d(s.X),70);p.d(s.X,f(s.X));p.d(s.X,d(s.X),{c:KN,r:6});p.t(a>.5?'√x':'1/x',4.7,f(4.7),{dy:-12});p.t(a>.5?'1/(2√x)':'−1/x²',4.6,d(4.6),{dy:a>.5?-10:20,c:KN,s:14});}},b:[
 L([r`f(x)=\tfrac1x:\ f'(a)=\lim_{x\to a}\frac{\frac1x-\frac1a}{x-a}`,'Pake bentuk kedua.',{w:0,X:1}],[r`=\lim_{x\to a}\frac{a-x}{ax(x-a)}=\lim_{x\to a}\frac{-1}{ax}`,'$a-x$ itu minus dari $x-a$.'],[r`=-\frac1{a^2}`,'Selalu negatif, $\\frac1x$ emang turun **di tiap potongannya**, kiri 0 sendiri dan kanan 0 sendiri.',{X:2}]),
 L([r`f(x)=\sqrt x:\ f'(x)=\lim_{h\to0}\frac{\sqrt{x+h}-\sqrt x}{h}`,'',{w:1,X:1}],[r`=\lim_{h\to0}\frac{(x+h)-x}{h(\sqrt{x+h}+\sqrt x)}`,'Rationalize, kali $\\sqrt{x+h}+\\sqrt x$ atas bawah.'],[r`=\frac1{2\sqrt x},\quad x>0`,'Makin ke kanan makin landai.',{X:4}]),
 J('$\\sqrt x$ punya nilai di 0, tapi derivative nya **gak ada** di 0. Tangent line nya di situ tegak.',{X:.3})]}],
rv:1,rs:{X:-1.11},r:['f′ itu function yang isinya slope di tiap x.','Tangent line nanjak, f′ positif. Tangent line turun, f′ negatif.','$\\frac{d}{dx}\\frac1x=-\\frac1{x^2}$ dan $\\frac{d}{dx}\\sqrt x=\\frac1{2\\sqrt x}$.'],
q:[['Tangent line f di x = 4 miring turun ke kanan. f′(4)?',['Negatif','Positif','0'],0,'Slope tangent line nya negatif, dan itu f′(4).',1],
 ['f(5) = −10 dan tangent line di x = 5 nanjak ke kanan. f′(5)?',['Positif','Negatif','−10'],0,'Yang dilihat arahnya, bukan tingginya.',1,'Slope nya, bukan tingginya.'],
 ['Slope $\\sqrt x$ di x = 9?',['1/6','1/3','3'],0,'$\\frac{1}{2\\sqrt9}$.',2],
 ['Velocity −4 m/s. Speed nya?',['4 m/s','−4 m/s','0'],0,'Speed itu |velocity|.',0]],
x:'Tadi $\\sqrt x$ di 0 punya nilai tapi gak punya derivative. Kapan aja derivative **gagal**?'},

{id:'4-3',t:'Kapan derivative gak ada',s:'Sudut, lompat, dan tegak',
p:[
{k:'G',h:'Zoom terus. Kalo jadi garis lurus, derivative nya ada.',n:'x² dibanding |x|',v:{x:[-2,2],y:[-1,2],a:'Zoom di titik nol pada x kuadrat dan nilai mutlak x',s:{w:0,z:1},g:['z',.03,1,(x,y,s)=>jepit(s.z+(x>0?.01:-.01),.03,1)],gt:'Sentuh buat zoom',cam:(s,r)=>s.w>.5?[-1.6*s.z,1.6*s.z,-.6*s.z,1.5*s.z]:[1-1.6*s.z,1+1.6*s.z,1-2*s.z,1+2.2*s.z],d(p,s){if(s.w<.5){p.f(K2,1-2*s.z,1+2*s.z);p.m(1,1,2,160,{al:.5,w:2,d:1});p.d(1,1);p.tp('x²',22,p.H-34,{a:'start',sf:1,s:26});}else{p.ax({x:[]});p.f(abs,-2*s.z,0);p.f(abs,0,2*s.z);p.d(0,0);p.tp('|x|',22,p.H-34,{a:'start',sf:1,s:26});}p.tp('zoom '+round(1/s.z)+'×',22,p.H-14,{a:'start',c:AB,s:14});}},b:[
 T('$x^2$ di x = 1. Dari jauh melengkung.',{w:0,z:1}),
 T('Zoom 25 kali, udah kayak penggaris. Slope nya jelas, **satu angka**.',{z:.04}),
 T('$|x|$ di x = 0. Dari jauh ada sudut.',{w:1,z:1}),
 T('Zoom berapa kali pun, **sudutnya tetep ada**. Gak pernah lurus. Kiri miringnya −1, kanan 1. Tangent line nya mau ikut yang mana? Gak ada.',{z:.04})]},
{k:'H',h:'|x| dihitung pake definisi.',n:'Kiri −1, kanan 1',v:{x:[-2.4,2.4],y:[-1.5,2.3],a:'Nilai mutlak x dan turunannya',s:{X:1.2,d:0},g:['X',-2.2,2.2],d(p,s){p.ax({x:[-1,1],y:[1]});p.f(abs,-2.4,0);p.f(abs,0,2.4);if(s.d>.02){p.f(x=>-1,-2.4,0,{c:KN,w:4,al:s.d});p.f(x=>1,0,2.4,{c:KN,w:4,al:s.d});p.d(0,-1,{h:1,al:s.d});p.d(0,1,{h:1,al:s.d});p.t('f′',2.2,1,{dy:-10,c:KN,al:s.d});}const x=s.X;if(abs(x)>.06)p.m(x,abs(x),x>0?1:-1,60,{c:CO});p.d(x,abs(x));}},b:[
 L([r`x>0:\ f'(x)=\lim_{h\to0}\frac{(x+h)-x}{h}=1`,'h kecil, jadi x + h masih positif.',{X:1.2}],[r`x<0:\ f'(x)=\lim_{h\to0}\frac{-(x+h)-(-x)}{h}=-1`,'Di kiri, $|x|=-x$.',{X:-1.2}],[r`x=0:\ \lim_{h\to0^+}\frac{|h|}{h}=1,\quad\lim_{h\to0^-}\frac{|h|}{h}=-1`,'Kiri dan kanan **beda**.',{X:0,d:1}],[r`f'(0)\text{ does not exist}`,'f is not differentiable at 0.']),
 T('$|x|$ differentiable on $(-\\infty,0)$ and $(0,\\infty)$. Differentiable on an open interval artinya differentiable di **tiap** point nya.')]},
{k:'T',h:'Differentiable pasti continuous. Kebalikannya enggak.',n:'Theorem dan arah panahnya',v:{x:[-2,2],y:[-1.6,2.4],a:'Tiga cara gagal differentiable',s:{n:0},d(p,s){const n=round(s.n);p.ax({x:[[0,'a']]});if(n===0){p.f(x=>.35*x*x+.6*x+.5);p.m(0,.5,.6,110);p.d(0,.5);}if(n===1){p.f(x=>1.2*abs(x)+.2,-2,0);p.f(x=>1.2*abs(x)+.2,0,2);p.d(0,.2);}if(n===2){p.f(x=>.4*x-.4,-2,0);p.f(x=>.4*x+1.2,0,2);p.d(0,1.2);p.d(0,-.4,{h:1});}if(n===3){p.f(x=>Math.cbrt(x)*1.2+.3,-2,2,{n:400});p.l(0,-1,0,1.7,{c:KN,w:4});p.d(0,.3);}p.tp(['differentiable','sudut, continuous tapi gak differentiable','lompat, gak continuous','tegak, slope nya ∞'][n],p.W/2,22,{c:n?'#FF8A95':KN,s:14});}},b:[
 D('Suppose $f$ is differentiable at $a$. Then $f$ is continuous at $a$.','',{n:0}),
 T('Idenya. Biar slope nya jadi satu angka, naiknya harus ikut nuju 0 waktu majunya nuju 0. Kalo jalannya lompat, naiknya mentok di angka tertentu dibagi sesuatu yang makin kecil, hasilnya **meledak**.',{n:2}),
 L([r`f(x)=\frac{f(x)-f(a)}{x-a}\cdot(x-a)+f(a)`,'Buat $x\\ne a$. Cuma ditulis ulang.',{n:0}],[r`\lim_{x\to a}f(x)=f'(a)\cdot0+f(a)=f(a)`,'Itu definisi continuous.']),
 J('Continuous **belum tentu** differentiable. Contoh wajibnya $|x|$ di 0.',{n:1}),
 V('Sudut','Slope kiri dan kanan beda.',{n:1}),V('Gak continuous','Langsung gagal, dari theorem di atas.',{n:2}),V('Tegak','Misalnya $\\sqrt[3]{x}$ di 0. Slope nya lari ke ∞.',{n:3})]}],
rv:1,rs:{X:0,d:1},r:['Differentiable ⇒ continuous.','Continuous **gak** ⇒ differentiable, contohnya $|x|$ di 0.','Gagal di sudut, di lompatan, dan di garis tegak.'],
q:[['f gak continuous di 3. f′(3)?',['Gak ada','Mungkin ada','0'],0,'Ini **contrapositive** dari theorem. Differentiable pasti continuous, jadi gak continuous pasti gak differentiable.',2],
 ['f continuous di 3. f′(3)?',['Belum tentu ada','Pasti ada'],0,'Contohnya sudut.',2],
 ['$|x-2|$ gak differentiable di?',['2','0','−2'],0,'Sudutnya geser ke x = 2.',1,'Sudutnya di mana?']],
x:'Definisi udah, bahayanya udah. Capek kan pake limit terus? Sekarang kita bikin **jalan pintas**, dibuktiin sekali, dipake selamanya.'},

{id:'4-4',t:'Differentiation formulas',s:'Jalan pintas yang dibuktiin dulu',
p:[
{k:'T',h:'Persegi yang digedein dikit. Dari sini lahir power rule.',n:'Power rule',v:{eq:1,x:[-.4,4.4],y:[-.4,3.5],a:'Persegi x kali x yang melebar sebesar h',s:{h:.75,i:0},g:['h',.05,.9,(x,y)=>x-2.4],gt:'Tarik h',d(p,s){const x=2.4,h=s.h;p.r(0,0,x,x,{c:UN,o:.4});p.r(x,0,x+h,x,{c:KN,o:.6});p.r(0,x,x,x+h,{c:KN,o:.6});p.r(x,x,x+h,x+h,{c:CO,o:.8});p.t('x²',x/2,x/2,{sf:1,s:28,dy:8});if(h>.35){p.t('xh',x+h/2,x/2,{s:14});p.t('xh',x/2,x+h/2,{s:14,dy:5});p.t('h²',x+h/2,x+h/2,{s:13,dy:5});}p.t('x',x/2,0,{dy:20,c:BI});p.t('h',x+h/2,0,{dy:20,c:BI});}},b:[
 T('Persegi sisi x. Sisinya ditambah h. Luas barunya nambah **dua strip** $xh$ dan **satu pojok** $h^2$.',{h:.75}),
 L([r`\frac{(x+h)^2-x^2}{h}=\frac{2xh+h^2}{h}=2x+h`,'Tambahannya dibagi h.'],[r`\to2x`,'Pojoknya paling cepet ilang. Yang nyisa dua strip.',{h:.12}]),
 F(r`\frac{d}{dx}(x^n)=nx^{n-1}`,'**Power rule.** Kubus punya 3 muka, jadi $3x^2$. Pangkat n punya n muka. Pangkatnya turun ke depan, terus dikurangin 1.'),
 B(['f','f′'],[['$x^5$','$5x^4$'],['$x$','$1$'],['$x^{-2}$','$-2x^{-3}$'],['$\\sqrt x=x^{1/2}$','$\\frac12x^{-1/2}$']]),
 T('Slide buktiin buat n bilangan bulat dulu, positif dan negatif. Pangkat pecahan $r\\in\\mathbb Q$ nyusul di implicit differentiation, rumusnya sama.'),
 J('$x^{-2}$ jadi pangkat **−3**, bukan −1. Dikurangin 1 artinya makin negatif.'),
 BK('Full proof pake binomial theorem',[[r`(x+h)^n=x^n+\tbinom n1x^{n-1}h+\tbinom n2x^{n-2}h^2+\cdots+h^n`,'n bilangan bulat positif.'],[r`\frac{(x+h)^n-x^n}{h}=\tbinom n1x^{n-1}+\tbinom n2x^{n-2}h+\cdots+h^{n-1}`,'$x^n$ habis, terus semua dibagi h.'],[r`\to nx^{n-1}`,'Semua yang masih ada h nya nuju 0.'],[r`n<0,\ m=-n:\ \Big(\frac1{x^m}\Big)'=\frac{-mx^{m-1}}{x^{2m}}=nx^{n-1}`,'Pake quotient rule, di halaman berikutnya.']])]},
{k:'T',h:'Tambah dan kali angka, aman. Ikut apa adanya.',n:'Sum, constant, polynomial',v:{x:[-.3,3.4],y:[-.5,6],a:'Kemiringan jumlah fungsi',s:{X:1,t:0},g:['X',.2,3],d(p,s){const f=x=>.5*x+.6,g=x=>.3*x*x+.5,x=s.X;p.ax({x:[1,2,3]});p.f(f,-.3,3.4,{c:BI,w:3});p.f(g,-.3,3.4,{c:CO,w:3});p.f(x=>f(x)+g(x),-.3,3.4,{al:s.t});p.m(x,f(x),.5,45,{c:BI});p.m(x,g(x),.6*x,45,{c:CO});p.m(x,f(x)+g(x),.5+.6*x,60,{al:s.t});p.t('f, slope 0.5',3.3,f(3.3),{dy:36,a:'end',c:BI,s:13});p.t('g, slope '+nm(.6*x,1),x,g(x),{dx:16,dy:34,a:'start',c:CO,s:13});p.t('f + g, slope '+nm(.5+.6*x,1),x,f(x)+g(x),{dx:-12,dy:-14,a:'end',c:KN,s:14,al:s.t});}},b:[
 F(r`(c)'=0`,'Garis datar, slope nya 0.'),F(r`(cf)'=cf'`,'Curve nya ditarik c kali lebih tinggi, slope nya ikut c kali.'),
 F(r`(f\pm g)'=f'\pm g'`,'Naiknya dijumlahin, jadi slope nya dijumlahin.',{t:1}),
 L([r`\frac{d}{dx}(3x^4-5x^2+7x-2)`,'Tiap suku dikerjain sendiri sendiri.',{X:2}],[r`=12x^3-10x+7`,'Angka −2 ilang.']),
 T('Akibatnya, tiap polynomial differentiable di $\\mathbb R$. Rational function juga differentiable on its domain, tapi itu nunggu quotient rule di halaman terakhir.')]},
{k:'T',h:'Perkalian itu persegi panjang. Dua sisinya tumbuh bareng.',n:'Product rule',v:{eq:1,x:[-.3,5],y:[-.5,3.5],a:'Persegi panjang f kali g yang tumbuh',s:{h:0},g:['h',0,1.3,(x,y)=>(x-3)/.8],gt:'Tarik sisinya',d(p,s){const f=3,g=2,a=.8*s.h,b=.7*s.h;p.r(0,0,f,g,{c:UN,o:.4});p.r(f,0,f+a,g,{c:CO,o:.65,al:s.h>.05?1:0});p.r(0,g,f,g+b,{c:KN,o:.65,al:s.h>.05?1:0});p.r(f,g,f+a,g+b,{c:AB,o:.5,al:s.h>.05?1:0});p.t('f g',f/2,g/2,{sf:1,s:28,dy:8});p.t('f',f/2,0,{dy:20,c:BI});p.t('g',0,g/2,{dx:-12,c:BI});if(s.h>.5){p.t("f′g",f+a/2,g/2,{s:15});p.t("f g′",f/2,g+b/2,{s:15,dy:5});}}},b:[
 T('Luasnya $f\\cdot g$. Lebar f tumbuh dikit, tinggi g tumbuh dikit.',{h:0}),
 V('f′g','Strip di samping. **Tambahan lebar** dikali tinggi lama.',{h:1}),V('f g′','Strip di atas. Lebar lama dikali **tambahan tinggi**.'),
 T('Pojok kecilnya kecil dikali kecil, ilang di limit.'),
 F(r`(fg)'=f'g+fg'`,'**Product rule.**'),
 J('$(fg)\'\\ne f\'g\'$. Cek cepet, $x\\cdot x$. Kalo $f\'g\'$ hasilnya 1, padahal derivative $x^2$ itu 2x.'),
 L([r`\frac{d}{dx}\big[(x^2+1)(3x-4)\big]`,''],[r`=2x(3x-4)+(x^2+1)\cdot3`,'Turunin yang kiri dulu, terus yang kanan.'],[r`=9x^2-8x+3`,'']),
 BK('Full proof di slide, lewat kuadrat',[[r`(f^2)'=\lim_{h\to0}\big[f(x+h)+f(x)\big]\cdot\frac{f(x+h)-f(x)}{h}`,'$a^2-b^2=(a+b)(a-b)$.'],[r`=2ff'`,'f(x + h) nuju f(x) karena differentiable berarti continuous. Di sini theorem tadi kepake.'],[r`fg=\tfrac14\big[(f+g)^2-(f-g)^2\big]`,'Trik yang sama dari Chapter 2.'],[r`(fg)'=\tfrac12\big[(f+g)(f'+g')-(f-g)(f'-g')\big]`,''],[r`=f'g+fg'`,'Jabarin, ff′ dan gg′ nya saling habis.']])]},
{k:'T',h:'Pembagian. Urutannya penting, ada minusnya.',n:'Quotient rule',v:{x:[-4,4],y:[-1.2,1.2],a:'Grafik x per x kuadrat tambah satu',s:{X:0},g:['X',-3.6,3.6],d(p,s){const f=x=>x/(x*x+1),d=x=>(1-x*x)/(x*x+1)**2;p.ax({x:[-1,1]});p.f(f);p.m(s.X,f(s.X),d(s.X),70);p.d(s.X,f(s.X));p.besar('slope',nm(d(s.X)),{x:20});}},b:[
 F(r`\Big(\frac fg\Big)'=\frac{f'g-fg'}{g^2},\quad g(x)\ne0`,'**Quotient rule.** Yang atas diturunin duluan, itu yang positif.'),
 L([r`\frac{d}{dx}\frac{x}{x^2+1}`,'f = x, g = x² + 1.',{X:0}],[r`=\frac{1\cdot(x^2+1)-x\cdot2x}{(x^2+1)^2}`,''],[r`=\frac{1-x^2}{(x^2+1)^2}`,'Slope 0 di x = 1 dan −1.',{X:1}]),
 T('Kenapa ada minus? Kalo **penyebutnya** makin gede, hasilnya makin **kecil**. Jadi g′ narik turun.'),
 J('Ketuker jadi $fg\'-f\'g$ bikin tandanya kebalik semua. Inget, **turunin yang atas duluan**.'),
 BK('Full proof',[[r`\Big(\frac1g\Big)'=\lim_{h\to0}\frac{g(x+h)-g(x)}{h}\cdot\frac{-1}{g(x)g(x+h)}=-\frac{g'}{g^2}`,'Samain penyebut, terus product law buat limit.'],[r`\Big(f\cdot\frac1g\Big)'=f'\cdot\frac1g+f\cdot\frac{-g'}{g^2}`,'Product rule.'],[r`=\frac{f'g-fg'}{g^2}`,'']])]}],
rs:{h:.12},r:['$(x^n)\'=nx^{n-1}$.','$(fg)\'=f\'g+fg\'$.','$\\big(\\frac fg\\big)\'=\\frac{f\'g-fg\'}{g^2}$.'],
q:[['$\\frac{d}{dx}(4x^3-x)$?',['$12x^2-1$','$12x^3-1$','$12x^2-x$'],0,'4·3x² dan −1.',1],
 ['$\\frac{d}{dx}\\frac1{x^3}$?',['$-3x^{-4}$','$-3x^{-2}$','$3x^{-4}$'],0,'$x^{-3}$, pangkatnya jadi −4.',0,'Tulis dulu jadi $x^{-3}$.'],
 ['f(2) = 3, f′(2) = 1, g(2) = 4, g′(2) = 5. (fg)′(2)?',['19','5','17'],0,'1·4 + 3·5.',2,'f′g + fg′.'],
 ['Angka yang sama, $\\big(\\frac fg\\big)\'(2)$?',['−11/16','11/16','1/5'],0,'(1·4 − 3·5)/16.',3]],
x:'Polynomial beres. Trig belum. Dua limit kecil jadi kuncinya, dan dua duanya udah lu siapin di Chapter 3.'},

{id:'4-5',t:'Derivative trig',s:'Slope dari sin ternyata cos',
p:[
{k:'G',h:'Kumpulin slope sin x. Bentuknya cos x.',n:'Jejak slope sin',v:{x:[-.3,6.6],y:[-1.5,1.6],a:'Slope sin membentuk grafik cos',s:{X:0},lt:14,g:['X',0,6.4],l:(s,t)=>{s.X=min(6.28,t*.75%7.4);},d(p,s){p.ax({x:[[PI/2,'π/2'],[PI,'π'],[2*PI,'2π']],y:[1]});p.f(sin,0,6.6);p.f(cos,0,s.X,{c:KN});p.m(s.X,sin(s.X),cos(s.X),55,{c:CO});p.l(s.X,sin(s.X),s.X,cos(s.X),{d:1,w:1.5,al:.5});p.d(s.X,sin(s.X));p.d(s.X,cos(s.X),{c:KN});p.t('slope '+nm(cos(s.X)),s.X,cos(s.X),{dy:cos(s.X)>0?-14:24,c:KN,s:14});}},b:[
 V('x = 0','sin paling curam naiknya. Slope 1, sama dengan cos 0.',{X:0}),V('x = π/2','sin di puncak, slope 0. Dan cos (π/2) = 0.',{X:PI/2}),V('x = π','sin paling curam turunnya. Slope −1.',{X:PI}),
 T('Titik kuningnya nulis graph **cos x**. Sekarang kita buktiin itu bukan kebetulan.',{X:6.28})]},
{k:'T',h:'Kuncinya satu limit ini. sin h dibagi h nuju 1.',n:'Diapit tiga luas',v:{eq:1,x:[-.2,1.75],y:[-.15,1.2],a:'Juring lingkaran diapit dua segitiga',s:{h:.85,i:0},g:['h',.08,.95,(x,y)=>Math.atan2(max(0,y),x)],gt:'Tarik sudut h',d(p,s){const h=s.h,C=cos(h),S=sin(h),T1=tan(h),g=p.g,poli=(P,c,al)=>{g.save();g.globalAlpha*=al;g.fillStyle=c;g.beginPath();P.forEach((q,i)=>i?g.lineTo(p.X(q[0]),p.Y(q[1])):g.moveTo(p.X(q[0]),p.Y(q[1])));g.fill();g.restore();};p.ax({y:null});const bs=Array.from({length:30},(_,i)=>[cos(h*i/29),sin(h*i/29)]);poli([[0,0],[1,0],[1,T1]],CO,s.i>1.5?.5:.12);poli([[0,0],...bs],BI,s.i>.5?.5:.15);poli([[0,0],[1,0],[C,S]],KN,.6);p.par(cos,sin,0,PI/2.4,{w:2,al:.5});p.l(1,0,1,T1,{c:CO,w:5});p.l(C,0,C,S,{c:KN,w:4});p.par(cos,sin,0,h,{c:BI,w:5});p.l(0,0,1,T1,{w:2.5});p.t('tan h',1,T1/2,{dx:10,dy:5,a:'start',c:CO});p.t('sin h',C,0,{dy:20,c:KN,s:14});p.besar('sin h / h',nm(S/h,3),{x:p.W-130});}},b:[
 V('Kuning','Segitiga di dalem, luasnya $\\frac12\\sin h$.',{i:0}),V('Biru','Juring circle, luasnya $\\frac12h$. Lebih gede dari kuning.',{i:1}),V('Merah','Segitiga di luar, luasnya $\\frac12\\tan h$. Paling gede.',{i:2}),
 L([r`\sin h<h<\tan h=\frac{\sin h}{\cos h}`,'Buat $0<h<\\frac\\pi2$.'],[r`\cos h<\frac{\sin h}h<1`,'Bagi dan pindahin. Buat h negatif hasilnya sama.',{h:.5}],[r`\lim_{h\to0}\cos h=1=\lim_{h\to0}1`,''],[r`\lim_{h\to0}\frac{\sin h}h=1`,'By Squeeze Theorem.',{h:.12}]),
 T('Artinya buat sudut kecil, sin h **hampir sama** dengan h. Gambar kecilnya, tegak dan busurnya nyaris nempel.'),
 J('Ini cuma bener kalo h pake **radian**. Itu alasan calculus gak pernah pake derajat.'),
 L([r`\lim_{h\to0}\frac{\sin5h}{h}=\lim_{h\to0}5\cdot\frac{\sin5h}{5h}=5`,'Bikin yang di dalem sin sama dengan yang di bawah.'])]},
{k:'H',h:'Sekarang derivative sin x dari definisi.',n:'Dua limit, terus selesai',v:{x:[-1.6,1.6],y:[-.9,1.3],a:'Dua limit kunci',s:{h:1.3,b:0},g:['h',.04,1.5,x=>abs(x)],gt:'Tarik h',d(p,s){p.ax({x:[],y:[1]});p.f(x=>x?sin(x)/x:1,-1.6,1.6,{c:BI});p.f(x=>x?(cos(x)-1)/x:0,-1.6,1.6,{c:CO});for(const q of[-1,1]){const x=q*s.h;p.d(x,sin(x)/x,{c:BI});p.d(x,(cos(x)-1)/x,{c:CO});}p.d(0,1,{h:1,c:BI});p.d(0,0,{h:1,c:CO});p.t('sin h / h',1.55,sin(1.5)/1.5,{dy:-22,a:'end',c:BI});p.t('(cos h − 1) / h',-1.55,.45,{dy:22,a:'start',c:CO});}},b:[
 L([r`\frac{d}{dx}\sin x=\lim_{h\to0}\frac{\sin(x+h)-\sin x}h`,'',{h:1.3}],[r`=\lim_{h\to0}\frac{\sin x\cos h+\cos x\sin h-\sin x}h`,'Rumus sin(a + b).'],[r`=\sin x\cdot\lim_{h\to0}\frac{\cos h-1}h+\cos x\cdot\lim_{h\to0}\frac{\sin h}h`,'x nya diem, yang gerak cuma h.',{h:.6}],[r`=\sin x\cdot0+\cos x\cdot1=\cos x`,'',{h:.06}]),
 BK('Kenapa (cos h − 1)/h nuju 0',[[r`0<h<\tfrac\pi2:\ \cos h-1>\cos^2h-1=-\sin^2h`,'cos h < 1, dikuadratin makin kecil.'],[r`-\frac{\sin^2h}h<\frac{\cos h-1}h<0`,'Bagi h.'],[r`-\frac{\sin h}h\cdot\sin h\to-1\cdot0=0`,'Kejepit 0 dan 0. Sisi kiri sama caranya.']]),
 F(r`\frac{d}{dx}\cos x=-\sin x`,'Cara yang sama. Minusnya masuk akal, dari puncak di x = 0, cos langsung **turun**.')]},
{k:'T',h:'Enam rumus. Yang dihafal cukup pola.',n:'tan, sec, dan pasangannya',v:{x:[-1.45,1.45],y:[-2.5,5.5],a:'Grafik tan x dan sec kuadrat x',s:{X:0},g:['X',-1.15,1.15],d(p,s){p.ax({x:[],y:[1]});p.f(tan,-1.4,1.4,{n:300});p.f(x=>1/cos(x)**2,-1.2,1.2,{c:KN,n:300});p.m(s.X,tan(s.X),1/cos(s.X)**2,60,{c:CO});p.d(s.X,tan(s.X));p.d(s.X,1/cos(s.X)**2,{c:KN});p.t('tan x',1.1,tan(1.1),{dx:14,dy:30,a:'start',s:14});p.t('sec² x',-.9,2.6,{dx:12,dy:-4,a:'start',c:KN,s:14});}},b:[
 B(['f','f′'],[['$\\sin x$','$\\cos x$'],['$\\cos x$','$-\\sin x$'],['$\\tan x$','$\\sec^2x$'],['$\\cot x$','$-\\csc^2x$'],['$\\sec x$','$\\sec x\\tan x$'],['$\\csc x$','$-\\csc x\\cot x$']]),
 T('**Pola.** Yang depannya huruf **c** (cos, cot, csc) semuanya dapet minus.'),
 L([r`\frac{d}{dx}\tan x=\frac{d}{dx}\frac{\sin x}{\cos x}`,'Quotient rule.',{X:.4}],[r`=\frac{\cos x\cdot\cos x-\sin x\cdot(-\sin x)}{\cos^2x}`,''],[r`=\frac{1}{\cos^2x}=\sec^2x`,'$\\cos^2x+\\sin^2x=1$.',{X:1}]),
 T('$\\sec^2x$ gak pernah negatif, dan emang tan x **selalu naik** di tiap potongannya.')]}],
rv:1,rs:{h:.3},r:['$\\lim\\limits_{h\\to0}\\frac{\\sin h}h=1$, dari Squeeze.','$(\\sin x)\'=\\cos x$, $(\\cos x)\'=-\\sin x$.','$(\\tan x)\'=\\sec^2x$. Yang huruf depannya c dapet minus.'],
q:[['$\\lim\\limits_{x\\to0}\\frac{\\sin3x}{x}$?',['3','1','0'],0,'3 kali $\\frac{\\sin3x}{3x}$.',1,'Bikin penyebutnya jadi 3x.'],
 ['$\\frac{d}{dx}(x\\sin x)$?',['$\\sin x+x\\cos x$','$\\cos x$','$x\\cos x$'],0,'Product rule.',2,'Ini perkalian.'],
 ['Slope $\\cos x$ di $x=\\frac\\pi2$?',['−1','0','1'],0,'$-\\sin\\frac\\pi2$.',2],
 ['$\\frac{d}{dx}\\csc x$?',['$-\\csc x\\cot x$','$\\csc x\\cot x$','$-\\csc^2x$'],0,'Depannya c, jadi minus.',3]],
x:'Sekarang kalo function nya **numpuk**, misalnya $\\sin(x^2)$? Itu tugas chain rule, rumus yang paling sering kepake di seluruh module.'},

{id:'4-6',t:'Chain rule',s:'Function di dalem function',
p:[
{k:'G',h:'Gear nyambung gear. Kecepatannya dikali.',n:'dy/dx kali dz/dy',v:{langit:1,a:'Tiga gear yang saling memutar',s:{r:0},lt:16,l:(s,t)=>{s.r=t*.9;},d(p,s){p.bintang(26,.4);const U=min(p.W/7.4,p.H/4.4),Y=p.H*.46,R=[1.5*U,.75*U,.5*U],x0=p.W/2-(R[0]+R[1]*2+R[2]*2-10)/2+R[0]*.5,X=[x0,x0+R[0]+R[1]-4,x0+R[0]+2*R[1]+R[2]-8];gir(p,X[0],Y,R[0],s.r,BI,'x',18);gir(p,X[1],Y,R[1],-s.r*2+.17,CO,'y',9);gir(p,X[2],Y,R[2],s.r*3+.1,KN,'z',6);p.tp('dy/dx = 2',(X[0]+X[1])/2,26,{s:14,c:CO});p.tp('dz/dy = 1.5',X[2]+8,p.H*.16+6,{s:14,c:KN});}},b:[
 T('Gear x muter sekali, gear y muter **2 kali**. Gear y muter sekali, gear z muter **1.5 kali**.'),
 T('Jadi x muter sekali, z muter $2\\times1.5=3$ kali. Kecepatannya **dikali**, bukan ditambah.'),
 F(r`\frac{dz}{dx}=\frac{dy}{dx}\cdot\frac{dz}{dy}`,'x ngubah y, y ngubah z.')]},
{k:'T',h:'Rumusnya, dan syarat dua duanya.',n:'Turunin luar, kali turunan dalem',v:{a:'Diagram luar dan dalam',s:{i:0},d(p,s){const i=round(s.i);p.kotak('g(  f(x)  )',.5,.2,{sf:1,s:34});p.bulat(.525,.2,36,{c:i===2?CO:'rgba(255,255,255,.2)',w:3});p.kotak("g′( f(x) )",.29,.68,{sf:1,s:27,g:i===1?KN:null,w:p.W*.42,h:64});p.tp('×',p.W*.545,p.H*.71,{s:26});p.kotak("f′(x)",.78,.68,{sf:1,s:27,g:i===2?CO:null,w:p.W*.32,h:64});p.tp('luar, dalemnya jangan diganggu',p.W*.29,p.H*.9,{s:12,c:KN,al:i===1?1:.3});p.tp('turunan dalem',p.W*.78,p.H*.9,{s:12,c:CO,al:i===2?1:.3});p.panah(.44,.32,.32,.52,{c:KN,w:2});p.panah(.56,.32,.74,.52,{c:CO,w:2});}},b:[
 D('If $f$ is differentiable at $x$ and $g$ is differentiable at $f(x)$, then $g\\circ f$ is differentiable at $x$ and $(g\\circ f)\'(x)=g\'(f(x))f\'(x)$.',''),
 V('1','Turunin **luarnya**. Dalemnya ditulis ulang, jangan diutak atik.',{i:1}),V('2','Kali **turunan dalemnya**.',{i:2}),
 L([r`F(x)=(x^3-1)^{100}`,'Luar pangkat 100, dalem $x^3-1$.',{i:0}],[r`F'(x)=100(x^3-1)^{99}\cdot3x^2`,'Luar dulu, terus kali turunan dalem.',{i:1}],[r`=300x^2(x^3-1)^{99}`,'Bayangin kalo harus dijabarin 100 kali.',{i:2}]),
 J('Yang paling sering kelupaan itu **kali turunan dalem**. $\\frac{d}{dx}\\sin(5x)=5\\cos(5x)$, bukan $\\cos(5x)$.'),
 T('Cara ngenalin. Tanya, "kalo gw hitung pake kalkulator, langkah **terakhirnya** apa?" Itu yang paling luar.')]},
{k:'H',h:'Tiga lapis, kayak kupas bawang.',n:'sin √(1 + x²)',v:{a:'Tiga lapis fungsi',s:{i:0},d(p,s){const i=round(s.i),R=[.4,.28,.16].map(q=>q*p.H),t=['sin','√','1 + x²'],c=[KN,CO,BI],cx=.29;R.forEach((q,k)=>{p.bulat(cx,.52,q,{isi:c[k],o:i===k?.5:.14,c:c[k],w:i===k?4:2});p.tp(t[k],p.W*cx,p.H*.52-(k<2?q-20:-6),{sf:1,s:21,c:i===k?KR:c[k]});});['cos √(1 + x²)','1 / (2√(1 + x²))','2x'].forEach((q,k)=>p.kotak(q,.8,.24+k*.28,{sf:1,s:18,g:i===k?c[k]:null,al:i>=k?1:.25,w:p.W*.36}));}},b:[
 L([r`F(x)=\sin\sqrt{1+x^2}`,'Dari luar ke dalem, sin, akar, $1+x^2$.',{i:0}],[r`F'(x)=\cos\sqrt{1+x^2}\cdot(\cdots)`,'Kupas sin.',{i:0}],[r`\cdot\frac1{2\sqrt{1+x^2}}\cdot(\cdots)`,'Kupas akar.',{i:1}],[r`\cdot\,2x`,'Paling dalem.',{i:2}],[r`F'(x)=\frac{x\cos\sqrt{1+x^2}}{\sqrt{1+x^2}}`,'Rapihin, angka 2 nya habis.']),
 F(r`\frac{dw}{dx}=\frac{dy}{dx}\cdot\frac{dz}{dy}\cdot\frac{dw}{dz}`,'Mau berapa lapis pun, tinggal dikali terus.'),
 L([r`\frac{d}{dx}\sqrt{x^2+1}=\frac1{2\sqrt{x^2+1}}\cdot2x=\frac x{\sqrt{x^2+1}}`,'Contoh slide yang lebih pendek.'],[r`\frac{d}{dx}\cos^3x=3\cos^2x\cdot(-\sin x)`,'$\\cos^3x$ itu $(\\cos x)^3$, luarnya pangkat 3.'])]},
{k:'P',h:'Kenapa gak bisa langsung coret Δy.',n:'Proof yang bener',v:{x:[-.45,.45],y:[-.19,.19],a:'Fungsi yang kembali ke nilai awal berkali kali',s:{t:0},d(p,s){const f=x=>x?x*x*sin(1/x):0;p.ax({x:[]});p.f(f,-.45,.45,{n:1500,w:2.5});for(let k=3;k<14;k++)for(const q of[-1,1])p.d(q/(k*PI)*1,0,{r:4,c:'#FF8A95',al:s.t});p.d(0,0);p.tp('Δy = 0 berkali kali',p.W/2,24,{c:'#FF8A95',s:14,al:s.t});}},b:[
 T('Godaannya, tulis $\\frac{\\Delta z}{\\Delta x}=\\frac{\\Delta z}{\\Delta y}\\cdot\\frac{\\Delta y}{\\Delta x}$ terus ambil limit. Hampir bener.',{t:0}),
 T('Masalahnya, $\\Delta y$ bisa **0** walaupun $\\Delta x$ gak 0. Contohnya curve ini, balik ke 0 terus terusan di deket 0. Gak boleh bagi 0.',{t:1}),
 T('Jalan keluarnya, tulis pake **perkalian**, jadi gak pernah ngebagi sama $\\Delta y$.'),
 BK('Full proof di slide',[[r`\Delta y=(f'(a)+\epsilon_1)\Delta x,\quad\epsilon_1\to0`,'$\\epsilon_1$ itu selisih slope PQ sama slope asli.'],[r`\Delta z=(g'(b)+\epsilon_2)\Delta y,\quad\epsilon_2\to0`,'b = f(a). Kalo $\\Delta y=0$, tetapin $\\epsilon_2=0$, dua sisinya sama sama 0.'],[r`\frac{\Delta z}{\Delta x}=(g'(b)+\epsilon_2)(f'(a)+\epsilon_1)`,'Gabungin, terus bagi $\\Delta x$.'],[r`\Delta x\to0\Rightarrow\Delta y\to0\Rightarrow\epsilon_2\to0`,'f continuous karena differentiable.'],[r`(g\circ f)'(a)=g'(f(a))\cdot f'(a)`,'']])]}],
rv:2,rs:{i:2},r:['$(g\\circ f)\'(x)=g\'(f(x))\\cdot f\'(x)$.','Turunin luar, dalemnya diemin, **kali turunan dalem**.','Berlapis lapis? Kupas satu satu, kali semua.'],
q:[['$\\frac{d}{dx}(2x+1)^5$?',['$10(2x+1)^4$','$5(2x+1)^4$','$10(2x+1)^5$'],0,'5 kali turunan dalem 2.',1,'Turunan dalemnya berapa?'],
 ['$\\frac{d}{dx}\\sin(x^2)$?',['$2x\\cos(x^2)$','$\\cos(2x)$','$\\cos(x^2)$'],0,'Dalemnya ditulis ulang, terus kali 2x.',1],
 ['$\\frac{d}{dx}\\sin^2x$?',['$2\\sin x\\cos x$','$2\\sin x$','$2x\\cos(x^2)$'],0,'Luarnya pangkat 2, dalemnya sin x.',2,'$\\sin^2x=(\\sin x)^2$.'],
 ['f′(3) = 2, f(3) = 5, g′(5) = 4. (g∘f)′(3)?',['8','10','20'],0,'g′(f(3))·f′(3) = 4·2.',1]],
x:'Chain rule punya jurus lanjutan. Gimana kalo y **gak bisa dipisahin**, kayak di persamaan circle?'},

{id:'4-7',t:'Implicit differentiation',s:'Slope dari persamaan yang nyampur',
p:[
{k:'G',h:'Circle bukan function. Tapi tetep punya tangent line di tiap point.',n:'Slope di lingkaran',v:{eq:1,x:[-1.6,1.6],y:[-1.25,1.25],a:'Lingkaran satuan dengan garis singgung',s:{q:.9},g:['q',.12,3.02,(x,y)=>Math.atan2(max(.001,y),x)],gt:'Geser P',d(p,s){const x=cos(s.q),y=sin(s.q);p.ax({x:[],y:[]});p.par(cos,sin,0,2*PI,{});p.l(0,0,x,y,{c:BI,w:3});p.m(x,y,-x/y,95);p.d(x,y);p.t('P',x*1.15,y*1.15,{dy:4});p.besar('slope',nm(-x/y),{x:18});}},b:[
 T('$x^2+y^2=1$. Satu x punya dua y, jadi bukan function. Tapi di sekitar P, potongan kecilnya **bisa** ditulis $y=\\sqrt{1-x^2}$ atau $y=-\\sqrt{1-x^2}$.',{q:.9}),
 T('y kayak gini disebut [[implicit function]] of x near the point.'),
 T('Pake geometri. Jari jari ke P slope nya $\\frac{y_0}{x_0}$, dan tangent line tegak lurus sama jari jari. Dua garis yang tegak lurus, slope nya kalo dikali hasilnya −1. Jadi slope nya $-\\frac{x_0}{y_0}$.',{q:2.2}),
 J('Di (1, 0) dan (−1, 0) gagal. Di situ garisnya tegak, dan y gak bisa ditulis sebagai function dari x.',{q:.12})]},
{k:'T',h:'Caranya. Turunin dua sisi, anggep y itu function dari x.',n:'Dua langkah tetap',v:{eq:1,x:[-1.6,1.6],y:[-1.25,1.25],a:'Lingkaran satuan',s:{q:1.1},g:['q',.12,3.02,(x,y)=>Math.atan2(max(.001,y),x)],gt:'Geser P',d(p,s){const x=cos(s.q),y=sin(s.q);p.ax({x:[],y:[]});p.par(cos,sin,0,2*PI,{});p.l(x,0,x,y,{c:CO,w:3});p.l(0,0,x,0,{c:BI,w:4});p.m(x,y,-x/y,95);p.d(x,y);p.t('x',x/2,0,{dy:18,c:BI});p.t('y',x,y/2,{dx:12,dy:4,c:CO});p.besar('−x / y',nm(-x/y),{x:18});}},b:[
 D('1. Differentiate $f(x,y)=0$ with respect to $x$, regarding $y$ as a differentiable function in $x$.  2. Solve $\\frac{dy}{dx}$ in terms of $x$ and $y$.',''),
 F(r`\frac{d}{dx}(y^2)=2y\cdot\frac{dy}{dx}`,'Ini **chain rule**. Luarnya kuadrat, dalemnya y, dan y punya turunan sendiri.'),
 L([r`x^2+y^2=1`,''],[r`2x+2y\frac{dy}{dx}=0`,'Turunin tiap suku. Tiap ketemu y, tempelin $\\frac{dy}{dx}$.',{q:.8}],[r`\frac{dy}{dx}=-\frac xy`,'Sama persis sama hasil geometri.',{q:.6}]),
 J('Lupa nempelin $\\frac{dy}{dx}$ itu kesalahan nomor satu. Tiap turunin y, **wajib** nempel.'),
 T('Metode ini **nganggep** y nya differentiable. Jadi gak bisa dipake buat **buktiin** differentiable.')]},
{k:'H',h:'Contoh slide. x³ + y³ = 3xy.',n:'Curve berbentuk daun',v:{eq:1,x:[-1.6,2.4],y:[-1.5,2.1],a:'Kurva folium',s:{q:PI/4,v:0},g:['q',.08,1.49,(x,y)=>Math.atan2(y,x)],gt:'Geser point nya',d(p,s){p.ax({x:[1],y:[1]});p.par(fx,fy,-.66,PI/2+.66,{});const x=fx(s.q),y=fy(s.q),m=(x*x-y)/(x-y*y);p.m(x,y,abs(x-y*y)<.02?60:m,80);p.d(x,y);p.d(Math.cbrt(4),Math.cbrt(2),{h:1,c:CO,al:s.v});p.t('garis tegak',Math.cbrt(4),Math.cbrt(2),{dx:0,dy:-34,c:CO,s:13,al:s.v});}},b:[
 L([r`x^3+y^3=3xy`,'y gak bisa dipisahin dengan gampang.',{q:PI/4}],[r`3x^2+3y^2\frac{dy}{dx}=3\Big(y+x\frac{dy}{dx}\Big)`,'Kiri pake chain rule, kanan **product rule**.'],[r`3x^2-3y=(3x-3y^2)\frac{dy}{dx}`,'Kumpulin yang ada $\\frac{dy}{dx}$ di satu sisi.'],[r`\frac{dy}{dx}=\frac{x^2-y}{x-y^2}`,'Selesai.',{q:1.1}]),
 T('Kapan garisnya **tegak**? Waktu penyebutnya 0 tapi atasnya enggak, yaitu di $x=y^2$.'),
 L([r`(y^2)^3+y^3=3y^2\cdot y\ \Rightarrow\ y^6=2y^3`,'Masukin $x=y^2$ ke persamaannya.'],[r`y=0\ \text{atau}\ y=\sqrt[3]2,\ x=\sqrt[3]4`,'Point tegaknya yang dilingkarin, $(\\sqrt[3]4,\\sqrt[3]2)$.',{q:Math.atan2(Math.cbrt(2),Math.cbrt(4)),v:1}]),
 T('Di (0, 0) atasnya juga 0, jadi 0/0. Curve nya nyilang di situ, dan rumusnya gak bisa ngomong apa apa.')]},
{k:'P',h:'Hutang lunas. Power rule buat pangkat pecahan.',n:'xʳ dengan r rational',v:{x:[0,4],y:[0,3.6],a:'Grafik x pangkat r',s:{r:.5,X:1.6},g:['r',-.6,1.8,(x,y,s)=>s.r+(y-2>0?.01:-.01)],gt:'Sentuh atas atau bawah',d(p,s){const f=x=>x**s.r;p.ax({x:[1,2,3],y:[1,2,3]});p.f(f,.02,4,{n:300});p.m(s.X,f(s.X),s.r*s.X**(s.r-1),70);p.d(s.X,f(s.X));p.besar('r',nm(s.r),{x:p.W-80,y:p.H-86});}},b:[
 T('Anggep $x>0$, $r=\\frac mn$ dengan $m\\in\\mathbb Z$ dan $n\\in\\mathbb N$, dan $x^r$ nya udah differentiable. Kita cuma nyari rumusnya, bukan buktiin differentiable nya.'),
 L([r`y=x^{m/n}\ \Rightarrow\ y^n=x^m`,'Dipangkatin n dua sisi, jadi pangkatnya bulat semua.',{r:.5}],[r`ny^{n-1}\frac{dy}{dx}=mx^{m-1}`,'Implicit differentiation.'],[r`\frac{dy}{dx}=\frac mn\cdot\frac{x^{m-1}}{(x^{m/n})^{n-1}}`,'Ganti y.'],[r`=\frac mnx^{m/n-1}=rx^{r-1}`,'Rumus yang sama.',{r:1.5}]),
 T('Jadi $\\frac{d}{dx}x^{3/2}=\\frac32\\sqrt x$, dan $\\frac{d}{dx}\\frac{1}{\\sqrt x}=-\\frac12x^{-3/2}$.')]}],
rv:1,rs:{q:.8},r:['Turunin dua sisi terhadap x.','Tiap turunin y, tempelin $\\frac{dy}{dx}$.','Kumpulin $\\frac{dy}{dx}$, terus pisahin.'],
q:[['$\\frac{d}{dx}(y^3)$?',['$3y^2\\frac{dy}{dx}$','$3y^2$','$3x^2$'],0,'Chain rule.',1],
 ['$\\frac{d}{dx}(xy)$?',['$y+x\\frac{dy}{dx}$','$\\frac{dy}{dx}$','$x+y$'],0,'Product rule.',2,'Ini perkalian dua function dari x.'],
 ['Circle $x^2+y^2=25$ di (3, 4). Slope nya?',['−3/4','3/4','−4/3'],0,'$-\\frac xy$.',1],
 ['$y^2=x$. $\\frac{dy}{dx}$?',['$\\frac1{2y}$','$2y$','$\\frac1{2x}$'],0,'$2y\\frac{dy}{dx}=1$.',1]],
x:'Terakhir di chapter ini. Kalo f′ itu function juga, dia bisa **diturunin lagi**.'},

{id:'4-8',t:'Second derivative',s:'Perubahan dari perubahan',
p:[
{k:'K',h:'Posisi, kecepatan, percepatan.',n:'s, v, a di jalan yang sama',v:{langit:1,x:[0,4.4],y:[0,1],a:'Mobil bergerak dengan panah kecepatan dan percepatan',s:{t:0},lt:12,g:['t',0,4.2,x=>x],gt:'Geser waktu',l:(s,t)=>{s.t=t*.55%4.4;},d(p,s){p.bintang(30,.4);p.bulan(.9,66,12);const t=s.t,S=t**3-6*t*t+9*t,v=3*t*t-12*t+9,a=6*t-12,y=p.H*.62,u=(p.W-120)/6.5,X=60+S*u;p.g.fillStyle=p.sky.h[1];p.g.fillRect(0,y,p.W,p.H);p.g.strokeStyle=KR;p.g.lineWidth=2;p.g.setLineDash([12,12]);p.g.beginPath();p.g.moveTo(0,y+14);p.g.lineTo(p.W,y+14);p.g.stroke();p.g.setLineDash([]);p.mp(X,y,0,.7,X/6,{lampu:0});const ar=(val,yy,c,n,k)=>{const L=jepit(val*k,-X+30,p.W-X-30);if(abs(L)>6)p.panah(X/p.W,yy/p.H,(X+L)/p.W,yy/p.H,{c,w:5});};ar(v,y-52,KN,'v',11);ar(a,y-74,CO,'a',9);p.tp('t = '+nm(t,1),18,30,{a:'start',sf:1,s:26});p.tp('v = '+nm(v,1),p.W/2-20,30,{sf:1,s:24,c:KN});p.tp('a = '+nm(a,1),p.W-22,30,{a:'end',sf:1,s:24,c:CO});p.tp(v*a>0?'makin cepet':abs(v)<.4?'berhenti sebentar':'ngerem',p.W/2,p.H-14,{s:14,c:v*a>0?KN:KR});}},b:[
 T('Contoh slide, $s(t)=t^3-6t^2+9t$.',{t:.2}),
 V('s′ = v','Velocity. $v(t)=3t^2-12t+9$. Panah **kuning**.',{t:.5}),V('s″ = a','Acceleration. $a(t)=6t-12$. Panah **merah**. Ini yang lu rasain di badan pas digas atau direm.',{t:1}),
 T('Di t = 1, v = 0. Mobilnya **berhenti sebentar** terus balik arah.',{t:1}),
 T('Kalo panah v dan a **searah**, makin cepet. Kalo **berlawanan**, ngerem.',{t:2.6}),
 J('a negatif bukan berarti ngerem. Kalo v juga negatif, mobilnya malah makin cepet ke arah belakang.',{t:1.6})]},
{k:'T',h:'Turunin, terus turunin lagi.',n:'Notasi f″ dan f⁽ⁿ⁾',v:{x:[-2.4,2.4],y:[-3,3.2],a:'Fungsi, turunan pertama dan kedua',s:{X:-1.6,n:0},g:['X',-2.2,2.2],d(p,s){const f=x=>.35*x**3-1.1*x,d=x=>1.05*x*x-1.1,e=x=>2.1*x;p.ax({x:[-1,1]});p.f(f);p.f(d,-2.4,2.4,{c:KN,w:3,al:jepit(s.n,0,1)});p.f(e,-2.4,2.4,{c:CO,w:3,al:jepit(s.n-1,0,1)});p.m(s.X,f(s.X),d(s.X),60,{c:KN,al:.9});p.d(s.X,f(s.X));p.t('f',-2.1,f(-2.1),{dx:12,dy:0,sf:1,s:22});p.t('f′',1.75,2.1,{dx:-16,sf:1,s:22,c:KN,al:jepit(s.n,0,1)});p.t('f″',-1.3,e(-1.3),{dx:16,dy:6,sf:1,s:22,c:CO,al:jepit(s.n-1,0,1)});}},b:[
 D('If $f\'$ is differentiable, then $(f\')\'$ is a function, denoted by $f\'\'$, called the second (order) derivative of $f$.','',{n:1}),
 F(r`f''(x)=\frac{d}{dx}\Big(\frac{dy}{dx}\Big)=\frac{d^2y}{dx^2}`,'',{n:2}),
 V('f′','Seberapa cepet **f** berubah.',{n:1}),V('f″','Seberapa cepet **slope nya** berubah. Ini yang nentuin curve nya melengkung ke atas atau ke bawah, kepake di Chapter 5.',{n:2,X:1.4}),
 T('Kalo $f\'\'(a)$ exists, f disebut **twice differentiable** at a. Terus lagi, $f\'\'\'$, terus buat yang tinggi ditulis $f^{(n)}$. $f^{(0)}$ itu f sendiri.'),
 J('$f^{(3)}$ itu turunan ketiga. $f^3$ itu f pangkat tiga. Kurungnya ngaruh.')]},
{k:'H',h:'Contoh slide, x cos x.',n:'Turunin tiga kali',v:{x:[-6.6,6.6],y:[-7,7],a:'Grafik x cos x dan turunan turunannya',s:{n:0},d(p,s){p.ax({x:[[-PI,'−π'],[PI,'π']]});const F3=[x=>x*cos(x),x=>cos(x)-x*sin(x),x=>-2*sin(x)-x*cos(x),x=>-3*cos(x)+x*sin(x)],c=[KR,KN,CO,BI];F3.forEach((f,i)=>p.f(f,-6.6,6.6,{c:c[i],w:round(s.n)===i?4.5:2,al:s.n>=i-.5?(round(s.n)===i?1:.25):0}));p.tp(['f','f′','f″','f‴'][round(s.n)],24,38,{a:'start',sf:1,s:32,c:c[round(s.n)]});}},b:[
 L([r`f(x)=x\cos x`,'',{n:0}],[r`f'(x)=\cos x-x\sin x`,'Product rule.',{n:1}],[r`f''(x)=-\sin x-(\sin x+x\cos x)`,'Product rule lagi buat $x\\sin x$, **pake kurung**.'],[r`=-2\sin x-x\cos x`,'',{n:2}],[r`f'''(x)=-2\cos x-(\cos x-x\sin x)`,'Sekali lagi, pake kurung.'],[r`=-3\cos x+x\sin x`,'',{n:3}]),
 T('Kesalahan paling sering di sini itu **tanda minus di depan kurung**. Tulis kurungnya dulu, baru dibuka.')]}],
rv:1,rs:{n:2},r:['$f\'\'$ itu turunan dari f′, ditulis juga $\\frac{d^2y}{dx^2}$.','Posisi, velocity, acceleration, itu s, s′, s″.','v dan a searah, makin cepet.'],
q:[['f(x) = x⁴. f″(x)?',['$12x^2$','$4x^3$','$12x^3$'],0,'4x³, terus 12x².',1],
 ['s(t) = t³. a(2)?',['12','8','24'],0,'v = 3t², a = 6t.',0,'Turunin dua kali.'],
 ['v < 0 dan a < 0. Mobilnya?',['Makin cepet','Ngerem','Berhenti'],0,'Searah, jadi speed nya nambah.',0],
 ['Turunan kedua sin x?',['$-\\sin x$','$\\sin x$','$-\\cos x$'],0,'cos x, terus −sin x.',2]],
x:'**Chapter 4 kelar.** Lu udah bisa ngitung slope apa aja. Chapter 5 mulai panen, dipake buat nyari **paling tinggi, paling rendah, dan paling untung**.'}
],{'derivative':'$f\'(a)=\\lim\\limits_{h\\to0}\\frac{f(a+h)-f(a)}h$, kalo limit nya ada. Slope tangent line di a.','differentiable':'f′(a) nya ada.','differentiation':'Proses nyari derivative.','velocity':'s′(t), kecepatan yang punya arah.','speed':'|s′(t)|, kecepatan tanpa arah.','power rule':'$(x^n)\'=nx^{n-1}$.','product rule':'$(fg)\'=f\'g+fg\'$.','quotient rule':'$(f/g)\'=\\frac{f\'g-fg\'}{g^2}$.','chain rule':'$(g\\circ f)\'(x)=g\'(f(x))f\'(x)$. Turunin luar, kali turunan dalem.','implicit function':'y yang gak dipisahin, tapi di sekitar satu point bisa dianggep function dari x.','second derivative':'$f\'\'$, turunan dari f′.','acceleration':'s″(t), perubahan velocity.'});
SOAL['4']=[
 ()=>{const n=acak(2,7),c=acak(2,6),o=[`$${c*n}x^{${n-1}}$`,`$${c*n}x^{${n}}$`,`$${c}x^{${n-1}}$`,`$${c+n}x^{${n-1}}$`],k=kocok(o);return [`$\\frac{d}{dx}${c}x^{${n}}$?`,k,k.indexOf(o[0]),`${c}·${n} = ${c*n}, pangkatnya turun jadi ${n-1}.`];},
 ()=>{const a=acak(1,5),b=acak(-4,4),x=acak(-3,4);return susun(`f(x) = ${a===1?'':a}x²${b?(b>0?' + ':' − ')+(abs(b)===1?'':abs(b))+'x':''}. f′(${nm(x)})?`,2*a*x+b,[a*x*x+b*x,2*a*x,a*x+b],`f′(x) = ${2*a}x${b?(b>0?' + ':' − ')+abs(b):''}.`);},
 ()=>{const a=acak(2,6),n=acak(3,8),b=acak(1,9),o=[`$${a*n}(${a}x+${b})^{${n-1}}$`,`$${n}(${a}x+${b})^{${n-1}}$`,`$${a*n}(${a}x+${b})^{${n}}$`],k=kocok(o);return [`$\\frac{d}{dx}(${a}x+${b})^{${n}}$?`,k,k.indexOf(o[0]),`${n} kali turunan dalem ${a}.`];},
 ()=>{const a=acak(2,9),T1=[[`\\sin ${a}x`,`${a}\\cos ${a}x`,`\\cos ${a}x`,`-${a}\\cos ${a}x`],[`\\cos ${a}x`,`-${a}\\sin ${a}x`,`${a}\\sin ${a}x`,`-\\sin ${a}x`],[`\\tan ${a}x`,`${a}\\sec^2 ${a}x`,`\\sec^2 ${a}x`,`-${a}\\csc^2 ${a}x`]],q=ambil(T1),o=q.slice(1).map(z=>`$${z}$`),k=kocok(o);return [`$\\frac{d}{dx}${q[0]}$?`,k,k.indexOf(o[0]),`Chain rule, dalemnya ${a}x jadi kali ${a}.`];},
 ()=>{const f=acak(1,5),g=acak(1,5),a=acak(1,4),b=acak(1,4);return susun(`f = ${f}, f′ = ${a}, g = ${g}, g′ = ${b} di x = 1. (fg)′(1)?`,a*g+f*b,[a*b,a*g-f*b,f*g],`f′g + fg′ = ${a}·${g} + ${f}·${b}.`);},
 ()=>{const a=acak(2,9),b=ambil([2,3,4,5,6,7,8,9].filter(q=>q!==a)),o=[pch(a,b),pch(b,a),'1'],k=kocok(o);return [`$\\lim\\limits_{x\\to0}\\frac{\\sin ${a}x}{${b}x}$?`,k,k.indexOf(o[0]),`$\\frac{${a}}{${b}}\\cdot\\frac{\\sin ${a}x}{${a}x}$, dan yang kanan nuju 1.`];},
 ()=>{const m=acak(-5,5)||2,a=acak(1,5),c=acak(-6,6);return susun(`f(${a}) = ${nm(c)}, f′(${a}) = ${nm(m)}. Tangent line nya lewat y berapa di x = ${a+1}?`,c+m,[c,m,c-m],`Maju 1, naik ${nm(m)}. Jadi ${nm(c)} ${m<0?'−':'+'} ${abs(m)}.`);}];
}
