// Benda 3D dengan cahaya beneran. Digambar kartu grafis, terus ditempel ke kanvas biasa. Kalau HP nya gak bisa, pena.js pakai cara lama
const GL3=(()=>{
  let g=null,c=null,pr,buf,U={},A={},mati=0,cap=0,D=null;const S=17,CW={};
  const warna=h=>CW[h]||(CW[h]=h[0]==='#'?[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255):(h.match(/[\d.]+/g)||[1,1,1]).slice(0,3).map(v=>v/255));
  const VS=`attribute vec3 aP,aN,aO;attribute vec4 aC;attribute vec4 aX;uniform vec4 uR;uniform vec4 uQ;uniform vec3 uS;varying vec3 vN;varying vec4 vC;varying float vL;varying vec3 vP;
vec3 r(vec3 u){float x=u.x*uR.x+u.z*uR.y,z=-u.x*uR.y+u.z*uR.x;return vec3(x,u.y*uR.z-z*uR.w,u.y*uR.w+z*uR.z);}
vec4 k(vec3 u,float b){float w=(uS.y-u.z)/uS.y;return vec4((uQ.x/uQ.z*2.-1.)*w+u.x*uS.x*2./uQ.z,(1.-uQ.y/uQ.w*2.)*w+u.y*uS.x*2./uQ.w,-(u.z+b)/30.*w,w);}
void main(){vec3 u=r(aP);vec4 p=k(u,aX.z);if(aX.x!=0.){vec4 o=k(r(aO),aX.z);vec2 a=p.xy/p.w*uQ.zw,b=o.xy/o.w*uQ.zw;vec2 d=normalize(b-a+vec2(1e-5,0.));p.xy+=vec2(-d.y,d.x)*aX.x*aX.y/uQ.zw*p.w;p.xy-=d*abs(aX.y)*.5/uQ.zw*p.w;}
gl_Position=p;vN=r(aN);vC=aC;vL=aX.w;vP=u;}`;
  const FS=`precision mediump float;varying vec3 vN;varying vec4 vC;varying float vL;varying vec3 vP;void main(){vec3 c=vC.rgb;if(vL>.5){vec3 n=normalize(vN),v=vec3(0.,0.,1.);if(n.z<0.)n=-n;vec3 l=normalize(vec3(-.42,.74,.58)),m=normalize(vec3(.8,.1,.35));float d=max(dot(n,l),0.),e=max(dot(n,m),0.);vec3 h=normalize(l+v);float s=pow(max(dot(n,h),0.),38.),f=pow(1.-max(n.z,0.),3.);
c=c*(vec3(.40,.40,.45)+vec3(.62,.60,.55)*d+vec3(.12,.14,.20)*e+vec3(.17)*max(n.z,0.))*(.9+.1*n.y)+vec3(1.,.95,.86)*s*.34+c*f*.42;}gl_FragColor=vec4(c*vC.a,vC.a);}`;
  function mulai(){if(g||mati)return !!g;try{c=document.createElement('canvas');g=c.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:true,powerPreference:'low-power'});if(!g)throw 0;
      const sh=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))throw new Error(g.getShaderInfoLog(o));return o;};
      pr=g.createProgram();g.attachShader(pr,sh(g.VERTEX_SHADER,VS));g.attachShader(pr,sh(g.FRAGMENT_SHADER,FS));g.linkProgram(pr);if(!g.getProgramParameter(pr,g.LINK_STATUS))throw 0;g.useProgram(pr);
      for(const k of['uR','uQ','uS'])U[k]=g.getUniformLocation(pr,k);buf=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,buf);let o=0;for(const [k,n]of[['aP',3],['aN',3],['aC',4],['aO',3],['aX',4]]){const l=A[k]=g.getAttribLocation(pr,k);g.enableVertexAttribArray(l);g.vertexAttribPointer(l,n,g.FLOAT,false,S*4,o*4);o+=n;}
      g.enable(g.DEPTH_TEST);g.depthFunc(g.LEQUAL);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);
      c.addEventListener('webglcontextlost',e=>{e.preventDefault();mati=1;g=null;});return true;}catch(e){mati=1;g=null;return false;}}
  function gambar(M,q,W,H,k){if(!mulai())return null;const w=Math.round(W*k),h=Math.round(H*k);if(c.width!==w||c.height!==h){c.width=w;c.height=h;}
    const cy=Math.cos(q.yaw),sy=Math.sin(q.yaw),cp=Math.cos(q.pit),sp=Math.sin(q.pit),dl=u=>u[1]*sp+(-u[0]*sy+u[2]*cy)*cp;
    let n=0;const P=[],T=[];for(const m of M){if((m.al??1)<=.004)continue;n+=m.l?6:(m.p.length-2)*3;if((m.al??1)<.995||m.l){let z=0;for(const u of m.p)z+=dl(u);T.push([z/m.p.length+(m.z||0),m]);}else P.push(m);}
    T.sort((a,b)=>a[0]-b[0]);if(cap<n*S){cap=n*S*2;D=new Float32Array(cap);}let i=0;const Z=[0,0,0];
    const v=(u,N,C,a,o,s,l,z,L)=>{D[i++]=u[0];D[i++]=u[1];D[i++]=u[2];D[i++]=N[0];D[i++]=N[1];D[i++]=N[2];D[i++]=C[0];D[i++]=C[1];D[i++]=C[2];D[i++]=a;D[i++]=o[0];D[i++]=o[1];D[i++]=o[2];D[i++]=s;D[i++]=l;D[i++]=z;D[i++]=L;};
    const tulis=m=>{const C=warna(m.c),a=m.al??1,z=m.z||0;if(m.l){const [x,y]=m.p;v(x,Z,C,a,y,1,m.l,z,0);v(x,Z,C,a,y,-1,m.l,z,0);v(y,Z,C,a,x,-1,m.l,z,0);v(x,Z,C,a,y,-1,m.l,z,0);v(y,Z,C,a,x,-1,m.l,z,0);v(y,Z,C,a,x,1,m.l,z,0);return;}
      const L=m.n?1:0;for(let j=1;j<m.p.length-1;j++)for(const t of[0,j,j+1])v(m.p[t],m.N?m.N[t]:m.n||Z,C,a,Z,0,0,z,L);};
    for(const m of P)tulis(m);const a=i/S;for(const t of T)tulis(t[1]);const b=i/S;
    g.viewport(0,0,w,h);g.depthMask(true);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);g.uniform4f(U.uR,cy,sy,cp,sp);g.uniform4f(U.uQ,q.x,q.y,W,H);g.uniform3f(U.uS,q.s,q.d,0);
    g.bufferData(g.ARRAY_BUFFER,D.subarray(0,i),g.DYNAMIC_DRAW);if(a)g.drawArrays(g.TRIANGLES,0,a);if(b>a){g.depthMask(false);g.drawArrays(g.TRIANGLES,a,b-a);}return c;}
  return {gambar,tes:()=>mulai()};
})();
