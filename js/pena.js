// Pena gambar di kanvas. Koordinatnya koordinat matematika, jadi isi halaman tinggal bilang gambar apa di mana
function pena(host,v,sky){
  const c=el('canvas');c.setAttribute('role','img');c.setAttribute('aria-label',v.a||'Gambar');host.append(c);
  const g=c.getContext('2d');let W=0,H=0,x0,x1,y0,y1,kx,ky,ox,oy;
  const label=(s,X,Y,a)=>{const al=g.globalAlpha,q=String(s).split('\n'),rd=Atur.rad()&&/°/.test(q[0]),[u,w]=rd&&q[1]?[q[1],q[0]]:[Atur.teks(q[0]),q[1]];ahir.push(()=>{g.save();g.globalAlpha=al;p.tp(u,X,Y,{c:AB,s:13,a,gl:'rgba(20,19,24,.9)'});if(w)p.tp(w,X,Y+14,{mentah:1,c:AB,s:11,a,al:.8,gl:'rgba(20,19,24,.9)'});g.restore();});};
  const o1=(o,f)=>{g.save();g.globalAlpha*=o.al??1;if((o.al??1)>0.004)f();g.restore();};
  let ahir=[];const p={g,c,sky,get W(){return W;},get H(){return H;},
    X:x=>ox+(x-x0)*kx,Y:y=>oy-(y-y0)*ky,ix:a=>x0+(a-ox)/kx,iy:b=>y0+(oy-b)/ky,
    lihat(a,b,e,f,eq){x0=a;x1=b;y0=e;y1=f;const l=20,la=v.pl??(!eq&&a>-.05*(b-a)&&a<=.001*(b-a)+1e-9&&a>=0?44:20),t=18,bw=v.pb??30,w=W-l-la,h=H-t-bw;kx=w/(b-a);ky=h/(f-e);if(eq){kx=ky=min(kx,ky);}ox=la+(w-kx*(b-a))/2;oy=H-bw-(h-ky*(f-e))/2;},
    mulai(s){const q=min(devicePixelRatio||1,2);W=host.clientWidth;H=host.clientHeight;const a=round(W*q),b=round(H*q);if(c.width!==a||c.height!==b){c.width=a;c.height=b;}g.setTransform(q,0,0,q,0,0);g.clearRect(0,0,W,H);ahir=[];
      const k=v.cam?v.cam(s,W/H):[...(v.x||[-1,1]),...(v.y||[-1,1])];p.lihat(...k,v.eq);g.lineCap='round';g.lineJoin='round';},
    // angka sumbu ditulis paling akhir, biar gak ketutup kurva atau titik
    tutup(){for(const f of ahir)f();ahir=[];},
    // x pangkat a, o.s ukuran huruf
    pk(b,e,X,Y,o={}){const z=o.s||28;g.font=`400 ${z}px "Instrument Serif",Georgia,serif`;const w=g.measureText(b).width,u=z*.62;g.font=`400 ${u}px "Instrument Serif",Georgia,serif`;const v=g.measureText(e).width,x=X-(w+v+1)/2;p.tp(b,x,Y,{...o,sf:1,s:z,a:'start'});p.tp(e,x+w+1,Y-z*.36,{...o,sf:1,s:u,a:'start'});},
    // sumbu, o.x o.y daftar angka yang ditulis, o.nx o.ny nama sumbu
    ax(o={}){o1({al:o.al??1},()=>{g.strokeStyle='rgba(220,214,235,.075)';g.lineWidth=1;g.beginPath();for(const t of o.x||[]){const a=Array.isArray(t)?t[0]:t;if(a!==0){g.moveTo(p.X(a),p.Y(y0));g.lineTo(p.X(a),p.Y(y1));}}if(o.y!==null)for(const t of o.y||[]){const a=Array.isArray(t)?t[0]:t;if(a!==0){g.moveTo(p.X(x0),p.Y(a));g.lineTo(p.X(x1),p.Y(a));}}g.stroke();g.strokeStyle='rgba(220,214,235,.42)';g.lineWidth=1.5;const Yo=p.Y(jepit(0,y0,y1)),Xo=p.X(jepit(0,x0,x1));g.beginPath();g.moveTo(p.X(x0)-8,Yo);g.lineTo(p.X(x1)+8,Yo);if(o.y!==null){g.moveTo(Xo,p.Y(y0)+8);g.lineTo(Xo,p.Y(y1)-8);}g.stroke();
      for(const t of o.x||[]){const [a,s]=Array.isArray(t)?t:[t,nm(t)];label(s,p.X(a),p.Y(jepit(0,y0,y1))+22,'center');g.fillStyle=AB;g.fillRect(p.X(a)-.75,Yo-3,1.5,6);}
      for(const t of o.y||[]){const [a,s]=Array.isArray(t)?t:[t,nm(t)];label(s,p.X(jepit(0,x0,x1))-8,p.Y(a)+5,'end');g.fillStyle=AB;g.fillRect(Xo-3,p.Y(a)-.75,6,1.5);}
      if(o.nx)p.t(o.nx,x1,jepit(0,y0,y1),{c:AB,dy:-9,s:13,a:'end'});if(o.ny)p.t(o.ny,jepit(0,x0,x1),y1,{c:AB,dx:9,dy:4,s:13,a:'start'});});},
    jalur(f,a,b,n=180){g.beginPath();let up=1,ly=0;for(let i=0;i<=n;i++){const x=a+(b-a)*i/n,y=f(x),Yv=p.Y(y);if(!isFinite(y)||Yv<-H*3||Yv>H*4){up=1;continue;}if(!up&&abs(Yv-ly)>H*1.3)up=1;up?g.moveTo(p.X(x),Yv):g.lineTo(p.X(x),Yv);up=0;ly=Yv;}},
    f(f,a=x0,b=x1,o={}){o1(o,()=>{g.strokeStyle=o.c||KR;g.lineWidth=o.w||4;if(o.d)g.setLineDash(o.d===1?[2,8]:o.d);p.jalur(f,a,b,o.n);if(!o.d&&g.lineWidth>=3){const w=g.lineWidth,l=g.globalAlpha;g.globalAlpha=l*.1;g.lineWidth=w*3;g.stroke();g.globalAlpha=l;g.lineWidth=w;}g.stroke();});},
    // kurva parameter
    par(fx,fy,a,b,o={}){o1(o,()=>{g.strokeStyle=o.c||KR;g.lineWidth=o.w||4;if(o.d)g.setLineDash([2,8]);g.beginPath();for(let i=0;i<=120;i++){const t=a+(b-a)*i/120;i?g.lineTo(p.X(fx(t)),p.Y(fy(t))):g.moveTo(p.X(fx(t)),p.Y(fy(t)));}if(o.isi){g.fillStyle=o.isi;g.fill();}g.stroke();});},
    l(a,b,d,e,o={}){o1(o,()=>{g.strokeStyle=o.c||KR;g.lineWidth=o.w||3;if(o.d)g.setLineDash([2,8]);g.beginPath();g.moveTo(p.X(a),p.Y(b));g.lineTo(p.X(d),p.Y(e));g.stroke();if(o.ar)p.ujung(p.X(a),p.Y(b),p.X(d),p.Y(e),o.c||KR);});},
    ujung(a,b,d,e,col){const t=Math.atan2(e-b,d-a);g.setLineDash([]);g.fillStyle=col;g.beginPath();g.moveTo(d,e);g.lineTo(d-11*cos(t-.45),e-11*sin(t-.45));g.lineTo(d-11*cos(t+.45),e-11*sin(t+.45));g.fill();},
    a(f,a,b,o={}){if(b<=a)return;o1({al:(o.al??1)*(o.o??.42)},()=>{const n=100,C=o.c||UN;let hi=1e9,lo=-1e9;for(let i=0;i<=12;i++){const x=a+(b-a)*i/12,u=p.Y(f(x)),w=p.Y(o.g?o.g(x):0);if(isFinite(u)&&isFinite(w)){hi=min(hi,u,w);lo=max(lo,u,w);}}hi=jepit(hi,0,H);lo=jepit(lo,0,H);if(lo-hi>8){const w=g.createLinearGradient(0,hi,0,lo);w.addColorStop(0,campur(C,'#FFFFFF',.16));w.addColorStop(1,campur(C,'#16131F',.42));g.fillStyle=w;}else g.fillStyle=C;g.beginPath();for(let i=0;i<=n;i++){const x=a+(b-a)*i/n,Y=jepit(p.Y(f(x)),-H,2*H);i?g.lineTo(p.X(x),Y):g.moveTo(p.X(x),Y);}for(let i=n;i>=0;i--){const x=a+(b-a)*i/n;g.lineTo(p.X(x),jepit(p.Y(o.g?o.g(x):0),-H,2*H));}g.fill();});},
    r(a,b,d,e,o={}){o1(o,()=>{const x=p.X(min(a,d)),y=p.Y(max(b,e)),w=abs(p.X(d)-p.X(a)),h=abs(p.Y(e)-p.Y(b));g.globalAlpha*=o.o??.42;g.fillStyle=o.c||UN;g.fillRect(x,y,w,h);g.globalAlpha=(o.al??1)*.9;if(o.w!==0){g.strokeStyle=o.c||UN;g.lineWidth=o.w||1.5;g.strokeRect(x,y,w,h);}});},
    d(x,y,o={}){o1(o,()=>{g.beginPath();g.arc(p.X(x),p.Y(y),o.r||7,0,7);if(o.h){g.fillStyle=o.bg||sky.s[1];g.fill();g.strokeStyle=o.c||KN;g.lineWidth=3;g.stroke();}else{const l=g.globalAlpha;g.fillStyle=o.c||KR;g.globalAlpha=l*.2;g.arc(p.X(x),p.Y(y),(o.r||7)*1.9,0,7);g.fill();g.globalAlpha=l;g.beginPath();g.arc(p.X(x),p.Y(y),o.r||7,0,7);g.fill();}});},
    t(s,x,y,o={}){p.tp(s,p.X(x)+(o.dx||0),p.Y(y)+(o.dy||0),o);},
    tp(s,X,Y,o={}){if(!o.mentah)s=Atur.teks(s);o1(o,()=>{g.font=o.sf?`400 ${o.s||26}px "Instrument Serif",Georgia,serif`:`500 ${o.s||15}px Inter,system-ui,sans-serif`;g.textAlign=o.a||'center';g.lineWidth=4;g.strokeStyle=o.gl||'rgba(14,12,28,.66)';g.strokeText(s,X,Y);g.fillStyle=o.c||KR;g.fillText(s,X,Y);});},
    // garis miring lewat satu titik, panjang dalam piksel
    m(x,y,s,L,o={}){const a=kx,b=s*ky,n=hypot(a,b)||1,dx=a/n*L,dy=b/n*L;o1(o,()=>{g.strokeStyle=o.c||KN;g.lineWidth=o.w||4;if(o.d)g.setLineDash([2,8]);g.beginPath();g.moveTo(p.X(x)-dx*(o.kiri??1),p.Y(y)+dy*(o.kiri??1));g.lineTo(p.X(x)+dx,p.Y(y)-dy);g.stroke();});},
    besar(k,val,o={}){const x=o.x??18,y=o.y??30;p.tp(k,x,y,{a:o.a||'start',c:AB,s:14,al:o.al});p.tp(val,x,y+36,{a:o.a||'start',sf:1,s:o.s||38,c:o.c||KN,al:o.al});},
    riem(f,a,b,n,o={}){n=max(1,round(n));const h=(b-a)/n;for(let i=0;i<n;i++){const x=a+i*h,y=f(o.m==='r'?x+h:o.m==='m'?x+h/2:x);p.r(x,0,x+h,y,{c:o.c||UN,w:n>60?0:1.2,al:o.al,o:o.o});}},
    bintang(n=42,t=.62){for(let k=0;k<n;k++){g.globalAlpha=.2+(k%5)*.12;g.fillStyle=KR;g.beginPath();g.arc((k*97%101)/101*W,(k*53%89)/89*H*t,.6+(k%4)*.35,0,7);g.fill();}g.globalAlpha=1;},
    bulan(fx=.85,y=44,R=16){g.fillStyle='#FFF3DA';g.beginPath();g.arc(W*fx,y,R,0,7);g.fill();g.fillStyle=campur(sky.s[0],sky.s[1],.2);g.beginPath();g.arc(W*fx-R*.48,y-R*.3,R*.9,0,7);g.fill();},
    tanah(f,o={}){g.fillStyle=o.c||sky.h[1];g.beginPath();g.moveTo(0,H);for(let k=0;k<=W;k+=4)g.lineTo(k,p.Y(f(p.ix(k))));g.lineTo(W,H);g.fill();},
    mobil(f,df,x,o={}){const a=atan(df(x)*ky/kx),s=o.s||.72;p.mp(p.X(x),p.Y(f(x)),a,s,p.X(x)/9/s,o);},
    mp(cx,cy,a,s,rl,o={}){o1(o,()=>{const Lm=175*s,ux=cos(a),uy=-sin(a),lx=cx+ux*33*s+uy*19*s,ly=cy+uy*33*s-ux*19*s;if(o.lampu!==0){const w=g.createRadialGradient(lx,ly,2,lx,ly,Lm);w.addColorStop(0,'rgba(255,205,100,.8)');w.addColorStop(1,'rgba(255,194,74,0)');g.fillStyle=w;g.beginPath();g.moveTo(lx,ly);g.lineTo(lx+cos(a+.17)*Lm,ly-sin(a+.17)*Lm);g.lineTo(lx+cos(a-.17)*Lm,ly-sin(a-.17)*Lm);g.fill();}
      g.translate(cx,cy-1);g.rotate(-a);g.scale(s,s);g.fillStyle=o.c||KR;g.beginPath();g.roundRect(-33,-25,66,16,6);g.fill();g.fillStyle=campur(o.c||KR,'#6B5A50',.16);g.beginPath();g.moveTo(-21,-24);g.quadraticCurveTo(-17,-41,-9,-41);g.lineTo(7,-41);g.quadraticCurveTo(14,-41,20,-24);g.fill();
      g.fillStyle='#36406F';g.beginPath();g.moveTo(-15,-26);g.lineTo(-10,-37);g.lineTo(-3,-37);g.lineTo(-3,-26);g.moveTo(1,-26);g.lineTo(1,-37);g.lineTo(6,-37);g.lineTo(13,-26);g.fill();g.fillStyle='#FFF1C4';g.beginPath();g.roundRect(28,-22,6,6,2);g.fill();
      for(const q of[-19,19]){g.save();g.translate(q,-8);g.rotate(rl);g.fillStyle='#0B0B12';g.beginPath();g.arc(0,0,8.5,0,7);g.fill();g.strokeStyle='#C9CBD8';g.lineWidth=1.6;for(let k=0;k<3;k++){const t=k*PI/3;g.beginPath();g.moveTo(-6*cos(t),-6*sin(t));g.lineTo(6*cos(t),6*sin(t));g.stroke();}g.restore();}});},
    // diagram, fx fy pecahan lebar dan tinggi panggung
    kotak(s,fx,fy,o={}){o1(o,()=>{const z=o.s||15;g.font=o.sf?`400 ${z}px "Instrument Serif",Georgia,serif`:`500 ${z}px Inter,system-ui,sans-serif`;const L=String(s).split('\n'),w=o.w||max(...L.map(q=>g.measureText(q).width))+26,h=o.h||L.length*z*1.3+18,x=fx*W-w/2,y=fy*H-h/2;g.fillStyle=o.bg||'rgba(24,23,27,.72)';g.beginPath();g.roundRect(x,y,w,h,o.r??12);g.fill();if(o.g){g.strokeStyle=o.g;g.lineWidth=2.5;g.stroke();}g.fillStyle=o.c||KR;g.textAlign='center';L.forEach((q,i)=>g.fillText(q,fx*W,fy*H+(i-(L.length-1)/2)*z*1.3+z*.35));});},
    panah(a,b,d,e,o={}){o1(o,()=>{g.strokeStyle=o.c||KR;g.lineWidth=o.w||2.5;if(o.d)g.setLineDash([2,7]);const x=a*W,y=b*H,X=d*W,Y=e*H;g.beginPath();g.moveTo(x,y);if(o.k){const cx=(x+X)/2+(Y-y)*o.k,cy=(y+Y)/2-(X-x)*o.k;g.quadraticCurveTo(cx,cy,X,Y);g.stroke();p.ujung(cx,cy,X,Y,o.c||KR);}else{g.lineTo(X,Y);g.stroke();p.ujung(x,y,X,Y,o.c||KR);}});},
    bulat(fx,fy,R,o={}){o1(o,()=>{g.beginPath();g.arc(fx*W,fy*H,R,0,7);if(o.isi){g.save();g.globalAlpha*=o.o??.35;g.fillStyle=o.isi;g.fill();g.restore();}if(o.c){g.strokeStyle=o.c;g.lineWidth=o.w||3;g.stroke();}});},
    // 3D ringan tanpa WebGL. Muka digambar dari yang paling jauh
    tiga(M,q){const cy=cos(q.yaw),sy=sin(q.yaw),cp=cos(q.pit),spp=sin(q.pit),pr=(u)=>{const x=u[0]*cy+u[2]*sy,z=-u[0]*sy+u[2]*cy,y=u[1]*cp-z*spp,zz=u[1]*spp+z*cp;const k=q.d/(q.d-zz);return [q.x+x*q.s*k,q.y-y*q.s*k,zz];};
      // bayangan lembut di lantai, cuma kalau dilihat dari samping atas
      if(q.lt){let a=1e9,b=-1e9,e=1e9,f=-1e9,l=1e9;for(const m of M)if(m.n&&(m.al??1)>.2)for(const u of m.p){a=min(a,u[0]);b=max(b,u[0]);e=min(e,u[2]);f=max(f,u[2]);l=min(l,u[1]);}
        if(b>a){const o=pr([(a+b)/2,l-.12,(e+f)/2]),R=hypot((b-a)*cy,(f-e)*sy)/2*q.s*1.22+6,r2=max(4,hypot((b-a)*sy,(f-e)*cy)/2*q.s*spp*1.22+4);g.save();g.translate(o[0],o[1]);g.scale(1,r2/R);const w=g.createRadialGradient(0,0,R*.1,0,0,R);w.addColorStop(0,`rgba(4,3,8,${.62*q.lt})`);w.addColorStop(.6,`rgba(4,3,8,${.3*q.lt})`);w.addColorStop(1,'rgba(4,3,8,0)');g.fillStyle=w;g.beginPath();g.arc(0,0,R,0,7);g.fill();g.restore();}}
      if(W<2||H<2)return pr;const G=GL3.gambar(M,q,W,H,min(devicePixelRatio||1,2));if(G){g.drawImage(G,0,0,W,H);return pr;}
      const A=M.map(m=>{const P=m.p.map(pr);let z=0;for(const u of P)z+=u[2];let br=1;if(m.n){const nx=m.n[0]*cy+m.n[2]*sy,nz=-m.n[0]*sy+m.n[2]*cy,ny=m.n[1]*cp-nz*spp,nzz=m.n[1]*spp+nz*cp;br=.5+.5*max(0,abs(nx*-.35+ny*.72+nzz*.6));}return {P,z:z/P.length+(m.z||0),m,br};}).sort((a,b)=>a.z-b.z);
      for(const f of A){g.globalAlpha=f.m.al??1;g.beginPath();f.P.forEach((u,i)=>i?g.lineTo(u[0],u[1]):g.moveTo(u[0],u[1]));if(f.m.l){g.strokeStyle=f.m.c;g.lineWidth=f.m.l;g.stroke();}else{g.closePath();const c=f.m.n?campur('#120E22',f.m.c,f.br):f.m.c;g.fillStyle=c;g.fill();if(f.m.e){g.strokeStyle=f.m.e;g.lineWidth=.8;g.stroke();}else if((f.m.al??1)===1){g.strokeStyle=c;g.lineWidth=.7;g.stroke();}}}g.globalAlpha=1;return pr;}
  };
  return p;
}
// Benda putar. ro jari luar, ri jari dalam, sumbu x atau y, sudut sampai ang. N itu arah muka di tiap titik, biar cahayanya halus
function putar(ro,a,b,ang,o={}){const M=[],nx=o.nx||36,na=max(2,round((o.na||26)*1.5*ang/(2*PI))),Y=o.sb==='y',pt=(x,R,t)=>Y?[R*cos(t),x,R*sin(t)]:[x,R*cos(t),R*sin(t)],c=o.c||UN,ri=o.ri,E=(b-a)*1e-3;
  const mr=f=>u=>{const p=jepit(u-E,a,b),q=jepit(u+E,a,b),v=(f(q)-f(p))/(q-p);return isFinite(v)?jepit(v,-40,40):0;},arah=(m,t,g)=>{const h=hypot(1,m)*g;return Y?[cos(t)/h,-m/h,sin(t)/h]:[-m/h,cos(t)/h,sin(t)/h];},so=mr(ro),si=ri&&mr(ri);
  for(let i=0;i<nx;i++){const u=a+(b-a)*i/nx,w=a+(b-a)*(i+1)/nx,ru=ro(u),rw=ro(w),su=so(u),sw=so(w),iu=ri?ri(u):0,iw=ri?ri(w):0,ju=ri?si(u):0,jw=ri?si(w):0;for(let j=0;j<na;j++){const t=ang*j/na,s=ang*(j+1)/na;
    const N=[arah(su,t,1),arah(sw,t,1),arah(sw,s,1),arah(su,s,1)];M.push({p:[pt(u,ru,t),pt(w,rw,t),pt(w,rw,s),pt(u,ru,s)],n:N[0],N,c,al:o.al});
    if(ri&&ru+rw>0){const K=[arah(ju,t,-1),arah(jw,t,-1),arah(jw,s,-1),arah(ju,s,-1)];M.push({p:[pt(u,iu,t),pt(w,iw,t),pt(w,iw,s),pt(u,iu,s)],n:K[0],N:K,c:o.ci||campur(c,'#2B2146',.35),al:o.al});}}
  }
  for(const [x,d]of[[a,-1],[b,1]])for(let j=0;j<na;j++){const t=ang*j/na,s=ang*(j+1)/na,q=ri?ri(x):0;if(ro(x)>.001)M.push({p:[pt(x,q,t),pt(x,ro(x),t),pt(x,ro(x),s),pt(x,q,s)],n:Y?[0,d,0]:[d,0,0],c:o.cs||campur(c,KR,.25),al:o.al});}
  if(ang<2*PI-.01)for(const t of[0,ang])for(let i=0;i<nx;i++){const u=a+(b-a)*i/nx,w=a+(b-a)*(i+1)/nx;M.push({p:[pt(u,ri?ri(u):0,t),pt(w,ri?ri(w):0,t),pt(w,ro(w),t),pt(u,ro(u),t)],n:Y?[-sin(t),0,cos(t)]:[0,-sin(t),cos(t)],c:o.cp||KN,al:(o.al??1)*.9});}
  return M;}

// balok 3D buat p.tiga
function balok3(M,x0,y0,z0,x1,y1,z1,c,al){const f=(n,...P)=>M.push({p:P,n,c,al});f([1,0,0],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1],[x1,y0,z1]);f([-1,0,0],[x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0]);f([0,1,0],[x0,y1,z0],[x0,y1,z1],[x1,y1,z1],[x1,y1,z0]);f([0,-1,0],[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1]);f([0,0,1],[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]);f([0,0,-1],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0],[x1,y0,z0]);}
