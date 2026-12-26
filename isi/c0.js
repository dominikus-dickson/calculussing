{
bab({id:'0',n:'Chapter 0',t:'Functions',s:'Bahan baku kalkulus. Semua yang mau dihitung nanti bentuknya function.'},[
{id:'0-1',t:'Sets dan interval',s:'Kumpulan angka dan cara nulisnya',
p:[
{k:'G',h:'Set itu cuma kumpulan. Kayak playlist, yang penting isinya, bukan urutannya.',n:'Set, element, subset',v:{a:'Dua set yang beririsan',s:{m:0},d(p,s){const R=p.H*.33,m=round(s.m),g=p.g,A=[.38,.47],B=[.62,.47],c=(q,f)=>{g.beginPath();g.arc(q[0]*p.W,q[1]*p.H,R,0,7);};
  const isi=(fn,al)=>{g.save();g.globalAlpha*=al;g.fillStyle=KN;fn();g.restore();};const k=s.k;
  if(m===4){const n=[[1,2],[1,3],[2,2],[2,3]],w=p.W*.2,h=p.H*.25,x0=p.W*.36,y0=p.H*.24;p.tp('B',x0+w,p.H*.09,{c:CO,sf:1,s:22});p.tp('A',p.W*.17,y0+h+8,{c:BI,sf:1,s:22});[2,3].forEach((b,i)=>p.tp(b,x0+w*(i+.5),y0-8,{sf:1,s:24,c:CO}));[1,2].forEach((a,i)=>p.tp(a,x0-20,y0+h*(i+.5)+8,{sf:1,s:24,c:BI}));n.forEach(([a,b],i)=>p.kotak(`(${a}, ${b})`,(x0+w*(i%2+.5))/p.W,(y0+h*((i>>1)+.5))/p.H,{sf:1,s:22,w:w-6,h:h-6,g:KN,al:k}));p.tp('A × B, isinya 4 pasangan',p.W/2,p.H*.95,{c:KN,s:16});return;}
  if(m===5){p.bulat(.5,.47,p.H*.38,{c:CO,isi:CO,o:.10});p.bulat(.44,.47,p.H*.24,{c:BI,isi:BI,o:.22});p.tp('B',p.W/2+p.H*.33,p.H*.17,{c:CO,sf:1,s:26});p.tp('A',p.W*.44,p.H*.33,{c:BI,sf:1,s:24});p.tp('1',p.W*.44-22,p.H*.54,{sf:1,s:28});p.tp('2',p.W*.44+22,p.H*.54,{sf:1,s:28});p.tp('3',p.W/2+p.H*.27,p.H*.54,{sf:1,s:28});p.tp('A ⊆ B, semua isi A ada di B',p.W/2,p.H*.95,{c:KN,s:16});return;}
  if(m===1)isi(()=>{g.beginPath();g.arc(A[0]*p.W,A[1]*p.H,R,0,2*PI);g.closePath();g.moveTo(B[0]*p.W+R,B[1]*p.H);g.arc(B[0]*p.W,B[1]*p.H,R,0,2*PI);g.fill('nonzero');},.5*k);
  if(m===2)isi(()=>{g.save();c(A);g.clip();c(B);g.fill();g.restore();},.7*k);
  if(m===3)isi(()=>{g.save();g.beginPath();g.rect(0,0,p.W,p.H);g.moveTo(B[0]*p.W+R,B[1]*p.H);g.arc(B[0]*p.W,B[1]*p.H,R,0,7,true);g.clip('evenodd');c(A);g.fill();g.restore();},.6*k);
  p.bulat(...A,R,{c:BI});p.bulat(...B,R,{c:CO});p.tp('A',A[0]*p.W-R*.8,A[1]*p.H-R*.86,{c:BI,sf:1,s:26});p.tp('B',B[0]*p.W+R*.8,B[1]*p.H-R*.86,{c:CO,sf:1,s:26});p.tp('1',A[0]*p.W-R*.45,A[1]*p.H+8,{sf:1,s:28});p.tp('2',p.W/2,A[1]*p.H+8,{sf:1,s:28});p.tp('3',B[0]*p.W+R*.45,B[1]*p.H+8,{sf:1,s:28});p.tp(['A = {1, 2}, B = {2, 3}','A ∪ B = {1, 2, 3}','A ∩ B = {2}','A \\ B = {1}'][m],p.W/2,p.H*.95,{c:KN,s:16});}},b:[
 D('A set is a collection of objects. The objects $a,b,c,\\dots$ in $A$ are called the elements of the set $A$.','Ditulis pake kurung kurawal, A = {1, 2}. Urutan gak ngaruh, {1, 2} sama dengan {2, 1}.',{m:0}),
 T('Kalo setiap element A juga ada di B, A disebut [[subset]] dari B, ditulis $A\\subseteq B$. Contoh {1, 2} ⊆ {1, 2, 3}. Kalo $A\\subseteq B$ dan $B\\subseteq A$, berarti A = B. Terus $a\\notin A$ dibaca **a is not an element of A**.',{m:5}),
 V('$A\\cup B$','**Union**. Ada di A **atau** di B, digabung semua.',{m:1}),
 V('$A\\cap B$','**Intersection**. Ada di A **dan** di B, cuma bagian yang ketimpa.',{m:2}),
 V('$A\\setminus B$','**Difference**. Ada di A tapi **gak** ada di B.',{m:3}),
 F(r`A\times B=\{(x,y)\mid x\in A \text{ and } y\in B\}`,'**Product**. Semua pasangan yang mungkin. Dari A = {1, 2} dan B = {2, 3} dapet (1, 2), (1, 3), (2, 2), (2, 3). Bidang gambar kita, $\\mathbb R^2$, itu $\\mathbb R\\times\\mathbb R$.',{m:4})]},
{k:'T',h:'Dua cara nulis set, dan kumpulan angka yang udah punya nama.',n:'Notasi yang muncul di tiap soal',v:{a:'Kumpulan angka bersarang',s:{i:0},d(p,s){const N=[['Z',.3,'0, ±1, ±2'],['Q',.62,'½, −¾'],['R',.94,'√2, π']];for(let i=2;i>=0;i--){const [n,w]=N[i],on=round(s.i)===i;p.kotak('',.5,.5,{w:p.W*w*.94,h:p.H*w*.86,bg:on?campur(p.sky.s[1],KN,.24):campur(p.sky.s[1],'#0A0818',.25+i*.08),g:on?KN:AB,r:18});}
  N.forEach(([n,w,c],i)=>{const on=round(s.i)===i;p.tp(n,p.W/2,p.H*(i?.5-w*.43:.5)+(i?25:-2),{sf:1,s:24,c:on?KN:KR});p.tp(c,p.W/2,p.H*(i?.5+w*.43:.5)+(i?-10:20),{s:13,c:on?KN:AB});});}},b:[
 V('Daftar','Sebutin isinya satu satu. {1, −1}, atau {2, 3, 5, 7, 11, …}.',{i:0}),
 V('Syarat','{x | syarat x}. Garis tegaknya dibaca **such that**. {x | $x^2=1$} itu semua x yang kuadratnya 1, jadi {1, −1}.',{i:0}),
 V('$\\mathbb Z$','**Integers**. 0, ±1, ±2, dan seterusnya. Yang positif doang ditulis $\\mathbb Z^+$, sama dengan $\\mathbb N$.',{i:0}),
 V('$\\mathbb Q$','**Rational numbers**. Semua pecahan m/n, dengan m dan n integer, $n\\ne0$.',{i:1}),
 V('$\\mathbb R$','**Real numbers**. Semua titik di garis angka, termasuk $\\sqrt2$ dan $\\pi$ yang gak bisa jadi pecahan.',{i:2}),
 T('Set yang gak ada isinya ditulis ∅, dibaca **the empty set**.',{i:2})]},
{k:'T',h:'Interval. Kurung siku ikut, kurung biasa gak ikut.',n:'Bedain [a, b] sama (a, b)',v:{x:[-1,6],y:[-1,1],a:'Interval di garis angka',s:{a:1,b:4,l:1,r:1,h:0},d(p,s){p.ax({x:[0,1,2,3,4,5],y:null});if(s.h>.5){p.l(-1,0,6,0,{c:KN,w:8});p.d(2,0,{h:1,r:10});p.t('ℝ \\ {2}',2.5,.55,{sf:1,s:36});p.t('cuma 2 yang dibuang',2,0,{dy:44,s:14,c:KN});return;}p.l(s.a,0,min(s.b,6.3),0,{c:KN,w:8});if(s.a>-1)p.d(s.a,0,s.l>.5?{c:KN,r:10}:{h:1,r:9});if(s.b<6)p.d(s.b,0,s.r>.5?{c:KN,r:10}:{h:1,r:9});p.t((s.l>.5?'[':'(')+(s.a>-1?nm(s.a):'−∞')+', '+(s.b<6?nm(s.b):'∞')+(s.r>.5?']':')'),2.5,.55,{sf:1,s:36});}},b:[
 V('$[a,b]$','**Closed interval**. $a\\le x\\le b$, dua ujungnya ikut. Digambar titik penuh.',{a:1,b:4,l:1,r:1}),
 V('$(a,b)$','**Open interval**. $a<x<b$, dua ujungnya gak ikut. Digambar titik bolong.',{l:0,r:0}),
 V('$[a,b)$','Kiri ikut, kanan enggak. Kebalikannya $(a,b]$.',{l:1,r:0}),
 V('$(a,\\infty)$','Semua yang lebih gede dari a. ∞ **selalu** pake kurung biasa, karena dia bukan angka yang bisa didatengin.',{a:1,b:6.2,l:0,r:0}),
 T('Kenapa ini penting banget? Karena nanti banyak theorem yang minta **closed interval**. Ujung yang ikut atau enggak bisa ngebalik jawaban.',{a:1,b:4,l:1,r:1,h:0}),
 T('Satu lagi, $\\mathbb R\\setminus\\{2\\}$ artinya semua real number **kecuali 2**. Bentuk ini muncul terus pas nyari domain.',{h:1})]}],
r:['Union **atau**, intersection **dan**, difference **ada di sini tapi gak di sana**.','Kurung siku ikut, kurung biasa gak ikut.','$\\mathbb R\\setminus\\{a\\}$ artinya semua kecuali a.'],
q:[['A = {1, 2}, B = {2, 3}. $A\\setminus B$?',['{1}','{3}','{2}'],0,'Ada di A tapi gak ada di B, cuma 1.',0,'Ambil isi A, terus buang yang ada di B.'],
 ['Angka 4 ada di dalem interval mana?',['$(1,4]$','$(1,4)$','$[4.1,5]$'],0,'Cuma $(1,4]$ yang ujung kanannya ikut.',2,'Lihat kurung di sebelah angka 4.'],
 ['$\\sqrt2$ itu element dari?',['$\\mathbb R$ tapi bukan $\\mathbb Q$','$\\mathbb Q$','$\\mathbb Z$'],0,'$\\sqrt2$ gak bisa ditulis jadi pecahan m/n.',1]],
x:'Set dipake buat ngomong **apa yang boleh masuk** dan **apa yang bisa keluar** dari sebuah function. Itu berikutnya.'},

{id:'0-2',t:'Function',s:'Mesin yang jawabannya pasti',
p:[
{k:'G',h:'Function itu mesin. Masuk satu, keluar tepat satu.',n:'Mesin tarif ojek',v:{langit:1,a:'Mesin function dengan bola angka',s:{x:3,u:0},lt:14,l:(s,t)=>{s.u=(t*.28)%1;},d(p,s){const W=p.W,H=p.H,y=H*.5,u=s.u,g=p.g,f=2*s.x+5;g.fillStyle='#18171A';g.fillRect(0,y+22,W,8);const X=u<.33?W*(.02+u/.33*.3):u<.66?W*.5:W*(.68+(u-.66)/.34*.3);if(u<.33||u>.66){const kl=u>.66;g.fillStyle=kl?CO:BI;g.beginPath();g.arc(X,y,20,0,7);g.fill();p.tp(kl?nm(f):nm(s.x),X,y+7,{c:'#17131C',s:18,gl:'transparent'});}
  p.kotak('',.5,.46,{w:W*.34,h:H*.56,bg:'#241E33',r:20,g:KR});p.tp('f',W*.5,H*.36,{sf:1,s:38});const m=u<.33?0:u<.5?1:2;p.tp(['× 2','+ 5'][0],W*.44,H*.6,{s:19,c:u>.33&&u<.5?KN:AB});p.tp('+ 5',W*.56,H*.6,{s:19,c:u>=.5&&u<.66?KN:AB});p.tp('masuk',W*.13,y-34,{s:14,c:BI});p.tp('keluar',W*.87,y-34,{s:14,c:CO});if(u>.33&&u<.66)p.tp(u<.5?nm(s.x)+' × 2 = '+nm(2*s.x):nm(2*s.x)+' + 5 = '+nm(f),W*.5,H*.93,{c:KN,s:17});}},b:[
 T('Contohnya tarif ojek. Yang masuk jaraknya, yang keluar harganya. Aturannya **2 ribu per km, ditambah 5 ribu biaya awal**.',{x:3}),
 V('Masuk 3','3 × 2 = 6, terus 6 + 5 = **11**. Jadi bayar 11 ribu.',{x:3}),
 V('Masuk 1','1 × 2 + 5 = **7**. Angkanya ganti, aturannya tetep.',{x:1}),
 F(r`f(x)=2x+5`,'x itu **tempat kosong** yang bisa diisi angka apa aja. 2x artinya 2 kali x. Mesinnya dikasi nama f.'),
 J('$f(3)$ itu **bukan** f dikali 3. Dibaca **f of 3**, artinya hasil pas 3 dimasukin ke mesin f.',{x:3})]},
{k:'T',h:'Dua syarat biar sebuah aturan sah disebut function.',n:'Existence dan uniqueness',v:{a:'Panah dari set A ke set B',s:{m:0},d(p,s){const L=[.2,.4,.6,.8],m=round(s.m),W=p.W;p.kotak('',.24,.5,{w:W*.24,h:p.H*.86,bg:'rgba(124,200,242,.12)',g:BI,r:40});p.kotak('',.76,.5,{w:W*.24,h:p.H*.86,bg:'rgba(255,128,102,.12)',g:CO,r:40});p.tp('A',W*.06,p.H*.16,{sf:1,s:26,c:BI});p.tp('B',W*.94,p.H*.16,{sf:1,s:26,c:CO});
  const E=m===0?[[0,0],[1,0],[2,2],[3,1]]:m===1?[[0,0],[1,0],[3,1]]:[[0,0],[1,0],[2,2],[2,3],[3,1]];E.forEach(([a,b])=>p.panah(.29,L[a],.71,L[b],{c:m===2&&a===2?CO:KR,w:2.5,al:min(1,s.k*2)}));['a','b','c','d'].forEach((t,i)=>{const b=m&&i===2;p.bulat(.24,L[i],14,{isi:b?CO:BI,o:1});p.tp(t,W*.24,p.H*L[i]+6,{c:'#17131C',gl:'transparent',s:16});});['x','y','z','w'].forEach((t,i)=>{p.bulat(.76,L[i],14,{isi:KR,o:.9});p.tp(t,W*.76,p.H*L[i]+6,{c:'#17131C',gl:'transparent',s:16});});}},b:[
 D('A function $f:A\\to B$ is a rule which assigns each element in $A$ to a unique element in $B$.','Buat $a\\in A$, pasangannya di B ditulis $f(a)$ dan disebut [[image]] dari a.',{m:0}),
 V('Existence','**Setiap** a di A wajib punya jawaban di B. Di sini c gak punya panah, jadi **bukan function**.',{m:1}),
 V('Unique ness','Tiap a cuma boleh punya **satu** jawaban. Di sini c nunjuk ke dua tempat, jadi **bukan function** juga.',{m:2}),
 T('Yang boleh, **dua input beda dapet output yang sama**. Kayak a dan b yang dua duanya ke x. Dua orang beda boleh dapet nilai yang sama.',{m:0}),
 T('Contoh dari slide. Nilai lomba ≥ 80 dapet gold, 70 sampe di bawah 80 silver, 60 sampe di bawah 70 bronze, sisanya certificate. Tiap peserta pasti dapet, dan cuma dapet satu. Berarti itu function.')]},
{k:'P',h:'Ngecek dari gambar. Satu garis tegak cuma boleh kena sekali.',n:'Kenapa circle bukan function',v:{eq:1,x:[-3,3],y:[-2.2,2.2],a:'Garis tegak memotong grafik',s:{m:0,x:1},g:['x',-1.95,1.95],d(p,s){p.ax({});if(s.m<.5){p.f(x=>.35*x*x*x-x,-2.7,2.7);const y=.35*s.x**3-s.x;p.l(s.x,-2.2,s.x,2.2,{c:BI,w:3,d:1});p.d(s.x,y,{c:KN,r:9});}else if(s.m>1.5){const y=sqrt(max(0,4-s.x*s.x));p.par(t=>2*cos(t),t=>2*sin(t),0,PI,{c:KN,w:5});p.par(t=>2*cos(t),t=>2*sin(t),PI,2*PI,{c:CO,w:3,al:.55});p.l(s.x,0,s.x,2.2,{c:BI,w:3,d:1});p.d(s.x,y,{c:KN,r:9});p.t('atas, function',0,.85,{s:15,c:KN});p.t('bawah, function lain',0,-1,{s:15,c:CO});}else{p.par(t=>2*cos(t),t=>2*sin(t),0,2*PI);const y=sqrt(max(0,4-s.x*s.x));p.l(s.x,-2.2,s.x,2.2,{c:BI,w:3,d:1});p.d(s.x,y,{c:CO,r:9});p.d(s.x,-y,{c:CO,r:9});}}},b:[
 T('Garis tegak di posisi x artinya **masukin x ke mesin**. Titik potongnya itu jawabannya. Kalo kena sekali, jawabannya satu.',{m:0}),
 T('Circle $x^2+y^2=4$ kena **dua kali**. Di x = 1 ada dua y. Jadi circle utuh **bukan** function dari x.',{m:1}),
 T('Tapi setengah atasnya, $y=\\sqrt{4-x^2}$, function. Setengah bawahnya, $y=-\\sqrt{4-x^2}$, juga function. Trik motong ini kepake di Chapter 4, implicit differentiation.',{m:2})]}],
r:['Function itu aturan yang ngasi **setiap** input **tepat satu** output.','$f(3)$ dibaca f of 3, hasil pas 3 dimasukin.','Dua input boleh punya output sama. Satu input gak boleh punya dua output.'],
q:[['$f(x)=2x+5$. $f(6)$?',['17','13','25'],0,'2 × 6 + 5 = 17.',0,'Ganti x jadi 6, kali 2 dulu.'],
 ['Aturan "akar kuadrat dari x, plus dan minus" itu function?',['Bukan, jawabannya dua','Iya','Bukan, gak ada jawabannya'],0,'x = 4 ngasi 2 dan −2, jadi uniqueness nya gagal.',1,'Masukin 4. Ada berapa jawaban?'],
 ['Dua input beda ngasi output sama. Masih function?',['Masih','Enggak'],0,'Yang dilarang itu satu input dua output.',1]],
x:'Gak semua angka boleh masuk ke mesin. Topik berikutnya, **domain** dan **range**.'},

{id:'0-3',t:'Domain dan range',s:'Yang boleh masuk, yang bisa keluar',
p:[
{k:'T',h:'Domain itu pintu masuk. Range itu yang beneran keluar.',n:'Domain, codomain, range',v:{x:[-3.2,3.2],y:[-1.4,5],a:'Domain di sumbu x, range di sumbu y',s:{d:0,r:0},d(p,s){const f=x=>.5*x*x+.5;p.ax({x:[-2,2],y:[.5,2.5]});p.f(f,-2,2);p.d(-2,2.5,{r:6});p.d(2,2.5,{r:6});p.l(-2,0,2,0,{c:BI,w:9,al:s.d});p.l(0,.5,0,2.5,{c:CO,w:9,al:s.r});for(const x of[-2,-1,1,2]){p.l(x,0,x,f(x),{c:BI,w:1.5,d:1,al:s.d*.8});p.l(x,f(x),0,f(x),{c:CO,w:1.5,d:1,al:s.r*.8});}p.t('domain',1.2,0,{dy:-12,c:BI,al:s.d});p.t('range',0,1.6,{dx:12,a:'start',c:CO,al:s.r});}},b:[
 D('Let $f:A\\to B$ be a function. $A$ is the domain of $f$, $B$ is the codomain of $f$. The range of $f$ is the set of images $\\{f(x)\\mid x\\in A\\}$.','',{d:0,r:0}),
 V('Domain','Bayangannya di **sumbu x**. Semua yang boleh masuk.',{d:1}),
 V('Range','Bayangannya di **sumbu y**. Semua yang beneran keluar.',{r:1}),
 V('Codomain','Tempat yang **disediain** buat output. Range selalu subset dari codomain, bisa jadi lebih kecil.',{r:1}),
 T('Aturan mainnya di MA2002. Kalo domain gak ditulis, ambil **set paling gede** yang bikin rumusnya masih masuk akal. Kalo codomain gak ditulis, anggap $\\mathbb R$.',{d:1})]},
{k:'H',h:'Nyari domain. Cari yang bikin mesinnya rusak, terus buang.',n:'Pembagi 0 dan akar negatif',v:{x:[-2.5,3],y:[-3,4.2],a:'Grafik dengan asymptote di sepertiga',s:{m:0},d(p,s){if(s.m<.5){p.ax({x:[-2,-1,1,2],y:[2]});p.f(x=>2*x/(3*x-1),-2.5,.32);p.f(x=>2*x/(3*x-1),.345,3);p.l(1/3,-3,1/3,4.2,{c:CO,d:1});p.t('x = 1/3 ditolak',1/3,3.7,{dx:10,a:'start',c:CO});}else{p.ax({x:[-2,-1,1,2],y:[2]});p.f(x=>sqrt(max(0,2-x)),-2.5,2);p.l(-2.5,0,2,0,{c:BI,w:8});p.d(2,0,{c:BI,r:9});p.t('x ≤ 2',-.6,0,{dy:-14,c:BI});}}},b:[
 T('Cuma ada dua biang kerok utama di awal. **Pembagi gak boleh 0**, dan **isi akar genap gak boleh negatif**.',{m:0}),
 L([r`f(x)=\frac{2x}{3x-1}`,'Pecahan. Curigai bawahnya.',{m:0}],[r`3x-1=0\ \Rightarrow\ x=\tfrac13`,'Ini satu satunya x yang bikin rusak.'],[r`\text{domain}=\mathbb R\setminus\{\tfrac13\}`,'Semua real number kecuali 1/3.']),
 L([r`g(x)=\sqrt{2-x}`,'Akar. Isinya wajib ≥ 0.',{m:1}],[r`2-x\ge0\ \Rightarrow\ x\le2`,''],[r`\text{domain}=(-\infty,2]`,'Angka 2 ikut, karena $\\sqrt0=0$ sah.'])]},
{k:'H',h:'Nyari range. Tanya balik, y mana aja yang bisa didapet?',n:'Contoh slide, 2x per 3x − 1',v:{x:[-2.5,3],y:[-3,4.2],a:'Garis mendatar mencari x dari y',s:{y:1.6},g:['y',-2.8,4,(x,y)=>y],gt:'Tarik naik turun',d(p,s){const y=s.y,x=abs(3*y-2)<.03?NaN:y/(3*y-2);p.ax({x:[-2,-1,1,2],y:[2]});p.f(x=>2*x/(3*x-1),-2.5,.32);p.f(x=>2*x/(3*x-1),.345,3);p.l(-2.5,2/3,3,2/3,{c:CO,d:1});p.l(-2.5,y,3,y,{c:BI,w:2.5});if(isFinite(x)&&abs(x)<3){p.d(x,y,{c:KN,r:9});p.l(x,y,x,0,{c:KN,w:2,d:1});}p.besar('y = '+nm(y),isFinite(x)?'x = '+nm(x):'gak ada x',{s:26,y:24});}},b:[
 T('Caranya, tulis $y=f(x)$, terus **cari x nya**. Kalo buat suatu y ketemu x yang sah, y itu ada di range.',{y:1.6}),
 L([r`y=\frac{2x}{3x-1}`,'Mulai dari sini, targetnya x sendirian.',{y:1.6}],[r`y(3x-1)=2x`,'Kali silang.'],[r`3xy-y=2x`,'Buka kurung.'],[r`x(3y-2)=y`,'Kumpulin yang ada x di satu sisi.'],[r`x=\frac{y}{3y-2}`,'Ini jalan kecuali bawahnya 0.'],[r`3y-2=0\ \Rightarrow\ y=\tfrac23`,'Cuma y ini yang gak pernah ketemu x nya.',{y:.667}],[r`\text{range}=\mathbb R\setminus\{\tfrac23\}`,'']),
 T('Lihat gambarnya. Garis mendatar di $y=\\frac23$ gak pernah nyentuh curve. Itu yang nanti disebut **asymptote**.',{y:.667})]}],
r:['Domain, cari **pembagi 0** dan **akar negatif**, terus buang.','Range, tulis y = f(x), selesaiin buat x, lihat y mana yang gagal.','Range ⊆ codomain.'],
q:[['Domain dari $\\frac{1}{x-4}$?',['$\\mathbb R\\setminus\\{4\\}$','$\\mathbb R\\setminus\\{0\\}$','$(4,\\infty)$'],0,'Pembaginya 0 pas x = 4.',1,'Kapan bawahnya jadi 0?'],
 ['Domain dari $\\sqrt{x-3}$?',['$[3,\\infty)$','$(3,\\infty)$','$\\mathbb R$'],0,'Isi akar ≥ 0. Angka 3 ikut karena $\\sqrt0$ sah.',1,'x = 3 boleh gak?'],
 ['Range dari $x^2$?',['$[0,\\infty)$','$\\mathbb R$','$(0,\\infty)$'],0,'Kuadrat gak pernah negatif, dan 0 kena pas x = 0.',0],
 ['Range itu selalu?',['Subset dari codomain','Sama dengan codomain','Subset dari domain'],0,'Codomain cuma tempat yang disediain.',0]],
x:'Sekarang mesinnya digambar. **Graph** bikin kita bisa lihat semua input dan output sekaligus.'},

{id:'0-4',t:'Graph dan composite',s:'Gambar mesin, terus sambungin mesin',
p:[
{k:'G',h:'Graph itu tabel yang isinya lengkap.',n:'Dari tabel ke garis ke jalan',v:{x:[-.4,5],y:[-1,15],a:'Titik titik tarif ojek jadi garis',s:{n:1,g:0,c:-1,j:0},d(p,s){const f=x=>2*x+5;p.ax({x:[1,2,3,4],y:[5,7,9,11,13],nx:'x',ny:'f(x)'});const n=round(s.n);p.f(f,0,4.6,{al:s.g});for(let i=0;i<=min(4,n);i++){p.l(i,0,i,f(i),{c:CO,w:2,d:1,al:1-s.g*.7});p.d(i,f(i),{c:CO});}if(s.j>.02)p.mobil(f,x=>2,.6+3*s.j*s.k,{s:.55,al:s.j});}},b:[
 B(['x','0','1','2','3','4'],[['f(x)','5','7','9','11','13']]),
 T('Tiap pasangan masuk dan keluar jadi **satu point**. Point (3, 11) artinya masuk 3, keluar 11. Ke kanan input, ke atas output.',{n:4,g:0}),
 T('Jarak gak harus bulat. Ada 1.5 km, ada 2.73 km. Kalo semua digambar, titiknya rapet dan jadi garis.',{g:1}),
 D('The graph of $f$ is the set $G(f)=\\{(x,f(x))\\mid x\\in A\\}$.','Jadi graph itu **set** juga, isinya semua pasangan (x, f(x)).',{g:1}),
 T('Mulai dari sini, tiap graph kita anggap **jalan**. x itu posisi lu, f(x) itu tinggi jalannya. Semua pertanyaan kalkulus jadi soal jalan. Miringnya berapa, putus gak, luas tanah di bawahnya berapa.',{j:1})]},
{k:'T',h:'Dua function bisa ditambah, dikurang, dikali, dibagi.',n:'Domain nya ikut berubah',v:{x:[-3,3],y:[-2.5,5.2],a:'Dua kurva dan jumlahnya',s:{t:0,q:0,X:1.4},g:['X',-2.8,2.2],d(p,s){const f=x=>x*x/2,g=x=>x+1,X=s.X,q=round(s.q),hs=q===0?x=>f(x)+g(x):q===1?x=>f(x)/g(x):x=>f(x)*g(x);p.ax({x:[-2,2]});p.f(f,-3,3,{c:BI,w:2.5,al:.75});p.f(g,-3,3,{c:CO,w:2.5,al:.75});if(q===1){p.l(-1,-2.5,-1,5.2,{c:CO,d:1,w:2});p.f(hs,-3,-1.02,{c:KN,n:300});p.f(hs,-.98,3,{c:KN,n:300});p.d(-1,0,{h:1,c:CO});}else p.f(hs,-3,3,{c:KN,n:260});
  if(q===0){p.l(X,0,X,f(X),{c:BI,w:7});p.l(X,f(X),X,f(X)+g(X),{c:CO,w:7});}else p.l(X,0,X,hs(X),{c:KN,d:1,w:2});if(abs(X+1)>.05||q!==1)p.d(X,hs(X),{c:KN,r:8});const n=v=>nm(v,2);p.tp('f = '+n(f(X)),14,26,{a:'start',s:15,c:BI});p.tp('g = '+n(g(X)),14,48,{a:'start',s:15,c:CO});p.tp((q===0?'f + g = ':q===1?'f / g = ':'f × g = ')+(q===1&&abs(g(X))<.05?'gak ada':n(hs(X))),14,72,{a:'start',s:16,c:KN});}},b:[
 F(r`(f\pm g)(x)=f(x)\pm g(x)`,'Di tiap x, **tinggi f ditumpuk sama tinggi g**. Tarik garisnya, tumpukannya ikut. Domain nya $A\\cap B$, harus boleh masuk ke dua duanya.',{q:0,X:1.4}),
 F(r`(fg)(x)=f(x)g(x)`,'Tingginya **dikali**. Domain nya sama, $A\\cap B$.',{q:2,X:1.4}),
 F(r`\Big(\frac fg\Big)(x)=\frac{f(x)}{g(x)}`,'Tingginya **dibagi**. Di gambar, g = 0 pas x = −1, jadi x itu dibuang dari domain.',{q:1,X:1.4}),
 J('$fg$ itu **product**, dikali. Bukan composite. Slide sampe nulis Warning buat yang ini.',{q:2})]},
{k:'T',h:'Composite. Output mesin pertama langsung masuk mesin kedua.',n:'g ∘ f dibaca dari kanan',v:{langit:1,a:'Dua mesin yang disambung',s:{o:0,u:0},lt:16,l:(s,t)=>{s.u=(t*.24)%1;},d(p,s){const W=p.W,H=p.H,y=H*.5,u=s.u,o=s.o>.5,F1=o?['g','2x',v=>2*v,CO]:['f','+ 3',v=>v+3,BI],F2=o?['f','+ 3',v=>v+3,BI]:['g','2x',v=>2*v,CO],x=1,a=F1[2](x),b=F2[2](a);p.g.fillStyle='#18171A';p.g.fillRect(0,y+22,W,7);const X=u<.25?W*(u/.25*.2):u<.4?-99:u<.6?W*(.4+(u-.4)/.2*.2):u<.75?-99:W*(.82+(u-.75)/.25*.2),v=u<.3?x:u<.65?a:b;if(X>0){p.g.fillStyle=KN;p.g.beginPath();p.g.arc(X,y,18,0,7);p.g.fill();p.tp(nm(v),X,y+6,{c:'#17131C',gl:'transparent',s:17});}
  for(const [q,[n,t,,c]]of[[.3,F1],[.71,F2]]){p.kotak('',q,.46,{w:W*.2,h:H*.5,bg:'#241E33',g:c,r:16});p.tp(n,W*q,H*.4,{sf:1,s:34,c});p.tp(t,W*q,H*.6,{s:16});}p.tp(o?'(f ∘ g)(1) = f(g(1)) = 5':'(g ∘ f)(1) = g(f(1)) = 8',W/2,H*.93,{c:KN,s:16});}},b:[
 D('The composite of $f$ by $g$ is the function $(g\\circ f)(x):=g(f(x))$.','Yang **paling deket sama x** jalan duluan. Di $g\\circ f$, f dulu baru g.',{o:0}),
 T('Misal $f(x)=x+3$ dan $g(x)=2x$. Masukin 1. $f(1)=4$, terus $g(4)=8$. Jadi $(g\\circ f)(1)=8$.',{o:0}),
 T('Dibalik jadi $f\\circ g$. $g(1)=2$, terus $f(2)=5$. Beda. **In general, $f\\circ g\\ne g\\circ f$.** Pake kaos kaki terus sepatu beda sama sepatu terus kaos kaki.',{o:1}),
 T('Domain dari $g\\circ f$ punya **dua gerbang**. x harus boleh masuk f, dan f(x) harus boleh masuk g.',{o:0})]},
{k:'H',h:'Contoh slide. f(x) = √x, g(x) = √(2 − x), h(x) = 1/x.',n:'Cari composite dan domain nya',v:{x:[-3,6],y:[-1,1],a:'Dua syarat domain di garis angka',s:{a:-3,b:2,c:2,m:0,e:0},d(p,s){p.ax({x:[-2,0,2,4],y:null});const e=round(s.e),tt=[['gerbang 1, x ≤ 2','gerbang 2, selalu lolos'],['gerbang 1, x ≥ 0','gerbang 2, √x ≤ 2, jadi x ≤ 4'],['gerbang 1, x ≠ 0','gerbang 2, 1/x ≠ 0, selalu lolos']][e];p.l(max(-3,s.a),.45,min(6,s.b),.45,{c:BI,w:6});p.t(tt[0],-3,.45,{a:'start',dy:-10,c:BI,s:13});p.l(-3,-.45,min(6,s.c),-.45,{c:CO,w:6,al:s.m});p.t(tt[1],-3,-.45,{a:'start',dy:22,c:CO,s:13,al:s.m});p.l(max(-3,s.a),0,min(s.b,s.c),0,{c:KN,w:10,al:s.m});p.t('yang lolos dua duanya',6,0,{a:'end',dy:-12,s:13,c:KN,al:s.m*(e===2?0:1)});if(e===2){p.d(0,.45,{h:1,c:BI});p.d(0,0,{h:1,r:9});}else for(const x of e?[0,4]:[2])p.d(x,0,{c:KN,r:8});}},b:[
 L([r`(f\circ g)(x)=f(\sqrt{2-x})=\sqrt{\sqrt{2-x}}=\sqrt[4]{2-x}`,'Isi f dengan g(x).',{a:-3,b:2,c:6,m:1,e:0}],[r`x\le2\ \text{ and }\ \sqrt{2-x}\ge0`,'Gerbang 1 dari g. Gerbang 2 dari f, dan itu selalu lolos.'],[r`\text{domain}=\{x\mid x\le2\}`,'']),
 L([r`(g\circ f)(x)=g(\sqrt x)=\sqrt{2-\sqrt x}`,'Isi g dengan f(x).',{a:0,b:6,c:4,m:1,e:1}],[r`x\ge0\ \text{ and }\ \sqrt x\le2`,'Gerbang 1 dari f, gerbang 2 dari g.'],[r`\text{domain}=\{x\mid 0\le x\le4\}`,'Karena $\\sqrt x\\le2$ artinya $x\\le4$.']),
 L([r`(h\circ h)(x)=\frac{1}{1/x}=x`,'Kelihatannya aman buat semua x.',{a:-3,b:6,c:6,m:1,e:2}],[r`\text{domain}=\{x\mid x\ne0\}`,'Ternyata enggak. x = 0 udah ditolak di gerbang 1.']),
 J('Jangan nyari domain dari rumus yang **udah dirapihin**. $h\\circ h$ kelihatan cuma x, tapi 0 tetep gak boleh masuk.')]}],
r:['Graph itu semua point (x, f(x)). Anggap aja jalan.','$(g\\circ f)(x)=g(f(x))$, yang deket x jalan duluan.','Domain composite, lolos gerbang f **dan** f(x) lolos gerbang g.'],
q:[['$f(x)=x+1$, $g(x)=x^2$. $(g\\circ f)(2)$?',['9','5','8'],0,'f(2) = 3, terus g(3) = 9.',2,'f dulu yang jalan.'],
 ['$(f\\circ g)$ selalu sama dengan $(g\\circ f)$?',['Enggak','Iya'],0,'Biasanya beda. Urutan mesin ngaruh.',2],
 ['Domain dari $f/g$ harus buang?',['x yang bikin g(x) = 0','x yang bikin f(x) = 0','x negatif'],0,'Pembaginya gak boleh 0.',1],
 ['$\\frac{1}{1/x}$ punya domain?',['$\\mathbb R\\setminus\\{0\\}$','$\\mathbb R$','$(0,\\infty)$'],0,'x = 0 udah gagal di dalem.',3,'Lihat bentuk sebelum dirapihin.']],
x:'Lu udah bisa bikin dan nyambung mesin. Sekarang kenalan sama keluarga function yang bakal muncul terus.'},

{id:'0-5',t:'Keluarga function',s:'Lihat rumus, bayangin bentuknya',
p:[
{k:'T',h:'Absolute value function. Satu rumus, dua potong.',n:'Piecewise pertama lu',v:{x:[-3,3],y:[-1,3.2],a:'Grafik absolute value',s:{x:2},g:['x',-2.8,2.8],d(p,s){p.ax({x:[-2,-1,1,2],y:[1,2]});p.f(x=>-x,-3,0,{c:CO});p.f(x=>x,0,3,{c:BI});p.l(s.x,0,s.x,abs(s.x),{d:1,w:2});p.d(s.x,abs(s.x),{c:KN,r:9});p.t('−x',-2.2,2.2,{dx:18,dy:-6,c:CO});p.t('x',2.2,2.2,{dx:-18,dy:-6,c:BI});}},b:[
 F(r`|x|=\begin{cases}x,&\text{if }x\ge0,\\-x,&\text{if }x<0.\end{cases}`,'Kalo x udah positif, biarin. Kalo negatif, kasih minus biar jadi positif.',{x:2}),
 T('Coba x = −2. Karena −2 < 0, pake potongan bawah. −(−2) = 2. Bener, hasilnya positif.',{x:-2}),
 T('Domain $\\mathbb R$, range $[0,\\infty)$. Inget **pojok tajam** di 0. Di Chapter 4, pojok ini yang bikin derivative nya gak ada.',{x:0}),
 T('Function yang rumusnya dipecah per daerah gini disebut [[piecewise]]. Soal prof seneng banget naruh pertanyaan **pas di sambungannya**.',{x:0})]},
{k:'T',h:'Polynomial. Jalan yang selalu mulus dan gak pernah putus.',n:'Degree nentuin bentuk',v:{x:[-2.4,2.4],y:[-3,3.4],a:'Polynomial berbagai degree',s:{n:1},d(p,s){p.ax({x:[-2,-1,1,2]});const F=[x=>1-2*x/3,x=>2*x*x+2*x,x=>x**3-x+1,x=>x**4-3*x*x+x,x=>x**5+.3*x**4-2.8*x**3-.3*x*x+1.8*x],a=floor(s.n+.001)-1,u=s.n-1-a,f=F[jepit(a,0,4)],h=F[jepit(a+1,0,4)];p.f(x=>f(x)*(1-u)+h(x)*u);p.besar('degree',nm(round(s.n)),{});}},b:[
 D('A polynomial is a function of the form $P(x)=a_nx^n+a_{n-1}x^{n-1}+\\cdots+a_1x+a_0$. If $a_n\\ne0$, then $n$ is the degree of $P(x)$.','Cuma boleh pangkat bulat gak negatif, dikali angka, terus dijumlah.',{n:1}),
 V('Degree 1','**Linear**. Garis lurus.',{n:1}),V('Degree 2','**Quadratic**. Satu lembah atau satu puncak.',{n:2}),V('Degree 3','**Cubic**. Bisa punya satu puncak dan satu lembah.',{n:3}),V('Degree 4','**Quartic**.',{n:4}),V('Degree 5','**Quintic**.',{n:5}),
 T('Makin gede degree nya, makin banyak belokan yang **boleh** ada. Paling banyak n − 1 belokan.',{n:5})]},
{k:'T',h:'Rational dan algebraic. Mulai ada yang putus dan ada yang nyungsep.',n:'Polynomial dibagi polynomial',v:{x:[-4,5],y:[-4,7],a:'Rational function dengan asymptote',s:{m:0},d(p,s){p.ax({x:[-2,2,4]});if(s.m<.5){p.f(x=>2*x/(x-1),-4,.98);p.f(x=>2*x/(x-1),1.02,5);p.l(1,-4,1,7,{c:CO,d:1});p.l(-4,2,5,2,{c:BI,d:1});}else{p.f(x=>sqrt(x*x+1),-4,5);}}},b:[
 D('A rational function is a function of the form $R(x)=\\frac{P(x)}{Q(x)}$, where $P,Q$ are polynomials, $Q(x)$ is not identically zero.','Domain nya semua x yang $Q(x)\\ne0$. Contoh $\\frac{2x}{x-1}$, putus di x = 1.',{m:0}),
 T('Every polynomial is a rational function, ambil aja Q(x) = 1. Jadi keluarga ini lebih gede.',{m:0}),
 D('An algebraic function is constructed from polynomials using addition, subtraction, multiplication, division, taking roots, composite.','Contoh $\\sqrt{x^2+1}$. Dia algebraic tapi bukan rational. Semua polynomial dan rational function juga termasuk algebraic.',{m:1})]},
{k:'T',h:'Trigonometric functions. Jalan yang ngulang terus.',n:'sin, cos, tan sebagai graph',v:{x:[-7,7],y:[-2.4,2.4],a:'Grafik sinus, cosinus, tangen',s:{m:0},d(p,s){const m=round(s.m),G=(k,t)=>[k*PI/2,k*90+'°\n'+t];p.ax({x:m===2?[[-1.5*PI,'−270°'],[-PI/2,'−90°'],[PI/2,'90°'],[1.5*PI,'270°']]:[[-2*PI,'−360°\n−2π'],[-PI,'−180°\n−π'],[PI,'180°\nπ'],[2*PI,'360°\n2π']],y:[-1,1]});if(m===2)for(const k of[-1.5,-.5,.5,1.5])p.l(k*PI,-2.4,k*PI,2.4,{c:CO,d:1,w:2});p.f(sin,-7,7,{c:m===0?KN:KR,al:m===0?1:m===2?.1:.3,n:260});p.f(cos,-7,7,{c:m===1?KN:KR,al:m===1?1:m===2?.1:.3,n:260});if(m===2)p.f(tan,-7,7,{c:KN,n:900});}},b:[
 V('$\\sin x$','Domain $\\mathbb R$, range $[-1,1]$. Mulai dari 0, ngulang tiap $2\\pi$, yaitu 360°.',{m:0}),
 V('$\\cos x$','Bentuk yang sama, digeser. Mulai dari 1.',{m:1}),
 V('$\\tan x$','Meledak tiap $\\cos x=0$, di $\\pm\\frac{\\pi}{2}$ (90°), $\\pm\\frac{3\\pi}{2}$ (270°), dan seterusnya. Range nya $\\mathbb R$.',{m:2}),
 T('Kenapa ngulang? Karena x itu jalan muter di circle. Muter 360°, balik ke titik yang sama.',{m:0})]}],
r:['|x| itu piecewise, x kalo $x\\ge0$, −x kalo $x<0$.','Polynomial mulus di mana mana. Rational putus pas pembaginya 0.','sin dan cos selalu di antara −1 dan 1.'],
q:[['Kalo x = −7, |x| pake potongan mana?',['−x','x'],0,'−7 < 0, jadi |x| = −x = 7.',0],
 ['Degree dari $4x^3-x^5+2$?',['5','3','4'],0,'Pangkat paling gede yang koefisiennya gak 0.',1,'Cari pangkat paling gede, bukan yang ditulis duluan.'],
 ['$\\frac{x+1}{x^2-4}$ putus di?',['x = 2 dan x = −2','x = −1','x = 4'],0,'$x^2-4=0$ di ±2.',2,'Kapan pembaginya 0?'],
 ['Range dari $\\sin x$?',['$[-1,1]$','$\\mathbb R$','$(-1,1)$'],0,'−1 dan 1 beneran kena.',3]],
x:'Terakhir di chapter ini, cara ngomongin **bentuk**. Naik, turun, dan simetris.'},

{id:'0-6',t:'Increasing, even, odd',s:'Bahasa buat ngomongin bentuk',
p:[
{k:'T',h:'Increasing artinya makin ke kanan makin tinggi. Buat semua pasangan.',n:'Definisi pake a < b',v:{x:[-2,2],y:[-3,5],a:'Dua titik di kurva naik',s:{a:-1,b:.8,m:0},d(p,s){const f=s.m<.5?x=>x**3:s.m<1.5?x=>-(x**3)+2:x=>x*x;if(s.m>1.5){p.f(f,-2,0,{c:CO,w:7,al:.5});p.f(f,0,2,{c:KN,w:7,al:.5});p.t('turun',-1.75,1.2,{c:CO,s:14});p.t('naik',1.75,1.2,{c:KN,s:14});}p.ax({x:[-1,1]});p.f(f);for(const [x,n]of[[s.a,'a'],[s.b,'b']]){p.l(x,0,x,f(x),{c:BI,w:2,d:1});p.d(x,f(x),{c:KN,r:8});p.t(n,x,0,{dy:f(x)>0?20:-10,c:BI});p.t('f('+n+')',x,f(x),{dx:-28,dy:-6,c:CO});}}},b:[
 D('$f$ is increasing on a set $I$ if $a<b\\Rightarrow f(a)<f(b)$ for any $a,b\\in I$.','Ambil dua point mana pun, yang kanan **selalu** lebih tinggi. Contoh $x^3$.',{m:0,a:-1,b:.8}),
 D('$f$ is decreasing on a set $I$ if $a<b\\Rightarrow f(a)>f(b)$ for any $a,b\\in I$.','Yang kanan selalu lebih rendah. Contoh $-x^3+2$.',{m:1}),
 J('Increasing itu ditempelin ke **interval**, bukan ke satu point. $x^2$ gak increasing di $\\mathbb R$. Di gambar a < b, tapi f(a) malah lebih tinggi. Kalo cuma dilihat di $[0,\\infty)$, baru increasing.',{m:2,a:-1.5,b:.8}),
 T('Nanti di Chapter 5, lu bisa ngecek ini cuma dari tanda derivative. Sekarang pegang dulu definisinya, karena **proof** nya balik ke sini.',{m:0,a:-1,b:.8})]},
{k:'T',h:'Even itu cermin. Odd itu diputer setengah lingkaran.',n:'Masukin −x, lihat apa yang terjadi',v:{x:[-2.4,2.4],y:[-3.2,3.2],a:'Grafik even dan odd dengan pasangannya',s:{m:0,x:1.3},g:['x',.1,2.2,(x)=>abs(x)],d(p,s){const o=s.m>.5,f=o?x=>.5*x**3-.6*x:x=>.7*x*x-1.4;p.ax({});p.f(f);p.d(s.x,f(s.x),{c:BI,r:9});p.d(-s.x,f(-s.x),{c:CO,r:9});p.t('x',s.x,f(s.x),{dx:18,dy:4,c:BI});p.t('−x',-s.x,f(-s.x),{dx:-20,dy:4,c:CO});if(o)p.l(-s.x,f(-s.x),s.x,f(s.x),{c:KN,d:1,w:2.5});else{p.l(-s.x,f(s.x),s.x,f(s.x),{c:KN,d:1,w:2.5});p.l(0,-3.2,0,3.2,{c:KN,w:2,al:.7});}}},b:[
 D('$f$ is an even function if $f(-x)=f(x)$ for all $x$ in the domain of $f$.','Kiri dan kanan sama persis. Symmetric about the **y-axis**. Contoh $x^2$, $\\cos x$, $x^6$.',{m:0}),
 D('$f$ is an odd function if $f(-x)=-f(x)$ for all $x$ in the domain of $f$.','Tingginya kebalik. Symmetric about the **origin**. Contoh $x^3$, $\\sin x$, $x^5$.',{m:1}),
 L([r`f(x)=x^2\sin x`,'Even, odd, atau bukan dua duanya? Ganti x jadi −x.',{m:1}],[r`f(-x)=(-x)^2\sin(-x)`,''],[r`=x^2\cdot(-\sin x)=-f(x)`,'Hasilnya minus dari aslinya. Jadi **odd**.']),
 T('Power function $x^n$ gampang diinget. n ganjil, odd. n genap, even. Dari situ namanya.')]},
{k:'P',h:'Function yang domain nya simetris terhadap 0 bisa dipecah jadi even ditambah odd, cuma satu cara.',n:'Contoh slide dan buktinya',v:{x:[-2,2],y:[-3,4],a:'Satu fungsi dipecah jadi bagian even dan odd',s:{e:0,o:0},d(p,s){const f=x=>.5*x**3+.6*x*x-.8*x-.4,E=x=>(f(x)+f(-x))/2,O=x=>(f(x)-f(-x))/2;p.ax({});p.f(f);p.f(E,-2,2,{c:BI,al:s.e});p.f(O,-2,2,{c:CO,al:s.o});p.t('even',-1.6,E(-1.6),{dy:-12,c:BI,al:s.e});p.t('odd',1.6,O(1.6),{dy:24,c:CO,al:s.o});}},b:[
 L([r`P(x)=3x^6+x^5-2x^4+7x^3+2x^2-x-1`,'Pisahin pangkat genap sama pangkat ganjil.'],[r`f(x)=3x^6-2x^4+2x^2-1`,'Semua pangkat genap, ini **even**. Angka −1 itu pangkat 0, genap juga.',{e:1}],[r`g(x)=x^5+7x^3-x`,'Semua pangkat ganjil, ini **odd**.',{o:1}]),
 T('Kalo bukan polynomial? Tetep bisa, asal domain nya simetris terhadap 0.',{e:1,o:1}),
 F(r`f(x)=\underbrace{\frac{f(x)+f(-x)}{2}}_{\text{even}}+\underbrace{\frac{f(x)-f(-x)}{2}}_{\text{odd}}`,'Coba ganti x jadi −x di tiap potong. Yang kiri gak berubah, yang kanan jadi minus.'),
 T('Kepakenya di Chapter 6. Integral odd function dari −a ke a selalu **0**, karena kiri dan kanan saling ngapus.')]}],
r:['Increasing, a < b ⇒ f(a) < f(b), buat **semua** pasangan di interval itu.','Even f(−x) = f(x), cermin y-axis. Odd f(−x) = −f(x), putar di origin.','Ngeceknya selalu sama, ganti x jadi −x.'],
q:[['$x^4+x^2$ itu?',['Even','Odd','Bukan dua duanya'],0,'Semua pangkatnya genap.',1],
 ['$x^3+1$ itu?',['Bukan dua duanya','Odd','Even'],0,'f(−x) = −x³ + 1. Itu bukan f(x), bukan juga −f(x).',1,'Angka 1 itu pangkat 0, genap. Jadi campuran.'],
 ['$x^2$ increasing di?',['$[0,\\infty)$','$\\mathbb R$','$(-\\infty,0]$'],0,'Di kiri 0 dia turun.',0],
 ['Odd function yang didefinisikan di 0 pasti punya $f(0)=$?',['0','1','Bebas'],0,'f(−0) = −f(0), jadi f(0) = −f(0), cuma bisa 0.',1,'Masukin x = 0 ke f(−x) = −f(x).']],
x:'**Chapter 0 kelar.** Lu punya jalan. Chapter 1 buka dengan satu pertanyaan sederhana yang ternyata ribet. Di satu point, jalannya semiring apa?'}
],{set:'Kumpulan objek. Urutan gak ngaruh.',element:'Isi dari sebuah set. $x\\in A$.',subset:'$A\\subseteq B$, semua isi A ada di B.',function:'Aturan yang ngasi setiap element di domain **tepat satu** pasangan di codomain.',image:'Hasil dari satu input. Image dari a itu f(a).',domain:'Semua input yang boleh masuk.',codomain:'Tempat yang disediain buat output.',range:'Semua output yang beneran keluar. Subset dari codomain.','closed interval':'$[a,b]$, dua ujungnya ikut.','open interval':'$(a,b)$, dua ujungnya gak ikut.',graph:'Semua point (x, f(x)).',composite:'$(g\\circ f)(x)=g(f(x))$. Output f masuk ke g.',piecewise:'Function yang rumusnya beda per daerah.',polynomial:'Jumlah dari pangkat bulat x yang dikali angka. $a_nx^n+\\cdots+a_0$.',degree:'Pangkat paling gede di polynomial.','rational function':'Polynomial dibagi polynomial.',increasing:'Makin ke kanan makin tinggi. $a<b\\Rightarrow f(a)<f(b)$.',decreasing:'Makin ke kanan makin rendah. $a<b\\Rightarrow f(a)>f(b)$.',even:'$f(-x)=f(x)$. Cermin di y-axis.',odd:'$f(-x)=-f(x)$. Simetris di origin.'});
SOAL['0']=[
 ()=>{const a=acak(2,5),b=acak(1,9),x=acak(2,8);return susun(`$f(x)=${a}x+${b}$. $f(${x})$?`,a*x+b,[a+x+b,a*x-b,a*(x+b)],`${a} × ${x} = ${a*x}, tambah ${b}.`);},
 ()=>{const a=acak(1,5),x=acak(1,4),fg=(x+a)**2,gf=x*x+a;return susun(`$f(x)=x+${a}$, $g(x)=x^2$. $(g\\circ f)(${x})$?`,fg,[gf,x+a,fg+a],`f dulu, dapet ${x+a}. Terus dikuadratin.`);},
 ()=>{const a=acak(2,9),k=acak(0,1),b=k?`$[${a},\\infty)$`:`$\\mathbb R\\setminus\\{${a}\\}$`,o=kocok([`$[${a},\\infty)$`,`$\\mathbb R\\setminus\\{${a}\\}$`,`$(${a},\\infty)$`]);return [k?`Domain $\\sqrt{x-${a}}$?`:`Domain $\\frac{1}{x-${a}}$?`,o,o.indexOf(b),k?'Isi akar harus ≥ 0, ujungnya ikut.':'Cuma satu angka yang bikin pembaginya 0.'];},
 ()=>{const T=[['x^3','Odd'],['x^4','Even'],['\\cos x','Even'],['\\sin x','Odd'],['x^2+x','Bukan dua duanya'],['x^5-x','Odd'],['|x|','Even'],['x\\cos x','Odd'],['x^3+2','Bukan dua duanya']],q=ambil(T),o=['Even','Odd','Bukan dua duanya'];return [`$${q[0]}$ itu?`,o,o.indexOf(q[1]),'Ganti x jadi −x, bandingin sama aslinya.'];}];
}
