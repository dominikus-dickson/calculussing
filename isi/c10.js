{
// ladang arah, tiap garis pendek itu slope yang diminta persamaannya
const SM=(a,b,t)=>a+(b-a)*t;
const LA=(p,F,o={})=>{const nx=o.nx||15,ny=o.ny||10,x0=p.ix(14),x1=p.ix(p.W-14),y0=p.iy(p.H-14),y1=p.iy(14);for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){const x=x0+(x1-x0)*(i+.5)/nx,y=y0+(y1-y0)*(j+.5)/ny,m=F(x,y);if(!isFinite(m))continue;const on=o.on?.(x,y);p.m(x,y,jepit(m,-60,60),on?12:9,{c:on?KN:AB,w:on?3.5:2,al:on?1:o.al??.6});}};
const RK=(p,F,x,y,a,b,o={})=>{for(const [d,e]of[[1,b],[-1,a]]){const P=[[x,y]];let u=x,v=y;const h=.02*d;for(let i=0;i<900&&(d>0?u<e:u>e);i++){const k1=F(u,v),k2=F(u+h/2,v+h/2*k1),k3=F(u+h/2,v+h/2*k2),k4=F(u+h,v+h*k3),q=v+h/6*(k1+2*k2+2*k3+k4);if(!isFinite(q)||abs(q)>60)break;u+=h;v=q;P.push([u,v]);}const g=p.g;g.save();g.globalAlpha*=o.al??1;g.strokeStyle=o.c||KR;g.lineWidth=o.w||4;g.beginPath();P.forEach((z,i)=>i?g.lineTo(p.X(z[0]),p.Y(z[1])):g.moveTo(p.X(z[0]),p.Y(z[1])));g.stroke();g.restore();}};
const alur=(T6,w)=>({a:'Alur langkah pengerjaan',s:{i:0},d(p,s){const i=round(s.i),n=T6.length,st=.86/n;T6.forEach((t,k)=>{const on=k===i;p.kotak(t,.5,.1+k*st+.02,{sf:1,s:21,w:p.W*(w||.8),h:p.H*st*.68,g:on?KN:null,c:on?KN:KR,al:k<=i?1:.35});if(k<n-1)p.panah(.5,.1+k*st+.02+st*.34,.5,.1+(k+1)*st+.02-st*.35,{w:2,al:k<i?1:.3});});}});
bab({id:'10',n:'Chapter 10',t:'Differential equations',s:'Lu cuma dikasih tau gimana sesuatu berubah. Tugas lu nebak ceritanya dari awal sampe akhir.'},[
{id:'10-1',t:'Apa itu ODE',s:'Persamaan yang jawabannya function',
p:[
{k:'G',h:'Lautan arus. Lu tau arahnya di tiap titik, tinggal ikutin.',n:'Slope di mana mana',v:{x:[-3,3],y:[-2.4,2.4],a:'Ladang arah dengan kurva solusi',s:{y:.6,n:0},g:['y',-2.2,2.2,(x,y)=>y],gt:'Geser titik mulainya',d(p,s){const F=(x,y)=>x-y*.8;p.ax({al:.5});LA(p,F);if(s.n>.02)for(const q of[-2,-1.2,-.4,1.4,2.2])RK(p,F,0,q,-3,3,{w:2,al:.4*s.n});RK(p,F,0,s.y,-3,3,{});p.d(0,s.y,{c:KN,r:9});p.m(0,s.y,F(0,s.y),26);}},b:[
 T('Persamaan biasa, jawabannya **angka**. $x+3=5$, x = 2. Yang ini jawabannya **function**.'),
 F(r`\frac{dy}{dx}=F(x,y)`,'"Kalo lu ada di (x, y), miringnya harus segini." Tiap garis pendek itu satu petunjuk arah.'),
 T('Taruh perahu di satu titik, ikutin arusnya. Jejaknya itu **solusi**.',{y:1.2}),
 T('Mulai dari titik lain, jejaknya lain. Jadi solusinya sekeluarga, namanya **general solution**, dan selalu ada C nya.',{n:1,y:-.8}),
 D('An ordinary differential equation (ODE) is an equation of the form $F\\big(x,y,\\frac{dy}{dx},\\dots,\\frac{d^ny}{dx^n}\\big)=0$.','Kita cuma main di **first order**, yang isinya sampe $\\frac{dy}{dx}$ doang.'),
 T('Chapter 6 sebenernya udah ngerjain yang paling gampang. $\\frac{dy}{dx}=f(x)$, jawabannya $y=\\int f(x)dx$.')]},
{k:'H',h:'Kalo kanannya cuma y? Balik perannya.',n:'dy/dx = g(y)',v:{x:[-3.4,3.4],y:[-3,3],a:'Solusi dy per dx sama dengan y kuadrat',s:{c:0,w:0},g:['c',-2.5,2.5],gt:'Geser C',d(p,s){p.ax({al:.6});const w0=round(s.w),C=s.c;if(w0===1){LA(p,(x,y)=>1+y*y,{al:.45});p.f(x=>tan(x-C),C-1.54,C+1.54,{n:400});for(const q of[-1,1])p.l(C+q*PI/2,-3,C+q*PI/2,3,{d:1,c:CO,w:2});p.t('y = tan(x − C)',-3.2,2.5,{a:'start'});return;}if(w0===2){LA(p,(x,y)=>exp(y),{al:.45});p.f(x=>-log(C-x),-3.4,C-.03,{n:400});p.l(C,-3,C,3,{d:1,c:CO,w:2});p.t('x = C',C,-2.7,{dx:10,a:'start',c:CO,s:14});return;}LA(p,(x,y)=>y*y,{al:.45});p.f(x=>1/(s.c-x),-3.4,s.c-.02,{n:400});p.f(x=>1/(s.c-x),s.c+.02,3.4,{n:400});p.l(s.c,-3,s.c,3,{d:1,c:CO,w:2});p.l(-3.4,0,3.4,0,{c:BI,w:3});p.t('y = 0',-2.9,0,{dy:22,c:BI,s:14});p.t('x = C',s.c,2.6,{dx:10,a:'start',c:CO,s:14});}},b:[
 L([r`\frac{dy}{dx}=y^2\ \Rightarrow\ \frac{dx}{dy}=\frac1{y^2}`,'Rumus slope inverse dari Chapter 7. Asal $y\\ne0$.',{w:0,c:0}],[r`x=\int\frac1{y^2}\,dy=C-\frac1y`,'Sekarang x yang jadi function dari y.',{c:1}]),
 T('Ada satu yang kelewat. $y=0$ juga solusi, garis biru. Dia ilang waktu kita bagi $y^2$. Namanya **singular solution**. Di module ini yang diminta cuma general solution.',{w:0}),
 L([r`\frac{dy}{dx}=1+y^2\Rightarrow x=\tan^{-1}y+C`,'Contoh slide lagi.',{w:1,c:0}],[r`\frac{dy}{dx}=e^y\Rightarrow x=-e^{-y}+C`,'',{w:2,c:1}]),
 J('Pas ngebagi sama sesuatu yang ada y nya, sadar kalo lu **nganggep itu gak 0**. Tulis syaratnya.')]}],
rs:{n:1,y:-.8},r:['ODE, persamaan yang isinya $\\frac{dy}{dx}$. Jawabannya function.','General solution selalu punya **C**.','$\\frac{dy}{dx}=g(y)$, balik jadi $\\frac{dx}{dy}=\\frac1{g(y)}$.'],
q:[['$\\frac{dy}{dx}=2x$. General solution?',['$y=x^2+C$','$y=x^2$','$y=2+C$'],0,'Integralin, jangan lupa C.',0],
 ['Mana yang solusi $\\frac{dy}{dx}=y$?',['$y=3e^x$','$y=x^2$','$y=e^{3x}$'],0,'Turunannya dirinya sendiri.',0,'Turunin tiap pilihan, terus bandingin sama y nya.'],
 ['Kenapa $y=0$ ilang waktu nyelesain $y\'=y^2$?',['Karena kita bagi y²','Karena bukan solusi','Karena C = 0'],0,'Bagi y² nganggep y ≠ 0.',1]],
x:'Kebanyakan soal punya x **dan** y di kanan. Cara pertama, kumpulin yang y ke kiri, yang x ke kanan.'},

{id:'10-2',t:'Separable equations',s:'Pisahin, terus integralin',
p:[
{k:'T',h:'Baju warna y ke kiri, baju warna x ke kanan.',n:'Tiga langkah',v:{a:'Memisahkan variabel x dan y',s:{i:0},d(p,s){const i=s.i,t=jepit(i,0,1),u=jepit(i-1,0,1);p.kotak('dy',SM(.28,.385,t),SM(.22,.42,t),{sf:1,s:28,g:CO});p.kotak('dx',SM(.28,.88,t),SM(.46,.42,t),{sf:1,s:28,g:BI});p.l(-.74,.36,-.14,.36,{al:1-t,w:3});p.tp('=',p.W*.495,p.H*SM(.36,.45,t),{s:28});p.kotak('f(x)',SM(.66,.7,t),SM(.34,.42,t),{sf:1,s:28,g:BI});p.kotak(t<.5?'g(y)':'1/g(y)',SM(.86,.2,t),SM(.34,.42,t),{sf:1,s:t<.5?28:23,g:CO});p.tp('∫',p.W*.05,p.H*.47,{sf:1,s:50,al:u});p.tp('∫',p.W*.565,p.H*.47,{sf:1,s:50,al:u});p.tp(t<.5?'nyampur':'udah kepisah',p.W/2,p.H*.75,{s:14,c:t<.5?AB:KN});},x:[-1,1],y:[0,.55]},b:[
 D('A first order ODE $\\frac{dy}{dx}=F(x,y)$ is called separable if $F(x,y)=f(x)g(y)$.','Kanannya bisa ditulis **perkalian** x sendiri dan y sendiri.',{i:0}),
 V('1','**Pisahin.** $\\frac1{g(y)}dy=f(x)dx$. dy ikut y, dx ikut x.',{i:1}),V('2','**Integralin** dua sisi. C nya cukup satu, taruh di kanan.',{i:2}),V('3','**Rapihin.** Kalo bisa, tulis y sama dengan apa.'),
 J('$\\frac{dy}{dx}=x+y$ **bukan** separable. Penjumlahan gak bisa dipisahin kayak perkalian.'),
 T('Kok boleh misahin dy sama dx kayak pecahan? Itu chain rule yang disingkat. $\\int\\frac1{g(y)}\\frac{dy}{dx}dx=\\int\\frac1{g(y)}dy$, persis substitution rule.')]},
{k:'H',h:'Tiga contoh slide. Perhatiin kapan C nya berubah bentuk.',n:'x/y, y/x, dan 2√(xy)',v:{x:[-3,3],y:[-2.6,2.6],a:'Keluarga solusi',s:{w:0,c:1},g:['c',-3,3],gt:'Geser C',d(p,s){if(s.w>1.5){p.lihat(-.25,5,-.25,4.2);p.ax({al:.6});LA(p,(x,y)=>x>.06&&y>.06?1/(2*sqrt(x*y)):NaN,{al:.45});const h=C=>x=>{const q=1.5*(sqrt(max(0,x))+C);return x<0||q<0?NaN:q**(2/3);};for(const C of[-1,-.4,.4,1,1.6])p.f(h(C),.001,5,{w:2,al:.25,n:300});p.f(h(s.c*.5),.001,5,{n:300});p.besar('C',nm(s.c*.5,1),{x:p.W-90});return;}const w=s.w>.5;p.ax({al:.6});LA(p,w?(x,y)=>y/x:(x,y)=>x/y,{al:.45});if(w){for(const c of[-1.5,-.7,.7,1.5])p.f(x=>c*x,-3,3,{w:2,al:.25});p.f(x=>s.c*x,-3,-.03);p.f(x=>s.c*x,.03,3);p.d(0,0,{h:1,r:6});}else{const c=s.c;for(const q of[1,-1])p.f(x=>{const z=x*x+c;return z<0?NaN:q*sqrt(z);},-3,3,{n:600});}p.besar('C',nm(s.c,1),{});}},b:[
 L([r`\frac{dy}{dx}=\frac xy\Rightarrow y\,dy=x\,dx`,'',{w:0,c:1}],[r`\tfrac12y^2=\tfrac12x^2+C_1`,''],[r`y^2=x^2+C`,'Dua kali $C_1$ tetep konstanta, tulis C aja.',{c:-1}]),
 L([r`\frac{dy}{dx}=\frac yx\Rightarrow\frac1y\,dy=\frac1x\,dx`,'',{w:1,c:1}],[r`\ln|y|=\ln|x|+c`,''],[r`|y|=e^c|x|\Rightarrow y=\pm e^cx`,'Pangkatin e. $e^{a+b}=e^ae^b$.'],[r`y=Cx,\quad C\ne0`,'$\\pm e^c$ dibungkus jadi C.',{c:-1.4}]),
 L([r`2\sqrt{xy}\frac{dy}{dx}=1,\ x,y>0`,'Akar bisa dipisah, $\\sqrt x\\sqrt y$.',{w:2,c:.8}],[r`\sqrt y\,dy=\frac1{2\sqrt x}\,dx`,''],[r`\tfrac23y^{3/2}=\sqrt x+C`,'Bentuk begini udah boleh jadi jawaban akhir.']),
 J('+ C ditulis **pas integral**, bukan di baris terakhir. $e^{x+C}$ itu $Ce^x$, bukan $e^x+C$.')]}],
rv:1,rs:{w:0,c:1},r:['Separable kalo kanannya $f(x)g(y)$.','Pisahin, integralin, **+ C langsung**, baru rapihin.','$e^{x+c}$ jadi $Ce^x$.'],
q:[['Mana yang separable?',['$y\'=xe^y$','$y\'=x+y$','$y\'=x-y^2$'],0,'Perkalian x sama $e^y$.',0,'Bisa ditulis perkalian gak?'],
 ['$\\frac{dy}{dx}=2xy$. Solusinya?',['$y=Ce^{x^2}$','$y=e^{x^2}+C$','$y=Cx^2$'],0,'$\\ln|y|=x^2+c$.',1],
 ['$\\frac{dy}{dx}=\\frac1y$. Solusinya?',['$y^2=2x+C$','$y=\\ln x+C$','$y^2=x$'],0,'$y\\,dy=dx$.',1]],
x:'Kadang x dan y nya gak mau dipisah, tapi **rasionya** doang yang penting. Ada trik satu huruf buat itu.'},

{id:'10-3',t:'Homogeneous equations',s:'Yang penting cuma y/x',
p:[
{k:'T',h:'Sepanjang satu garis dari pusat, arahnya sama semua.',n:'z = y/x',v:{x:[-3,3],y:[-2.4,2.4],eq:1,a:'Ladang arah homogen dengan sinar dari pusat',s:{q:.6},g:['q',-1.3,1.3,(x,y)=>x===0?0:atan(y/x)],gt:'Geser garisnya',d(p,s){const F=(x,y)=>(x*x+y*y)/(2*x*y),k=tan(s.q);p.ax({al:.5});LA(p,F,{on:(x,y)=>abs(y-k*x)/hypot(1,k)<.17,nx:19,ny:13});p.f(x=>k*x,-3,3,{c:KN,w:2,al:.5});p.besar('y / x',nm(k),{});}},b:[
 D('A first order ODE $\\frac{dy}{dx}=F(x,y)$ is homogeneous if $F(tx,ty)=F(x,y)$ for $t\\in\\mathbb R\\setminus\\{0\\}$.','Di zoom berapa kali pun, arahnya sama. Jadi F cuma peduli **y/x**.'),
 T('Ceknya gampang. Tiap suku atas dan bawah pangkat totalnya harus **sama**. $\\frac{y^2+2xy}{x^2}$, semua pangkat 2. Oke.',{q:-.5}),
 L([r`z=\frac yx\ \Rightarrow\ y=xz`,'Namain rasionya.'],[r`\frac{dy}{dx}=z+x\frac{dz}{dx}`,'**Product rule**, karena z itu function dari x juga.'],[r`z+x\frac{dz}{dx}=F(1,z)`,'Kanannya jadi z doang.'],[r`x\frac{dz}{dx}=F(1,z)-z`,'**Separable!** Kembali ke topik kemaren.']),
 J('$\\frac{dy}{dx}$ jadi $z+x\\frac{dz}{dx}$, **bukan** $\\frac{dz}{dx}$ doang.')]},
{k:'H',h:'Dua contoh slide, langkah lengkap.',n:'Balikin ke y/x di akhir',v:{x:[-3,3.4],y:[-3,3],a:'Solusi y sama dengan x kuadrat per C minus x',s:{c:1.5,w:0},g:['c',-2.5,3],gt:'Geser C',d(p,s){p.ax({al:.6});if(s.w<.5){LA(p,(x,y)=>y/x+2*exp(-y/x),{al:.45});const C=s.c,e=exp(-C/2),h=x=>{const q=2*log(abs(x))+C;return q>0?x*log(q):NaN;};p.f(h,e+.004,3.4,{n:500});p.f(h,-3,-e-.004,{n:500});p.besar('C',nm(C,1),{});return;}LA(p,(x,y)=>(y*y+2*x*y)/(x*x),{al:.45});const f=x=>x*x/(s.c-x);p.f(f,-3,s.c-.03,{n:500});p.f(f,s.c+.03,3.4,{n:500});p.l(s.c,-3,s.c,3,{d:1,c:CO,w:2});p.besar('C',nm(s.c,1),{});}},b:[
 L([r`x\frac{dy}{dx}=y+2xe^{-y/x}`,'Bagi x dulu.',{w:0}],[r`\frac{dy}{dx}=\frac yx+2e^{-y/x}`,'Kelihatan, isinya y/x semua.'],[r`z+x\frac{dz}{dx}=z+2e^{-z}`,'z nya habis.'],[r`e^z\,dz=\frac2x\,dx`,'Pisahin.'],[r`e^z=2\ln|x|+C`,''],[r`e^{y/x}=2\ln|x|+C`,'Balikin z.']),
 L([r`x^2\frac{dy}{dx}=y^2+2xy`,'Bagi $x^2$.',{w:1}],[r`z+x\frac{dz}{dx}=z^2+2z\Rightarrow x\frac{dz}{dx}=z^2+z`,''],[r`\int\frac{dz}{z(z+1)}=\int\frac{dx}x`,'Kirinya **partial fractions** dari Chapter 8.'],[r`\ln\Big|\frac z{z+1}\Big|=\ln|x|+c`,'$\\frac1z-\\frac1{z+1}$.'],[r`\frac{z+1}z=\frac Cx,\quad C\ne0`,'Pangkatin e, terus dibalik. Konstantanya dibungkus jadi C.'],[r`1+\frac1z=\frac Cx\Rightarrow\frac1z=\frac{C-x}x`,''],[r`y=xz=\frac{x^2}{C-x},\quad C\ne0`,'Balikin $z=\\frac yx$.']),
 T('Jawaban yang masih ada z nya **belum selesai**.')]}],
r:['Homogeneous, F cuma tergantung $\\frac yx$.','$y=xz$, $\\frac{dy}{dx}=z+x\\frac{dz}{dx}$, terus separable.','Akhirnya balikin $z=\\frac yx$.'],
q:[['Mana yang homogeneous?',['$y\'=\\frac{x^2+y^2}{xy}$','$y\'=\\frac{x+1}y$','$y\'=x^2+y$'],0,'Semua suku pangkat totalnya 2.',0],
 ['y = xz. $\\frac{dy}{dx}$?',['$z+x\\frac{dz}{dx}$','$\\frac{dz}{dx}$','$x\\frac{dz}{dx}$'],0,'Product rule.',0,'Ini perkalian.'],
 ['$y\'=1+\\frac yx$. Abis diganti jadi?',['$x\\frac{dz}{dx}=1$','$\\frac{dz}{dx}=1+z$','$x\\frac{dz}{dx}=1+z$'],0,'z di kiri dan kanan habis. Jadi z = ln|x| + C.',1]],
x:'Jenis ketiga paling sering keluar, dan caranya paling cantik. Kita kali persamaannya sama sesuatu biar jadi **product rule**.'},

{id:'10-4',t:'First order linear',s:'Integrating factor',
p:[
{k:'T',h:'Cari pengali ajaib, biar kirinya jadi turunan satu barang.',n:'v(x) = e^(∫p dx)',v:alur(['y′ + p(x) y = q(x)','v = e^( ∫ p dx )','v y′ + v p y = v q','( v y )′ = v q','y = (1/v) ∫ v q dx']),b:[
 D('A first order linear ODE has the standard form $\\frac{dy}{dx}+p(x)y=q(x)$.','y nya pangkat 1, gak ada $y^2$, gak ada sin y.',{i:0}),
 T('Lihat $v\\frac{dy}{dx}+v\'y$. Itu **product rule** dari $(vy)\'$. Jadi kita pengen $v\'=vp$. Function yang turunannya dirinya kali p? $e^{\\int p\\,dx}$.',{i:1}),
 L([r`v(x)=e^{P(x)},\quad P(x)=\int p(x)\,dx`,'Namanya [[integrating factor]]. **C nya gak usah**, ambil satu aja.',{i:1}],[r`v\frac{dy}{dx}+vp\,y=vq`,'Kali semua.',{i:2}],[r`\frac d{dx}[v(x)y]=v(x)q(x)`,'Kirinya nutup jadi satu.',{i:3}],[r`y=\frac1{v(x)}\int v(x)q(x)\,dx`,'Integralin, bagi v. C nya muncul **di sini**.',{i:4}]),
 J('Harus **standard form** dulu. Depannya $\\frac{dy}{dx}$ gak boleh ada apa apa. Kalo ada, bagi.')]},
{k:'H',h:'Contoh slide, lengkap.',n:'Tiga soal, satu jebakan',v:{x:[0,3],y:[-2.6,3],a:'Solusi C x pangkat tiga minus x kuadrat',s:{c:.6},g:['c',-.6,1.6,(x,y)=>jepit((y+x*x)/(x*x*x),-.6,1.6)],gt:'Geser C',d(p,s){p.ax({x:[1,2],al:.7});LA(p,(x,y)=>x+3*y/x,{al:.45});for(const c of[-.3,0,.3,.9,1.3])p.f(x=>c*x**3-x*x,0,3,{w:2,al:.2});p.f(x=>s.c*x**3-x*x,0,3);p.besar('C',nm(s.c,1),{x:p.X(0)+14});}},b:[
 L([r`x\frac{dy}{dx}=x^2+3y,\ x>0`,''],[r`\frac{dy}{dx}-\frac3xy=x`,'Bagi x, pindahin y. Jadi **p = −3/x**, minusnya ikut.'],[r`v=e^{-3\ln x}=x^{-3}`,'$e^{-3\\ln x}=e^{\\ln x^{-3}}$.'],[r`y=\frac1{x^{-3}}\int x^{-3}\cdot x\,dx=x^3\Big(C-\frac1x\Big)`,''],[r`y=Cx^3-x^2`,'C nya **ikut dikali** $x^3$.',{c:1}]),
 L([r`\frac{dy}{dx}+(\tan x)y=\cos^2x,\ -\tfrac\pi2<x<\tfrac\pi2`,'Udah standard form. Di sini cos x positif, jadi ln nya gak butuh absolute value.'],[r`v=e^{-\ln\cos x}=\frac1{\cos x}`,''],[r`y=\cos x\int\cos x\,dx=\cos x(\sin x+C)`,''],[r`y=\tfrac12\sin2x+C\cos x`,'']),
 L([r`(e^y-2xy)\frac{dy}{dx}=y^2`,'Gak linear di y. **Tapi linear di x!** Balik.'],[r`\frac{dx}{dy}+\frac2yx=\frac{e^y}{y^2}`,'x jadi function dari y.'],[r`v=y^2,\quad x=\frac{e^y+C}{y^2}`,'']),
 J('Lupa C, atau C cuma ditaruh di belakang, $y=x^3(-\\frac1x)+C$. **Salah.** C lahir di dalem integral, jadi kena kali $\\frac1v$.')]}],
rs:{i:4},r:['Standard form, $\\frac{dy}{dx}+p(x)y=q(x)$.','$v=e^{\\int p\\,dx}$.','$y=\\frac1v\\int vq\\,dx$, C ada **di dalem**.'],
q:[['$y\'+\\frac2xy=x$, x > 0. Integrating factor?',['$x^2$','$2\\ln x$','$e^{2x}$'],0,'$e^{2\\ln x}$.',0,'Integralin 2/x, terus pangkatin e.'],
 ['$xy\'-y=x^3$. p(x) nya?',['−1/x','−1','1/x'],0,'Bagi x dulu.',1],
 ['$y\'+y=e^{-x}$. $(vy)\'$ = ?',['1','$e^{-x}$','$e^x$'],0,'v = eˣ, jadi vq = 1. y = (x + C)e⁻ˣ.',0]],
x:'Tinggal satu yang bandel, linear tapi ada $y^n$ nempel di kanan. Bernoulli nemu cara **ngejinakin** nya.'},

{id:'10-5',t:'Bernoulli dan initial value',s:'Jinakin yⁿ, terus tentuin C',
p:[
{k:'T',h:'Ganti y jadi z, dan persamaannya jadi linear.',n:'z = y¹⁻ⁿ',v:alur(['y′ + p y = q yⁿ','z = y¹⁻ⁿ','z′ + (1−n) p z = (1−n) q','kerjain kayak linear','balikin z ke y']),b:[
 D('A Bernoulli\'s differential equation has the form $\\frac{dy}{dx}+p(x)y=q(x)y^n$, where $n\\in\\mathbb R$.','n = 0 dan n = 1 udah linear. Sisanya pake trik ini.',{i:0}),
 L([r`z=y^{1-n}\Rightarrow\frac{dz}{dx}=(1-n)y^{-n}\frac{dy}{dx}`,'Chain rule.',{i:1}],[r`\times(1-n)y^{-n}:\ \frac{dz}{dx}+(1-n)p(x)z=(1-n)q(x)`,'Kali persamaannya, $y^n$ di kanan **ilang**.',{i:2}]),
 T('Jadi praktiknya cuma. **Kali p dan q sama (1 − n), ganti y sama z, selesain linear, balikin.**',{i:4}),
 L([r`x\frac{dy}{dx}+y=x^4y^3\Rightarrow\frac{dy}{dx}+\frac1xy=x^3y^3`,'Contoh slide, n = 3.',{i:0}],[r`z=y^{-2},\quad\frac{dz}{dx}-\frac2xz=-2x^3`,'1 − n = −2.',{i:2}],[r`v=x^{-2},\quad z=x^2(C-x^2)`,'',{i:3}],[r`y^{-2}=Cx^2-x^4`,'',{i:4}]),
 L([r`\frac{dy}{dx}+\frac yx=\sqrt y,\ x>0,\ y>0,\quad n=\tfrac12`,'Contoh slide kedua.'],[r`z=\sqrt y,\quad\frac{dz}{dx}+\frac1{2x}z=\frac12`,''],[r`y=\Big(\frac x3+\frac C{\sqrt x}\Big)^2`,'v = √x.'])]},
{k:'H',h:'Dikasih satu titik, C nya ketauan.',n:'Initial value problem',v:{x:[-2.4,2],y:[-1,5],a:'Keluarga C e pangkat x dan satu solusi khusus',s:{y:1,f:0},g:['y',-.8,2.6,(x,y)=>y/exp(jepit(x,-2,1.6))],gt:'Geser titiknya',d(p,s){p.ax({x:[-1,1],y:[1,2,3]});for(const c of[-.5,.4,.7,1.5,2.2,3])p.f(x=>c*exp(x),-2.4,2,{w:2,al:.28});p.f(x=>s.y*exp(x),-2.4,2,{c:KN});p.d(0,s.y,{r:9});p.t('(0, '+nm(s.y,1)+')',0,s.y,{dx:-14,dy:-10,a:'end'});}},b:[
 D('An initial value problem is an ODE together with initial conditions. The solution to an initial value problem is a particular solution.','Dari satu keluarga curve, pilih **yang lewat titik itu**.'),
 L([r`\frac{dy}{dx}=y,\quad y=1\text{ at }x=0`,'Contoh slide.'],[r`y=Ce^x`,'General dulu.'],[r`1=Ce^0\Rightarrow C=1`,'Masukin titiknya.',{y:1}],[r`y=e^x`,'Particular solution.']),
 L([r`\sin2x\frac{dy}{dx}=2y+2\cos x,\quad y(\tfrac{3\pi}4)=0`,'$\\frac\\pi2<x<\\pi$. Ini linear.'],[r`\frac{dy}{dx}-\frac1{\sin x\cos x}y=\frac1{\sin x}`,'$\\sin2x=2\\sin x\\cos x$.'],[r`-\int\frac{dx}{\sin x\cos x}=-\int\frac{\sec^2x}{\tan x}\,dx=-\ln|\tan x|`,'Bagi atas bawah sama $\\cos^2x$. Atasnya jadi turunan bawahnya.'],[r`e^{-\ln|\tan x|}=|\cot x|,\quad v=\cot x`,'Di sini cuma beda minus. Integrating factor dikali konstanta hasilnya tetep sama.'],[r`y=\tan x\int\frac{\cos x}{\sin^2x}\,dx=\tan x(C-\csc x)`,'u = sin x.'],[r`y=C\tan x-\sec x`,'$\\tan x\\csc x=\\sec x$.'],[r`0=C(-1)+\sqrt2\Rightarrow C=\sqrt2`,'tan dan sec di $\\frac{3\\pi}4$.'],[r`y=\sqrt2\tan x-\sec x`,'']),
 J('Masukin titik awalnya **secepet mungkin** setelah integral. Ngerapihin dulu pake C yang belum ketauan cuma nambah peluang salah.')]}],
rs:{i:4},r:['Bernoulli, $z=y^{1-n}$, kali p dan q sama $(1-n)$.','Initial value, cari general, masukin titik, dapet C.','Bernoulli selalu berakhir di linear. Initial value bisa dateng dari jenis ODE apa aja.'],
q:[['$y\'+y=xy^2$. z nya?',['$y^{-1}$','$y^2$','$y^{3}$'],0,'1 − 2 = −1.',0],
 ['$y\'+y=xy^2$ diganti pake $z=y^{-1}$. Persamaan z nya?',['$z\'-z=-x$','$z\'+z=x$','$z\'-z=x$'],0,'p dan q dikali −1.',0,'Kali p sama q dengan 1 − n.'],
 ['$y\'=3x^2$, $y(1)=5$. y?',['$x^3+4$','$x^3+5$','$x^3$'],0,'5 = 1 + C.',1]],
x:'Semua alat udah ada. Sekarang dipake di dunia nyata, mulai dari persamaan paling terkenal. **Makin banyak, makin cepet nambah.**'},

{id:'10-6',t:'Growth and decay',s:'Bunga majemuk dan umur fosil',
p:[
{k:'K',h:'Duit beranak, anaknya beranak lagi.',n:'dA/dt = rA',v:{x:[0,42],y:[0,85],a:'Pertumbuhan investasi dengan bunga kontinu',s:{r:5,t:30},g:['r',1,7,(x,y)=>jepit(log(max(1.05,y/10))/max(4,x)*100,1,7)],gt:'Geser bunganya',d(p,s){const f=t=>10*exp(s.r/100*t);p.ax({x:[10,20,30,40],y:[20,40,60,80],nx:'tahun'});p.f(t=>10*(1+s.r/100*t),0,42,{c:BI,w:2.5,d:1});p.f(f,0,42);p.d(s.t,f(s.t),{c:KN});p.m(s.t,f(s.t),s.r/100*f(s.t),50);p.besar('bunga '+nm(s.r,1)+'%, tahun '+nm(s.t,0),'$'+nm(f(s.t),1)+'k',{x:p.X(0)+12});p.t('bunga biasa',38,10*(1+s.r/100*38),{dy:20,a:'end',c:BI,s:13,dx:14});}},b:[
 D('Suppose that $\\frac{dy}{dt}=ky$ for a fixed constant $k$. It is the law of natural growth if $k>0$, natural decay if $k<0$. The general solution is $y=Ce^{kt}$.','Kecepatan nambahnya sebanding sama jumlahnya sekarang.'),
 L([r`\frac1y\,dy=k\,dt\Rightarrow\ln|y|=kt+c`,'Separable.'],[r`y=Ce^{kt},\quad C=y(0)`,'Masukin t = 0.']),
 T('Simpen $10000, bunga 5%, 3 tahun. Dibayar tahunan 11576.25, bulanan 11614.72, harian 11618.22.',{r:5,t:3}),
 L([r`A_0\Big(1+\frac rn\Big)^{nt}`,'Dibayar n kali setahun.'],[r`\lim_{n\to\infty}A_0\Big(1+\frac rn\Big)^{nt}=A_0e^{rt}`,"Dibayar tiap saat. Limit nya pake l'Hôpital, persis $(1+x)^{1/x}\\to e$ di Chapter 7."],[r`10000e^{0.15}\approx11618.34`,'Beda 12 sen doang dari harian.']),
 T('Yang bikin beda gede itu **waktu**. Lihat garis biru, bunga biasa tanpa bunga berbunga. Di tahun ke 30 udah ketinggalan jauh.',{t:30})]},
{k:'K',h:'Umur fosil dari sisa carbon nya.',n:'Half-life',v:{x:[0,20000],y:[0,1.12],pl:50,a:'Peluruhan karbon empat belas',s:{t:5730},g:['t',0,19000],gt:'Geser umurnya',d(p,s){const k=-log(2)/5730,f=t=>exp(k*t);p.ax({x:[[5730,'5730'],[11460,'11460'],[17190,'17190']],y:[[1,'100%'],[.5,'50%'],[.25,'25%']]});for(const [t,y]of[[5730,.5],[11460,.25],[17190,.125]]){p.l(0,y,t,y,{d:1,w:1.5,c:AB,al:.7});p.l(t,0,t,y,{d:1,w:1.5,c:AB,al:.7});}p.f(f,0,20000);p.l(s.t,0,s.t,f(s.t),{c:KN});p.d(s.t,f(s.t),{c:KN});p.besar(nm(s.t,0)+' tahun','sisa '+nm(100*f(s.t),0)+'%',{x:p.W-165});}},b:[
 F(r`m(t)=m(0)e^{kt},\quad k=-\frac{\ln2}{t_{1/2}}`,'Half-life itu waktu sampe **tinggal setengah**. Dari $e^{kt_{1/2}}=\\frac12$.',{t:5730}),
 T('Tiap 5730 tahun, setengahnya ilang. Bukan abis setelah 11460, tapi tinggal **seperempat**.',{t:11460}),
 L([r`k=-\frac{\ln2}{5730}`,'Contoh slide. Sampel yang 10% Carbon-14 nya udah meluruh, umurnya berapa?'],[r`m(t)=0.9\,m(0)`,'10% ilang, jadi sisanya **0.9**. Jebakannya di sini.'],[r`e^{kt}=0.9\Rightarrow t=\frac{\ln0.9}k\approx871\text{ years}`,'',{t:871}])]}],
r:['$\\frac{dy}{dt}=ky$, jawabannya $y=y(0)e^{kt}$.','Continuous compounding, $A(t)=A_0e^{rt}$.','Half-life, $k=-\\frac{\\ln2}{t_{1/2}}$.'],
q:[['Half-life 10 hari. Setelah 30 hari sisa?',['1/8','1/3','0'],0,'Tiga kali dibagi 2.',1],
 ['$y\'=3y$, $y(0)=2$. y(t)?',['$2e^{3t}$','$3e^{2t}$','$e^{3t}+2$'],0,'C = y(0).',0],
 ['30% udah meluruh. m(t) = ?',['0.7 m(0)','0.3 m(0)'],0,'Yang ditulis sisanya.',1]],
x:'Tapi gak ada yang tumbuh selamanya. Kalo tempatnya terbatas, ceritanya beda. Itu **logistic**.'},

{id:'10-7',t:'Logistic growth',s:'Tumbuh, terus mentok',
p:[
{k:'K',h:'Awalnya meledak, terus melambat, terus mentok.',n:'Dari mana huruf S nya',v:{x:[0,42],y:[-300,6900],a:'Kurva logistik dengan kapasitas enam ribu',s:{t:4},g:['t',0,40],gt:'Geser waktu',lt:12,l:(s,t)=>{s.t=min(40,t*4.4);},d(p,s){const M=6000,f=t=>M/(1+5*exp(-.15*t)),d=t=>.000025*(M-f(t))*f(t),ti=log(5)/.15;p.ax({x:[10,20,30],y:[[3000,'M/2'],[6000,'M']]});p.l(0,M,42,M,{d:1,c:CO});p.f(t=>1000*exp(.15*t),0,16,{c:AB,d:1,w:2.5});p.f(f,0,42);p.d(ti,3000,{h:1,c:BI,r:9});p.t('paling cepet di sini',ti,3000,{dx:14,dy:6,a:'start',c:BI,s:14});p.m(s.t,f(s.t),d(s.t),60);p.d(s.t,f(s.t),{c:KN});p.t(nm(f(s.t),0),s.t,f(s.t),{dy:s.t>14?28:-14,dx:s.t>14?0:-6,a:s.t>14?'center':'end',c:KN,s:14});}},b:[
 D('The logistic growth model is given by $\\frac{dP}{dt}=r(M-P)P$, where $M>0$ and $r>0$.','M itu **carrying capacity**, jumlah paling banyak yang muat.'),
 V('P kecil','$M-P$ hampir M. Tumbuhnya kayak eksponensial.',{t:3}),V('P = M/2','Tumbuh **paling cepet**. Ini inflection point.',{t:10.7}),V('P deket M','$M-P$ hampir 0. Tumbuhnya mati pelan pelan.',{t:32}),
 T('Kepake di mana mana. Populasi ikan di danau, orang yang kena virus, sampe **pelanggan app baru**. Di slide disebut buat nebak kapan pasar jenuh, M nya jumlah calon pelanggan.'),
 T('Kenapa puncaknya di M/2? $r(M-P)P$ itu parabola di P, dan puncaknya pas di tengah. Persis soal pagar di Chapter 5.')]},
{k:'H',h:'Diselesain pake Bernoulli.',n:'P(t) = M / (1 + Ce^(−Mrt))',v:{x:[-12,30],y:[-.5,9],a:'Keluarga solusi logistik',s:{p:1},g:['p',.3,8.4,(x,y)=>y],gt:'Geser populasi awal',d(p,s){const M=6,r0=.05,f=t=>M/(1+(M-s.p)/s.p*exp(-M*r0*t));p.ax({x:[10,20],y:[[6,'M']]});LA(p,(x,y)=>r0*(M-y)*y,{al:.4});p.l(-12,M,30,M,{d:1,c:CO});p.f(t=>{const q=f(t);return q>12||q<0?NaN:q;},-12,30,{n:500});p.d(0,s.p,{c:KN,r:9});p.t('P(0)',0,s.p,{dx:14,dy:16,a:'start',c:KN,s:14});}},b:[
 L([r`\frac{dP}{dt}-rMP=-rP^2`,'Bernoulli dengan n = 2.',{p:1}],[r`z=P^{-1}:\ \frac{dz}{dt}+rMz=r`,'Kali 1 − n = −1.'],[r`v=e^{Mrt},\quad z=\frac{1+Ce^{-Mrt}}M`,'Linear.'],[r`P(t)=\frac M{1+Ce^{-Mrt}}`,'**Logistic function.** Dibalik.']),
 T('Mulai dari **atas** M? Turun ke M. Mulai dari bawah? Naik ke M. Semuanya nuju M.',{p:8}),
 L([r`M=6000,\ r=0.000025,\ P(0)=1000`,'Contoh slide. Kapan nyampe 2000?',{p:1}],[r`Mr=0.15,\quad1000=\frac{6000}{1+C}\Rightarrow C=5`,''],[r`\frac{6000}{1+5e^{-0.15t}}=2000\Rightarrow e^{-0.15t}=0.4`,''],[r`t=-\frac{\ln0.4}{0.15}\approx6\text{ years}`,'']),
 T('Bisa juga diselesain pake separable plus partial fractions. Hasilnya sama, pilih yang lu lancar.')]}],
rv:0,rs:{t:10.7},r:['$\\frac{dP}{dt}=r(M-P)P$, M carrying capacity.','$P(t)=\\frac M{1+Ce^{-Mrt}}$.','Paling cepet tumbuh di $P=\\frac M2$.'],
q:[['M = 800. Tumbuh paling cepet waktu P =?',['400','800','200'],0,'Setengah M.',0],
 ['P(0) = 100, M = 500. C nya?',['4','5','400'],0,'100 = 500/(1 + C).',1,'Masukin t = 0.'],
 ['P(0) lebih gede dari M. P nya?',['Turun nuju M','Naik terus','Diem'],0,'M − P negatif, jadi turun.',1]],
x:'Dua cerita terakhir. Kopi yang dingin, sama ember yang bocor.'},

{id:'10-8',t:'Cooling dan tank',s:'Dua soal cerita yang wajib bisa',
p:[
{k:'K',h:'Makin beda suhunya, makin cepet dinginnya.',n:"Newton's Law of Cooling",v:{x:[0,17],y:[0,108],a:'Suhu telur mendingin menuju suhu air',s:{t:0},g:['t',0,16],gt:'Geser waktu',lt:11,l:(s,t)=>{s.t=min(16,t*2);},d(p,s){const r0=log(4)/5,f=t=>18+80*exp(-r0*t),T0=f(s.t),q=(T0-18)/80;p.ax({x:[5,10,15],y:[[18,'18°C'],[98,'98°C']],nx:'menit'});p.l(0,18,17,18,{d:1,c:BI});p.f(f,0,17);p.d(5,f(5),{r:6});p.t('38°C',5,38,{dx:12,dy:-8,a:'start',s:14});p.d(s.t,T0,{c:KN});const cx=p.W*.78,cy=p.H*.3,g=p.g;g.save();g.globalAlpha*=.4;g.fillStyle='#4C84D6';g.beginPath();g.roundRect(cx-52,cy-22,104,66,14);g.fill();g.restore();g.fillStyle=campur('#F3E9DC','#FF6A3C',q);g.beginPath();g.ellipse(cx,cy+8,21,28,0,0,7);g.fill();p.tp(nm(T0,0)+'°C',cx,cy-34,{sf:1,s:30,c:KN});}},b:[
 F(r`\frac{dT}{dt}=-r(T-T_S)`,'$T_S$ suhu sekitar. Laju dinginnya sebanding sama **selisih** suhunya.'),
 L([r`A=T-T_S\Rightarrow\frac{dA}{dt}=-rA`,'Yang meluruh itu **selisihnya**, bukan suhunya. Jadi soal kemaren lagi.'],[r`T(t)=T_S+(T_0-T_S)e^{-rt}`,'t gede, $T\\to T_S$.']),
 L([r`T(t)=18+80e^{-rt}`,'Contoh slide. Telur 98°C ditaruh di air 18°C.',{t:0}],[r`T(5)=38\Rightarrow e^{-5r}=\tfrac14\Rightarrow r=\tfrac15\ln4`,'Data kedua buat nyari r.',{t:5}],[r`18+80e^{-rt}=20\Rightarrow t=\frac{\ln40}r\approx13`,'Sampe 20°C.',{t:13.3}],[r`13-5=8\text{ minutes}`,'Soalnya nanya "how much **longer**". Baca lagi pertanyaannya.']),
 T('Polisi pake rumus ini buat nebak jam kematian dari suhu tubuh.')]},
{k:'K',h:'Ember bocor. Makin dangkal, makin pelan.',n:'Draining tank',v:{x:[0,150],y:[0,4.6],a:'Tangki air yang bocor di bawah',s:{t:0},g:['t',0,130],gt:'Geser waktu',lt:12,l:(s,t)=>{s.t=min(126,t*14);},cam:()=>[-95,150,-.4,4.7],d(p,s){const h=max(0,2-s.t/(20*PI))**2*(s.t<40*PI?1:0),x0=-84,x1=-22,g=p.g;p.r(x0,0,x1,h,{c:BI,o:.7,w:0});p.l(x0,4.3,x0,0,{w:4});p.l(x1,4.3,x1,0,{w:4});p.l(x0,0,-58,0,{w:4});p.l(-48,0,x1,0,{w:4});if(h>.02){g.strokeStyle=BI;g.lineWidth=3;g.beginPath();g.moveTo(p.X(-53),p.Y(0));g.lineTo(p.X(-53),p.Y(0)+10+16*sqrt(h/4));g.stroke();}p.t('h = '+nm(h,1),-53,h,{dy:h>.7?20:-8,s:15});p.l(0,0,150,0,{c:AB,w:1.5});p.l(0,0,0,4.5,{c:AB,w:1.5});p.f(t=>t<40*PI?(2-t/(20*PI))**2:0,0,150,{});p.d(s.t,h,{c:KN});p.t('4',0,4,{dx:10,dy:-6,c:AB,s:13,a:'start'});p.t('40π',40*PI,0,{dy:18,c:AB,s:13});}},b:[
 T('Kecepatan air keluar $v=\\sqrt{2gh}$, dari energi potensial jadi energi gerak. Jadi lajunya sebanding sama **√h**.',{t:0}),
 L([r`\frac{dV}{dt}=-0.1\sqrt h,\quad V=\pi r^2h=\pi h`,'Contoh slide. Tabung jari jari 1 m, tinggi 4 m, penuh.'],[r`\pi\frac{dh}{dt}=-0.1\sqrt h\Rightarrow\frac{dh}{dt}=-\frac1{10\pi}\sqrt h`,'**Ubah V ke h dulu**, biar cuma dua variable.'],[r`\frac{dh}{2\sqrt h}=-\frac{dt}{20\pi}\Rightarrow\sqrt h=C-\frac t{20\pi}`,'Separable.'],[r`h(0)=4\Rightarrow C=2,\quad h=\Big(2-\frac t{20\pi}\Big)^2`,'',{t:60}],[r`h=0\Rightarrow t=40\pi\approx126\text{ min}`,'Kosong.',{t:126}]),
 T('Pola semua soal cerita. **Tulis laju, sambungin variable nya, kenalin jenis ODE nya, selesain, pake data buat C, jawab pertanyaannya.**')]},
{k:'P',h:'Semua ODE di module ini, satu alur.',n:'Kenali jenisnya',v:alur(['f(x) · g(y) ?   Separable','cuma y / x ?   z = y/x','y′ + p y = q ?   Integrating factor','ada yⁿ ?   z = y¹⁻ⁿ','masih gagal ?   balik dx/dy'],.86),b:[
 V('1','**Bisa dipisah?** Separable, paling cepet.',{i:0}),V('2','**Semua pangkat totalnya sama?** Homogeneous.',{i:1}),V('3','**y nya pangkat 1?** Linear. Standard form dulu.',{i:2}),V('4','**Linear plus yⁿ di kanan?** Bernoulli.',{i:3}),V('5','**Gak masuk mana mana?** Coba anggep x function dari y.',{i:4}),
 T('Cek akhir yang gratis. **Turunin jawaban lu, masukin ke soal.** Cocok berarti bener, gak perlu kunci jawaban.')]}],
rv:0,rs:{t:5},r:['Cooling, $T=T_S+(T_0-T_S)e^{-rt}$.','Tank, ubah V ke h, terus separable.','Kenalin jenisnya, baru hitung.','Baca lagi yang ditanya.'],
q:[['Kopi 90°C di ruangan 25°C. T(t) nya?',['$25+65e^{-rt}$','$90e^{-rt}$','$25+90e^{-rt}$'],0,'Yang meluruh selisihnya, 65.',0],
 ['$y\'=\\frac{x+y}{x}$. Jenisnya?',['Homogeneous dan linear','Separable','Bernoulli'],0,'1 + y/x. Bisa z = y/x, bisa juga integrating factor.',2,'Tulis jadi 1 + y/x.'],
 ['$y\'+y=y^3$. Paling cocok?',['Bernoulli atau separable','Linear','Homogeneous'],0,'Kanannya cuma y, jadi separable juga bisa.',2]],
x:'**Lu nyampe.** 🌅 Dari slope garis lurus sampe nebak masa depan dari satu persamaan. Sekarang buka **Latihan**, spam campur semua chapter. Yang masih salah, balik ke topiknya. Itu cara paling cepet buat nguasain beneran.'}
],{'ODE':'Ordinary differential equation, persamaan yang isinya turunan. Jawabannya function.','general solution':'Semua solusi sekaligus, masih ada C.','particular solution':'Satu solusi yang lewat titik yang dikasih.','singular solution':'Solusi constant yang ilang waktu dibagi g(y).','separable':'$\\frac{dy}{dx}=f(x)g(y)$.','homogeneous':'$F(tx,ty)=F(x,y)$, cuma tergantung y/x.','integrating factor':'$v(x)=e^{\\int p(x)dx}$, pengali biar kirinya jadi $(vy)\'$.','linear ODE':'$\\frac{dy}{dx}+p(x)y=q(x)$.',"bernoulli's equation":'$\\frac{dy}{dx}+p(x)y=q(x)y^n$. Pake $z=y^{1-n}$.','initial value problem':'ODE plus satu titik yang diketahui.','half-life':'Waktu sampe jumlahnya tinggal setengah.','carrying capacity':'M, jumlah maksimum yang muat.','logistic function':'$P(t)=\\frac M{1+Ce^{-Mrt}}$.'});
const JO=['Separable','Homogeneous','Linear','Bernoulli'];
SOAL['10']=[
 ()=>{const a=acak(2,9),Q=[[`y'=xe^{y}`,0,'Perkalian x sama y.'],[`y'=x^2(1+y^{${a}})`,0,'Perkalian x sama y.'],[`y'=\\frac{x^2+y^2}{x^2}`,1,'Semua pangkat totalnya 2.'],[`y'=\\frac{y}{x}+\\cos\\frac{y}{x}`,1,'Isinya y/x semua.'],[`y'+\\frac{${a}}{x}y=x^2`,2,'Udah standard form.'],[`y'+y\\cos x=\\sin 2x`,2,'y nya pangkat 1.'],[`y'+\\frac1xy=x^2y^{${a}}`,3,'Ada pangkat y di kanan.'],[`y'-y=e^xy^{${a}}`,3,'Ada pangkat y di kanan.']],[f,j,w]=ambil(Q),o=kocok([j,...kocok([0,1,2,3].filter(q=>q!==j)).slice(0,2)]);return [`$${f}$. Jenisnya yang paling pas?`,o.map(q=>JO[q]),o.indexOf(j),w];},
 ()=>{const a=acak(2,6),s=ambil([1,-1]),o=[s>0?`$x^{${a}}$`:`$x^{-${a}}$`,`$e^{${s*a}x}$`,s>0?`$x^{-${a}}$`:`$x^{${a}}$`],k=kocok(o);return [`$y'${s>0?'+':'-'}\\frac{${a}}{x}y=x$, x > 0. Integrating factor?`,k,k.indexOf(o[0]),`$e^{${s*a}\\ln x}$.`];},
 ()=>{const k=ambil([1,2,3,4,5]);return susun(`Half-life 10 hari. Setelah ${10*k} hari, sisanya 1 per berapa?`,2**k,[2*k===2**k?2*k+2:2*k,10*k,k===1?4:2**(k-1)],`Dibagi 2 sebanyak ${k} kali.`);},
 ()=>{const n=ambil([2,3,4,5]);return susun(`Bernoulli dengan $y^{${n}}$ di kanan. z = y pangkat berapa?`,1-n,[n-1,n,-n],`1 − ${n}.`);},
 ()=>{const M=100*acak(3,12);return susun(`Logistic dengan M = ${M}. Paling cepet tumbuh waktu P =?`,M/2,[M,M/4,M/3===round(M/3)?M/3:M/5],`Setengah dari M.`);},
 ()=>{const k=acak(2,7),c=acak(2,9),o=[`$${c}e^{${k}t}$`,`$${k}e^{${c}t}$`,`$e^{${k}t}+${c}$`],q=kocok(o);return [`$y'=${k}y$, $y(0)=${c}$. y(t)?`,q,q.indexOf(o[0]),`C itu nilai awalnya.`];},
 ()=>{const a=acak(1,4),b=acak(1,9),x=ambil([1,2]);return susun(`$y'=${2*a}x$ dan $y(${x})=${b}$. C nya?`,b-a*x*x,[b,b+a*x*x,a],`y = ${a===1?'':a}x² + C, masukin x = ${x}.`);}];
}
