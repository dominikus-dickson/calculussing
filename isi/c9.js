{
const lk=(M,...q)=>{for(const m of q.flat())M.push(m);return M;};
// pandangan 3D yang bisa jadi 2D. s.o 0 berarti datar persis kayak graph di slide
const D3=(p,s,M,o)=>{const yw=s.yaw*s.o,pt=s.pit*s.o,S=min(p.W/o.w,p.H/o.h);if(o.x0!==undefined)M.push({p:[[o.x0,0,0],[o.x1,0,0]],c:AB,l:1.6,z:o.az??-.4});if(o.y0!==undefined)M.push({p:[[0,o.y0,0],[0,o.y1,0]],c:AB,l:1.6,z:o.az??-.4});return p.tiga(M,{yaw:yw,pit:pt,s:S,lt:jepit(s.o*1.4-.4,0,1),d:o.d||16,x:p.W/2-o.cx*S*cos(yw)+(o.dx||0),y:p.H/2+(o.cy||0)*S*cos(pt)+(o.dy||0)});};
const TL=(p,pr,t,q,o={})=>{const u=pr(q);p.tp(t,u[0]+(o.dx||0),u[1]+(o.dy||0),o);};
const garis=(f,a,b,c,l=4,z=.35)=>Array.from({length:36},(_,i)=>{const u=a+(b-a)*i/36,w=a+(b-a)*(i+1)/36;return {p:[[u,f(u),.002],[w,f(w),.002]],c,l,z};});
const iris=(f,a,b,n,gap,o={})=>{const h=(b-a)/n,M=[];for(let i=0;i<n;i++){const x=a+i*h,R=f(x+h/2);lk(M,putar(()=>R,x+h*gap/2,x+h*(1-gap/2),2*PI,{nx:1,na:o.na||22,c:o.c||BI,cs:o.cs||campur(BI,KR,.35)}));}return M;};
// benda dari daerah di bawah f yang diputar ke sumbu y
const putarY=(f,a,b,ang,o={})=>{const M=[],nx=o.nx||14,na=max(2,round((o.na||26)*1.5*ang/(2*PI))),g=o.g||(()=>0),P=(x,y,t)=>[x*cos(t),y,x*sin(t)],E=(b-a)*1e-3,mr=(q,u)=>{const p=jepit(u-E,a,b),w=jepit(u+E,a,b),v=(q(w)-q(p))/(w-p);return isFinite(v)?jepit(v,-40,40):0;},ar=(m,t,k)=>{const h=hypot(1,m)*k;return [-m*cos(t)/h,1/h,-m*sin(t)/h];};for(let i=0;i<nx;i++){const u=a+(b-a)*i/nx,w=a+(b-a)*(i+1)/nx,su=mr(f,u),sw=mr(f,w),gu=o.g?mr(g,u):0,gw=o.g?mr(g,w):0;for(let j=0;j<na;j++){const t=ang*j/na,q=ang*(j+1)/na,N=[ar(su,t,1),ar(sw,t,1),ar(sw,q,1),ar(su,q,1)];M.push({p:[P(u,f(u),t),P(w,f(w),t),P(w,f(w),q),P(u,f(u),q)],n:N[0],N,c:o.c||BI,al:o.al});if(o.g){const K=[ar(gu,t,-1),ar(gw,t,-1),ar(gw,q,-1),ar(gu,q,-1)];M.push({p:[P(u,g(u),t),P(w,g(w),t),P(w,g(w),q),P(u,g(u),q)],n:K[0],N:K,c:campur(BI,'#2B2146',.4),al:o.al});}}
  if(ang<2*PI-.01)for(const t of[0,ang])M.push({p:[P(u,g(u),t),P(w,g(w),t),P(w,f(w),t),P(u,f(u),t)],n:[-sin(t),0,cos(t)],c:KN,al:(o.al??1)*.9});}return M;};
const kulit=(r0,y0,y1,ang,c,al)=>{const M=[],n=max(2,round(48*ang/(2*PI)));for(let j=0;j<n;j++){const t=ang*j/n,q=ang*(j+1)/n,m=(t+q)/2,A=[cos(t),0,sin(t)],B1=[cos(q),0,sin(q)];M.push({p:[[r0*cos(t),y0,r0*sin(t)],[r0*cos(t),y1,r0*sin(t)],[r0*cos(q),y1,r0*sin(q)],[r0*cos(q),y0,r0*sin(q)]],n:[cos(m),0,sin(m)],N:[A,A,B1,B1],c,al});}return M;};
// silinder yang dibuka jadi lembaran, u 0 masih gulung, 1 rata
const buka2=(r0,h,u,c)=>{const M=[],n=30,k=max(1e-4,(1-u)/r0),P=q=>[sin(k*q)/k,(1-cos(k*q))/k-r0];for(let j=0;j<n;j++){const a=-PI*r0+2*PI*r0*j/n,b=a+2*PI*r0/n,A=P(a),B2=P(b),m=k*(a+b)/2;M.push({p:[[A[0],0,A[1]],[A[0],h,A[1]],[B2[0],h,B2[1]],[B2[0],0,B2[1]]],n:[-sin(m),0,cos(m)],c});}return M;};
const SM=(a,b,t)=>a+(b-a)*t, BOL=x=>sqrt(max(0,1-x*x)), sh=x=>2*x*x-x**3;
bab({id:'9',n:'Chapter 9',t:'Applications of integrals',s:'Satu ide dipake enam kali. Iris tipis, hitung satu irisan, jumlahin. Luas, volume, panjang, sampe luas kulit.'},[
{id:'9-1',t:'Area between curves',s:'Atas kurang bawah',
p:[
{k:'T',h:'Daerah itu tumpukan garis. Panjang garisnya, atas kurang bawah.',n:'ℓ(x)',v:{x:[-.2,4.6],y:[-.3,3.6],a:'Daerah di antara dua kurva dengan irisan vertikal',s:{x:1,n:0,kr:0},g:['x',.6,4],gt:'Geser irisannya',d(p,s){if(s.kr>.5){const f=x=>1.7+.95*sin(1.2*x),g=x=>1.7-.6*sin(1.2*x),z=PI/1.2;p.ax({x:[[.6,'a'],[z,'c'],[4.4,'b']]});p.a(f,.6,z,{g,c:KN,o:.5});p.a(g,z,4.4,{g:f,c:CO,o:.5});p.f(f,-.2,4.6);p.f(g,-.2,4.6,{c:BI});p.l(z,0,z,1.7,{d:1,w:1.5});p.d(z,1.7);p.t('f − g',1.35,1.85,{dy:5,s:16});p.t('g − f',3.65,1.6,{dy:5,s:16});p.t('f',.2,f(.2),{dy:-14,sf:1,s:22});p.t('g',.2,g(.2),{dy:26,sf:1,s:22,c:BI});return;}const f=x=>2.3+.6*sin(1.3*x),g=x=>.7+.5*sin(1.1*x+2),a=.6,b=4;p.ax({x:[[a,'a'],[s.x,'x'],[b,'b']]});p.a(f,a,b,{g,c:UN,o:.35});if(s.n>.5){const n=round(s.n),h=(b-a)/n;for(let i=0;i<n;i++){const m=a+(i+.5)*h;p.r(m-h/2,g(m),m+h/2,f(m),{c:UN,o:.35,w:n>26?0:1});}}p.f(f,-.2,4.6);p.f(g,-.2,4.6,{c:BI});p.l(s.x,g(s.x),s.x,f(s.x),{c:KN,w:6});p.t('ℓ(x) = '+nm(f(s.x)-g(s.x),1),s.x,(f(s.x)+g(s.x))/2,{dx:s.x>2.8?-12:12,dy:5,a:s.x>2.8?'end':'start',c:KN});p.t('f',4.4,f(4.4),{dy:-10,sf:1,s:22});p.t('g',4.4,g(4.4),{dy:22,sf:1,s:22,c:BI});}},b:[
 T('Potong daerahnya pake garis tegak. Tiap garis panjangnya $\\ell(x)=f(x)-g(x)$, **ujung atas kurang ujung bawah**.',{x:1.6}),
 T('Kasih lebar dikit, jadi kotak. Jumlahin, halusin. Persis cerita di Chapter 6.',{n:22,x:3}),
 F(r`A=\int_a^b\ell(x)\,dx=\int_a^b\big[f(x)-g(x)\big]dx`,'$f\\ge g$ di $[a,b]$.',{n:60}),
 T('Mau dua duanya di bawah x-axis juga gak masalah. Yang dihitung cuma **selisihnya**.',{kr:0}),
 J('Kalo dua curve nya **nyilang** di tengah, yang atas jadi bawah. Pecah di titik potongnya, c.',{kr:1})]},
{k:'H',h:'Dua contoh slide.',n:'Cari titik potong dulu',v:{x:[-.15,1.35],y:[-.12,2.3],a:'Daerah antara dua parabola',s:{w:0,x:.5},pl:40,g:['x',0,1],d(p,s){const a=1-s.w,b=s.w;p.ax({x:[1],y:[1,2]});const f=x=>x*x+1,g=x=>x,h=x=>2*x-x*x,k=x=>x*x,x=s.x;if(a>.02){p.a(f,0,1,{g,al:a});p.f(f,-.15,1.2,{al:a});p.f(g,-.15,1.3,{c:BI,al:a});p.l(x,g(x),x,f(x),{c:KN,w:6,al:a});p.t('x² + 1',.85,f(.85),{dx:-14,dy:-12,a:'end',al:a});p.t('x',1.2,1.2,{dx:14,dy:14,c:BI,al:a});}if(b>.02){p.a(h,0,1,{g:k,al:b});p.f(h,-.05,1.3,{al:b});p.f(k,-.15,1.3,{c:BI,al:b});p.l(x,k(x),x,h(x),{c:KN,w:6,al:b});p.d(0,0,{al:b,r:6});p.d(1,1,{al:b,r:6});p.t('2x − x²',.45,h(.45),{dx:-14,dy:-12,a:'end',al:b});p.t('x²',.8,.64,{dx:12,dy:18,a:'start',c:BI,al:b});}}},b:[
 L([r`y=x^2+1,\ y=x,\ 0\le x\le1`,'Batasnya udah dikasih.',{w:0}],[r`\ell(x)=(x^2+1)-x`,'Parabolanya di atas.'],[r`A=\int_0^1(x^2+1-x)\,dx=\tfrac13+1-\tfrac12=\tfrac56`,'']),
 L([r`y=x^2,\quad y=2x-x^2`,'"Region enclosed by" artinya batasnya **cari sendiri**.',{w:1}],[r`x^2=2x-x^2\Rightarrow x=0,\ 1`,'Titik potong.'],[r`\ell(x)=(2x-x^2)-x^2=2x-2x^2`,'Coba x = ½. 0.75 di atas, 0.25 di bawah.'],[r`A=\int_0^1(2x-2x^2)\,dx=1-\tfrac23=\tfrac13`,''])]},
{k:'P',h:'Kadang lebih enak dipotong mendatar.',n:'L(y), kanan kurang kiri',v:{x:[-.12,1.35],y:[-.12,1.25],a:'Irisan horizontal di antara dua kurva',s:{y:.5},pl:40,g:['y',0,1,(x,y)=>y],gt:'Geser naik turun',d(p,s){const h=x=>2*x-x*x,k=x=>x*x,y=s.y,l=1-sqrt(max(0,1-y)),q=sqrt(y);p.ax({x:[1],y:[1,[y,y>.15&&y<.87?'y':'']]});p.a(h,0,1,{g:k});p.f(h,0,1.15);p.f(k,0,1.1,{c:BI});p.l(l,y,q,y,{c:KN,w:6});p.t('L(y)',(l+q)/2,y,{dy:-10,c:KN,s:14});}},b:[
 T('Daerah yang sama, dipotong mendatar. Panjangnya **ujung kanan kurang ujung kiri**, dan semua ditulis pake y.'),
 L([r`y=x^2\Rightarrow x=\sqrt y\ \text{(kanan)}`,''],[r`y=1-(x-1)^2\Rightarrow(x-1)^2=1-y`,'Completing the square dari $2x-x^2$.'],[r`x=1-\sqrt{1-y}\ \text{(kiri)}`,'Ambil yang minus karena $x\\le1$.'],[r`A=\int_0^1\big(\sqrt y-1+\sqrt{1-y}\big)dy=\tfrac13`,'Hasilnya **sama**. Ya iyalah, luasnya sama.']),
 F(r`A=\int_c^dL(y)\,dy`,''),
 T('**Pilih yang garisnya gak ganti curve di tengah jalan.** Kalo potong tegak bikin lu harus mecah dua, coba mendatar.')]}],
rs:{n:60,x:2},r:['$A=\\int_a^b\\ell(x)dx$, atas kurang bawah.','$A=\\int_c^dL(y)dy$, kanan kurang kiri.','Titik potong dulu, terus cek siapa yang di atas.'],
q:[['Antara $y=x$ dan $y=x^2$ di [0, 1]. ℓ(x)?',['$x-x^2$','$x^2-x$','$x+x^2$'],0,'Di x = ½, x yang di atas.',1,'Coba masukin x = ½.'],
 ['Luas daerah antara $y=x$ dan $y=x^2$ di [0, 1]?',['1/6','1/3','1/2'],0,'1/2 − 1/3.',1],
 ['Potong mendatar, panjangnya?',['Kanan kurang kiri','Atas kurang bawah'],0,'Garisnya tidur.',2]],
x:'Garis ditumpuk jadi luas. Sekarang **luas ditumpuk jadi volume**. Idenya sama persis.'},

{id:'9-2',t:'Volume by slicing',s:'Roti tawar',
p:[
{k:'G',h:'Bola diiris kayak roti tawar. Tiap irisan hampir jadi tabung pendek.',n:'Irisan bola',v:{o3:1,yaw:-.75,pit:.32,a:'Bola 3D yang diiris menjadi silinder tipis',s:{n:5,g:.12,o:1},d(p,s){const n=round(s.n);D3(p,s,iris(BOL,-1,1,n,s.g,{na:n>9?16:24}),{w:3.3,h:2.5,cx:0,dx:p.W*.1});const h=2/n;let v=0;for(let i=0;i<n;i++)v+=PI*BOL(-1+(i+.5)*h)**2*h;p.besar(n+' irisan',nm(v,3),{});p.tp('aslinya 4π/3 = 4.189',18,p.H-16,{a:'start',s:12.5,c:AB});}},b:[
 T('5 irisan. Tiap irisan tabung, volumenya **luas alas kali tebal**.',{n:5,g:.12}),
 T('Dibikin 14 irisan. Tangganya makin halus, angkanya makin deket.',{n:14,g:.06}),
 L([r`\Delta V=\pi[f(x^*)]^2\Delta x`,'Satu irisan. Jari jarinya tinggi circle di situ, $\\sqrt{1-x^2}$.'],[r`V=\int_{-1}^1\pi(1-x^2)\,dx`,'Jumlahin.'],[r`=\pi\Big(x-\tfrac{x^3}3\Big)\Big|_{-1}^1=\tfrac43\pi`,'Rumus bola yang dulu lu hafal tanpa tau asalnya. Ini asalnya.',{n:16,g:0}]),
 T('Dokter ngitung volume organ dari CT scan caranya **persis** begini. Foto irisan, ukur luas tiap irisan, jumlahin.')]},
{k:'T',h:'Gak harus bulet. Yang penting tau luas tiap irisannya.',n:'V = ∫ A(x) dx',v:{o3:1,yaw:-.7,pit:.3,a:'Benda dengan irisan berbentuk persegi',s:{x:.9,o:1},d(p,s){const f=x=>.75+.32*sin(2.1*x)+.1*x,M=[],a=0,b=3.4,n=18,ks=(x0,x1,c,al,z)=>{const q=f(x0)*.62,q1=f(x1)*.62,A=[[x0,-q,-q],[x0,q,-q],[x0,q,q],[x0,-q,q]],B2=[[x1,-q1,-q1],[x1,q1,-q1],[x1,q1,q1],[x1,-q1,q1]];M.push({p:[A[1],A[2],B2[2],B2[1]],n:[0,1,0],c,al,z},{p:[A[2],A[3],B2[3],B2[2]],n:[0,0,1],c,al,z},{p:[A[0],A[1],B2[1],B2[0]],n:[0,0,-1],c,al,z},{p:[A[0],A[3],B2[3],B2[0]],n:[0,-1,0],c,al,z},{p:A,n:[-1,0,0],c,al,z},{p:B2,n:[1,0,0],c,al,z});};for(let i=0;i<n;i++){const u=a+(b-a)*i/n;if(abs(u+.09-s.x)>.12)ks(u,u+(b-a)/n,BI,u>s.x?.28:1);}ks(s.x-.07,s.x+.07,KN,1,.05);const pr=D3(p,s,M,{w:6,h:3.7,cx:1.7,x0:-.5,x1:4});TL(p,pr,'A(x)',[s.x,f(s.x)*.62+.22,0],{c:KN,sf:1,s:24,dy:-8});}},b:[
 G('x',.25,3.2,.01,'Geser irisannya'),
 D('Suppose a solid is placed along the $x$-axis on $[a,b]$. Let $A(x)$ be the area of the cross section at $x$. If $A(x)$ is continuous, the volume of the solid is $\\int_a^bA(x)\\,dx$.','Cross section itu muka irisannya. Mau kotak, segitiga, bulet, sama aja.',{x:1}),
 T('Kenapa? Nambah $\\Delta x$, volumenya nambah $A(x^*)\\Delta x$. Jadi $\\frac{dV}{dx}=A(x)$, terus **FTC**. Semua rumus di chapter ini lahir dari kalimat ini.',{x:2.6}),
 J('Potongnya harus **tegak lurus** sama sumbu yang dipake di dx.')]},
{k:'H',h:'Kenapa kerucut itu sepertiga?',n:'V = ⅓AH',v:{o3:1,yaw:-.5,pit:.42,a:'Kerucut 3D dengan irisan di jarak h dari puncak',s:{h:1,o:1},d(p,s){const H2=2.1,R=1.05,M=putar(y=>R*(H2-y)/H2,0,H2,2*PI,{sb:'y',nx:8,na:28,c:BI,al:.38});lk(M,putar(()=>R*s.h/H2,H2-s.h-.03,H2-s.h+.03,2*PI,{sb:'y',nx:1,na:28,c:KN,cs:KN}));const pr=D3(p,s,M,{w:4,h:2.9,cx:0,cy:H2/2});TL(p,pr,'A(h)',[R*s.h/H2,H2-s.h,0],{dx:16,dy:4,a:'start',c:KN,sf:1,s:24});p.tp('h = '+nm(s.h),18,30,{a:'start',s:15});p.tp('A(h)/A = '+nm((s.h/H2)**2),18,52,{a:'start',s:15,c:KN});}},b:[
 G('h',.15,2.05,.01,'Geser irisannya'),
 L([r`\frac{A(h)}A=\Big(\frac hH\Big)^2`,'Kerucut kecil di atas **sebangun** sama yang gede. Panjang dikali k, luas dikali k².',{h:1}],[r`A(h)=\frac A{H^2}h^2`,''],[r`V=\int_0^H\frac A{H^2}h^2\,dh=\frac A{H^2}\cdot\frac{H^3}3=\tfrac13AH`,'Sepertiganya dateng dari $\\int h^2$.',{h:1.9}]),
 T('Limas juga $\\frac13AH$, karena alasnya boleh bentuk apa aja. Di hitungan tadi gak pernah disebut alasnya bulet.')]}],
rs:{n:16,g:.04},r:['Volume = jumlah luas irisan, $\\int_a^bA(x)dx$.','Irisannya tegak lurus sumbu.','Kerucut dan limas, $\\frac13AH$.'],
q:[['Irisan di x berupa persegi sisi x, $0\\le x\\le3$. Volumenya?',['9','27','3'],0,'$\\int_0^3x^2dx$.',1,'Luas persegi sisi x berapa?'],
 ['Bola jari jari 1, luas irisan di x = 0?',['π','0','4π'],0,'Irisan tengah, jari jari 1.',0],
 ['Kerucut, irisan di setengah tinggi dari puncak. Luasnya berapa bagian alas?',['1/4','1/2','1/8'],0,'(1/2)².',2]],
x:'Benda yang paling sering ditanya itu yang **diputer**. Irisannya selalu bulet, jadi A(x) nya gampang.'},

{id:'9-3',t:'Disk dan washer',s:'Muter daerah ke sumbu',
p:[
{k:'G',h:'Puter daerahnya sekali keliling. Tiap garis tegak jadi piringan.',n:'Dari 2D jadi benda',v:{o3:1,yaw:-.62,pit:.34,a:'Daerah di bawah akar x diputar terhadap sumbu x',s:{a:.02,x:.62,sl:1,o:0},cepat:2.6,d(p,s){const M=putar(x=>sqrt(max(0,x)),0,1,s.a,{nx:12,na:26,c:BI,al:1-.62*s.sl});if(s.a<.1)lk(M,garis(sqrt,0,1,KR));lk(M,putar(()=>sqrt(s.x),s.x-.022,s.x+.022,s.a<.1?2*PI/26:s.a,{nx:1,na:26,c:KN,cs:KN}));const pr=D3(p,s,M,{w:SM(2,3.1,s.o),h:SM(1.75,2.8,s.o),cx:.5,cy:.42*(1-s.o),x0:-.3,x1:1.45,y0:-.2,y1:1.3});if(s.o<.4){TL(p,pr,'r = √x',[s.x,sqrt(s.x)/2,0],{dx:-14,a:'end',c:KN});TL(p,pr,'y = √x',[1,1,0],{dy:-12});}}},b:[
 T('Ini graph biasa, $y=\\sqrt x$ dari 0 sampe 1. Satu garis tegak panjangnya $\\sqrt x$.',{o:0,a:.02}),
 T('Puter ke **x-axis**. Garis itu nyapu satu [[disk]], piringan dengan jari jari $\\sqrt x$.',{o:1,a:3.6}),
 T('Muter penuh, jadi benda. Isinya tumpukan disk, dari yang kecil sampe yang gede.',{a:6.2832}),
 L([r`A(x)=\pi(\sqrt x)^2=\pi x`,'Luas satu disk.'],[r`V=\int_0^1\pi x\,dx=\frac\pi2`,'Contoh slide, selesai dua baris.']),
 F(r`V=\int_a^b\pi[f(x)]^2\,dx`,'**Disk method.** Jari jari kuadrat kali π, diintegralin.',{sl:0}),
 J('$\\pi\\int f^2$, bukan $\\pi\\big(\\int f\\big)^2$. Kuadratin dulu, baru integral.')]},
{k:'H',h:'Muter ke y-axis? Semuanya ditulis pake y.',n:'y = x³ ke y-axis',v:{o3:1,yaw:-.5,pit:.4,a:'Mangkuk dari y sama dengan x pangkat tiga',s:{a:.02,y:1.2,sl:1,o:0},cepat:2.8,d(p,s){const k=.28,f=y=>Math.cbrt(max(0,y/k)),o9={sb:'y',na:26,c:BI,al:1-.6*s.sl},tt=(A,q)=>A.filter(m=>m.N||!m.n||(q?m.n[1]!==-1:abs(m.n[1])!==1)),M=putar(f,.002,.06*k,s.a,{...o9,nx:5}).filter(m=>m.N||!m.n||m.n[1]!==1);lk(M,tt(putar(f,.06*k,.7*k,s.a,{...o9,nx:5})));lk(M,tt(putar(f,.7*k,8*k,s.a,{...o9,nx:9}),1));if(s.a<.1)lk(M,Array.from({length:26},(_,i)=>{const u=8*k*(i/26)**3,w=8*k*((i+1)/26)**3;return {p:[[f(u),u,.002],[f(w),w,.002]],c:KR,l:4,z:.35};}));lk(M,putar(()=>f(s.y),s.y-.03,s.y+.03,s.a<.1?2*PI/26:s.a,{sb:'y',nx:1,na:26,c:KN,cs:KN}));const pr=D3(p,s,M,{w:5.6,h:3.1,cx:.6*(1-s.o),cy:1.12,x0:-1,x1:2.7,y0:-.2,y1:2.7});if(s.o<.4){TL(p,pr,'∛y',[f(s.y)/2,s.y,0],{dy:-12,c:KN});TL(p,pr,'8',[0,8*k,0],{dx:-12,dy:5});TL(p,pr,'y = x³',[2,8*k,0],{dx:12,a:'start'});}}},b:[
 L([r`y=x^3,\ x=0,\ y=8`,'Diputer ke y-axis. Garisnya **mendatar**, panjangnya x.',{o:0,a:.02}],[r`x=\sqrt[3]y`,'Tulis x pake y.'],[r`A(y)=\pi(\sqrt[3]y)^2=\pi y^{2/3}`,'',{o:1,a:6.2832}],[r`V=\int_0^8\pi y^{2/3}\,dy=\tfrac{3\pi}5y^{5/3}\Big|_0^8=\tfrac{96\pi}5`,'$8^{5/3}=32$.',{sl:0}]),
 T('**Aturannya.** Disk selalu dipotong **tegak lurus** sama sumbu putarnya. Sumbu putar x, potong tegak, dx. Sumbu putar y, potong mendatar, dy.')]},
{k:'T',h:'Ada lubang di tengah? Yang gede kurang yang kecil.',n:'Washer, dan donat',v:{o3:1,yaw:-.7,pit:.5,a:'Donat dari lingkaran yang diputar',s:{a:.03,x:.35,o:0},cepat:2.8,d(p,s){const R=x=>2+BOL(x),q=x=>2-BOL(x),M=putar(R,-.999,.999,s.a,{ri:q,nx:10,na:30,c:BI,al:s.a>6.2?1:.9});if(s.a<.1)for(let i=0;i<36;i++){const t=i*PI/18,u=(i+1)*PI/18;M.push({p:[[cos(t),2+sin(t),.003],[cos(u),2+sin(u),.003]],c:KR,l:4,z:.4});}if(s.a<6.2)lk(M,putar(()=>R(s.x),s.x-.03,s.x+.03,s.a<.1?.12:s.a,{ri:()=>q(s.x),nx:1,na:30,c:KN,cs:KN,z:.2}));const pr=D3(p,s,M,{w:SM(4.6,8.2,s.o),h:SM(4.3,6.9,s.o),cx:0,cy:1.45*(1-s.o),x0:-1.8,x1:1.8,y0:-.4,y1:3.3,d:24});if(s.o<.4){TL(p,pr,'R',[s.x,R(s.x),0],{dy:-10,c:CO,sf:1,s:22});TL(p,pr,'r',[s.x,q(s.x),0],{dy:20,c:CO,sf:1,s:22});TL(p,pr,'2',[0,2,0],{dx:-10,dy:5});}}},b:[
 T('Kalo garisnya gak nempel di sumbu, hasil puterannya piringan **bolong**. Namanya annulus, metodenya **washer method**.',{o:0,a:.03}),
 F(r`A(x)=\pi(R^2-r^2)`,'R jarak ujung yang jauh ke sumbu, r jarak ujung yang deket.',{o:1,a:4.4}),
 F(r`V=\int_a^b\pi\big([f(x)]^2-[g(x)]^2\big)dx`,'Syaratnya $f(x)\\ge g(x)\\ge0$ di $[a,b]$. Daerahnya harus di **satu sisi** sumbu, gak boleh nyebrang.'),
 J('$\\pi(R^2-r^2)$, **bukan** $\\pi(R-r)^2$. Coba R = 3, r = 1. Yang bener 8π, yang salah 4π.'),
 L([r`x^2+(y-2)^2=1`,'Contoh slide, circle diputer ke x-axis. Jadi **donat**. 🍩',{o:1,a:6.2832}],[r`R=2+\sqrt{1-x^2},\quad r=2-\sqrt{1-x^2}`,''],[r`\pi(R^2-r^2)=8\pi\sqrt{1-x^2}`,'$(2+s)^2-(2-s)^2=8s$.'],[r`V=8\pi\int_{-1}^1\sqrt{1-x^2}\,dx=8\pi\cdot\tfrac\pi2=4\pi^2`,'Integralnya setengah circle, gak perlu dihitung.'])]}],
rv:0,rs:{o:1,a:6.2832,sl:.6},r:['Disk, $\\pi r^2$. Washer, $\\pi(R^2-r^2)$.','Potong **tegak lurus** sumbu putar.','Muter ke x pake dx, muter ke y pake dy.'],
q:[['$y=x$ di [0, 3] diputer ke x-axis. Volumenya?',['9π','27π','9π/2'],0,'$\\pi\\int_0^3x^2dx$. Itu kerucut.',0,'Kuadratin dulu.'],
 ['Luas annulus dengan R = 5, r = 3?',['16π','4π','2π'],0,'π(25 − 9).',2],
 ['Muter ke **y-axis** pake disk. Potongnya?',['Mendatar, dy','Tegak, dx'],0,'Tegak lurus sama sumbu putar.',1],
 ['Daerah di antara $y=x$ dan $y=x^2$ di [0, 1], diputer ke x-axis. A(x)?',['$\\pi(x^2-x^4)$','$\\pi(x-x^2)^2$','$\\pi(x^4-x^2)$'],0,'R = x, r = x².',2]],
x:'Ada benda yang susah banget kalo pake disk, karena x nya gak bisa dipisahin. Jadi kita ganti cara ngirisnya, kayak **bawang**.'},

{id:'9-4',t:'Shell method',s:'Kupas kayak bawang',
p:[
{k:'G',h:'Diputer ke y-axis, garis tegak jadi kulit tabung.',n:'Kenapa disk mentok di sini',v:{o3:1,yaw:-.55,pit:.5,a:'Daerah diputar terhadap sumbu y menjadi benda dengan kulit silinder',s:{a:.03,x:1.2,o:0,b:1},cepat:2.6,d(p,s){const M=putarY(sh,0,2,s.a,{nx:14,na:26,al:1-.68*s.b});if(s.a<.1)lk(M,garis(sh,0,2,KR));lk(M,kulit(s.x,0,sh(s.x),max(s.a,.12),KN));const pr=D3(p,s,M,{w:SM(3.4,5.4,s.o),h:SM(2.2,3.3,s.o),cx:.95*(1-s.o),cy:.55,x0:-.6,x1:2.6,y0:-.2,y1:1.6});if(s.o<.4){TL(p,pr,'y = 2x² − x³',[1.33,1.185,0],{dy:-14});TL(p,pr,'x',[s.x,0,0],{dy:20,c:KN});}}},b:[
 T('$y=2x^2-x^3$ sama x-axis, diputer ke **y-axis**. Pake disk harus potong mendatar, dan lu harus nyelesain $y=2x^2-x^3$ buat x. **Mentok.**',{o:0,a:.03}),
 T('Potong tegak aja. Diputer ke y-axis, garis itu nyapu **kulit tabung**. Tipis, bolong.',{o:1,a:4.2}),
 T('Bendanya itu tabung di dalem tabung di dalem tabung. Persis bawang. 🧅',{a:6.2832,x:1.6}),
 T('Tinggal cari luas satu kulit.',{x:1})]},
{k:'T',h:'Gunting kulitnya, bentangin. Jadi persegi panjang.',n:'2πrh',v:{o3:1,yaw:-.35,pit:.36,a:'Silinder digunting dan dibentangkan',s:{u:0,o:1},cepat:2.4,lama:1.6,d(p,s){const r0=.62,h=1.15,M=buka2(r0,h,s.u,KN);const pr=D3(p,s,M,{w:4.9,h:2.7,cx:0,cy:h/2});if(s.u<.2){TL(p,pr,'h',[r0,h/2,0],{dx:16,dy:4,sf:1,s:24});TL(p,pr,'r',[r0*.4,h,0],{dy:-10,sf:1,s:24,c:BI});}if(s.u>.8){TL(p,pr,'2πr',[0,0,-r0],{dy:28,sf:1,s:26,c:BI});TL(p,pr,'h',[PI*r0,h/2,-r0],{dx:12,a:'start',sf:1,s:26});}}},b:[
 T('Satu kulit, jari jari r, tinggi h.',{u:0}),
 T('Dibuka jadi lembaran. Lebarnya keliling circle, **2πr**. Tingginya **h**.',{u:1}),
 F(r`A(x)=2\pi rh=2\pi x\,f(x)`,'r itu jarak garis ke y-axis, yaitu x. h itu panjang garisnya.'),
 F(r`V=\int_a^b2\pi xf(x)\,dx`,'**Cylindrical shell method.** Buat daerah di $a\\ge0$.'),
 L([r`V=\int_0^22\pi x(2x^2-x^3)\,dx`,'Yang tadi mentok.'],[r`=\pi\Big(x^4-\tfrac25x^5\Big)\Big|_0^2=\pi\big(16-\tfrac{64}5\big)=\tfrac{16\pi}5`,'Gampang banget.'])]},
{k:'H',h:'Disk atau shell? Satu soal, dua cara, hasil sama.',n:'y = x dan y = x²',v:{o3:1,yaw:-.5,pit:.5,a:'Daerah di antara garis dan parabola diputar ke sumbu y',s:{m:0,o:0,a:.03,t:.55},cepat:2.8,d(p,s){const f=x=>x,g=x=>x*x,M=putarY(f,0,1,s.a,{g,nx:10,na:24,al:.34});if(s.a<.1){lk(M,garis(f,0,1,KR),garis(g,0,1,BI));}if(s.m<.5)lk(M,kulit(s.t,g(s.t),f(s.t),max(.12,s.a),KN));else{const y=s.t;lk(M,putar(()=>sqrt(y),y-.012,y+.012,max(.12,s.a),{sb:'y',ri:()=>y,nx:1,na:26,c:KN,cs:KN}));}const pr=D3(p,s,M,{w:SM(1.9,3.3,s.o),h:SM(1.6,2.2,s.o),cx:.5*(1-s.o),cy:.45,x0:-.3,x1:1.3,y0:-.15,y1:1.15});p.tp(s.m<.5?'shell':'washer',18,30,{a:'start',sf:1,s:26,c:KN});if(s.o<.4){TL(p,pr,'y = x',[.75,.75,0],{dx:-12,dy:-10,a:'end'});TL(p,pr,'y = x²',[.86,.74,0],{dx:14,dy:12,a:'start',c:BI});}}},b:[
 T('Daerah di antara $y=x$ dan $y=x^2$, diputer ke y-axis.',{o:0,a:.03,m:0}),
 L([r`\text{Shell: }r=x,\ h=x-x^2`,'Garis tegak, **sejajar** sumbu putar.',{o:1,a:5,m:0}],[r`V=\int_0^12\pi x(x-x^2)\,dx=\pi\Big(\tfrac23-\tfrac12\Big)=\tfrac\pi6`,'']),
 L([r`\text{Washer: }R=\sqrt y,\ r=y`,'Garis mendatar, **tegak lurus** sumbu putar.',{m:1}],[r`V=\int_0^1\pi(y-y^2)\,dy=\pi\Big(\tfrac12-\tfrac13\Big)=\tfrac\pi6`,'Sama.']),
 B(['','Disk / washer','Shell'],[['Garis','tegak lurus sumbu','sejajar sumbu'],['Luas','$\\pi(R^2-r^2)$','$2\\pi rh$'],['Muter ke x','dx','dy'],['Muter ke y','dy','dx']]),
 T('Lihat garis mana yang gak perlu mecah dan gak perlu nyelesain persamaan susah. Itu yang nentuin metodenya, bukan hafalan.'),
 L([r`y=\sqrt x,\ [0,1],\ \text{ke x-axis}`,'Contoh slide lagi, pake shell.'],[r`r=y,\quad h=1-y^2`,'Garisnya mendatar, dari curve $x=y^2$ sampe x = 1. r jaraknya ke x-axis.'],[r`V=\int_0^12\pi y(1-y^2)\,dy=\tfrac\pi2`,'Cocok sama disk di topik sebelumnya.'])]}],
rv:1,rs:{u:1},r:['Shell, $2\\pi rh$. r jarak ke sumbu, h panjang garis.','Garisnya **sejajar** sumbu putar.','Muter ke y-axis, $V=\\int_a^b2\\pi xf(x)dx$.'],
q:[['$y=x^2$ di [0, 1] diputer ke y-axis pake shell. A(x)?',['$2\\pi x^3$','$\\pi x^4$','$2\\pi x^2$'],0,'2π · x · x².',1,'r nya x, h nya x².'],
 ['$y=x^2$ di [0, 1] diputer ke y-axis. Volumenya?',['π/2','2π/3','π/5'],0,'$2\\pi\\cdot\\frac14$.',1],
 ['Garis **sejajar** sumbu putar. Metodenya?',['Shell','Disk'],0,'Nyapu kulit tabung.',2],
 ['Muter ke **x-axis** pake shell. Integralnya terhadap?',['dy','dx'],0,'Garisnya mendatar, sejajar x-axis.',2]],
x:'Luas dan volume beres. Sekarang yang lebih simpel tapi sering ditanya, **seberapa panjang** sebuah curve?'},

{id:'9-5',t:'Arc length',s:'Pythagoras diulang ribuan kali',
p:[
{k:'T',h:'Potong curve nya jadi garis garis kecil, ukur satu satu.',n:'√(1 + (f′)²)',v:{x:[-.1,4.4],y:[-.2,3.3],a:'Kurva didekati ruas garis dengan segitiga delta',s:{n:4,z:0},g:['n',1,40,x=>x*9.5],gt:'Geser buat nambah potongan',cam:s=>[SM(-.1,.55,s.z),SM(4.4,2.1,s.z),SM(-.2,1.35,s.z),SM(3.3,2.7,s.z)],d(p,s){const f=x=>1.1+1.2*sin(1.15*x-.8)+.22*x,a=.3,b=4.1,n=round(s.n);p.ax({x:s.z>.5?[]:[[a,'a'],[b,'b']]});p.f(f,a,b,{al:s.n<30?.5:1});let L=0,q=0;for(let i=0;i<n;i++){const u=a+(b-a)*i/n,w=a+(b-a)*(i+1)/n;L+=hypot(w-u,f(w)-f(u));p.l(u,f(u),w,f(w),{c:KN,w:4});if(n<14){p.d(u,f(u),{r:5});p.d(w,f(w),{r:5});}if(s.z>.3&&u<=1.2&&w>1.2){p.l(u,f(u),w,f(u),{c:BI,w:5});p.l(w,f(u),w,f(w),{c:CO,w:5});p.t('Δx',(u+w)/2,f(u),{dy:22,c:BI});p.t('Δy',w,(f(u)+f(w))/2,{dx:14,dy:5,a:'start',c:CO});p.t('ΔL',(u+w)/2,(f(u)+f(w))/2,{dx:-14,dy:-12,a:'end',c:KN});}}if(s.z<.5)p.besar(n+' potongan',nm(L,3),{x:p.X(0)+14});}},b:[
 T('Garis melengkung gak bisa diukur pake penggaris. Garis lurus bisa. Jadi potong.',{n:4}),T('Makin banyak potongan, makin nempel.',{n:32}),
 L([r`(\Delta L)^2=(\Delta x)^2+(\Delta y)^2`,'Satu potongan itu sisi miring. **Pythagoras.**',{n:6,z:1}],[r`\frac{\Delta L}{\Delta x}=\sqrt{1+\Big(\frac{\Delta y}{\Delta x}\Big)^2}`,'Bagi $\\Delta x$.'],[r`\frac{dL}{dx}=\sqrt{1+\Big(\frac{dy}{dx}\Big)^2}`,'$\\Delta x\\to0$. Slope nya muncul lagi.']),
 F(r`L=\int_a^b\sqrt{1+[f'(x)]^2}\,dx`,'**Arc length.**',{z:0,n:32}),
 T('Masuk akal. Kalo datar, f′ = 0, panjangnya cuma b − a. Makin curam, makin panjang.'),
 J('Yang dikuadratin **f′**, bukan f. Dan 1 nya jangan ketinggalan.')]},
{k:'H',h:'Contoh slide. Yang pertama didesain biar cantik.',n:'Tiga contoh',v:{x:[-.15,1.5],y:[-1.3,1.45],a:'Tiga kurva yang dihitung panjangnya',s:{w:0},pl:40,d(p,s){const w=round(s.w),A3=[x=>4*sqrt(2)/3*x**1.5-1,x=>BOL(x),x=>sqrt(max(0,x))];p.ax({x:[1],y:[-1,1]});p.f(A3[w],0,w===1?1:1.02,{c:KN,w:5,n:500});p.d(0,A3[w](0),{r:6});p.d(1,A3[w](1),{r:6});p.t(['13/6','2π/4','1.479'][w],.62,A3[w](.62),{dx:w===2?16:-16,dy:w===2?26:w?40:-12,a:w===2?'start':'end',sf:1,s:28,c:KN});}},b:[
 L([r`y=\tfrac{4\sqrt2}3x^{3/2}-1,\quad0\le x\le1`,'',{w:0}],[r`y'=2\sqrt2x^{1/2},\quad1+(y')^2=1+8x`,'Pangkat 3/2 bikin dalem akarnya jadi garis lurus.'],[r`L=\int_0^1\sqrt{1+8x}\,dx=\tfrac1{12}(1+8x)^{3/2}\Big|_0^1=\tfrac{13}6`,'27 − 1 = 26, bagi 12.']),
 L([r`y=\sqrt{1-x^2}`,'Keliling circle, ambil seperempatnya.',{w:1}],[r`y'=\frac{-x}{\sqrt{1-x^2}},\quad1+(y')^2=\tfrac1{1-x^2}`,''],[r`L=4\lim_{a\to1^-}\int_0^a\frac{dx}{\sqrt{1-x^2}}`,'Improper di x = 1, jadi **lim nya ditulis**.'],[r`=4\lim_{a\to1^-}\sin^{-1}a=2\pi`,'Rumus keliling yang dulu dihafal akhirnya **dibuktiin**.']),
 L([r`y=\sqrt x,\ (0,0)\to(1,1)`,'$y\'=\\frac1{2\\sqrt x}$ meledak di 0.',{w:2}],[r`x=y^2,\quad\frac{dx}{dy}=2y`,'**Tuker peran x dan y.** Sekarang aman.'],[r`L=\int_0^1\sqrt{1+4y^2}\,dy`,'Trig substitution dari Chapter 8, 2y = tan t.'],[r`=\tfrac12\sqrt5+\tfrac14\ln(\sqrt5+2)\approx1.479`,'']),
 T('Kebanyakan arc length gak bisa dihitung tangan. Soal ujian sengaja milih yang dalem akarnya **rapi**. Kalo gak rapi, cek lagi turunannya.')]}],
rs:{n:32},r:['$L=\\int_a^b\\sqrt{1+[f\'(x)]^2}dx$.','Itu cuma Pythagoras per potongan.','f′ meledak? Pake $\\int\\sqrt{1+(\\frac{dx}{dy})^2}dy$.'],
q:[['$y=3x$ dari x = 0 ke 2. Panjangnya?',['2√10','6','2√3'],0,'$\\int_0^2\\sqrt{1+9}dx$. Cek pake Pythagoras, (2, 6).',0],
 ['$y=x^2$. Yang di dalem akar?',['$1+4x^2$','$1+2x$','$1+x^4$'],0,'(2x)² = 4x².',0,'Turunin dulu, baru kuadratin.'],
 ['y constant di [1, 5]. Panjangnya?',['4','0','5'],0,'f′ = 0, jadi ∫1 dx.',0]],
x:'Gabungin dua ide terakhir. **Panjang** potongan kecil, terus **diputer**. Hasilnya luas kulit benda.'},

{id:'9-6',t:'Surface area',s:'Berapa cat yang dibutuhin',
p:[
{k:'G',h:'Garis diputer jadi pita. Kulit benda itu susunan pita.',n:'Pita demi pita',v:{o3:1,yaw:-.7,pit:.3,a:'Permukaan putar tersusun dari pita',s:{n:5,a:6.2832,o:1,x:2},cepat:3,d(p,s){const f=x=>.65+.42*sin(1.5*x-.4)+.08*x,a=0,b=3.4,n=round(s.n),h=(b-a)/n,k=min(n-1,floor(s.x/h)),M=[];for(let i=0;i<n;i++){const u=a+i*h,w=u+h,A=f(u),B2=f(w);for(let j=0;j<40;j++){const t=j*PI/20,q=(j+1)*PI/20,m=(t+q)/2,sl=(B2-A)/h,L=hypot(1,sl),Nt=[-sl/L,cos(t)/L,sin(t)/L],Nq=[-sl/L,cos(q)/L,sin(q)/L];M.push({p:[[u,A*cos(t),A*sin(t)],[w,B2*cos(t),B2*sin(t)],[w,B2*cos(q),B2*sin(q)],[u,A*cos(q),A*sin(q)]],n:Nt,N:[Nt,Nt,Nq,Nq],c:i===k?KN:i%2?BI:campur(BI,'#1B2A55',.25)});}}const pr=D3(p,s,M,{w:4.8,h:3,cx:1.7,x0:-.5,x1:4});p.tp(n+' pita',18,28,{a:'start',s:15});}},b:[
 T('Curve didekatin pake garis lurus kecil, kayak arc length. Diputer ke x-axis, tiap garis jadi **pita miring**.',{n:5}),
 T('Makin banyak, makin mulus. Tinggal cari luas satu pita.',{n:14}),
 V('Garis sejajar sumbu','Jadi tabung, luasnya $2\\pi rh$.'),V('Ujungnya nempel sumbu','Jadi kerucut, luasnya $\\pi r\\ell$.'),V('Miring','Jadi frustum, luasnya $\\pi(r_1+r_2)\\ell$. **Ini pitanya.**')]},
{k:'T',h:'Kerucut digunting, jadi potongan pizza.',n:'πrℓ dan π(r₁ + r₂)ℓ',v:{a:'Selimut kerucut dibentangkan menjadi juring',s:{u:0,f:0},x:[-1,1],y:[-1,1],lama:1.6,cepat:2.6,d(p,s){const g=p.g,l=min(p.W*.42,p.H*.62),r0=l*.42,th=2*PI*r0/l,u=s.u,cx=p.W/2,cy=p.H*.24;
  // dari kerucut 2D ke juring
  const a0=PI/2-SM(Math.asin(r0/l),th/2,u),a1=PI/2+SM(Math.asin(r0/l),th/2,u);g.save();const gd=g.createLinearGradient(cx-r0,0,cx+r0,0);gd.addColorStop(0,campur(KN,'#5A3C08',.55*(1-u)));gd.addColorStop(.38,campur(KN,'#FFFFFF',.3*(1-u)));gd.addColorStop(1,campur(KN,'#5A3C08',.6*(1-u)));g.fillStyle=gd;g.beginPath();g.moveTo(cx,cy);g.arc(cx,cy,l,a0,a1);g.closePath();g.fill();if(s.f>.02){g.globalAlpha=s.f;g.globalCompositeOperation='destination-out';g.fillStyle='#000';g.beginPath();g.moveTo(cx,cy);g.arc(cx,cy,l*.45,a0,a1);g.closePath();g.fill();}g.restore();if(u<.4){g.globalAlpha=1-u*2.5;g.fillStyle=campur(KN,'#6B4A10',.45);g.beginPath();g.ellipse(cx,cy+l*cos(Math.asin(r0/l)),r0,r0*.26,0,0,7);g.fill();g.globalAlpha=1;p.tp('r',cx+r0/2,cy+l*cos(Math.asin(r0/l))+4,{sf:1,s:22});}p.tp('ℓ',cx+cos(a0)*l*.55+16,cy+sin(a0)*l*.55-2,{sf:1,s:26});p.tp('2πr',cx,cy+l+26,{sf:1,s:26,c:BI,al:jepit(u*2-1,0,1)});}},b:[
 T('Selimut kerucut, jari jari r, garis pelukis ℓ.',{u:0}),
 T('Digunting dan dibuka, jadi juring. Panjang lengkungnya keliling alasnya, **2πr**.',{u:1}),
 L([r`\frac A{\pi\ell^2}=\frac{2\pi r}{2\pi\ell}\ \Rightarrow\ A=\pi r\ell`,'Bandingin juring sama circle penuh jari jari ℓ.']),
 L([r`A=\pi r_2\ell_2-\pi r_1\ell_1`,'Frustum, kerucut gede dikurang kerucut kecil.',{f:1}],[r`\frac{r_1}{\ell_1}=\frac{r_2}{\ell_2}\Rightarrow r_1\ell_2=r_2\ell_1`,'Sebangun.'],[r`A=\pi(r_2\ell_2-r_2\ell_1+r_1\ell_2-r_1\ell_1)`,'Dua yang di tengah saling habis, jadi nilainya gak berubah.'],[r`=\pi\big[r_2(\ell_2-\ell_1)+r_1(\ell_2-\ell_1)\big]=\pi(r_1+r_2)\ell`,'$\\ell=\\ell_2-\\ell_1$, panjang miringnya.']),
 F(r`\Delta A=\pi\big[f(x)+f(x+\Delta x)\big]\Delta L\ \to\ 2\pi f(x)\,dL`,'Pitanya makin tipis, dua jari jarinya jadi sama.'),
 F(r`\int_a^b2\pi f(x)\sqrt{1+[f'(x)]^2}\,dx`,'**Surface area**, muter ke x-axis. Keliling kali panjang potongan.')]},
{k:'H',h:'Kulit bola 4π, akhirnya kebukti.',n:'Dua contoh slide',v:{o3:1,yaw:-.6,pit:.35,a:'Bola dan mangkuk parabola',s:{w:0,o:1,x:.1},g0:1,d(p,s){const w=s.w>.5,M=[];if(!w){const n=12;for(let i=0;i<n;i++){const u=-1+2*i/n,q=-1+2*(i+1)/n,on=s.x>=u&&s.x<q;lk(M,putar(BOL,u,q,2*PI,{nx:4,na:28,c:on?KN:BI,cs:on?KN:BI}));}}else lk(M,putarY(x=>x*x,.0,1,2*PI,{nx:10,na:28,c:BI}));D3(p,s,M,{w:3.1,h:w?1.9:2.5,cx:0,cy:w?.5:0});p.tp(w?'y = x² diputer ke y-axis':'tiap pita selebar Δx, luasnya sama',14,p.H-14,{s:12.5,c:KN,a:'start'});}},b:[
 L([r`y=\sqrt{1-x^2},\quad\sqrt{1+(y')^2}=\frac1{\sqrt{1-x^2}}`,'Dari topik arc length.',{w:0,x:.1}],[r`2\pi\sqrt{1-x^2}\cdot\frac1{\sqrt{1-x^2}}=2\pi`,'Kecoret. **Constant.**',{x:.9}],[r`A=\int_{-1}^12\pi\,dx=4\pi`,'']),
 T('Artinya aneh tapi bener. Iris jeruk bulet dengan tebal yang sama, kulit tiap irisannya **sama banyak**, mau dari tengah atau dari pinggir. 🍊',{x:-.9}),
 L([r`y=x^2,\ (0,0)\to(1,1),\ \text{ke y-axis}`,'Jari jarinya sekarang **x**, jadi tulis pake y.',{w:1}],[r`x=\sqrt y,\ \tfrac{dx}{dy}=\tfrac1{2\sqrt y}`,''],[r`2\pi\sqrt y\sqrt{1+\tfrac1{4y}}=\pi\sqrt{4y+1}`,'Masukin $\\sqrt y$ ke dalem akar.'],[r`\int_0^1\pi\sqrt{4y+1}\,dy=\tfrac\pi6(5\sqrt5-1)`,'']),
 J('Jangan ketuker sama volume. Volume pake $\\pi f^2dx$, kulit pake $2\\pi f\\sqrt{1+f\'^2}dx$. Yang satu isi, yang satu cat.')]}],
rs:{n:14},r:['Muter ke x-axis, $\\int_a^b2\\pi f(x)\\sqrt{1+[f\'(x)]^2}dx$.','Artinya **keliling kali panjang potongan**.','Muter ke y-axis, jari jarinya x.'],
q:[['$y=3$ di [0, 5] diputer ke x-axis. Luas kulitnya?',['30π','45π','15π'],0,'Tabung, 2π · 3 · 5.',0],
 ['Kerucut r = 3, tinggi 4. Luas selimutnya?',['15π','12π','9π'],0,'ℓ = 5, π · 3 · 5.',1,'ℓ bukan tinggi, pake Pythagoras dulu.'],
 ['Rumus kulit buat muter ke x-axis?',['$\\int2\\pi f\\sqrt{1+f\'^2}dx$','$\\int\\pi f^2dx$','$\\int\\sqrt{1+f\'^2}dx$'],0,'Keliling kali dL.',1]],
x:'**Chapter 9 kelar.** Satu chapter lagi. Sekarang kita gak nyari luas atau slope, tapi nyari **function nya sendiri** dari cerita soal perubahannya.'}
],{'cross section':'Muka irisan benda. Luasnya A(x).','disk method':'$V=\\int_a^b\\pi[f(x)]^2dx$.','disk':'Piringan yang disapu garis waktu diputer.','washer method':'$V=\\int_a^b\\pi(R^2-r^2)dx$, buat benda yang bolong.','annulus':'Piringan bolong, luasnya $\\pi(R^2-r^2)$.','cylindrical shell method':'$V=\\int_a^b2\\pi rh\\,dx$. Kulit tabung ditumpuk.','arc length':'$L=\\int_a^b\\sqrt{1+[f\'(x)]^2}dx$.','surface area of revolution':'$\\int_a^b2\\pi f(x)\\sqrt{1+[f\'(x)]^2}dx$.','frustum':'Kerucut yang ujungnya dipotong. Kulitnya $\\pi(r_1+r_2)\\ell$.'});
const pp=v=>nm(v)==='1'?'π':nm(v)+'π';
SOAL['9']=[
 ()=>{const b=acak(1,3),k=b===3?acak(1,3):3;return susun(`$y=${k===1?'':k}x$ di [0, ${b}] diputer ke x-axis. Volumenya?`,k*k*b**3/3,[k*b*b/2,k*k*b**3,k*b**3/3],`$\\pi\\int_0^{${b}}${k*k===1?'':k*k}x^2dx$.`,pp);},
 ()=>{const R=acak(3,8),r0=acak(1,R-1);return susun(`Washer dengan R = ${R}, r = ${r0}. Luasnya?`,R*R-r0*r0,[(R-r0)**2,R*R,2*(R-r0)],`π(${R*R} − ${r0*r0}).`,pp);},
 ()=>{const r0=acak(1,6),h=acak(1,8);return susun(`Kulit tabung r = ${r0}, h = ${h}. Luasnya?`,2*r0*h,[r0*r0*h,r0*h,2*r0*r0],`2πrh.`,pp);},
 ()=>{const a=ambil([0,1]),b=ambil([0,1]);return [`Diputer ke ${a?'y':'x'}-axis, garisnya ${b?'tegak':'mendatar'}. Pake?`,['Disk / washer','Shell'],(a===1)===(b===1)?1:0,(a===1)===(b===1)?'Garisnya sejajar sumbu putar.':'Garisnya tegak lurus sumbu putar.'];},
 ()=>{const [f,o]=ambil([['x^2',['1+4x^2','1+2x','1+x^4']],['x^3',['1+9x^4','1+3x^2','1+x^6']],['\\ln x',['1+\\frac{1}{x^2}','1+\\frac1x','1+(\\ln x)^2']],['\\sin x',['1+\\cos^2x','1+\\sin^2x','1+\\cos x']],['e^x',['1+e^{2x}','1+e^x','1+e^{x^2}']]]),k=kocok(o);return [`Arc length $y=${f}$. Di dalem akar isinya?`,k.map(q=>`$${q}$`),k.indexOf(o[0]),`1 tambah kuadrat turunannya.`];},
 ()=>{const [r0,h,l]=ambil([[3,4,5],[4,3,5],[5,12,13],[6,8,10],[8,6,10]]);return susun(`Kerucut r = ${r0}, tinggi ${h}. Luas selimutnya?`,r0*l,[r0*h,r0*r0*h/3,2*r0*l],`ℓ = ${l}, terus πrℓ.`,pp);},
 ()=>{const n=acak(1,4);return susun(`Luas antara $y=x^{${n}}$ dan $y=x^{${n+1}}$ di [0, 1]?`,1/((n+1)*(n+2)),[1/(n+1),1/(n+2),1/((n+1)*(n+2)*2)],`1/${n+1} − 1/${n+2}.`,v=>`1/${round(1/v)}`);}];
}
