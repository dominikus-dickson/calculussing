{
const F1=x=>1.05*sin(.8*x),D1=x=>.84*cos(.8*x),TG=[0,PI/1.6,3.5];
// bukit 3D ringan, digambar pake kanvas biasa
const bukit3=(p,s)=>{const M=[],A=-3,B=5.4,n=34,w=1.7,up=campur(p.sky.h[0],'#9AA0E0',.22),mk=p.sky.h[1],jl='#1B1A1E';for(let i=0;i<n;i++){const a=A+(B-A)*i/n,b=A+(B-A)*(i+1)/n,fa=F1(a),fb=F1(b),m=D1((a+b)/2),h=hypot(1,m),N=[-m/h,1/h,0];
   M.push({p:[[a,fa,-w],[b,fb,-w],[b,fb,-.6],[a,fa,-.6]],n:N,c:up},{p:[[a,fa,.6],[b,fb,.6],[b,fb,w],[a,fa,w]],n:N,c:up},{p:[[a,fa,-.6],[b,fb,-.6],[b,fb,.6],[a,fa,.6]],c:jl,z:.02},{p:[[a,-9,w],[b,-9,w],[b,fb,w],[a,fa,w]],c:mk,z:.3});
   for(const z of[-.6,.6])M.push({p:[[a,fa+.02,z],[b,fb+.02,z]],c:KR,l:1.6,z:.3});if(i%2)M.push({p:[[a,fa+.02,0],[b,fb+.02,0]],c:KR,l:1.4,al:.7,z:.3});}
  TG.forEach((x,i)=>{const m=D1(x),h=hypot(1,m);M.push({p:[[x-.95/h,F1(x)-.95*m/h+.05,.8],[x+.95/h,F1(x)+.95*m/h+.05,.8]],c:KN,l:4.5,al:s['a'+i],z:1.5});});
  for(const [x,z,k]of[[-2.2,-1.25,1],[-1.2,-1.35,.8],[.9,-1.2,.9],[2.7,-1.35,1],[4.4,-1.2,.8]]){const y=F1(x);for(const [r,b,t]of[[.32,.1,.75],[.22,.5,1.1]])M.push({p:[[x-r*k,y+b*k,z],[x+r*k,y+b*k,z],[x,y+t*k,z]],c:campur(p.sky.h[0],'#101013',.25),z:.1});}
  const cx=s.X,cy=F1(cx)+.02,t=atan(D1(cx)),ct=cos(t),st=sin(t),at=(u,v,z)=>[cx+u*ct-v*st,cy+u*st+v*ct,z],bx=(x0,x1,y0,y1,z,c)=>{const P=(a,b,q)=>at(a,b,q);M.push({p:[P(x0,y0,z),P(x1,y0,z),P(x1,y1,z),P(x0,y1,z)],n:[0,0,1],c,z:.9},{p:[P(x0,y1,-z),P(x1,y1,-z),P(x1,y1,z),P(x0,y1,z)],n:[-st,ct,0],c,z:.9},{p:[P(x1,y0,-z),P(x1,y0,z),P(x1,y1,z),P(x1,y1,-z)],n:[ct,st,0],c,z:.85},{p:[P(x0,y0,-z),P(x0,y0,z),P(x0,y1,z),P(x0,y1,-z)],n:[-ct,-st,0],c,z:.85});};
  M.push({p:[at(.46,.2,.12),at(2.1,.62,.3),at(2.1,-.12,.3)],c:KN,al:.42,z:1.2});bx(-.46,.46,.1,.32,.24,KR);bx(-.26,.2,.32,.52,.2,'#9FB2E6');for(const u of[-.27,.27])M.push({p:Array.from({length:10},(_,i)=>at(u+.12*cos(i*PI/5),.12+.12*sin(i*PI/5),.27)),c:'#0B0B12',z:1});
  const u=min(p.W/7.6,p.H/3.6),pr=p.tiga(M,{yaw:s.yaw,pit:s.pit,s:u,d:14,x:p.W/2-1.1*u*cos(s.yaw),y:p.H*.52});
  TG.forEach((x,i)=>{const q=pr([x+(i===2?.35:i?0:.45),F1(x)-.55,.9]);p.tp(['0.84','0','−0.79'][i],q[0],q[1],{sf:1,s:25,c:KN,al:s['a'+i]});});};
const bol=x=>x+1, lub=(p,o={})=>{p.f(bol,-.8,3.2);p.d(1,2,{h:1,r:o.r||8});};
const kuad=x=>x*x;
bab({id:'1',n:'Chapter 1',t:'Intuitive limits',s:'Cara ngomong "makin deket ke" tanpa pernah nyentuh. Semua kalkulus berdiri di atas ini.'},[
{id:'1-1',t:'Tangent line',s:'Semiring apa jalannya di satu point',
p:[
{k:'H',h:'Slope itu naik dibagi maju.',n:'Garis lurus dulu',v:{x:[-1,6],y:[-1,8],a:'Garis lurus dengan segitiga naik dan maju',s:{a:1,b:4,m:1,l:0},g:['b',1.6,5.6],d(p,s){const f=x=>s.m*(x-1)+2;p.ax({x:[1,2,3,4,5],y:[2,4,6]});if(s.l>.5){p.l(3,-1,3,8,{w:4});p.l(3,2,3,5,{c:CO,w:6});p.d(3,2,{r:8});p.d(3,5,{r:8});p.t('naik 3',3,3.5,{dx:12,a:'start',c:CO});p.t('maju 0',3,2,{dx:12,dy:18,a:'start',c:BI});p.besar('slope','3 / 0',{c:CO});return;}const mp=p.X(s.b)>p.W-82;p.f(f,-1,6);p.l(s.a,f(s.a),s.b,f(s.a),{c:BI,w:5});p.l(s.b,f(s.a),s.b,f(s.b),{c:CO,w:5});p.d(s.a,f(s.a),{r:8});p.d(s.b,f(s.b),{r:8});p.t('maju '+nm(s.b-s.a,1),(s.a+s.b)/2,f(s.a),{dy:s.m>=0?20:-10,c:BI});p.t('naik '+nm(s.m*(s.b-s.a),1),s.b,(f(s.a)+f(s.b))/2,{dx:mp?-10:10,a:mp?'end':'start',dy:abs(s.m)<.12?-22:5,c:CO});p.besar('slope',nm(s.m,2));}},b:[
 D('Let $A(x_0,y_0)$ and $B(x_1,y_1)$ be distinct points in $\\mathbb R^2$ $(x_0\\ne x_1)$. $m=\\frac{y_1-y_0}{x_1-x_0}$ is called the slope (or gradient) of $\\ell$.','Ambil dua point di garis. **Naiknya** dibagi **majunya**.',{m:1}),
 L([r`A(1,2),\ B(4,5)`,'Naik 5 − 2 = 3, maju 4 − 1 = 3.',{a:1,b:4,m:1}],[r`m=\frac{5-2}{4-1}=1`,'Tiap maju 1, naik 1.']),
 T('Tarik point nya, besarin segitiganya. Hasilnya **tetep**. Garis lurus itu miringnya sama di semua tempat, jadi satu angka cukup buat satu garis.',{b:5.4}),
 V('Positif','Nanjak kalo lu jalan ke kanan.',{m:1.2,b:4}),V('0','Datar, naiknya 0.',{m:0}),V('Negatif','Turun. Makin **jauh dari 0**, makin curam. Slope −5 lebih curam dari 0.1.',{m:-.8}),
 J('Garis yang **tegak** (vertical) **gak punya slope**. Majunya 0, dan gak bisa dibagi 0.',{l:1})]},
{k:'G',h:'Tangent line itu arah lampu depan lu.',n:'Jalan melengkung, slope nya beda beda',v:{langit:1,o3:1,yaw:-.16,pit:.34,a:'Mobil di jalan berbukit malam hari dengan tiga tangent line',s:{X:-2.2,a0:0,a1:0,a2:0},cepat:2.6,lama:1.4,d(p,s){p.bintang();p.bulan(.86,40,15);bukit3(p,s);}},b:[
 T('Sekarang jalannya melengkung. Slope nya beda beda di tiap tempat, jadi pertanyaannya harus **slope di point mana**.',{X:-1.6}),
 V('0.84','Pas nanjak, lampunya nengok ke atas.',{X:0,a0:1}),V('0','Di puncak, lampunya rata.',{X:TG[1],a1:1}),V('−0.79','Pas turun, lampunya nunduk.',{X:3.5,a2:1}),
 T('Garis yang **searah sama curve nya persis di satu point** itu namanya [[tangent line]]. Slope tangent line di point itu yang kita kejar.')]},
{k:'H',h:'Satu point gak cukup buat ngitung slope. Jadi pinjem satu point lagi.',n:'Slope PQ makin deket ke 2',v:{x:[-.35,2.6],y:[-.5,5],a:'Kurva x kuadrat, titik P dan Q',s:{q:2.1,m:0},g:['q',1.01,2.15],d(p,s){const Q=s.q,m=Q+1,d=Q-1,on=jepit(d/.006,0,1);p.ax({x:[1,2],y:[1,4]});p.l(1,1,Q,1,{c:BI,w:5,al:on});p.l(Q,1,Q,Q*Q,{c:CO,w:5,al:on});p.f(kuad,-.35,2.24);p.m(1,1,2,150,{al:.35+.65*s.m});p.l(.7,1+m*-.3,min(2.4,Q+.25),1+m*(min(2.4,Q+.25)-1),{d:1,al:on*.9});if(d>.34){p.t('maju '+nm(d),(1+Q)/2,1,{dy:20,c:BI});p.t('naik '+nm(Q*Q-1),Q,(1+Q*Q)/2,{dx:10,dy:5,a:'start',c:CO});}p.d(Q,Q*Q,{c:BI,r:10});p.d(1,1,{r:d<.03?5:8});p.t('P',1,1,{dx:d<.34?8:-17,dy:d<.34?28:-7});p.t('Q',Q,Q*Q,{dx:-19,dy:d<.34?-14:-5,c:BI});p.besar('slope PQ',on<.5?'0/0':nm(m,3),{c:on<.5?KR:KN,x:p.X(0)+16});}},b:[
 T('Curve nya $y=x^2$, point nya $P(1,1)$. Rumus slope minta **dua** point, kita cuma punya satu. Kalo P dipake dua kali, hasilnya $\\frac{1-1}{1-1}=\\frac00$, dan itu gak ada artinya.',{q:1}),
 T('Akalnya, pinjem point lain di curve yang sama, sebut $Q(x,x^2)$. Sekarang rumusnya jalan lagi.',{q:2}),
 F(r`m_{PQ}=\frac{x^2-1}{x-1}`,'Naiknya $x^2-1$, majunya $x-1$. Garis putus putus itu line PQ.'),
 B(['x di Q','naik','maju','slope PQ'],[['2','3','1','^^3^^'],['1.5','1.25','0.5','^^2.5^^'],['1.1','0.21','0.1','^^2.1^^'],['1.01','0.0201','0.01','^^2.01^^'],['1','0','0','0/0']],[{q:2},{q:1.5},{q:1.1},{q:1.01},{q:1}]),
 D('Let $Q$ approach $P$. The resulting line is the tangent line of $y=x^2$ at $P(1,1)$.','Q **mendekat**, gak pernah sampe. Kalo sampe, balik ke 0/0. Angkanya nuju **2**, dan itu slope tangent line di P.',{q:1.05,m:1})]},
{k:'P',h:'Tangent line boleh motong curve di tempat lain.',n:'Salah kaprah soal nyentuh satu titik',v:{x:[-2.4,2.6],y:[-1.5,1.7],a:'Tangent line yang memotong kurva di titik lain',s:{a:0,b:0},d(p,s){const f=x=>x**3/3-x,q=-.7,m=q*q-1,L=x=>f(q)+m*(x-q);p.f(f);p.l(-2.2,L(-2.2),2.4,L(2.4),{c:KN,w:4,al:.4+.6*s.a});p.d(q,f(q),{r:8});p.t('P',q,f(q),{dy:-16});p.t('searah',q,f(q),{dy:32,c:KN,al:s.a});p.g.globalAlpha=1;p.bulat(p.X(1.4)/p.W,p.Y(f(1.4))/p.H,16,{c:KR,al:s.b});p.t('motong, boleh',1.4,f(1.4),{dx:-8,dy:40,al:s.b});}},b:[
 V('Di P','Garisnya searah sama curve nya. **Cuma ini syaratnya.**',{a:1}),
 V('Di sana','Garis yang sama motong curve nya lagi. Gak masalah.',{b:1}),
 J('Kalimat "tangent line itu garis yang nyentuh di satu titik" **gak bisa** jadi definisi. Kebetulan jalan buat circle. Tapi garis tegak x = 1 juga cuma kena $y=x^2$ di satu titik, padahal itu bukan tangent line.',{a:1,b:1})]},
{k:'K',h:'Kecepatan pas di satu detik itu persis masalah yang sama.',n:'Bola jatuh dari tower, contoh slide',v:{x:[0,8],y:[0,330],a:'Grafik jarak bola jatuh terhadap waktu',s:{h:2.6,m:0},g:['h',.05,2.8,x=>x-5],d(p,s){const f=t=>4.9*t*t,h=s.h,v=4.9*(h+10);p.ax({x:[5],y:[100,200,300],nx:'detik'});p.f(f,0,8);p.l(5,f(5),5+h,f(5),{c:BI,w:4});p.l(5+h,f(5),5+h,f(5+h),{c:CO,w:4});p.l(4,f(5)-v,5+h+.3,f(5)+v*(h+.3),{d:1});p.m(5,f(5),49,130,{al:s.m});p.d(5,f(5),{r:8});p.d(5+h,f(5+h),{c:BI});p.besar('rata rata dari detik 5',nm(v,1)+' m/s',{x:54});}},b:[
 T('Bola dijatuhin dari tower. Jarak jatuhnya $s(t)=\\frac12gt^2$, dengan g sekitar 9.8. **Berapa kecepatannya pas di detik ke 5?**',{h:2.6}),
 L([r`V_{[5,5+h]}=\frac{s(5+h)-s(5)}{(5+h)-5}`,'Kecepatan rata rata dari detik 5 selama h detik. Jarak dibagi waktu.',{h:2.6}],[r`=\frac{\frac12g(5+h)^2-\frac12g(5)^2}{h}`,''],[r`=\frac{\frac12g(10h+h^2)}{h}=\frac12g(h+10)`,'$25+10h+h^2-25=10h+h^2$, terus h nya kecoret.',{h:1}],[r`h\to0\ \Rightarrow\ \tfrac12g(10)=5g`,'Selang waktunya dibikin makin pendek. Kira kira 49 m/s.',{h:.06,m:1}]),
 T('Ini yang namanya [[instantaneous velocity]]. Speedometer mobil lu nampilin angka ini.',{m:1})]}],
rv:1,r:['Slope = naik dibagi maju.','**Tangent line** itu garis yang searah sama curve nya di satu point.','Pinjem Q, terus deketin ke P. Slope PQ nuju slope tangent line.'],
q:[['Kenapa Q gak langsung ditaruh di P?',['Naik dan majunya jadi 0, hasilnya 0/0','Slope nya jadi kegedean','Garisnya jadi melengkung'],0,'Tinggal satu point, rumus slope nya mati.',2,'Hitung naik dan maju kalo Q = P.'],
 ['Di $y=x^2$, slope PQ dengan P (1, 1) dan Q (3, 9)?',['4','8','3'],0,'Naik 8, maju 2.',2,'Naiknya 9 − 1.'],
 ['Tangent line boleh motong curve di point lain?',['Boleh','Gak boleh'],0,'Syaratnya cuma searah di point singgungnya.',3],
 ['Mana yang paling curam?',['slope −4','slope 3','slope 0.5'],0,'Yang diliat jaraknya dari 0.',0,'Curam gak peduli naik atau turun.']],
x:'Kata **nuju** tadi masih bahasa ngobrol. Topik berikutnya ngasi dia cara nulis yang resmi, **limit**.'},

{id:'1-2',t:'Limit of a function',s:'Tinggi yang dituju, bukan yang ada',
p:[
{k:'G',h:'Jalannya bolong di satu titik, tapi arahnya jelas.',n:'Dua mobil nuju lubang yang sama',v:{x:[-.8,3.2],y:[-.3,4.2],a:'Garis bolong di x sama dengan 1, dua titik mendekat',s:{d:1.2,t:0},g:['d',.01,1.6,x=>abs(x-1)],d(p,s){p.ax({x:[1,2,3],y:[1,2,3]});p.l(0,2,1,2,{c:KN,d:1,w:2.5,al:s.t});p.f(bol,-.8,.96);p.f(bol,1.04,3.2);p.d(1,2,{h:1,r:9});for(const [q,c]of[[-1,BI],[1,CO]]){const x=1+q*s.d;p.d(x,x+1,{c,r:9});p.l(x,0,x,x+1,{c,w:1.5,d:1});p.t(nm(x+1,3),x,x+1,{dx:q*30,dy:q>0?20:-8,c});}}},b:[
 F(r`f(x)=\frac{x^2-1}{x-1}`,'Mesin ini nerima hampir semua angka. Di x = 1, atasnya 0, bawahnya 0. Lagi lagi 0/0. Jadi di x = 1 jalannya **bolong**.',{d:1.2}),
 T('Tapi tetangganya sehat. Masukin 0.9, atasnya 0.81 − 1 = −0.19, bawahnya −0.1, hasilnya **1.9**. Masukin 1.1, hasilnya **2.1**.',{d:.35}),
 B(['x','0.9','0.99','0.999','1.001','1.01','1.1'],[['f(x)','1.9','1.99','1.999','2.001','2.01','2.1']]),
 T('Dari kiri maupun kanan, tingginya nuju **2**. Pertanyaannya bukan *tinggi di x = 1 berapa*, karena di situ gak ada jalan. Pertanyaannya, **jalannya ngarah ke tinggi berapa**.',{d:.03,t:1})]},
{k:'T',h:'Definisi limit, dibaca per potong.',n:'Sufficiently close, but not equal',v:{x:[-.8,3.2],y:[-.3,4.2],a:'Bagian bagian notasi limit pada grafik',s:{i:0,d:.8},d(p,s){const i=round(s.i);p.ax({x:[[1,'a']],y:[[2,'L']]});p.f(bol,-.8,.96,{c:i===1?CO:KR});p.f(bol,1.04,3.2,{c:i===1?CO:KR});if(i===0)for(const q of[-1,1])p.l(1+q*1.3,.18,1+q*.12,.18,{c:BI,w:4,ar:1});p.l(0,2,1,2,{c:KN,d:1,w:3,al:i===2?1:.35});p.d(1,2,{h:1,r:9});if(i===3)p.d(1,3.2,{c:CO,r:9});}},b:[
 D('If by taking $x$ to be sufficiently close (but not equal) to $a$, the value of $f(x)$ is arbitrarily close to the number $L$, then the limit of $f(x)$, as $x$ approaches $a$, equals $L$. Denoted by $\\lim\\limits_{x\\to a}f(x)=L$.','',{i:0}),
 V('$x\\to a$','x mendekat ke a, **tapi gak pernah sama dengan a**. Ini potongan paling penting.',{i:0}),
 V('$f(x)$','Tinggi jalannya di sepanjang perjalanan itu.',{i:1}),
 V('$=L$','Tinggi yang **dituju**.',{i:2}),
 T('Contoh tadi ditulis $\\lim\\limits_{x\\to1}\\frac{x^2-1}{x-1}=2$.',{i:2})]},
{k:'P',h:'Limit gak peduli apa yang terjadi tepat di a.',n:'Ditambal salah tinggi pun tetep sama',v:{x:[-.8,3.2],y:[-.3,4.2],a:'Titik tambalan naik turun, limit tetap dua',s:{y:3.4,ad:1,g:1},g:['y',0,4,(x,y)=>y],gt:'Tarik titiknya',d(p,s){p.ax({x:[1],y:[2]});p.l(0,2,1,2,{c:KN,d:1,w:3});p.f(bol,-.8,.96);p.f(bol,1.04,3.2);p.d(1,2,{h:1,r:9});p.d(1,s.y,{c:CO,r:10,al:s.ad});p.besar('limit',2+'',{x:p.X(0)+16});p.tp(s.ad>.5?'f(1) = '+nm(s.y,1):'f(1) gak ada',p.W-18,p.H*.62,{a:'end',c:CO,s:17});}},b:[
 D('The value of $\\lim\\limits_{x\\to a}f(x)$ only depends on the values of $f(x)$ for $x$ near $a$; does not depend on the value of $f(x)$ for $x$ at $a$.','',{ad:0}),
 T('Tambal lubangnya di tinggi mana aja. Tarik titiknya naik turun. Limit nya **tetep 2**, karena dia cuma lihat sekitarnya.',{ad:1,y:3.4}),
 T('Jadi ada tiga hal yang **beda** dan gak boleh dicampur. $f(a)$ ada atau enggak, $\\lim\\limits_{x\\to a}f(x)$ ada atau enggak, dan dua duanya sama atau enggak.',{y:.8}),
 J('Kalimat "$\\lim\\limits_{x\\to a}f(x)=f(a)$" **gak selalu bener**. Yang selalu bener cuma buat function yang continuous, dan itu baru dibahas di Chapter 3.',{y:3.4})]}],
r:['$\\lim\\limits_{x\\to a}f(x)=L$, tinggi yang **dituju** pas x makin deket ke a.','x **gak pernah** sama dengan a.','Nilai $f(a)$ gak ngaruh ke limit nya.'],
q:[['$f(1)=5$, tapi di sekitar x = 1 tingginya nuju 2. $\\lim\\limits_{x\\to1}f(x)$?',['2','5','Gak ada'],0,'Limit cuma lihat sekitarnya.',2,'Limit peduli sama titiknya atau tetangganya?'],
 ['Kalo $f(3)$ gak ada, $\\lim\\limits_{x\\to3}f(x)$?',['Bisa aja ada','Pasti gak ada','Pasti 0'],0,'Contohnya jalan bolong tadi.',0],
 ['$x\\to a$ artinya x?',['Deket ke a, gak pernah sama','Sama dengan a','Lebih gede dari a'],0,'Sufficiently close, but not equal.',1]],
x:'Bikin tabel tiap kali itu capek. Berikutnya ada **limit laws**, biar limit bisa langsung dihitung.'},

{id:'1-3',t:'Limit laws',s:'Kapan boleh langsung dimasukin',
p:[
{k:'T',h:'Limit bisa dipecah pecah, asal tiap potongannya ada.',n:'Tambah, kali, bagi, pangkat, akar',v:{x:[-.5,3.5],y:[-.5,6],a:'Dua fungsi dan jumlahnya menuju titik yang sama',s:{d:1.4,t:0},d(p,s){const f=x=>.4*x+1,g=x=>.3*x*x+1.5,a=2;p.ax({x:[[a,'a']]});p.f(f,-.5,3.5,{c:BI,w:3});p.f(g,-.5,3.5,{c:CO,w:3});p.f(x=>f(x)+g(x),-.5,3.5,{c:KN,al:s.t});for(const x of[a-s.d,a+s.d]){p.d(x,f(x),{c:BI,r:6});p.d(x,g(x),{c:CO,r:6});p.d(x,f(x)+g(x),{c:KN,r:7,al:s.t});}p.t('L',a,f(a),{dy:20,c:BI});p.t('M',a,g(a),{dy:-10,dx:-12,c:CO});p.t('L + M',a,f(a)+g(a),{dy:-14,dx:-26,c:KN,al:s.t});}},b:[
 T('Syarat buat **semua** rumus di bawah. $\\lim\\limits_{x\\to a}f(x)=L$ dan $\\lim\\limits_{x\\to a}g(x)=M$, **dua duanya harus ada** dulu.',{d:.1}),
 F(r`\lim_{x\to a}c=c,\qquad \lim_{x\to a}x=a`,'Dua yang paling dasar. Angka tetap gak ke mana mana, dan x nuju ke a ya dapetnya a.'),
 F(r`\lim_{x\to a}(f(x)\pm g(x))=L\pm M`,'Kalo f nuju L dan g nuju M, jumlahnya nuju L + M.',{t:1}),
 F(r`\lim_{x\to a}(cf(x))=cL`,'Dikali angka, limit nya ikut dikali.'),
 F(r`\lim_{x\to a}(f(x)g(x))=LM`,'**Product law**.'),
 F(r`\lim_{x\to a}\frac{f(x)}{g(x)}=\frac LM,\quad\text{provided } M\ne0`,'**Quotient law**. Syarat $M\\ne0$ ini yang paling sering dilanggar.'),
 F(r`\lim_{x\to a}(f(x))^n=L^n,\quad n\in\mathbb Z^+`,'Pangkat n itu product law dipake berkali kali.'),
 F(r`\lim_{x\to a}\sqrt[n]{f(x)}=\sqrt[n]{L}`,'Buat akar, n ganjil bebas. Kalo n genap, $f(x)\\ge0$ buat semua x di sekitar a.')]},
{k:'H',h:'Contoh slide. Pecah, masukin, gabung lagi.',n:'2x² − 3x + 4 di x nuju 1',v:{x:[-1,4],y:[-1,14],a:'Parabola dengan titik limit',s:{a:1,d:1},d(p,s){const f=x=>2*x*x-3*x+4;p.ax({x:[1,2,3],y:[3,9]});p.f(f);p.l(0,f(s.a),s.a,f(s.a),{c:KN,d:1});for(const q of[-1,1])p.d(s.a+q*s.d,f(s.a+q*s.d),{c:q<0?BI:CO});p.d(s.a,f(s.a),{c:KN,r:8});}},b:[
 L([r`\lim_{x\to1}(2x^2-3x+4)`,'',{d:1}],[r`=\lim_{x\to1}2x^2-\lim_{x\to1}3x+\lim_{x\to1}4`,'Pecah pake sum law.'],[r`=2\Big(\lim_{x\to1}x\Big)^2-3\lim_{x\to1}x+4`,'Keluarin konstanta, terus pake power law.',{d:.4}],[r`=2(1)^2-3(1)+4=3`,'Sekarang tinggal pake $\\lim x=1$.',{d:.06}]),
 T('Hasilnya sama kayak langsung masukin x = 1. Buat x nuju 5, hasilnya $2\\cdot25-15+4=39$, sama juga kayak f(5). **Kebetulan? Enggak.**')]},
{k:'T',h:'Direct substitution. Boleh langsung masukin, dengan dua syarat.',n:'Theorem yang bikin hidup gampang',v:{x:[-3,5],y:[-4,7],a:'Rational function, titik di domain dan di luar domain',s:{a:3},g:['a',-2.6,4.6],d(p,s){const f=x=>2*x/(x-1);p.ax({x:[1,3]});p.f(f,-3,.98);p.f(f,1.02,5);p.l(1,-4,1,7,{c:CO,d:1});const ok=abs(s.a-1)>.12;if(ok)p.d(s.a,f(s.a),{c:KN,r:9});p.kotak(ok?'a = '+nm(s.a,1)+' ada di domain, langsung masukin':'a = 1 di luar domain, gak boleh',.5,.08,{c:ok?KN:CO,s:14,bg:'#19181C'});}},b:[
 D('Let $f$ be a polynomial or a rational function. If $a$ is in the domain of $f$, then $\\lim\\limits_{x\\to a}f(x)=f(a)$.','Dua syaratnya, **jenis function nya** dan **a ada di domain**.',{a:3}),
 L([r`\lim_{x\to3}\frac{2x}{x-1}=\frac{6}{2}=3`,'Rational, dan 3 ada di domain karena bawahnya 2, bukan 0.',{a:3}]),
 T('Kenapa bener? Polynomial cuma tambahan dan perkalian dari x dan angka. Tiap potongnya udah punya law sendiri. Digabung, x nya tinggal diganti a.',{a:-1}),
 BK('Full proof',[[r`f(x)=c_nx^n+\cdots+c_1x+c_0`,'Kasus polynomial. Domain nya $\\mathbb R$, ambil a mana aja.'],[r`\lim_{x\to a}f(x)=c_n\Big(\lim_{x\to a}x\Big)^n+\cdots+c_1\lim_{x\to a}x+c_0`,'Sum law, constant, dan power law.'],[r`=c_na^n+\cdots+c_1a+c_0=f(a)`,'Pake $\\lim x=a$.'],[r`f(x)=\frac{P(x)}{Q(x)},\quad Q(a)\ne0`,'Kasus rational. a di domain artinya Q(a) gak 0.'],[r`\lim_{x\to a}f(x)=\frac{\lim P(x)}{\lim Q(x)}=\frac{P(a)}{Q(a)}=f(a)`,'Quotient law boleh dipake justru karena $Q(a)\\ne0$.']]),
 J('Kalo a **gak** di domain, theorem ini diem aja. Dia gak bilang limit nya gak ada. Contohnya $\\frac{x^2-1}{x-1}$ di x = 1, limit nya ada, 2.',{a:1})]}],
r:['Limit laws cuma boleh dipake kalo **tiap limit potongannya ada**.','Quotient law minta **limit penyebut bukan 0**.','Polynomial atau rational, dan a di domain ⇒ langsung masukin.'],
q:[['$\\lim\\limits_{x\\to2}(x^2+3x)$?',['10','7','8'],0,'Polynomial, langsung masukin. 4 + 6.',2],
 ['$\\lim\\limits_{x\\to4}\\frac{x+2}{x-1}$?',['2','6','Gak ada'],0,'4 di domain, 6/3 = 2.',2,'Bawahnya 0 gak pas x = 4?'],
 ['Quotient law gak boleh dipake kalo?',['Limit penyebutnya 0','Limit pembilangnya 0','Dua duanya positif'],0,'Gak bisa dibagi 0.',0],
 ['$\\lim f$ ada tapi $\\lim g$ gak ada. Product law buat $fg$?',['Gak boleh dipake','Boleh','Hasilnya pasti 0'],0,'Syaratnya dua duanya harus ada. Tapi limit fg nya sendiri masih bisa ada, nanti lihat Squeeze Theorem.',0,'Baca lagi syarat paling atas.']],
x:'Sekarang yang seru. Gimana kalo dimasukin malah keluar **0/0**?'},

{id:'1-4',t:'Beresin 0/0',s:'Rapihin dulu, baru masukin',
p:[
{k:'T',h:'Dua function yang sama di sekitar a punya limit yang sama.',n:'Kenapa boleh dicoret',v:{x:[-1.2,3.2],y:[-.6,4.4],a:'Grafik bolong dan grafik utuh',s:{t:0},d(p,s){p.ax({x:[1,2],y:[1,2,3]});p.f(bol,-1.2,3.2);p.d(1,2,{h:1,r:9,al:1-s.t});p.d(1,2,{c:KN,r:8,al:s.t});p.t(s.t>.5?'x + 1':'(x² − 1) / (x − 1)',2,1.2,{s:17,dx:20,c:s.t>.5?KN:KR});}},b:[
 D('If $f(x)=g(x)$ for all $x$ near $a$ except possibly at $a$, then $\\lim\\limits_{x\\to a}f(x)=\\lim\\limits_{x\\to a}g(x)$.','Beda di **satu titik** doang gak ngubah limit. Ingat, limit gak lihat titiknya.',{t:0}),
 L([r`\lim_{x\to1}\frac{x^2-1}{x-1}`,'Dimasukin dapet 0/0. Quotient law gak boleh, penyebutnya nuju 0.',{t:0}],[r`=\lim_{x\to1}\frac{(x-1)(x+1)}{x-1}`,'Factor atasnya.'],[r`=\lim_{x\to1}(x+1)`,'Coret $x-1$. Sah, karena di limit x **gak pernah** 1, jadi $x-1\\ne0$.',{t:1}],[r`=1+1=2`,'Sekarang polynomial, langsung masukin.']),
 T('Yang dicoret bikin function baru, $x+1$, yang **sama persis kecuali di x = 1**. Theorem di atas bilang limit nya ikut sama.',{t:1}),
 L([r`\lim_{x\to2}\frac{x^3-3x^2+4x-4}{x-2}`,'Contoh slide lagi. Masukin 2 dapet 0/0, artinya $x-2$ pasti factor dari atasnya.'],[r`=\lim_{x\to2}\frac{(x-2)(x^2-x+2)}{x-2}=\lim_{x\to2}(x^2-x+2)=4`,'']),
 J('Aturan "x mendekat tapi gak nyampe" itu bukan basa basi. Justru itu yang bikin coretannya legal.')]},
{k:'H',h:'Ada akar? Kali conjugate nya.',n:'Contoh slide, akar x² + 9 dikurang 3',v:{x:[-4,4],y:[0,.24],a:'Grafik dengan lubang di nol setinggi seperenam',s:{d:2.6},g:['d',.05,3.6,x=>abs(x)],d(p,s){const f=x=>1/(sqrt(x*x+9)+3);p.ax({x:[-2,2],y:[[1/6,'1/6']]});p.f(f);p.l(-4,1/6,4,1/6,{c:KN,d:1,w:2,al:.7});p.d(0,1/6,{h:1,r:9});for(const q of[-1,1])p.d(q*s.d,f(s.d),{c:q<0?BI:CO});}},b:[
 L([r`\lim_{x\to0}\frac{\sqrt{x^2+9}-3}{x^2}`,'Dimasukin dapet $\\frac{3-3}{0}=\\frac00$.',{d:2.6}],[r`=\lim_{x\to0}\frac{\sqrt{x^2+9}-3}{x^2}\cdot\frac{\sqrt{x^2+9}+3}{\sqrt{x^2+9}+3}`,'Kali atas bawah sama conjugate. Ini cuma dikali 1.'],[r`=\lim_{x\to0}\frac{(x^2+9)-3^2}{x^2(\sqrt{x^2+9}+3)}`,'Atasnya jadi $a^2-b^2$.',{d:1.4}],[r`=\lim_{x\to0}\frac{1}{\sqrt{x^2+9}+3}`,'$x^2$ nya kecoret. Sah, karena $x\\ne0$.'],[r`=\frac{1}{\sqrt9+3}=\frac16`,'Masukin x = 0.',{d:.08}])]},
{k:'H',h:'Resep lengkap kalo ketemu limit.',n:'Lihat hasil masukannya dulu',v:{a:'Peta keputusan limit',s:{i:0},d(p,s){const i=round(s.i),c=(k)=>i===k?KN:null;p.kotak('masukin a',.5,.14,{g:i===0?KN:AB});[['angka',.17],['0/0',.5],['c/0',.83]].forEach(([t,x],k)=>{p.panah(.5,.25,x,.4,{c:i===k+1?KN:AB});p.kotak(t,x,.5,{sf:1,s:24,g:c(k+1)});});[['selesai',.17],['rapihin',.5],['cek tanda',.83]].forEach(([t,x],k)=>{p.panah(x,.63,x,.75,{c:i===k+1?KN:AB});p.kotak(t,x,.86,{s:14,g:c(k+1)});});}},b:[
 T('Langkah pertama **selalu** coba masukin a.',{i:0}),
 V('Angka','a di domain polynomial atau rational? Itu jawabannya, selesai.',{i:1}),
 V('0/0','Belum ada jawaban, bukan berarti gak ada. **Factor**, **conjugate**, atau **satuin penyebut**, terus coba lagi.',{i:2}),
 V('c/0','Atasnya bukan 0, bawahnya 0. Function nya meledak. Cek tandanya di kiri dan kanan, itu urusan **infinite limits**.',{i:3}),
 L([r`\lim_{h\to0}\frac{\frac{1}{2+h}-\frac12}{h}`,'Contoh pecahan bertingkat. Dimasukin dapet 0/0.',{i:2}],[r`=\lim_{h\to0}\frac{2-(2+h)}{2(2+h)h}=\lim_{h\to0}\frac{-1}{2(2+h)}`,'Satuin penyebut, terus coret h.'],[r`=-\frac14`,'']),
 J('0/0 itu **bukan** 0, bukan 1, dan bukan "gak ada". Itu cuma tanda kalo kerjaan lu belum selesai.',{i:2})]}],
r:['0/0 artinya **belum selesai**. Rapihin dulu.','Coretan sah karena x gak pernah sama dengan a.','c/0 dengan $c\\ne0$ beda kasus, itu meledak.'],
q:[['$\\lim\\limits_{x\\to3}\\frac{x^2-9}{x-3}$?',['6','0','Gak ada'],0,'Jadi $x+3$, masukin 3.',0,'Factor dulu atasnya.'],
 ['Dimasukin keluar 0/0. Artinya?',['Belum tau, rapihin dulu','Limit nya 0','Limit nya gak ada'],0,'Bisa ada, bisa enggak.',2],
 ['$\\lim\\limits_{x\\to0}\\frac{\\sqrt{x+4}-2}{x}$?',['$\\frac14$','$\\frac12$','0'],0,'Conjugate, jadi $\\frac{1}{\\sqrt{x+4}+2}$, masukin 0.',1,'Pasangannya $\\sqrt{x+4}+2$.'],
 ['Kenapa boleh nyoret $x-1$ di $\\lim\\limits_{x\\to1}$?',['x gak pernah sama dengan 1','Karena hasilnya sama aja','Karena 0/0 itu 1'],0,'Jadi $x-1$ bukan 0.',0]],
x:'Sampe sini kiri dan kanan selalu akur. Gimana kalo **enggak**?'},

{id:'1-5',t:'One-sided limits',s:'Kiri dan kanan harus akur',
p:[
{k:'G',h:'Jalannya patah jadi dua tingkat. Kiri dan kanan nuju tempat beda.',n:'Heaviside function',v:{x:[-2.2,2.2],y:[-.6,1.8],a:'Heaviside function',s:{k1:1,k2:1,d:1.4},g:['d',.03,2,x=>abs(x)],d(p,s){p.ax({x:[-2,-1,1,2],y:[1]});p.f(x=>0,-2.2,0);p.f(x=>1,0,2.2);p.d(0,0,{h:1,c:KR});p.d(0,1,{r:8});p.d(-s.d,0,{c:BI,r:10,al:s.k1});p.d(s.d,1,{c:CO,r:10,al:s.k2});p.t('nuju 0',-1.1,0,{dy:-16,c:BI,al:s.k1});p.t('nuju 1',1.1,1,{dy:-16,c:CO,al:s.k2});}},b:[
 F(r`H(x)=\begin{cases}0,&\text{if }x<0,\\1,&\text{if }x\ge0.\end{cases}`,'Namanya **Heaviside function**. Kayak saklar. Sebelum 0 mati, mulai dari 0 nyala.',{d:1.4}),
 V('Dari kiri','$\\lim\\limits_{x\\to0^-}H(x)=0$. Tanda **minus kecil** artinya x < 0, dateng dari kiri.',{k2:.15,d:.1}),
 V('Dari kanan','$\\lim\\limits_{x\\to0^+}H(x)=1$. Tanda **plus kecil** artinya x > 0, dateng dari kanan.',{k1:.15,k2:1,d:.1}),
 J('$0^-$ itu **bukan** angka negatif, dan $0^+$ bukan angka positif. Itu cuma arah dateng. $x\\to3^-$ artinya 2.9, 2.99, 2.999.',{k1:1,k2:1})]},
{k:'T',h:'Limit ada kalo dan cuma kalo kiri dan kanan nuju satu angka yang sama.',n:'Theorem dua arah',v:{x:[-2,2],y:[-1.4,2.4],a:'Kiri dan kanan bertemu atau tidak',s:{g:1.2,d:1},g:['g',-.8,2,(x,y)=>y],gt:'Tarik sisi kanan',d(p,s){const f=x=>.5*x+.3,h=x=>.4*x+s.g,ok=abs(s.g-.3)<.06;p.ax({x:[[0,'a']]});p.f(f,-2,0,{c:BI});p.f(h,0,2,{c:CO});p.d(0,.3,{h:1,c:BI});p.d(0,s.g,{h:1,c:CO});if(ok)p.d(0,.3,{c:KN,r:10});p.tp(ok?'limit ada':'limit gak ada',p.W/2,28,{c:ok?KN:CO,s:18});}},b:[
 D('$\\lim\\limits_{x\\to a}f(x)=L\\ \\Leftrightarrow\\ \\lim\\limits_{x\\to a^+}f(x)=L$ and $\\lim\\limits_{x\\to a^-}f(x)=L$.','Tanda ⇔, jadi kepake dua arah.',{g:.3}),
 V('Kiri ≠ kanan','Limit nya **does not exist**. Heaviside di 0 contohnya, kiri 0 kanan 1.',{g:1.4}),
 V('Kiri = kanan','Limit nya ada, dan sama dengan angka itu.',{g:.3}),
 T('Kapan **harus** cek dua sisi? Kalo rumusnya beda di kiri dan kanan a. Itu berarti piecewise, |x|, atau ada akar yang mepet batas domain.'),
 T('Limit laws yang tadi berlaku juga buat one-sided limits. Tinggal kasih tanda plus atau minus di semua tempat. Limit dari kanan namanya **right-hand limit**, dari kiri namanya **left-hand limit**.')]},
{k:'H',h:'Dua contoh slide yang mirip, hasilnya kebalik.',n:'|x| dan |x|/x di 0',v:{x:[-2.2,2.2],y:[-1.5,2.4],a:'Grafik absolute value dan absolute value dibagi x',s:{m:0,d:1.4},d(p,s){p.ax({x:[-1,1],y:[-1,1]});p.f(abs,-2.2,2.2,{al:1-s.m});p.f(x=>-1,-2.2,0,{c:BI,al:s.m});p.f(x=>1,0,2.2,{c:CO,al:s.m});p.d(0,-1,{h:1,c:BI,al:s.m});p.d(0,1,{h:1,c:CO,al:s.m});for(const q of[-1,1])p.d(q*s.d,s.m>.5?q:s.d,{c:q<0?BI:CO,r:9});}},b:[
 L([r`\lim_{x\to0}|x|`,'Rumusnya beda di kiri kanan 0, jadi pecah.',{m:0,d:1.4}],[r`x>0:\ \lim_{x\to0^+}|x|=\lim_{x\to0^+}x=0`,'Di kanan, |x| = x.'],[r`x<0:\ \lim_{x\to0^-}|x|=\lim_{x\to0^-}(-x)=0`,'Di kiri, |x| = −x.'],[r`\Rightarrow\ \lim_{x\to0}|x|=0`,'Akur di 0. Limit nya ada.',{d:.05}]),
 L([r`\lim_{x\to0}\frac{|x|}{x}`,'Dimasukin dapet 0/0. Pecah juga.',{m:1,d:1.4}],[r`x>0:\ \frac{x}{x}=1`,'Limit dari kanan 1.'],[r`x<0:\ \frac{-x}{x}=-1`,'Limit dari kiri −1.'],[r`1\ne-1\ \Rightarrow\ \lim_{x\to0}\frac{|x|}{x}\ \text{does not exist}`,'Gak akur.',{d:.05}]),
 T('Simpen contoh kedua. Di Chapter 4 dia muncul lagi sebagai alasan kenapa $|x|$ gak punya derivative di 0.',{m:1})]}],
r:['$a^-$ dari kiri, $a^+$ dari kanan.','Limit ada ⇔ kiri dan kanan nuju **angka yang sama**.','Piecewise dan |x|, selalu cek dua sisi di sambungannya.'],
q:[['Kiri nuju 3, kanan nuju 3, f(a) = 7. $\\lim\\limits_{x\\to a}f(x)$?',['3','7','Gak ada'],0,'f(a) gak ngaruh.',1,'Limit lihat f(a) gak?'],
 ['$\\lim\\limits_{x\\to0^-}\\frac{|x|}{x}$?',['−1','1','0'],0,'Di kiri, |x| = −x.',2],
 ['Kiri nuju 2, kanan nuju 2.1. Limit nya?',['Gak ada','2.05','2'],0,'Beda dikit pun tetep beda.',1],
 ['$x\\to5^+$ itu kayak?',['5.1, 5.01, 5.001','4.9, 4.99, 4.999','−5.1, −5.01'],0,'Dari kanan, lebih gede dari 5.',0]],
x:'Ada satu cara lagi limit bisa gagal. Bukan karena gak akur, tapi karena **meledak**.'},

{id:'1-6',t:'Infinite limits',s:'Pas jalannya nembus langit',
p:[
{k:'G',h:'Makin deket ke 0, makin tinggi, dan gak pernah berhenti.',n:'1/x² di sekitar 0',v:{x:[-3,3],y:[-1,14],a:'Grafik satu per x kuadrat',s:{d:1.6},g:['d',.12,2.6,x=>abs(x)],d(p,s){const f=x=>1/(x*x);p.ax({x:[-2,-1,1,2]});p.f(f,-3,-.02,{n:400});p.f(f,.02,3,{n:400});for(const q of[-1,1])if(f(s.d)<14)p.d(q*s.d,f(s.d),{c:q<0?BI:CO,r:9});p.besar('x = '+nm(s.d),nm(f(s.d),f(s.d)>9?0:2),{s:32});}},b:[
 B(['x','1','0.5','0.1','0.01','0.001'],[['$\\frac{1}{x^2}$','1','4','100','10 000','1 000 000']]),
 T('Bagi 1 sama angka yang makin kecil, hasilnya makin gede. Sebut angka segede apa pun, sejuta, semiliar. Cukup deketin x ke 0, dan $\\frac{1}{x^2}$ pasti ngelewatin angka itu.',{d:.32}),
 F(r`\lim_{x\to0}\frac{1}{x^2}=\infty`,'Dibaca, f(x) gets **arbitrarily large**.',{d:.28})]},
{k:'T',h:'Ditulis sama dengan ∞, tapi limit nya tetep does not exist.',n:'Definisi dan catatan pentingnya',v:{x:[-3,3],y:[-9,9],a:'Grafik satu per x',s:{m:0,ki:1,ka:1},d(p,s){const f=x=>1/x,h=x=>1/(x*x);if(s.m>1.5){p.lihat(0,PI,-9,9);p.ax({x:[[PI/2,'90°\nπ/2']],y:null});p.f(tan,.02,PI/2-.01,{c:BI,n:400});p.f(tan,PI/2+.01,PI-.02,{c:CO,n:400});p.l(PI/2,-9,PI/2,9,{c:KN,d:1,w:2});p.t('∞',PI/2,7,{dx:-34,c:BI,s:20});p.t('−∞',PI/2,-7.4,{dx:34,c:CO,s:20});p.t('tan x',.5,2,{s:16});return;}p.ax({x:[-2,2]});if(s.m<.5){p.f(f,-3,-.01,{c:BI,n:400,al:.2+.8*s.ki});p.f(f,.01,3,{c:CO,n:400,al:.2+.8*s.ka});p.t('−∞',0,-7.5,{dx:-30,c:BI,s:20,al:s.ki});p.t('∞',0,7.5,{dx:26,c:CO,s:20,al:s.ka});}else{p.f(x=>-h(x),-3,-.01,{n:400});p.f(x=>-h(x),.01,3,{n:400});p.t('−∞',0,-7.6,{dx:48,s:20});}p.l(0,-9,0,9,{c:KN,d:1,w:2});}},b:[
 D('Suppose $f$ is defined near $a$ (except at $a$). If by taking $x$ sufficiently close to $a$, the value of $f(x)$ is arbitrarily large, then we write $\\lim\\limits_{x\\to a}f(x)=\\infty$.','Kalo makin negatif tanpa batas, ditulis $-\\infty$. Contoh $-\\frac{1}{x^2}$.',{m:1}),
 J('Since $\\pm\\infty$ are not real numbers, **the infinite limit does not exist**. Tulisan $=\\infty$ itu cuma ngasih tau **cara** gagalnya. Jadi kalo soal nanya "does the limit exist", jawabannya **no**.',{m:1}),
 V('Dari kanan','$\\lim\\limits_{x\\to0^+}\\frac1x=\\infty$. Dibagi angka kecil positif.',{m:0,ki:0,ka:1}),
 V('Dari kiri','$\\lim\\limits_{x\\to0^-}\\frac1x=-\\infty$. Dibagi angka kecil negatif.',{m:0,ki:1,ka:0}),
 T('Satu lagi dari slide, tan di 90°. $\\lim\\limits_{x\\to\\frac{\\pi}{2}^-}\\tan x=\\infty$ dan $\\lim\\limits_{x\\to\\frac{\\pi}{2}^+}\\tan x=-\\infty$.',{m:2})]},
{k:'H',h:'Ketemu c/0? Cek tanda di kiri dan kanan.',n:'Cara cepet tanpa gambar',v:{x:[-1,7],y:[-9,9],a:'Fungsi yang meledak di x sama dengan 3',s:{d:1.6,q:1},d(p,s){const f=x=>(x-5)/(x-3);p.ax({x:[3,5]});p.f(f,-1,2.98,{c:BI,n:300});p.f(f,3.02,7,{c:CO,n:300});p.l(3,-9,3,9,{c:KN,d:1,w:2});const x=3+s.q*s.d;p.d(x,jepit(f(x),-9,9),{r:9});}},b:[
 L([r`\lim_{x\to3^+}\frac{x-5}{x-3}`,'Masukin 3. Atas −2, bawah 0. Ini c/0, pasti meledak. Tinggal ke mana.',{q:1,d:1.6}],[r`x-5\to-2`,'Atasnya **negatif**.'],[r`x-3\to0^+`,'x sedikit lebih gede dari 3, jadi bawahnya **positif kecil**.',{d:.3}],[r`\frac{\text{negatif}}{\text{positif kecil}}\ \Rightarrow\ -\infty`,'']),
 L([r`\lim_{x\to3^-}\frac{x-5}{x-3}`,'Dari kiri, bawahnya **negatif kecil**.',{q:-1,d:.3}],[r`\frac{\text{negatif}}{\text{negatif kecil}}\ \Rightarrow\ \infty`,'Kiri dan kanan beda arah, jadi buat $x\\to3$ kita gak bisa nulis ∞ maupun −∞.'])]}],
r:['$\\lim f=\\infty$ artinya angka mana pun yang lu sebut, f(x) pasti ngelewatin angka itu asal x cukup deket ke a.','∞ bukan real number, jadi limit nya **does not exist**.','c/0, cek tanda atas dan bawah di tiap sisi.'],
q:[['$\\lim\\limits_{x\\to0}\\frac{1}{x^2}=\\infty$. Limit nya exists?',['Enggak','Iya, sama dengan ∞'],0,'∞ bukan real number.',1],
 ['$\\lim\\limits_{x\\to2^-}\\frac{1}{x-2}$?',['−∞','∞','0'],0,'Bawahnya negatif kecil.',2,'Coba x = 1.99.'],
 ['$\\lim\\limits_{x\\to0}\\frac1x$ bisa ditulis ∞?',['Gak bisa, kiri dan kanan beda','Bisa'],0,'Kiri −∞, kanan ∞.',1],
 ['$\\lim\\limits_{x\\to1}\\frac{x+4}{(x-1)^2}$?',['∞','−∞','5'],0,'Atas nuju 5, bawah selalu positif.',2]],
x:'Tinggal satu alat lagi, buat function yang goyang gak karuan. **Squeeze Theorem.**'},

{id:'1-7',t:'Squeeze Theorem',s:'Kejepit dua temen',
p:[
{k:'G',h:'Function nya goyang gila, tapi lorongnya makin sempit.',n:'x² sin(1/x) di 0',v:{x:[-.5,.5],y:[-.16,.16],a:'x kuadrat kali sinus satu per x, terjepit dua parabola',s:{a:0,z:.5,w:0},cam:s=>[-s.z,s.z,-s.z*s.z*.7-.004,s.z*s.z*.7+.004],d(p,s){const g=x=>x?x*x*sin(1/x):0;if(s.w>.5){p.lihat(-.5,.5,-1.5,1.5);p.ax({y:[-1,1]});p.f(x=>sin(1/x),-.5,-.004,{n:2400,w:1.6});p.f(x=>sin(1/x),.004,.5,{n:2400,w:1.6});p.tp('sin (1/x) doang',14,26,{a:'start',s:15,c:KN});return;}p.tp('x² sin (1/x)',p.W/2,p.H-14,{s:15,c:KN});p.ax({});p.f(kuad,undefined,undefined,{c:BI,w:3,al:s.a});p.f(x=>-x*x,undefined,undefined,{c:CO,w:3,al:s.a});p.f(g,undefined,undefined,{n:900,w:2.5});p.t('x²',s.z*.8,s.z*s.z*.64,{dy:-10,dx:-16,c:BI,al:s.a});p.t('−x²',s.z*.8,-s.z*s.z*.64,{dy:20,dx:-16,c:CO,al:s.a});p.d(0,0,{h:1});}},b:[
 T('$\\sin\\frac1x$ di deket 0 naik turun antara −1 dan 1 **tak terhingga kali**. Dia sendiri gak punya limit di 0.',{a:0,w:1}),
 J('Jadi $\\lim\\limits_{x\\to0}x^2\\sin\\frac1x$ **gak boleh** dipecah jadi $\\lim x^2\\cdot\\lim\\sin\\frac1x$. Product law minta dua duanya ada, dan yang kanan gak ada.',{w:1}),
 T('Tapi $x^2$ di depannya kayak dua dinding. Function nya kejepit di antara $-x^2$ dan $x^2$.',{a:1,w:0}),
 T('Zoom ke 0. Dindingnya makin rapet, dua duanya nuju 0. Yang di tengah **gak punya pilihan** selain ikut ke 0.',{z:.12})]},
{k:'T',h:'Squeeze Theorem.',n:'Dua syarat, satu kesimpulan',v:{x:[-2,2],y:[-1,3.4],a:'Fungsi g terjepit di antara f dan h',s:{b:1},d(p,s){const h=x=>.5*x*x+1+(1-s.b)*.9,f=x=>-.4*x*x+1-(1-s.b)*.6,g=x=>(f(x)+h(x))/2+(h(x)-f(x))*.42*sin(9*x+1);p.ax({x:[[0,'a']]});p.a(h,-2,2,{g:f,c:UN,o:.18});p.f(h,-2,2,{c:BI});p.f(f,-2,2,{c:CO});p.f(g,-2,2,{w:3,n:260});p.d(0,1,{c:KN,r:9,al:s.b});p.t('h',1.8,h(1.8),{dy:-10,c:BI});p.t('f',1.8,f(1.8),{dy:20,c:CO});p.t('g',1.55,g(1.55),{dx:14});p.t('L',0,1,{dx:16,dy:22,c:KN,al:s.b});}},b:[
 D('Let $f,g,h$ be functions such that $f(x)\\le g(x)\\le h(x)$ for all $x$ near $a$ (except possibly at $a$), and $\\lim\\limits_{x\\to a}f(x)=\\lim\\limits_{x\\to a}h(x)=L$. Then $\\lim\\limits_{x\\to a}g(x)$ exists and equals $L$.','',{b:1}),
 V('Syarat 1','g beneran kejepit di sekitar a. Di a sendiri boleh bocor, limit gak lihat titik itu.',{b:1}),
 V('Syarat 2','Dua dindingnya nuju **angka yang sama**. Kalo dindingnya masih renggang, g bebas goyang dan theorem nya gak bilang apa apa.',{b:0}),
 T('Kesimpulannya ada **dua**. Limit nya g **exists**, dan nilainya L. Bagian exists itu gratis, lu gak perlu buktiin sendiri.',{b:1})]},
{k:'H',h:'Cara nulisnya biar dapet full marks.',n:'Tiga baris wajib',v:{x:[-.5,.5],y:[-.16,.16],a:'Fungsi terjepit',s:{a:1,z:.4},cam:s=>[-s.z,s.z,-s.z*s.z*.7-.004,s.z*s.z*.7+.004],d(p,s){p.ax({});p.f(kuad,undefined,undefined,{c:BI,w:3});p.f(x=>-x*x,undefined,undefined,{c:CO,w:3});p.f(x=>x?x*x*sin(1/x):0,undefined,undefined,{n:900,w:2.5});p.d(0,0,{c:KN,r:8});}},b:[
 L([r`x\ne0:\quad -1\le\sin\tfrac1x\le1`,'Mulai dari yang pasti. sin selalu di antara −1 dan 1. Jangan lupa tulis $x\\ne0$.',{z:.4}],[r`-x^2\le x^2\sin\tfrac1x\le x^2`,'Kali $x^2$. Tandanya gak kebalik karena $x^2\\ge0$.'],[r`\lim_{x\to0}(-x^2)=0,\quad \lim_{x\to0}x^2=0`,'Dua dinding nuju angka yang sama.',{z:.12}],[r`\text{By Squeeze Theorem, }\lim_{x\to0}x^2\sin\tfrac1x=0`,'Sebut nama theorem nya.']),
 J('Kalo pengalinya x, bukan $x^2$, **jangan** langsung kali. x bisa negatif, tandanya kebalik. Pake $-|x|\\le x\\sin\\frac1x\\le|x|$.'),
 T('Sinyal di soal. Ada $\\sin\\frac1x$, $\\cos\\frac1x$, atau function yang nilainya loncat loncat antara rational dan irrational, dikali sesuatu yang nuju 0. Itu hampir pasti Squeeze Theorem.')]}],
r:['Goyang tapi **bounded**, artinya selalu di antara dua angka tetap, dikali yang nuju 0 ⇒ Squeeze.','Dua dinding harus nuju **angka yang sama**.','Tulis tiga hal. Inequality, limit dua dinding, nama theorem.'],
q:[['$\\lim\\limits_{x\\to0}x^2\\cos\\frac{1}{x}$?',['0','Gak ada','1'],0,'Kejepit di antara $-x^2$ dan $x^2$.',2],
 ['$1\\le g(x)\\le3$ di deket 0. $\\lim\\limits_{x\\to0}g(x)$?',['Belum tentu ada','2','Pasti ada'],0,'Dindingnya gak ketemu, theorem nya gak berlaku.',1,'Dua dindingnya nuju angka yang sama gak?'],
 ['Kenapa product law gak bisa dipake di $x^2\\sin\\frac1x$?',['$\\lim\\sin\\frac1x$ gak ada','$\\lim x^2=0$','x bisa negatif'],0,'Product law minta dua limit nya ada.',0],
 ['$4x-1\\le f(x)\\le x^2+3$ di deket 2. $\\lim\\limits_{x\\to2}f(x)$?',['7','3','Gak ada'],0,'Dua duanya nuju 7.',1,'Masukin x = 2 ke dua dindingnya.']],
x:'**Chapter 1 kelar.** Semua tadi masih pake kata "deket". Deket itu seberapa? Chapter 2 jawab pake angka beneran.'}
],{slope:'Naik dibagi maju. $m=\\frac{y_1-y_0}{x_1-x_0}$. Disebut juga gradient.','tangent line':'Garis yang searah sama curve nya persis di satu point.','instantaneous velocity':'Kecepatan pas di satu waktu. Limit dari kecepatan rata rata.',limit:'Angka yang dituju f(x) pas x makin deket ke a, tanpa pernah sama dengan a.','one-sided limit':'Limit yang cuma dateng dari satu arah. $a^-$ kiri, $a^+$ kanan.','heaviside function':'0 kalo x < 0, 1 kalo $x\\ge0$. Contoh paling simpel jump.','infinite limit':'f(x) makin gede tanpa batas. Ditulis = ∞, tapi limit nya does not exist.','direct substitution':'Buat polynomial atau rational function, kalo a di domain, limit nya f(a).','squeeze theorem':'Function yang kejepit dua function dengan limit sama ikut punya limit itu.',conjugate:'Pasangan dengan tanda tengah dibalik. Buat ngusir akar.'});
SOAL['1']=[
 ()=>{const a=acak(2,9);return susun(`$\\lim\\limits_{x\\to${a}}\\frac{x^2-${a*a}}{x-${a}}$?`,2*a,[a,0,a*a],`Jadi $x+${a}$, terus masukin ${a}.`);},
 ()=>{const a=acak(1,4),b=acak(1,5),c=acak(1,3);return susun(`$\\lim\\limits_{x\\to${a}}(${c===1?'':c}x^2+${b===1?'':b}x)$?`,c*a*a+b*a,[c*a+b,c*a*a+b,c*a*a],'Polynomial, langsung masukin.');},
 ()=>{const a=acak(1,6),k=acak(0,1),o=['∞','−∞','0'];return [`$\\lim\\limits_{x\\to${a}^${k?'+':'-'}}\\frac{1}{x-${a}}$?`,o,k?0:1,k?'Bawahnya positif kecil.':'Bawahnya negatif kecil.'];},
 ()=>{const a=acak(2,6),b=a*a;return susun(`$\\lim\\limits_{x\\to0}\\frac{\\sqrt{x+${b}}-${a}}{x}$? Jawab $\\frac1n$, n nya berapa?`,2*a,[a,b,a+1],`Conjugate, jadi $\\frac{1}{\\sqrt{x+${b}}+${a}}$.`);}];
}
