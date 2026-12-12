/* The engines of the akvaithi.page front page, first ported from the Materialize IX prototype.
   Framework-free: each takes a canvas or element and returns a small controller. Content comes
   from src/content/site.ts through globalThis.__AV, set by src/app/(site)/Engines.tsx before import.
   The page wiring is in ./main.js. */
/* eslint-disable */
import * as M from './motifs.js';
const AV = globalThis.__AV;
const DEVQ = () => new URLSearchParams(process.env.NODE_ENV !== 'production' ? location.search : '');
const Lab = (() => {
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(pointer:fine)').matches;
function rnd(seed){let s=seed>>>0;return()=> (s=(s*1664525+1013904223)>>>0)/4294967296}
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
const seg=(p,a,b)=>clamp((p-a)/(b-a),0,1);
const ease=t=>1-Math.pow(1-t,3);
function scrollP(el){const b=el.getBoundingClientRect();return clamp(-b.top/Math.max(1,b.height-innerHeight),0,1);}

/* ---------- content: real, public-level ---------- */
const PLATES=AV.plates;
const STUDIO=AV.studio;
const REELS=AV.reels;

/* ---------- stand-in photographs, drawn by code ---------- */
function makeScene(w,h,scene,seed=7){
  const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');const r=rnd(seed);
  const pal={wedding:['#2b1a14','#c9875a','#f1d3a6'],portrait:['#151417','#4a4a52','#9a9aa3'],product:['#0d0d0d','#3a2c22','#e9c79a'],
    engagement:['#1d2418','#7d8a5e','#e6dcae'],grad:['#14161c','#5b5f6e','#d8d2c4']}[scene]||['#111','#555','#ddd'];
  const bg=g.createLinearGradient(0,0,0,h);bg.addColorStop(0,pal[2]);bg.addColorStop(.55,pal[1]);bg.addColorStop(1,pal[0]);g.fillStyle=bg;g.fillRect(0,0,w,h);
  for(let i=0;i<26;i++){const x=r()*w,y=r()*h*.7,rad=(.02+r()*.06)*w;const b=g.createRadialGradient(x,y,0,x,y,rad);
    b.addColorStop(0,'rgba(255,240,215,'+(.10+r()*.18)+')');b.addColorStop(1,'rgba(255,240,215,0)');g.fillStyle=b;g.beginPath();g.arc(x,y,rad,0,7);g.fill();}
  g.fillStyle=pal[0];
  const person=(x,base,s)=>{g.beginPath();g.ellipse(x,base-s*1.55,s*.22,s*.27,0,0,7);g.fill();
    g.beginPath();g.moveTo(x-s*.42,base);g.quadraticCurveTo(x-s*.46,base-s*1.05,x-s*.12,base-s*1.25);
    g.lineTo(x+s*.12,base-s*1.25);g.quadraticCurveTo(x+s*.46,base-s*1.05,x+s*.42,base);g.closePath();g.fill();};
  const jx=(r()-.5)*.1;
  if(scene==='wedding'){g.fillStyle='rgba(255,236,200,.85)';g.beginPath();g.arc(w*(.68+jx),h*.42,h*.09,0,7);g.fill();
    g.fillStyle=pal[0];g.beginPath();g.moveTo(0,h*.72);for(let x=0;x<=w;x+=w/20)g.lineTo(x,h*.70-Math.sin(x/w*5+jx*9)*h*.03);g.lineTo(w,h);g.lineTo(0,h);g.fill();
    person(w*(.44+jx),h*.86,h*.34);person(w*(.53+jx),h*.86,h*.31);
    g.beginPath();g.moveTo(w*(.49+jx),h*.86);g.quadraticCurveTo(w*(.62+jx),h*.84,w*(.66+jx),h*.93);g.lineTo(w*(.48+jx),h*.93);g.fill();}
  else if(scene==='portrait'){person(w*(.5+jx),h*1.02,h*.62);}
  else if(scene==='product'){g.fillStyle='#050505';g.fillRect(0,h*.74,w,h*.26);g.fillStyle='#1b130e';g.beginPath();
    if(g.roundRect)g.roundRect(w*.44,h*.28,w*.12,h*.48,w*.02);else g.rect(w*.44,h*.28,w*.12,h*.48);g.fill();g.fillRect(w*.475,h*.18,w*.05,h*.12);
    const sh=g.createLinearGradient(w*.44,0,w*.56,0);sh.addColorStop(0,'rgba(255,220,170,0)');sh.addColorStop(.3,'rgba(255,220,170,.55)');sh.addColorStop(.45,'rgba(255,220,170,0)');g.fillStyle=sh;g.fillRect(w*.44,h*.3,w*.12,h*.44);}
  else if(scene==='engagement'){g.beginPath();g.moveTo(w*.18,h);g.lineTo(w*.22,h*.42);g.lineTo(w*.26,h);g.fill();
    g.beginPath();g.ellipse(w*.22,h*.32,w*.2,h*.2,0,0,7);g.fill();person(w*(.6+jx),h*.95,h*.36);person(w*(.67+jx),h*.95,h*.33);}
  else if(scene==='grad'){person(w*(.5+jx),h*1.02,h*.56);g.fillRect(w*(.44+jx),h*.24,w*.12,h*.03);g.fillRect(w*(.48+jx),h*.25,w*.04,h*.04);}
  const id=g.getImageData(0,0,w,h),d=id.data;for(let i=0;i<d.length;i+=4){const n=(r()-.5)*18;d[i]+=n;d[i+1]+=n;d[i+2]+=n;}g.putImageData(id,0,0);return c;
}
const PRINTS=AV.prints;
let heroPhoto=AV.portrait;
const listeners=[];
function onPhotos(fn){listeners.push(fn);}
function bindUpload(input){input.addEventListener('change',async e=>{
  const files=[...e.target.files].filter(f=>f.type.startsWith('image/'));if(!files.length)return;
  const imgs=(await Promise.all(files.map(f=>new Promise(res=>{const im=new Image();im.onload=()=>res(im);im.onerror=()=>res(null);im.src=URL.createObjectURL(f);})))).filter(Boolean);
  if(!imgs.length)return;heroPhoto=imgs[0];imgs.forEach((im,i)=>{if(PRINTS[i])PRINTS[i].src=im;});listeners.forEach(fn=>fn(heroPhoto,imgs));});}

/* ---------- Carbon particle engine (raw WebGL) ---------- */
function carbon(cv,opts={}){
  const COLS=opts.cols||192, ROWS=opts.rows||128, N=COLS*ROWS, LAYERS=6;
  const aRand=new Float32Array(N*3),aLat=new Float32Array(N*3),aGrain=new Float32Array(N*3),aImg=new Float32Array(N*3),aCol=new Float32Array(N*3),aSeed=new Float32Array(N);
  const r=rnd(42);const gauss=()=>{let u=0,v=0;while(!u)u=r();while(!v)v=r();return Math.sqrt(-2*Math.log(u))*Math.cos(6.283*v);};
  const perLayer=Math.ceil(N/LAYERS),cpr=Math.ceil(Math.sqrt(perLayer/2)*1.15),a=3.0/cpr,rowH=a*Math.sqrt(3)/2,latPts=[];
  for(let L=0;L<LAYERS;L++){const y=(L-(LAYERS-1)/2)*0.24,sx=(L%2)*a/2,sz=(L%2)*a/(2*Math.sqrt(3));let count=0;
    for(let j=0;count<perLayer;j++){for(let i=0;i<cpr&&count<perLayer;i++){const bx=(i+.5*(j&1))*a+sx,bz=j*rowH+sz;
      latPts.push([bx,y,bz]);count++;if(count<perLayer){latPts.push([bx+a/2,y,bz+a/(2*Math.sqrt(3))]);count++;}}}}
  let mx=0,mz=0;latPts.forEach(p=>{mx+=p[0];mz+=p[2];});mx/=latPts.length;mz/=latPts.length;
  const order=[...Array(N).keys()];for(let i=N-1;i>0;i--){const j=Math.floor(r()*(i+1));[order[i],order[j]]=[order[j],order[i]];}
  for(let k=0;k<N;k++){const i=k%COLS,j=Math.floor(k/COLS);
    aImg[k*3]=(i/(COLS-1)-.5)*3.0;aImg[k*3+1]=(.5-j/(ROWS-1))*2.0;aImg[k*3+2]=0;
    const R=1.15+Math.abs(gauss())*.35,th=r()*6.283,ph=Math.acos(2*r()-1);
    aRand[k*3]=R*Math.sin(ph)*Math.cos(th)*1.25;aRand[k*3+1]=R*Math.cos(ph)*.8;aRand[k*3+2]=R*Math.sin(ph)*Math.sin(th);
    const p=latPts[order[k]%latPts.length];aLat[k*3]=p[0]-mx;aLat[k*3+1]=p[1];aLat[k*3+2]=p[2]-mz;
    aGrain[k*3]=(r()-.5)*3.3;aGrain[k*3+1]=(r()-.5)*2.2;aGrain[k*3+2]=(r()-.5)*.05;aSeed[k]=r();}
  function sample(src){const c=document.createElement('canvas');c.width=COLS;c.height=ROWS;const g=c.getContext('2d');
    const w=src.naturalWidth||src.width,h=src.naturalHeight||src.height,s=Math.max(COLS/w,ROWS/h);g.drawImage(src,(COLS-w*s)/2,(ROWS-h*s)/2,w*s,h*s);
    const d=g.getImageData(0,0,COLS,ROWS).data;for(let k=0;k<N;k++){aCol[k*3]=d[k*4]/255;aCol[k*3+1]=d[k*4+1]/255;aCol[k*3+2]=d[k*4+2]/255;}}
  sample(opts.photo||heroPhoto);
  const gl=cv.getContext('webgl',{antialias:true,premultipliedAlpha:false});
  const api={ok:false,N,render(){},resize(){},setPhoto(){},canvas:cv};
  if(!gl)return api;
  const VS=`attribute vec3 aRand,aLat,aGrain,aImg,aCol;attribute float aSeed;
uniform float p1,p2,p3,time,aspect,dist,rx,ry,isize,dpr,dev,light,zoom;uniform vec3 tint;varying vec3 vC;varying float vA,vSq;
float st(float t,float s){return smoothstep(0.,1.,clamp((t-s*.35)/.65,0.,1.));}
void main(){float s=aSeed;
 vec3 r=aRand+.07*vec3(sin(time*.55+s*40.),cos(time*.47+s*31.),sin(time*.38+s*17.));
 float t1=st(p1,s),t2=st(p2,s),t3=st(p3,s);
 vec3 p=mix(r,aLat,t1);p.y+=.012*sin(time*1.3+p.x*3.)*t1*(1.-t2);p=mix(p,aGrain,t2);p=mix(p,aImg,t3);
 p*=zoom;
 float cy=cos(ry),sy=sin(ry),cx=cos(rx),sx=sin(rx);
 p=vec3(cy*p.x+sy*p.z,p.y,-sy*p.x+cy*p.z);p=vec3(p.x,cx*p.y-sx*p.z,sx*p.y+cx*p.z);
 float f=2.414,zc=dist-p.z;gl_Position=vec4(p.x*f/aspect,p.y*f,0.,zc);
 float g=fract(sin(s*91.7)*4375.5);vec3 base=tint;
 vec3 c=mix(base*(.45+.4*g),base*(.85+.15*g),t1);c=mix(c,vec3(.22+.55*g),t2);
 vec3 W=vec3(.299,.587,.114);float lum=dot(aCol,W);float k=clamp((dev*1.35-lum)/.38,0.,1.);k=k*k*(3.-2.*k);
 vec3 paper=vec3(.955,.94,.905);vec3 dc=mix(paper,aCol,k);float l=dot(dc,W);dc=mix(vec3(l*1.05,l*.16,l*.11),dc,light);
 c=mix(c,dc,t3);c+=vec3(1.,.35,.12)*.22*t1*(1.-t2)*smoothstep(.75,1.,g);
 vC=c;float size=mix(mix(mix(2.3,2.7,t1),1.5,t2),isize,t3);gl_PointSize=max(1.,size*dpr*(dist/zc)*zoom);
 vA=mix(mix(.6,.92,t1),.75,t2);vA=mix(vA,1.,t3);vSq=t3;}`;
  const FS=`precision mediump float;varying vec3 vC;varying float vA,vSq;
void main(){vec2 c=gl_PointCoord-.5;float rr=length(c);float rd=smoothstep(.5,.18,rr);float a=mix(rd,1.,vSq*vSq);if(a<.01)discard;gl_FragColor=vec4(vC,a*vA);}`;
  const U={};let colBuf;
  try{
    const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(o);return o;};
    const prog=gl.createProgram();gl.attachShader(prog,sh(gl.VERTEX_SHADER,VS));gl.attachShader(prog,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(prog);
    if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw gl.getProgramInfoLog(prog);gl.useProgram(prog);
    const at=(n,d,s)=>{const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,d,gl.STATIC_DRAW);const l=gl.getAttribLocation(prog,n);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,s,gl.FLOAT,false,0,0);return b;};
    at('aRand',aRand,3);at('aLat',aLat,3);at('aGrain',aGrain,3);at('aImg',aImg,3);colBuf=at('aCol',aCol,3);at('aSeed',aSeed,1);
    ['p1','p2','p3','time','aspect','dist','rx','ry','isize','dpr','dev','light','zoom','tint'].forEach(n=>U[n]=gl.getUniformLocation(prog,n));
    gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
  }catch(e){console.warn(e);return api;}
  let W=0,H=0,DPR=1,D=4.2;const bg=opts.bg||[.039,.043,.047];
  api.ok=true;
  api.resize=()=>{DPR=Math.min(devicePixelRatio,2);W=cv.clientWidth;H=cv.clientHeight;cv.width=Math.max(1,Math.round(W*DPR));cv.height=Math.max(1,Math.round(H*DPR));gl.viewport(0,0,cv.width,cv.height);
    const asp=W/Math.max(1,H);D=asp<1.6?4.2*1.6/asp*.95:4.2;};
  api.resize();
  api.setPhoto=src=>{sample(src);gl.bindBuffer(gl.ARRAY_BUFFER,colBuf);gl.bufferData(gl.ARRAY_BUFFER,aCol,gl.STATIC_DRAW);};
  // s: {w1,w2,w3,time,dev,light,zoom,still,tint,bg}
  api.render=s=>{
    const t=s.time||0,k=s.w1*(1-s.w2);
    const rx=s.still?0:(.5*k+(1-s.w1)*.15*Math.sin(t*.2))*(1-s.w2);
    const ry=s.still?0:(.55*s.w1+.25*Math.sin(t*.12)*(1-s.w1)+.18*Math.sin(t*.25)*k)*(1-s.w2);
    const zoom=s.zoom||1,cellPx=(3.0/(COLS-1))*(H/2)*2.414/D*1.18;
    const b=s.bg||bg;gl.clearColor(b[0],b[1],b[2],1);gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1f(U.p1,s.w1);gl.uniform1f(U.p2,s.w2);gl.uniform1f(U.p3,s.w3);gl.uniform1f(U.time,s.still?0:t);gl.uniform1f(U.aspect,W/Math.max(1,H));
    gl.uniform1f(U.dist,D);gl.uniform1f(U.rx,rx);gl.uniform1f(U.ry,ry);gl.uniform1f(U.isize,cellPx);gl.uniform1f(U.dpr,DPR);
    gl.uniform1f(U.dev,s.dev==null?1:s.dev);gl.uniform1f(U.light,s.light==null?1:s.light);gl.uniform1f(U.zoom,zoom);
    const tn=s.tint||[.78,.80,.84];gl.uniform3f(U.tint,tn[0],tn[1],tn[2]);
    gl.drawArrays(gl.POINTS,0,N);};
  return api;
}

/* ---------- develop renderer (print in a tray) ---------- */
function developer(cv){
  const gl=cv.getContext('webgl',{premultipliedAlpha:false});
  const api={ok:!!gl,show(){},lightsOn(){},stop(){}};if(!gl)return api;
  const VS=`attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}`;
  const FS=`precision highp float;varying vec2 v;uniform sampler2D t;uniform float dev,light,time;uniform vec4 rect;uniform vec2 res;
float h(vec2 c){return fract(sin(dot(c,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec2 q=(v-rect.xy)/(rect.zw-rect.xy);float inside=step(0.,q.x)*step(0.,q.y)*step(q.x,1.)*step(q.y,1.);
 vec3 tray=vec3(.055,.045,.04)+.012*sin(v.x*40.+time*.8+sin(v.y*30.+time));
 q+=.0035*(1.-dev)*vec2(sin(q.y*28.+time*2.2),cos(q.x*24.+time*1.8));
 vec2 iq=(q-vec2(.045,.065))/vec2(.91,.87);float img=step(0.,iq.x)*step(0.,iq.y)*step(iq.x,1.)*step(iq.y,1.);
 vec3 paper=vec3(.955,.94,.905);vec3 c=texture2D(t,clamp(iq,0.,1.)).rgb;float lum=dot(c,vec3(.299,.587,.114));
 float k=clamp((dev*1.35-lum)/.38,0.,1.);k=k*k*(3.-2.*k);vec3 pc=mix(paper,mix(paper,c,k),img);pc+=(h(v*res+fract(time*7.))-.5)*.05;
 vec3 col=mix(tray,pc,inside);vec2 d=max(max(rect.xy-v,v-rect.zw),0.);float sh=smoothstep(0.,.03,length(d));col*=mix(1.,mix(.45,1.,sh),1.-inside);
 float l=dot(col,vec3(.299,.587,.114));col=mix(vec3(l*1.05,l*.16,l*.11),col,light);col*=mix(.5,1.,smoothstep(1.15,.35,length(v-.5)*1.35));
 gl_FragColor=vec4(col,1.);}`;
  const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(o);return o;};
  const prog=gl.createProgram();gl.attachShader(prog,sh(gl.VERTEX_SHADER,VS));gl.attachShader(prog,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(prog);gl.useProgram(prog);
  const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
  const loc=gl.getAttribLocation(prog,'p');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
  const U={};['t','dev','light','time','rect','res'].forEach(n=>U[n]=gl.getUniformLocation(prog,n));const tex=gl.createTexture();
  let dev=1,light=1,t0=0,litAt=null,aspect=1.5,raf=null,dur=5200;
  function setTex(src){const w=src.naturalWidth||src.width,h=src.naturalHeight||src.height;aspect=w/h;const c=document.createElement('canvas');const s=Math.min(1,1800/Math.max(w,h));
    c.width=Math.round(w*s);c.height=Math.round(h*s);c.getContext('2d').drawImage(src,0,0,c.width,c.height);gl.bindTexture(gl.TEXTURE_2D,tex);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,c);[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER].forEach(p=>gl.texParameteri(gl.TEXTURE_2D,p,gl.LINEAR));
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);}
  function size(){const d=Math.min(devicePixelRatio,2);cv.width=Math.round(cv.clientWidth*d);cv.height=Math.round(cv.clientHeight*d);gl.viewport(0,0,cv.width,cv.height);}
  function rect(){const W=cv.clientWidth,H=cv.clientHeight,pa=aspect*(.87/.91);let pw=W*.7,ph=pw/pa;const mh=H*.74;if(ph>mh){ph=mh;pw=ph*pa;}const cx=W/2,cy=H*.5;
    return [(cx-pw/2)/W,1-(cy+ph/2)/H,(cx+pw/2)/W,1-(cy-ph/2)/H];}
  function draw(now){if(dev<1)dev=ease(clamp((now-t0)/dur,0,1));if(dev>=1&&litAt===null)litAt=now+600;if(litAt!==null&&now>litAt)light=clamp((now-litAt)/1200,0,1);
    gl.uniform1i(U.t,0);gl.uniform1f(U.dev,dev);gl.uniform1f(U.light,light);gl.uniform1f(U.time,now/1000);const r=rect();gl.uniform4f(U.rect,r[0],r[1],r[2],r[3]);gl.uniform2f(U.res,cv.width,cv.height);
    gl.drawArrays(gl.TRIANGLE_STRIP,0,4);if(api.onState)api.onState(dev,light);raf=(dev<1||light<1)?requestAnimationFrame(draw):null;}
  api.show=(src,o={})=>{size();setTex(src);dur=o.duration||5200;if(reduce||o.instant){dev=1;light=1;litAt=0;}else{dev=0;light=0;litAt=null;t0=performance.now();}if(raf)cancelAnimationFrame(raf);raf=requestAnimationFrame(draw);};
  api.lightsOn=()=>{dev=1;litAt=performance.now()-1200;light=1;if(!raf)raf=requestAnimationFrame(draw);};
  api.stop=()=>{if(raf)cancelAnimationFrame(raf);raf=null;};
  addEventListener('resize',()=>{if(cv.clientWidth){size();if(!raf)raf=requestAnimationFrame(draw);}});
  return api;
}

/* ---------- lightbox that develops each print ---------- */
let lbApi=null;
function lightbox(){ if(lbApi)return lbApi;
  const d=document.createElement('dialog');d.className='lb';d.setAttribute('aria-label','Print viewer');
  d.innerHTML=`<canvas aria-hidden="true"></canvas><div class="top mono"><span class="state">Safelight on · developing</span><button type="button" class="lights mono">Lights on</button></div>
  <div class="cap"><div><div class="mono num" style="color:var(--amber)"></div><h3></h3></div><div class="ctl mono"><button type="button" class="prev">Previous</button><button type="button" class="next">Next</button><button type="button" class="close">Close</button></div></div>`;
  document.body.appendChild(d);const dv=developer(d.querySelector('canvas'));let i=0;
  const st=d.querySelector('.state');dv.onState=(dev,light)=>{st.textContent=light>=1?'Lights on':dev<1?'Safelight on · developing':'Fixing';};
  const open=k=>{i=(k+PRINTS.length)%PRINTS.length;const p=PRINTS[i];d.querySelector('h3').textContent=p.title;d.querySelector('.num').textContent='Print '+p.id;
    if(!d.open)d.showModal();requestAnimationFrame(()=>dv.show(p.src,{duration:2600}));};
  d.querySelector('.prev').onclick=()=>open(i-1);d.querySelector('.next').onclick=()=>open(i+1);d.querySelector('.close').onclick=()=>{dv.stop();d.close();};
  d.querySelector('.lights').onclick=()=>dv.lightsOn();
  d.addEventListener('keydown',e=>{if(e.key==='ArrowRight')open(i+1);if(e.key==='ArrowLeft')open(i-1);});
  lbApi={open};return lbApi;}

/* ---------- contact sheet with loupe and grease pencil ---------- */
let loupeEl=null;
function contactSheet(host,o={}){
  host.classList.add('sheet');host.innerHTML='<canvas aria-hidden="true"></canvas><svg class="pencil" aria-hidden="true"></svg><ul class="sr"></ul>';
  const sc=host.querySelector('canvas'),sg=sc.getContext('2d'),pencil=host.querySelector('svg'),list=host.querySelector('ul');
  if(!loupeEl){loupeEl=document.createElement('div');loupeEl.id='loupe';loupeEl.innerHTML='<canvas width="400" height="400"></canvas>';document.body.appendChild(loupeEl);}
  const lc=loupeEl.querySelector('canvas'),lg=lc.getContext('2d');
  let rects=[],W=0,Hh=0,dpr=1,shown=reduce;const frames=o.frames||PRINTS;const cols=()=>W>760?(o.cols||4):2;
  function draw(){dpr=Math.min(devicePixelRatio,2);W=host.clientWidth;if(!W)return;const C=cols(),rows=Math.ceil(frames.length/C),pad=W*.018,gap=W*.01;
    const fw=(W-pad*2-gap*(C-1))/C,fh=fw*2/3,reb=fh*.17,sH=fh+reb*2,sgap=W*.016;Hh=rows*sH+(rows-1)*sgap;sc.width=Math.round(W*dpr);sc.height=Math.round(Hh*dpr);sc.style.height=Hh+'px';
    const g=sg;g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,W,Hh);rects=[];
    for(let r=0;r<rows;r++){const y0=r*(sH+sgap);g.fillStyle='#1a1512';g.fillRect(0,y0,W,sH);g.fillStyle='#060505';const hw=reb*.42,hh=reb*.5;
      for(let x=pad*.6;x<W-hw;x+=hw*2.2){g.fillRect(x,y0+reb*.25,hw,hh);g.fillRect(x,y0+sH-reb*.25-hh,hw,hh);}}
    frames.forEach((f,i)=>{const r=Math.floor(i/C),c=i%C,x=pad+c*(fw+gap),y=r*(sH+sgap)+reb;rects.push({f,i,x,y,w:fw,h:fh});
      g.save();g.beginPath();g.rect(x,y,fw,fh);g.clip();const p=f.src,pw=p.naturalWidth||p.width,ph=p.naturalHeight||p.height,s=Math.max(fw/pw,fh/ph);
      g.drawImage(p,x+(fw-pw*s)/2,y+(fh-ph*s)/2,pw*s,ph*s);g.restore();
      g.fillStyle='#d08a3a';g.globalAlpha=.85;g.font=`${Math.max(8,reb*.3)}px ui-monospace,Menlo,monospace`;g.textBaseline='middle';g.fillText(`AV 400   ${f.id}   ▸ ${f.id}A`,x+4,y+fh+reb*.62);g.globalAlpha=1;});
    pencil.setAttribute('viewBox',`0 0 ${W} ${Hh}`);pencil.innerHTML='';
    rects.forEach(R=>{if(!R.f.pick)return;const p=document.createElementNS('http://www.w3.org/2000/svg','path');const rr=rnd(R.i*31+3);let d='';const n=40,st=rr()*6.28;
      for(let k=0;k<=n;k++){const a=st+k/n*6.283*1.12,j=1+(rr()-.5)*.05+(k/n)*.06;d+=(k?'L':'M')+(R.x+R.w/2+Math.cos(a)*R.w*.56*j).toFixed(1)+' '+(R.y+R.h/2+Math.sin(a)*R.h*.6*j).toFixed(1);}
      p.setAttribute('d',d);pencil.appendChild(p);const len=p.getTotalLength();p.style.strokeDasharray=len;p.style.strokeDashoffset=shown?0:len;p.style.transitionDelay=(R.i*.12)+'s';});
    list.innerHTML='';frames.forEach((f,i)=>{const li=document.createElement('li');const b=document.createElement('button');b.textContent=`Print ${f.id}, ${f.title}`;b.onclick=()=>o.onOpen&&o.onOpen(i);li.appendChild(b);list.appendChild(li);});}
  new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&!shown){shown=true;requestAnimationFrame(()=>pencil.querySelectorAll('path').forEach(p=>p.style.strokeDashoffset=0));}}),{threshold:.3}).observe(host);
  const hit=ev=>{const b=host.getBoundingClientRect(),x=ev.clientX-b.left,y=ev.clientY-b.top;return{x,y,R:rects.find(R=>x>=R.x&&x<=R.x+R.w&&y>=R.y&&y<=R.y+R.h)};};
  host.addEventListener('pointermove',ev=>{if(!finePointer)return;const{x,y}=hit(ev);loupeEl.style.left=ev.clientX+'px';loupeEl.style.top=ev.clientY+'px';loupeEl.classList.add('on');
    const z=2.4,sw=lc.width/z;lg.clearRect(0,0,400,400);lg.drawImage(sc,x*dpr-sw*dpr/2,y*dpr-sw*dpr/2,sw*dpr,sw*dpr,0,0,400,400);
    const v=lg.createRadialGradient(200,200,120,200,200,200);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.45)');lg.fillStyle=v;lg.fillRect(0,0,400,400);});
  host.addEventListener('pointerleave',()=>loupeEl.classList.remove('on'));if(!finePointer)host.style.cursor='pointer';
  host.addEventListener('click',ev=>{const{R}=hit(ev);if(R&&o.onOpen)o.onOpen(R.i);});
  draw();addEventListener('resize',draw);onPhotos(draw);return{draw};
}

/* ---------- small generative motifs for engineering plates ---------- */
function motif(c,kind,t){const g=c.getContext('2d'),w=c.width,h=c.height;g.clearRect(0,0,w,h);g.strokeStyle='rgba(201,205,210,.8)';g.fillStyle='rgba(201,205,210,.8)';g.lineWidth=1.2;
  if(kind==='layers'){for(let i=0;i<6;i++){const y=h*.2+i*h*.12;g.beginPath();for(let x=0;x<=w;x+=6)g.lineTo(x,y+Math.sin(x*.03+t+i)*2*(1-i/6));g.stroke();}}
  else if(kind==='peak'){g.beginPath();for(let x=0;x<=w;x+=2){const u=x/w;g.lineTo(x,h*.9-h*.8*Math.exp(-Math.pow((u-.5)/(.04+.02*Math.sin(t)),2)/2));}g.stroke();}
  else if(kind==='curves'){for(let k=0;k<4;k++){g.beginPath();for(let x=0;x<=w;x+=3){const u=x/w;g.lineTo(x,h*.85-h*.7/(1+Math.exp(-(u-.3-k*.12)*14+Math.sin(t)*.3)));}g.stroke();}}
  else if(kind==='bars'){for(let i=0;i<14;i++){const v=.3+.6*Math.abs(Math.sin(i*1.7+t*.5));g.fillRect(i*w/14+2,h*(1-v)*.9,w/14-5,h*v*.9);}}
  else if(kind==='lattice'){for(let j=0;j<5;j++)for(let i=0;i<22;i++){const x=i*w/21+(j%2)*w/42,y=h*.15+j*h*.17;g.beginPath();g.arc(x+Math.sin(t+i+j)*1.2,y,1.8,0,7);g.fill();}}
  else if(kind==='wave'){g.beginPath();for(let x=0;x<=w;x+=2){const u=x/w;g.lineTo(x,h*.5-h*.35*Math.exp(-u*3)*Math.cos(u*24-t*2));}g.stroke();}
  else if(kind==='mesh'){for(let j=0;j<6;j++){g.beginPath();for(let i=0;i<=20;i++)g.lineTo(i*w/20,h*.15+j*h*.14+Math.sin(i*.6+t+j)*4);g.stroke();}}
  else if(kind==='dots'){const r=rnd(5);for(let i=0;i<120;i++){const x=r()*w,y=r()*h;g.globalAlpha=.25+.75*Math.abs(Math.sin(t*.7+i));g.beginPath();g.arc(x,y,1.5,0,7);g.fill();}g.globalAlpha=1;}
  else if(kind==='gain'){const gr=g.createLinearGradient(0,0,w,0);gr.addColorStop(0,'rgba(201,205,210,.08)');gr.addColorStop(1,'rgba(201,205,210,.9)');g.fillStyle=gr;g.fillRect(0,h*.3,w,h*.4);g.strokeRect(0,h*.3,w,h*.4);}}
function plateGrid(el,o={}){PLATES.forEach((P,i)=>{const d=document.createElement('article');d.className='plate';
  d.innerHTML=`<span class="mono" style="color:var(--accent,var(--ember))">${String(i+1).padStart(2,'0')}</span><canvas width="600" height="168" aria-hidden="true"></canvas><h3>${P.t}</h3><p>${P.r}</p><span class="meta mono">${P.m}</span>`;
  el.appendChild(d);const c=d.querySelector('canvas');
  if(o.materialize&&!reduce){const off=document.createElement('canvas');off.width=600;off.height=168;motif(off,P.motif,0);materialize(c,off,{dot:3,cols:100});}else motif(c,P.motif,0);
  if(!reduce){let raf=null,live=false;d.addEventListener('pointerenter',()=>{live=true;const t0=performance.now();const run=t=>{if(!live)return;motif(c,P.motif,(t-t0)/600);raf=requestAnimationFrame(run);};raf=requestAnimationFrame(run);});
    d.addEventListener('pointerleave',()=>{live=false;cancelAnimationFrame(raf);});}});}

/* ---------- materialize: an image assembles from scattered grain (2D canvas) ---------- */
function materialize(c,src,o={}){
  const g=c.getContext('2d');const W=c.width,H=c.height,cols=o.cols||140,rows=Math.round(cols*H/W),dot=o.dot||(W/cols);
  const s=document.createElement('canvas');s.width=cols;s.height=rows;const sg=s.getContext('2d');const sw=src.naturalWidth||src.width,shh=src.naturalHeight||src.height,k=Math.max(cols/sw,rows/shh);
  sg.drawImage(src,(cols-sw*k)/2,(rows-shh*k)/2,sw*k,shh*k);const d=sg.getImageData(0,0,cols,rows).data;const r=rnd(cols*7+rows);
  const P=[];for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const q=(j*cols+i)*4;if(d[q+3]<10)continue;P.push({tx:(i+.5)*W/cols,ty:(j+.5)*H/rows,sx:r()*W,sy:r()*H,c:`rgba(${d[q]},${d[q+1]},${d[q+2]},${d[q+3]/255})`,s:r()});}
  let started=false;const dur=o.duration||1600;
  function frame(t0){return now=>{const T=clamp((now-t0)/dur,0,1);g.clearRect(0,0,W,H);
    for(const p of P){const e=ease(clamp((T-p.s*.35)/.65,0,1));g.fillStyle=p.c;const x=p.sx+(p.tx-p.sx)*e,y=p.sy+(p.ty-p.sy)*e;g.fillRect(x-dot/2,y-dot/2,dot,dot);}
    if(T<1)requestAnimationFrame(frame(t0));else if(o.final){g.globalAlpha=1;const kk=Math.max(W/sw,H/shh);g.drawImage(src,(W-sw*kk)/2,(H-shh*kk)/2,sw*kk,shh*kk);}};}
  if(reduce){frame(-1e9)(0);return;}
  g.clearRect(0,0,W,H);
  new IntersectionObserver((es,ob)=>es.forEach(e=>{if(e.isIntersecting&&!started){started=true;ob.disconnect();requestAnimationFrame(frame(performance.now()));}}),{threshold:.35}).observe(c);
}

/* ---------- index (recruiter) view ---------- */
function indexView(btn,el,o={}){
  el.innerHTML='<h2>Index</h2><p class="mono" style="color:var(--muted)">Everything on one page, no motion. Resume at /cv.</p>';
  const groups=[['Engineering',PLATES.map(P=>[P.t,P.r,P.m])],['Photography',[['Arun Vaithianathan Photography',STUDIO.line+' '+STUDIO.shoots+' client shoots.','Since 2020']]],
    ['Video',[['YouTube',REELS.subs+' subscribers, '+REELS.views+' views. Tutorials on Macs, Android, HDR photography and self-hosting.','2020 to now']]]];
  groups.forEach(([n,items])=>{const h=document.createElement('div');h.className='g mono';h.textContent=n;el.appendChild(h);
    items.forEach(([t,r,m])=>{const e=document.createElement('div');e.className='row';e.innerHTML=`<div><div class="t">${t}</div><div class="r">${r}</div></div><div class="mono" style="color:var(--silver-2)">${m}</div><div></div>`;el.appendChild(e);});});
  const label=btn.textContent;btn.onclick=()=>{const on=!document.body.classList.contains('index-mode');document.body.classList.toggle('index-mode',on);btn.setAttribute('aria-pressed',on);btn.textContent=on?(o.back||'Back'):label;scrollTo(0,0);if(!on&&o.onExit)o.onExit();};
}

/* ---------- liquid-metal AV mark ---------- */
const MARK=`<svg viewBox="0 0 116 80" aria-hidden="true"><defs><linearGradient id="metal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f6f8"/><stop offset=".38" stop-color="#9aa1a9"/><stop offset=".52" stop-color="#3a3f45"/><stop offset=".7" stop-color="#c9cfd6"/><stop offset="1" stop-color="#6b7178"/></linearGradient>
<filter id="liquid" x="-20%" y="-30%" width="140%" height="160%"><feTurbulence class="turb" type="fractalNoise" baseFrequency="0.018 0.03" numOctaves="2" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="7" xChannelSelector="R" yChannelSelector="G"/></filter></defs>
<text x="0" y="66" style="font-family:var(--serif)" font-size="80" fill="url(#metal)" filter="url(#liquid)">AV</text></svg>`;
function mark(el){el.innerHTML=MARK;const tb=el.querySelector('.turb');if(reduce)return;const go=t=>{tb.setAttribute('baseFrequency',(.018+.006*Math.sin(t/2400)).toFixed(4)+' '+(.03+.008*Math.cos(t/3100)).toFixed(4));requestAnimationFrame(go);};requestAnimationFrame(go);}

return {reduce,finePointer,rnd,clamp,seg,ease,scrollP,PLATES,STUDIO,REELS,PRINTS,get heroPhoto(){return heroPhoto},makeScene,onPhotos,bindUpload,carbon,developer,lightbox,contactSheet,motif,plateGrid,materialize,indexView,mark};
})();

/* scroll story driver: eases scroll progress into the engine, toggles chapters */
function story(o){
  const st=document.querySelector(o.el||'.story'),cv=st.querySelector('canvas.eng');
  const eng=Lab.carbon(cv,o.engine||{});
  const chs=[...st.querySelectorAll('.ch')],rail=[...st.querySelectorAll('.rail span')],fb=st.querySelector('.fallback');
  const still=()=>{if(!fb)return;const p=Lab.heroPhoto;fb.src=p.toDataURL?p.toDataURL('image/jpeg',.86):p.src;};
  if(!eng.ok){document.body.classList.add('nogl');still();}
  let cur=0,raf=null,vis=true;
  function kick(){if(!raf)raf=requestAnimationFrame(frame);}
  function frame(now){raf=null;const target=Lab.scrollP(st);cur=Lab.reduce?target:cur+(target-cur)*.075;
    const s=o.map(cur,now/1000);s.still=Lab.reduce;if(eng.ok&&vis)eng.render(s);
    const ci=o.chapter(cur);chs.forEach((c,i)=>c.classList.toggle('on',i===ci));
    const ri=o.railOf?o.railOf(ci):ci-1;rail.forEach((r,i)=>r.classList.toggle('on',i===ri));
    if(o.onFrame)o.onFrame(cur,s);
    if(vis&&!Lab.reduce)raf=requestAnimationFrame(frame);}
  new IntersectionObserver(es=>{vis=es[es.length-1].isIntersecting;if(vis)kick();}).observe(st);
  addEventListener('scroll',kick,{passive:true});
  addEventListener('resize',()=>{eng.resize();kick();});
  Lab.onPhotos(p=>{if(eng.ok)eng.setPhoto(p);else still();kick();});
  kick();return eng;
}
/* pick the chapter whose window holds p; -1 between windows */
function windows(list){return p=>{for(let i=0;i<list.length;i++){if(p>=list[i][0]&&p<list[i][1])return i;}return -1;};}
function shell(){Lab.mark(document.querySelector('.mark'));Lab.bindUpload(document.getElementById('up'));
  Lab.indexView(document.getElementById('idx'),document.getElementById('index'));}

/* Engine v2: color hints, readable graphite with bonds, film strips, quick develop, cursor play */
const Lab2=(()=>{
const {rnd,clamp,seg,ease,reduce,finePointer}=Lab;
const PAL=[[1,.36,.13],[.80,.16,.13],[.84,.56,.25],[.43,.57,.74],[.32,.64,.60],[.56,.47,.80],[.86,.72,.42]];
const SQ3=Math.sqrt(3);

/* graphite: AB-stacked honeycomb sheets, trimmed to a flake, with nearest-neighbour bonds */
function graphite(a=.2,L=4,dy=.44){const pts=[],bonds=[],nn=a/SQ3;
  for(let l=0;l<L;l++){const y=(l-(L-1)/2)*dy,sx=(l%2)*a/2,sz=(l%2)*a/(2*SQ3),layer=[];
    for(let j=-14;j<=14;j++)for(let i=-12;i<=12;i++){const bx=i*a+(j&1)*a/2+sx,bz=j*a*SQ3/2+sz;
      for(const [ox,oz] of [[0,0],[a/2,a/(2*SQ3)]]){const x=bx+ox,z=bz+oz;if((x/1.5)**2+(z/1.0)**2<1)layer.push([x,y,z]);}}
    const cell=nn*1.2,map=new Map(),key=(x,z)=>x+','+z;
    layer.forEach((p,k)=>{const q=key(Math.floor(p[0]/cell),Math.floor(p[2]/cell));if(!map.has(q))map.set(q,[]);map.get(q).push(k);});
    layer.forEach((p,k)=>{const cx=Math.floor(p[0]/cell),cz=Math.floor(p[2]/cell);
      for(let dx=-1;dx<=1;dx++)for(let dz=-1;dz<=1;dz++){const arr=map.get(key(cx+dx,cz+dz));if(!arr)continue;
        for(const m of arr){if(m<=k)continue;const q=layer[m];if(Math.abs(Math.hypot(p[0]-q[0],p[2]-q[2])-nn)<nn*.08)bonds.push(p[0],p[1],p[2],q[0],q[1],q[2]);}}});
    pts.push(...layer);}
  return {pts,bonds:new Float32Array(bonds)};}

/* film strips: three bands of negatives-turned-positives, sampled per particle */
function filmCanvas(cols,rows,S,prints,hero,sc){
  const AW=Math.round(cols*S),AH=rows,c=document.createElement('canvas');c.width=Math.round(AW*sc);c.height=Math.round(AH*sc);const g=c.getContext('2d');g.scale(sc,sc);g.imageSmoothingQuality='high';
  const bandH=AH/3;
  for(let b=0;b<3;b++){const y0=b*bandH,reb=bandH*.18,fh=bandH-reb*2,fw=fh*1.5,gap=fh*.14;
    g.fillStyle='#2b1b10';g.fillRect(0,y0,AW,bandH);
    let x=-(b*fw*.41)%(fw+gap),n=b*5;const mid=AW/2;
    while(x<AW){const P=(b===1&&x<=mid&&x+fw>=mid)?hero:prints[n%prints.length].src;
      const w=P.naturalWidth||P.width,h=P.naturalHeight||P.height,k=Math.max(fw/w,fh/h);
      g.save();g.beginPath();g.rect(x,y0+reb,fw,fh);g.clip();g.drawImage(P,x+(fw-w*k)/2,y0+reb+(fh-h*k)/2,w*k,h*k);g.restore();
      g.fillStyle='#d08a3a';g.fillRect(x+fw*.06,y0+bandH-reb*.42,fw*.18,reb*.16);n++;x+=fw+gap;}
    for(let hx=reb*.5;hx<AW;hx+=reb*1.3){g.clearRect(hx,y0+reb*.2,reb*.6,reb*.55);g.clearRect(hx,y0+bandH-reb*.75,reb*.6,reb*.55);}}
  return c;}
function filmArt(cols,rows,S,prints,hero){const c=filmCanvas(cols,rows,S,prints,hero,4);
  const s=document.createElement('canvas');s.width=cols;s.height=rows;const sg=s.getContext('2d');sg.drawImage(c,0,0,cols,rows);
  return sg.getImageData(0,0,cols,rows).data;}

function carbon(cv,opts={}){
  const COLS=opts.cols||192,ROWS=opts.rows||128,N=COLS*ROWS,S=2.3;
  const aRand=new Float32Array(N*3),aLat=new Float32Array(N*3),aFilm=new Float32Array(N*3),aImg=new Float32Array(N*3),
        aCol=new Float32Array(N*3),aHue=new Float32Array(N*3),aFC=new Float32Array(N*4),aSeed=new Float32Array(N);
  const r=rnd(42);const gauss=()=>{let u=0,v=0;while(!u)u=r();while(!v)v=r();return Math.sqrt(-2*Math.log(u))*Math.cos(6.283*v);};
  const G=graphite();const order=[...Array(N).keys()];for(let i=N-1;i>0;i--){const j=Math.floor(r()*(i+1));[order[i],order[j]]=[order[j],order[i]];}
  for(let k=0;k<N;k++){const i=k%COLS,j=Math.floor(k/COLS);
    const ix=(i/(COLS-1)-.5)*3.0,iy=(.5-j/(ROWS-1))*2.0;aImg[k*3]=ix;aImg[k*3+1]=iy;
    const b=Math.min(2,Math.floor(j*3/ROWS)),v=(j-b*ROWS/3)/(ROWS/3);
    aFilm[k*3]=ix*S;aFilm[k*3+1]=(1-b)*.84+(.5-v)*.66;aFilm[k*3+2]=b===1?-1:1;
    const R=1.15+Math.abs(gauss())*.35,th=r()*6.283,ph=Math.acos(2*r()-1);
    aRand[k*3]=R*Math.sin(ph)*Math.cos(th)*1.25;aRand[k*3+1]=R*Math.cos(ph)*.8;aRand[k*3+2]=R*Math.sin(ph)*Math.sin(th);
    const p=G.pts[order[k]%G.pts.length];aLat[k*3]=p[0];aLat[k*3+1]=p[1];aLat[k*3+2]=p[2];
    const h=PAL[Math.floor(r()*PAL.length)];aHue[k*3]=h[0];aHue[k*3+1]=h[1];aHue[k*3+2]=h[2];aSeed[k]=r();}
  function sample(src){const c=document.createElement('canvas');c.width=COLS;c.height=ROWS;const g=c.getContext('2d');
    const w=src.naturalWidth||src.width,h=src.naturalHeight||src.height,s=Math.max(COLS/w,ROWS/h);g.drawImage(src,(COLS-w*s)/2,(ROWS-h*s)/2,w*s,h*s);
    const d=g.getImageData(0,0,COLS,ROWS).data;for(let k=0;k<N;k++){aCol[k*3]=d[k*4]/255;aCol[k*3+1]=d[k*4+1]/255;aCol[k*3+2]=d[k*4+2]/255;}}
  function film(prints,hero){const d=filmArt(COLS,ROWS,S,prints,hero);for(let k=0;k<N;k++){aFC[k*4]=d[k*4]/255;aFC[k*4+1]=d[k*4+1]/255;aFC[k*4+2]=d[k*4+2]/255;aFC[k*4+3]=d[k*4+3]>140?1:0;}}
  /* optional: a dot-matrix "screen" of code that the lattice flows into (opts.code from Lab5.codeCells) */
  const CODE=opts.code||null,aCode=CODE?new Float32Array(N*4):null;
  if(CODE){const perm=[...Array(N).keys()];for(let i=N-1;i>0;i--){const j=Math.floor(r()*(i+1));[perm[i],perm[j]]=[perm[j],perm[i]];}
    const cells=CODE.cells.slice(0,N);cells.forEach((c,j)=>{const k=perm[j];aCode[k*4]=c[0];aCode[k*4+1]=c[1];aCode[k*4+3]=c[2]+Math.min(.98,c[3])*.99;});}
  let photo=opts.photo||Lab.heroPhoto;sample(photo);film(opts.prints||Lab.PRINTS,photo);
  const api={ok:false,N,render(){},resize(){},setPhoto(){},canvas:cv,ndc:(x,y)=>[0,0]};
  const gl=cv.getContext('webgl',{antialias:true,premultipliedAlpha:false});if(!gl)return api;
  const HCELL=`#define CELLS ${COLS}.,${ROWS}.\nfloat hcell(vec2 c){return fract(sin(dot(c,vec2(12.9898,78.233)))*43758.5453);}`;
  const ROT=`vec3 rot(vec3 p){float cy=cos(ry),sy=sin(ry),cx=cos(rx),sx=sin(rx);p=vec3(cy*p.x+sy*p.z,p.y,-sy*p.x+cy*p.z);return vec3(p.x,cx*p.y-sx*p.z,sx*p.y+cx*p.z);}`;
  const VS=`${CODE?'#define CODE 1\nattribute vec4 aCode;uniform float pc,csz;uniform vec3 cpos;':''}
attribute vec3 aRand,aLat,aFilm,aImg,aCol,aHue;attribute vec4 aFC;attribute float aSeed;
uniform float p1,p2,p3,time,aspect,dist,rx,ry,isize,fsize,dpr,dev,light,flight,zoom,slide,hue,fRev,iRev,fOn;uniform vec3 tint,mouse;uniform vec4 burst;
varying vec3 vC;varying float vA,vSq,vHide;
${HCELL}
float st(float t,float s){return smoothstep(0.,1.,clamp((t-s*.35)/.65,0.,1.));}
${ROT}
vec3 mono(vec3 c){float l=dot(c,vec3(.299,.587,.114));return vec3(l*1.05,l*.16,l*.11);}
void main(){float s=aSeed;
 vec3 r=aRand+.07*vec3(sin(time*.55+s*40.),cos(time*.47+s*31.),sin(time*.38+s*17.));
 float t1=st(p1,s),t2=st(p2,s),t3=st(p3,s);
 vec3 f=vec3(aFilm.x+aFilm.z*slide,aFilm.y,.2*sin(aFilm.x*.8+aFilm.z*1.3));
 vec3 q=mix(r,aLat,t1);
#ifdef CODE
 float ck=floor(aCode.w+.001),cd=fract(aCode.w),tc=ck>.5?smoothstep(0.,1.,clamp((pc-cd*.7)/.3,0.,1.)):0.,tg=smoothstep(0.,1.,clamp(pc*3.,0.,1.));
 vec3 qc=vec3((cpos.x*aspect+aCode.x*cpos.z)*dist/2.414,(cpos.y-aCode.y*cpos.z)*dist/2.414,0.);
 vec3 pl=rot(q*zoom);float k0=tg*(1.-step(.5,ck));pl=mix(pl,pl*.7+vec3(-.46*aspect*dist/2.414,.16*dist/2.414,0.),k0);/* what stays behind drifts left, smaller */
 vec3 p=mix(pl,qc,tc);p=mix(p,rot(f*zoom),t2);p=mix(p,rot(aImg*zoom),t3);
#else
 vec3 p=mix(q,f,t2);p=mix(p,aImg,t3);p=rot(p*zoom);
#endif
 float zc=dist-p.z;gl_Position=vec4(p.x*2.414/aspect,p.y*2.414,0.,zc);
 vec2 nd=gl_Position.xy/zc,dm=(nd-mouse.xy)*vec2(aspect,1.);float dd=dot(dm,dm);
 vec2 push=mouse.z*.085*exp(-dd/.028)*normalize(dm+1e-5);
 float bt=time-burst.z;vec2 db=(nd-burst.xy)*vec2(aspect,1.);
 push+=burst.w*.55*exp(-dot(db,db)/.07)*normalize(db+1e-5)*exp(-bt*2.4)*step(0.,bt)*(.5+s);
 push.x/=aspect;gl_Position.xy+=push*zc;
 float g=fract(sin(s*91.7)*4375.5),hw=pow(fract(s*13.71),3.);
 vec3 c0=mix(tint*(.55+.35*g),aHue,hue*hw);
 vec3 c1=tint*(.86+.14*g)+vec3(1.,.36,.13)*.3*smoothstep(.94,1.,g);
 vec3 c2=aFC.rgb;
 vec3 dc=mix(vec3(.955,.94,.905),aCol,smoothstep(0.,1.,dev));
 /* the dot hands over to its own cell of the sharp layer, in the same random order */
 vec2 cell=floor(vec2(aImg.x/3.+.5,.5-aImg.y/2.)*vec2(CELLS));float th=hcell(cell);
 vHide=max(smoothstep(.55+.38*th,.62+.38*th,fRev)*fOn,smoothstep(.55+.38*th,.62+.38*th,iRev));
 vec3 c=mix(c0,c1,t1);float size=mix(2.3,3.9,t1),a1=mix(.6+.3*hue*hw,.95,t1);
#ifdef CODE
 vec3 acc=vec3(1.,.42,.17);vec3 cc=ck<1.5?tint*.9:(ck<2.5?tint:(ck<4.5?tint*.92:acc));
 float ca=ck<.5?1.:(ck<1.5?.15:(ck<2.5?.96:(ck<3.5?.55:(ck<4.5?.85:1.))));
 c=mix(c,cc,tc);a1=mix(a1,ca,tc)*mix(1.,.13,tg*(1.-step(.5,ck)));size=mix(size,csz*(ck<1.5?.75:1.)/zoom,tc);
#endif
 c=mix(c,c2,t2);c=mix(c,dc,t3);vC=c;
 size=mix(mix(size,fsize,t2),isize,t3);gl_PointSize=max(1.,size*dpr*(dist/zc)*zoom);
 vA=mix(a1,aFC.a,t2);vA=mix(vA,1.,t3);vSq=max(t2,t3);}`;
  const FS=`precision mediump float;varying vec3 vC;varying float vA,vSq,vHide;
void main(){vec2 c=gl_PointCoord-.5;float rd=smoothstep(.5,.18,length(c));float a=mix(rd,1.,vSq*vSq)*(1.-vHide);if(a*vA<.01)discard;gl_FragColor=vec4(vC,a*vA);}`;
  /* sharp layers: once the dots have settled, a real film strip and then a real print take over,
     on the same geometry, so the image is never limited to the dot grid */
  const TVS=`attribute vec4 mp;attribute vec2 uv;uniform float aspect,dist,rx,ry,zoom,slide;uniform mediump float mode;varying vec2 vUv,vCell;${ROT}
void main(){vec3 q=mode<.5?vec3(mp.x+mp.z*slide,mp.y,.2*sin(mp.x*.8+mp.z*1.3)):vec3(mp.x,mp.y,0.);vec3 p=rot(q*zoom);vUv=uv;
 vCell=mode<.5?vec2(mp.x/(3.*${S.toFixed(4)})+.5,uv.y):vec2((mp.x+1.5)/3.,(1.-mp.y)/2.);
 gl_Position=vec4(p.x*2.414/aspect,p.y*2.414,0.,dist-p.z);}`;
  const TFS=`#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec2 vUv,vCell;uniform sampler2D tex;uniform mediump float mode;uniform float prog,on,dev;
${HCELL}
void main(){vec4 t=texture2D(tex,vUv);vec3 c=t.rgb;
 if(mode>.5)c=mix(vec3(.955,.94,.905),c,smoothstep(0.,1.,dev));
 /* cell by cell, in the order the dots arrive in, so no image pops in at once */
 float th=hcell(floor(vCell*vec2(CELLS)));float r=smoothstep(.55+.38*th,.62+.38*th,prog)*on;
 float a=t.a*r;if(a<.004)discard;gl_FragColor=vec4(c,a);}`;
  const LVS=`attribute vec3 b;uniform float aspect,dist,rx,ry,zoom;${ROT}
void main(){vec3 p=rot(b*zoom);gl_Position=vec4(p.x*2.414/aspect,p.y*2.414,0.,dist-p.z);}`;
  const LFS=`precision mediump float;uniform vec4 col;void main(){gl_FragColor=col;}`;
  const U={},LU={},TU={};let colBuf,fcBuf,prog,lprog,tprog,lbuf,lattrs=[];const locs={};
  try{
    const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(o);return o;};
    const mk=(v,f)=>{const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,v));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,f));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw gl.getProgramInfoLog(p);return p;};
    prog=mk(VS,FS);lprog=mk(LVS,LFS);tprog=mk(TVS,TFS);
    const buf=(d)=>{const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,d,gl.STATIC_DRAW);return b;};
    const A=[['aRand',aRand,3],['aLat',aLat,3],['aFilm',aFilm,3],['aImg',aImg,3],['aCol',aCol,3],['aHue',aHue,3],['aFC',aFC,4],['aSeed',aSeed,1]];if(CODE)A.push(['aCode',aCode,4]);
    A.forEach(([n,d,sz])=>{const b=buf(d);locs[n]={b,sz,l:gl.getAttribLocation(prog,n)};});colBuf=locs.aCol.b;fcBuf=locs.aFC.b;
    lbuf=buf(G.bonds);locs.b={b:lbuf,sz:3,l:gl.getAttribLocation(lprog,'b')};
    ['p1','p2','p3','time','aspect','dist','rx','ry','isize','fsize','dpr','dev','light','flight','zoom','slide','hue','tint','mouse','burst','pc','csz','cpos','fRev','iRev','fOn'].forEach(n=>U[n]=gl.getUniformLocation(prog,n));
    ['aspect','dist','rx','ry','zoom','slide','mode','tex','prog','on','dev'].forEach(n=>TU[n]=gl.getUniformLocation(tprog,n));
    ['aspect','dist','rx','ry','zoom','col'].forEach(n=>LU[n]=gl.getUniformLocation(lprog,n));
    gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
  }catch(e){console.warn(e);return api;}
  const NATT=Math.min(16,gl.getParameter(gl.MAX_VERTEX_ATTRIBS)||8);const bindAttrs=(names)=>{for(let i=0;i<NATT;i++)gl.disableVertexAttribArray(i);names.forEach(n=>{const L=locs[n];if(L.l<0)return;gl.bindBuffer(gl.ARRAY_BUFFER,L.b);gl.enableVertexAttribArray(L.l);gl.vertexAttribPointer(L.l,L.sz,gl.FLOAT,false,0,0);});};
  let W=0,H=0,DPR=1,D=4.2;api.ok=true;
  api.resize=()=>{DPR=Math.min(devicePixelRatio,2);W=cv.clientWidth;H=cv.clientHeight;cv.width=Math.max(1,Math.round(W*DPR));cv.height=Math.max(1,Math.round(H*DPR));gl.viewport(0,0,cv.width,cv.height);
    const asp=W/Math.max(1,H);D=asp<1.6?4.2*1.6/asp*.95:4.2;};
  api.resize();
  api.ndc=(cx,cy)=>{const b=cv.getBoundingClientRect();return[(cx-b.left)/b.width*2-1,1-(cy-b.top)/b.height*2];};
  const upload=(b,d)=>{gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,d,gl.STATIC_DRAW);};
  /* the strip: three bands of quads over the same film coordinates as the dots */
  const sharp={film:null,img:null,filmA:0,imgA:0,imgW:0};
  {const NX=96,v=[],t=[];for(let b=0;b<3;b++){const dir=b===1?-1:1;for(let i=0;i<NX;i++){const u0=i/NX,u1=(i+1)/NX;
      const P=(u,vt)=>{v.push((u-.5)*3*S,(1-b)*.84+(.5-vt)*.66,dir,0);t.push(u,(b+vt)/3);};P(u0,0);P(u1,0);P(u0,1);P(u1,0);P(u1,1);P(u0,1);}}
    sharp.stripN=v.length/4;locs.mpS={b:buf2(new Float32Array(v)),sz:4,l:gl.getAttribLocation(tprog,'mp')};locs.uvS={b:buf2(new Float32Array(t)),sz:2,l:gl.getAttribLocation(tprog,'uv')};
    locs.mpI={b:buf2(new Float32Array([-1.5,1,0,0,1.5,1,0,0,-1.5,-1,0,0,1.5,1,0,0,1.5,-1,0,0,-1.5,-1,0,0])),sz:4,l:locs.mpS.l};locs.uvI={b:buf2(new Float32Array(12)),sz:2,l:locs.uvS.l};}
  function buf2(d){const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,d,gl.STATIC_DRAW);return b;}
  function tex(src){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);return t;}
  const MAXT=Math.min(4096,gl.getParameter(gl.MAX_TEXTURE_SIZE)||4096);
  let prints=opts.prints||Lab.PRINTS;
  function sharpFilm(){if(sharp.film)gl.deleteTexture(sharp.film);const AW=Math.round(COLS*S);sharp.film=tex(filmCanvas(COLS,ROWS,S,prints,photo,MAXT/AW));}
  /* the print: the photo resampled once to the size it is shown at (no mipmaps on NPOT textures in WebGL 1),
     cover-cropped to the 3:2 plane */
  function sharpImg(){const w=photo.naturalWidth||photo.width,h=photo.naturalHeight||photo.height;if(!w||!h)return;
    const want=Math.min(w,MAXT,Math.max(512,Math.round(3*1.25*(H/2)*2.414/D*DPR)));if(sharp.img&&Math.abs(want-sharp.imgW)<64)return;
    let src=photo;if(want<w){const c=document.createElement('canvas');c.width=want;c.height=Math.round(want*h/w);const g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(photo,0,0,c.width,c.height);src=c;}
    if(sharp.img)gl.deleteTexture(sharp.img);sharp.img=tex(src);sharp.imgW=want;
    const A=w/h,cu=A>1.5?1.5/A:1,cv2=A>1.5?1:A/1.5,u0=(1-cu)/2,u1=1-u0,v0=(1-cv2)/2,v1=1-v0;
    gl.bindBuffer(gl.ARRAY_BUFFER,locs.uvI.b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([u0,v0,u1,v0,u0,v1,u1,v0,u1,v1,u0,v1]),gl.STATIC_DRAW);}
  try{sharpFilm();sharpImg();}catch(e){console.warn('sharp layers off',e);sharp.off=true;}
  const reSize=api.resize;api.resize=()=>{reSize();if(!sharp.off)try{sharpImg();}catch(e){}};
  api.sharp=()=>({film:sharp.filmA,img:sharp.imgA});
  api.setPhoto=(src,pr)=>{photo=src;if(pr)prints=pr;sample(src);film(prints,src);upload(colBuf,aCol);upload(fcBuf,aFC);if(!sharp.off){sharp.imgW=0;sharpFilm();sharpImg();}};
  /* s: {w1,w2,w3,time,dev,light,flight,hue,slide,zoom,spin,tint,bg,bond,bondCol,mouse,burst,still} */
  api.render=s=>{const t=s.still?0:(s.time||0),w1=s.w1,w2=s.w2,w3=s.w3;
    const rx=s.still?0:((.15*Math.sin(t*.2))*(1-w1)+.62*w1)*(1-w2)+.16*w2*(1-w3);
    const ry=s.still?0:(.25*Math.sin(t*.12)*(1-w1)+w1*(.45+.15*Math.sin(t*.15)+(s.spin||0)))*(1-w2)-.12*w2*(1-w3);
    const zoom=s.zoom||1,unit=(H/2)*2.414/D,isize=(3/(COLS-1))*unit*1.18,fsize=(3/(COLS-1))*S*unit*1.05;
    const b=s.bg||[.039,.043,.047];gl.clearColor(b[0],b[1],b[2],1);gl.clear(gl.COLOR_BUFFER_BIT);
    const asp=W/Math.max(1,H);
    gl.useProgram(prog);bindAttrs(CODE?['aRand','aLat','aFilm','aImg','aCol','aHue','aFC','aSeed','aCode']:['aRand','aLat','aFilm','aImg','aCol','aHue','aFC','aSeed']);
    const f=(n,v)=>gl.uniform1f(U[n],v);
    f('p1',w1);f('p2',w2);f('p3',w3);f('time',t);f('aspect',asp);f('dist',D);f('rx',rx);f('ry',ry);f('isize',isize);f('fsize',fsize);f('dpr',DPR);
    f('dev',s.dev==null?1:s.dev);f('light',s.light==null?1:s.light);f('flight',s.flight==null?1:s.flight);f('zoom',zoom);f('slide',s.slide||0);f('hue',s.hue||0);
    const sm=(a,b,x)=>{const t2=clamp((x-a)/(b-a),0,1);return t2*t2*(3-2*t2);};
    const fOn=sharp.off?0:1-sm(0,.12,w3);sharp.filmA=sharp.off?0:sm(.93,1,w2)*fOn;sharp.imgA=sharp.off?0:sm(.93,1,w3);
    f('fRev',sharp.off?0:w2);f('iRev',sharp.off?0:w3);f('fOn',fOn);
    const tn=s.tint||[.8,.82,.86];gl.uniform3f(U.tint,tn[0],tn[1],tn[2]);
    if(CODE){/* fit the code screen into the right of the frame (or the top on a tall screen), dots square in pixels */
      const cw=CODE.w,ch=CODE.h,wide=asp>=1,rx0=wide?.04:-.9,rw=wide?.9:1.8,ry0=wide?.66:.82,rh=wide?1.24:.78;
      const sc=Math.min(rw*asp/cw,rh/ch),cx=rx0+(rw-cw*sc/asp)/2,cy=ry0-(rh-ch*sc)/2;
      f('pc',s.code||0);gl.uniform3f(U.cpos,cx,cy,sc);f('csz',sc*(H/2)*.8);}
    const m=s.mouse||[0,0,0];gl.uniform3f(U.mouse,m[0],m[1],s.still?0:m[2]);const bu=s.burst||[0,0,-99,0];gl.uniform4f(U.burst,bu[0],bu[1],bu[2],s.still?0:bu[3]);
    gl.drawArrays(gl.POINTS,0,N);
    if((s.bond||0)>.002){gl.useProgram(lprog);bindAttrs(['b']);gl.uniform1f(LU.aspect,asp);gl.uniform1f(LU.dist,D);gl.uniform1f(LU.rx,rx);gl.uniform1f(LU.ry,ry);gl.uniform1f(LU.zoom,zoom);
      const bc=s.bondCol||[.8,.82,.86];gl.uniform4f(LU.col,bc[0],bc[1],bc[2],s.bond);gl.drawArrays(gl.LINES,0,G.bonds.length/3);}
    const layer=(mode,prog,on,tx,mp,uv,n)=>{if(prog<.55||on<.002||!tx)return;gl.useProgram(tprog);bindAttrs([mp,uv]);
      const g2=(k,v)=>gl.uniform1f(TU[k],v);g2('aspect',asp);g2('dist',D);g2('rx',rx);g2('ry',ry);g2('zoom',zoom);g2('slide',s.slide||0);g2('mode',mode);g2('prog',prog);g2('on',on);
      g2('dev',s.dev==null?1:s.dev);
      gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tx);gl.uniform1i(TU.tex,0);gl.drawArrays(gl.TRIANGLES,0,n);};
    if(!sharp.off){layer(0,w2,fOn,sharp.film,'mpS','uvS',sharp.stripN);layer(1,w3,1,sharp.img,'mpI','uvI',6);}};
  return api;}

/* develop renderer whose room lights up: the tray turns to paper as the lights come on */
function developer(cv){
  const gl=cv.getContext('webgl',{premultipliedAlpha:false});
  const api={ok:!!gl,show(){},lightsOn(){},stop(){}};if(!gl)return api;
  const VS=`attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}`;
  const FS=`precision highp float;varying vec2 v;uniform sampler2D t;uniform float dev,light,time;uniform vec4 rect;uniform vec2 res;uniform vec3 room;
float h(vec2 c){return fract(sin(dot(c,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec2 q=(v-rect.xy)/(rect.zw-rect.xy);float inside=step(0.,q.x)*step(0.,q.y)*step(q.x,1.)*step(q.y,1.);
 vec3 tray=vec3(.055,.045,.04)+.012*sin(v.x*40.+time*.8+sin(v.y*30.+time))*(1.-light);tray=mix(tray,room,light);
 q+=.0035*(1.-dev)*vec2(sin(q.y*28.+time*2.2),cos(q.x*24.+time*1.8));
 vec2 iq=(q-vec2(.035,.05))/vec2(.93,.9);float img=step(0.,iq.x)*step(0.,iq.y)*step(iq.x,1.)*step(iq.y,1.);
 vec3 paper=vec3(.97,.96,.93);vec3 c=texture2D(t,clamp(iq,0.,1.)).rgb;float lum=dot(c,vec3(.299,.587,.114));
 float k=clamp((dev*1.35-lum)/.38,0.,1.);k=k*k*(3.-2.*k);vec3 pc=mix(paper,mix(paper,c,k),img);pc+=(h(v*res+fract(time*7.))-.5)*.04*(1.-light*.6);
 vec3 col=mix(tray,pc,inside);vec2 d=max(max(rect.xy-v,v-rect.zw),0.);float sh=smoothstep(0.,.025,length(d));col*=mix(1.,mix(mix(.45,.82,light),1.,sh),1.-inside);
 float l=dot(col,vec3(.299,.587,.114));col=mix(vec3(l*1.05,l*.16,l*.11),col,light);col*=mix(mix(.5,1.,smoothstep(1.15,.35,length(v-.5)*1.35)),1.,light);
 gl_FragColor=vec4(col,1.);}`;
  const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(o);return o;};
  const prog=gl.createProgram();gl.attachShader(prog,sh(gl.VERTEX_SHADER,VS));gl.attachShader(prog,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(prog);gl.useProgram(prog);
  const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
  const loc=gl.getAttribLocation(prog,'p');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
  const U={};['t','dev','light','time','rect','res','room'].forEach(n=>U[n]=gl.getUniformLocation(prog,n));const tex=gl.createTexture();
  let dev=1,light=1,t0=0,litAt=null,aspect=1.5,raf=null,dur=1300,room=[.93,.925,.91];
  function setTex(src){const w=src.naturalWidth||src.width,h=src.naturalHeight||src.height;aspect=w/h;const c=document.createElement('canvas');const s=Math.min(1,1800/Math.max(w,h));
    c.width=Math.round(w*s);c.height=Math.round(h*s);c.getContext('2d').drawImage(src,0,0,c.width,c.height);gl.bindTexture(gl.TEXTURE_2D,tex);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,c);[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER].forEach(p=>gl.texParameteri(gl.TEXTURE_2D,p,gl.LINEAR));
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);}
  function size(){const d=Math.min(devicePixelRatio,2);cv.width=Math.round(cv.clientWidth*d);cv.height=Math.round(cv.clientHeight*d);gl.viewport(0,0,cv.width,cv.height);}
  function rect(){const W=cv.clientWidth,H=cv.clientHeight,pa=aspect*(.9/.93);let pw=W*.74,ph=pw/pa;const mh=H*.76;if(ph>mh){ph=mh;pw=ph*pa;}const cx=W/2,cy=H*.48;
    return [(cx-pw/2)/W,1-(cy+ph/2)/H,(cx+pw/2)/W,1-(cy-ph/2)/H];}
  function draw(now){if(dev<1)dev=ease(clamp((now-t0)/dur,0,1));if(dev>=1&&litAt===null)litAt=now+250;if(litAt!==null&&now>litAt)light=clamp((now-litAt)/700,0,1);
    gl.uniform1i(U.t,0);gl.uniform1f(U.dev,dev);gl.uniform1f(U.light,light);gl.uniform1f(U.time,now/1000);const r=rect();gl.uniform4f(U.rect,r[0],r[1],r[2],r[3]);gl.uniform2f(U.res,cv.width,cv.height);
    gl.uniform3f(U.room,room[0],room[1],room[2]);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);if(api.onState)api.onState(dev,light);raf=(dev<1||light<1)?requestAnimationFrame(draw):null;}
  api.show=(src,o={})=>{size();setTex(src);dur=o.duration||1300;if(o.room)room=o.room;if(reduce||o.instant){dev=1;light=1;litAt=0;}else{dev=0;light=0;litAt=null;t0=performance.now();}if(raf)cancelAnimationFrame(raf);raf=requestAnimationFrame(draw);};
  api.lightsOn=()=>{dev=1;litAt=performance.now()-700;light=1;if(!raf)raf=requestAnimationFrame(draw);};
  api.stop=()=>{if(raf)cancelAnimationFrame(raf);raf=null;};
  addEventListener('resize',()=>{if(cv.clientWidth){size();if(!raf)raf=requestAnimationFrame(draw);}});
  return api;}

/* lightbox: the photograph itself, at once. HDR is served the way the old site learned to:
   - the gain-map AVIF as a plain <img src> (a <picture> with an SDR fallback makes Chromium render SDR);
   - one persistent <img> whose src is swapped, never remounted, with Next/Previous throttled to 350 ms
     so HDR decodes do not pile up in Chrome's GPU process;
   - body[data-lightbox] pauses the page's own animation while it is open (Safari can drop to SDR otherwise);
   - ?hdr=sdr shows the SDR WebP instead, for comparison. */
const SDR=typeof location!=='undefined'&&new URLSearchParams(location.search).get('hdr')==='sdr';
const pick=p=>(!SDR&&p.hdr)?p.hdr:p.full;
let lb=null;
function lightbox(){if(lb)return lb;
  const d=document.createElement('dialog');d.className='lb2 lit';d.setAttribute('aria-label','Print viewer');
  d.innerHTML=`<div class="pic"><img class="lbimg" alt="" decoding="async" fetchpriority="high"></div><div class="top mono"><span class="state"></span><span class="exif"></span></div>
  <div class="cap"><div><div class="mono num"></div><h3></h3></div><div class="ctl mono"><button type="button" class="prev">Previous</button><button type="button" class="next">Next</button><button type="button" class="close">Close</button></div></div>`;
  document.body.appendChild(d);const img=d.querySelector('.lbimg'),st=d.querySelector('.state');let i=0,L=null,last=0;
  const open=(k,ls)=>{L=ls||null;const A=L||Lab.PRINTS;i=(k+A.length)%A.length;const p=A[i];d.querySelector('h3').textContent=p.title;d.querySelector('.num').textContent=(p.label||'Print')+' '+p.id;
    const u=pick(p);if(img.getAttribute('src')!==u)img.src=u;img.alt=p.alt||p.title;st.textContent=/\.avif$/i.test(u)?'HDR':'';
    if(!d.open){d.showModal();document.body.dataset.lightbox='open';}};
  const nav=s=>{const now=performance.now();if(now-last<350)return;last=now;open(i+s,L);};
  d.querySelector('.prev').onclick=()=>nav(-1);d.querySelector('.next').onclick=()=>nav(1);d.querySelector('.close').onclick=()=>d.close();
  d.addEventListener('close',()=>{delete document.body.dataset.lightbox;});
  d.addEventListener('keydown',e=>{if(e.key==='ArrowRight')nav(1);if(e.key==='ArrowLeft')nav(-1);});
  lb={open};return lb;}
const EXIF=[''];

/* project details for the popups; public-level, honest scope */
const PROJ=AV.projects.map(p=>({slug:p.slug,role:p.role,sum:p.sum,built:p.built,res:p.res,stack:p.stack,note:p.note,links:p.links,priv:p.priv,photos:p.photos||[],photoSrc:p.photos&&p.photos[0]?p.photos[0].src:null}));

/* recolor any canvas drawing to one ink, so motifs read on light or dark */
function ink(c,col){const g=c.getContext('2d');g.save();g.globalCompositeOperation='source-in';g.fillStyle=col;g.fillRect(0,0,c.width,c.height);g.restore();}
function motif(c,kind,t,col){if(M.has(kind)){M.drawMotif(c,kind,0,{ink:col||cssv('--fg')||'#e9ebee',accent:cssv('--accent')||'#ff5a1f'});return;}Lab.motif(c,kind,t);if(col)ink(c,col);}
const cssv=n=>getComputedStyle(document.body).getPropertyValue(n).trim();

/* the project popup grows out of the card you clicked */
function projects(o){
  const d=document.createElement('dialog');d.className='proj';d.setAttribute('aria-label','Project details');
  d.innerHTML=`<div class="panel"><div class="ptop mono"><span class="pn"></span><span><button type="button" class="pprev">Previous</button><button type="button" class="pnext">Next</button><button type="button" class="pclose">Close</button></span></div>
  <div class="pbody"><div class="pvis"><canvas width="1200" height="560" aria-hidden="true"></canvas></div>
  <div class="ptext"><p class="prole mono"></p><h2></h2><p class="psum"></p><div class="pcols"><div><h4 class="mono">What I built</h4><ul class="pbuilt"></ul></div><div><h4 class="mono">Results</h4><ul class="pres"></ul><p class="pnote"></p></div></div>
  <div class="pstack"></div><div class="plinks mono"></div></div></div></div>`;
  document.body.appendChild(d);const panel=d.querySelector('.panel'),cv=d.querySelector('canvas');let i=0,from=null,raf=null;
  const q=s=>d.querySelector(s);
  function fill(k){i=(k+PROJ.length)%PROJ.length;const P=Lab.PLATES[i],X=PROJ[i];
    q('.pn').textContent=String(i+1).padStart(2,'0')+' / '+String(PROJ.length).padStart(2,'0');q('h2').textContent=P.t;q('.prole').textContent=X.role;q('.psum').textContent=X.sum;
    q('.pbuilt').innerHTML='';X.built.forEach(b=>{const li=document.createElement('li');li.textContent=b;q('.pbuilt').appendChild(li);});
    q('.pres').innerHTML='';X.res.forEach(b=>{const li=document.createElement('li');li.textContent=b;q('.pres').appendChild(li);});
    q('.pnote').textContent=X.note||'';q('.pstack').innerHTML=X.stack.map(s=>`<span class="tag mono">${s}</span>`).join('');
    q('.plinks').innerHTML=X.links.map(([l,h])=>`<a href="${h}"${(/^https?:/.test(h)?' target="_blank" rel="noopener"':'')}>${l}</a>`).join('');
    history.replaceState(null,'','#work/'+X.slug);
    const off=document.createElement('canvas');off.width=1200;off.height=560;motif(off,P.motif,0,o.ink());
    if(raf)cancelAnimationFrame(raf);Lab.materialize(cv,off,{cols:220,dot:4,duration:1100,final:true});
    if(!reduce){const t0=performance.now()+1200;const run=t=>{if(!d.open)return;if(t>t0)motif(cv,P.motif,(t-t0)/700,o.ink());raf=requestAnimationFrame(run);};raf=requestAnimationFrame(run);}}
  function clip(r){return `inset(${r.top}px ${innerWidth-r.right}px ${innerHeight-r.bottom}px ${r.left}px round 4px)`;}
  function open(k,el){fill(k);d.showModal();from=el?el.getBoundingClientRect():null;
    if(from&&!reduce&&panel.animate)panel.animate([{clipPath:clip(from),opacity:.6},{clipPath:'inset(0px 0px 0px 0px round 0px)',opacity:1}],{duration:520,easing:'cubic-bezier(.2,.8,.2,1)'});}
  function close(){if(raf)cancelAnimationFrame(raf);history.replaceState(null,'',location.pathname+location.search);
    const el=o.cardFor&&o.cardFor(i);const r=el?el.getBoundingClientRect():null;
    if(r&&!reduce&&panel.animate){const a=panel.animate([{clipPath:'inset(0px 0px 0px 0px round 0px)',opacity:1},{clipPath:clip(r),opacity:.2}],{duration:380,easing:'cubic-bezier(.4,0,.2,1)'});a.onfinish=()=>d.close();}else d.close();}
  q('.pprev').onclick=()=>fill(i-1);q('.pnext').onclick=()=>fill(i+1);q('.pclose').onclick=close;
  d.addEventListener('cancel',e=>{e.preventDefault();close();});
  d.addEventListener('keydown',e=>{if(e.key==='ArrowRight')fill(i+1);if(e.key==='ArrowLeft')fill(i-1);});
  d.addEventListener('click',e=>{if(e.target===d)close();});
  const m=location.hash.match(/^#work\/(\w+)/);if(m){const k=PROJ.findIndex(p=>p.slug===m[1]);if(k>=0)setTimeout(()=>open(k),300);}
  return {open,close};}

/* engineering cards that assemble from grain and open the popup */
function plates(el,o){const cards=[];
  Lab.PLATES.forEach((P,i)=>{const d=document.createElement('button');d.type='button';d.className='plate2';
    d.innerHTML=`<span class="mono n">${String(i+1).padStart(2,'0')}</span><canvas width="600" height="200" aria-hidden="true"></canvas><span class="h">${P.t}</span><span class="r">${P.r}</span><span class="meta mono">${P.m}</span><span class="more mono">Details</span>`;
    el.appendChild(d);cards.push(d);const c=d.querySelector('canvas');
    const off=document.createElement('canvas');off.width=600;off.height=200;motif(off,P.motif,0,o.ink());Lab.materialize(c,off,{dot:3,cols:110,final:true});
    if(!reduce){let raf=null,live=false;d.addEventListener('pointerenter',()=>{live=true;const t0=performance.now();const run=t=>{if(!live)return;motif(c,P.motif,(t-t0)/600,o.ink());raf=requestAnimationFrame(run);};raf=requestAnimationFrame(run);});
      d.addEventListener('pointerleave',()=>{live=false;cancelAnimationFrame(raf);motif(c,P.motif,0,o.ink());});}
    d.onclick=()=>o.open(i,d);});
  return {cards,recolor(){cards.forEach((d,i)=>motif(d.querySelector('canvas'),Lab.PLATES[i].motif,0,o.ink()));}};}

/* command palette: Cmd/Ctrl+K or / */
function palette(items){
  const d=document.createElement('dialog');d.className='pal';d.setAttribute('aria-label','Go to');
  d.innerHTML='<input class="pi" type="text" placeholder="Go to a section, open a project, switch theme" aria-label="Search commands" autocomplete="off"><ul class="pl" role="listbox"></ul><p class="mono ph">Enter to choose · Esc to close</p>';
  document.body.appendChild(d);const input=d.querySelector('input'),ul=d.querySelector('ul');let sel=0,shown=[];
  function render(){const qv=input.value.toLowerCase().trim();shown=items().filter(x=>!qv||x.label.toLowerCase().includes(qv)||(x.k||'').includes(qv));sel=Math.min(sel,Math.max(0,shown.length-1));
    ul.innerHTML='';shown.forEach((x,k)=>{const li=document.createElement('li');li.setAttribute('role','option');li.setAttribute('aria-selected',k===sel);li.innerHTML=`<span>${x.label}</span><span class="mono">${x.group}</span>`;
      li.onclick=()=>run(k);li.onpointermove=()=>{if(sel!==k){sel=k;render();}};ul.appendChild(li);});
    if(!shown.length){const li=document.createElement('li');li.className='none';li.textContent=`Nothing matches "${input.value.trim()}". Try a project name, a section, or "resume".`;ul.appendChild(li);}}
  function run(k){const x=shown[k];if(!x)return;d.close();setTimeout(x.go,30);}
  input.addEventListener('input',()=>{sel=0;render();});
  input.addEventListener('keydown',e=>{if(e.key==='ArrowDown'){sel=Math.min(shown.length-1,sel+1);render();e.preventDefault();}if(e.key==='ArrowUp'){sel=Math.max(0,sel-1);render();e.preventDefault();}if(e.key==='Enter')run(sel);});
  d.addEventListener('click',e=>{if(e.target===d)d.close();});
  const open=()=>{input.value='';sel=0;render();d.showModal();input.focus();};
  addEventListener('keydown',e=>{if(document.querySelector('dialog[open]'))return;if((e.key==='k'&&(e.metaKey||e.ctrlKey))||(e.key==='/'&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName))){e.preventDefault();open();}});
  return {open};}

return {graphite,carbon,developer,lightbox,pick,PROJ,EXIF,ink,motif,projects,plates,palette};
})();

/* Engine v3: reliable materialize, film-roll project viewer, light-table gallery, video reel,
   scroll iris, developing headings, graphite pencil, and a pencil-mode easter egg */
const Lab3=(()=>{
const {rnd,clamp,seg,ease,reduce}=Lab;
const EZ='cubic-bezier(.2,.8,.2,1)',EZ2='cubic-bezier(.65,0,.35,1)';
const mod=(k,n)=>((k%n)+n)%n;
const apply=(el,f)=>{for(const k in f){if(k==='offset'||k==='easing')continue;el.style[k]=f[k];}};
/* animate, then commit the last keyframe so nothing snaps back */
function tw(el,kf,o){if(reduce||!el.animate){apply(el,kf[kf.length-1]);return Promise.resolve();}
  const a=el.animate(kf,Object.assign({fill:'forwards'},o));
  return a.finished.then(()=>{apply(el,kf[kf.length-1]);a.cancel();},()=>{});}
const wait=ms=>new Promise(r=>setTimeout(r,reduce?0:ms));
const cover=(g,src,x,y,w,h)=>{const sw=src.naturalWidth||src.width,sh=src.naturalHeight||src.height,k=Math.max(w/sw,h/sh);g.drawImage(src,x+(w-sw*k)/2,y+(h-sh*k)/2,sw*k,sh*k);};

/* ---------- materialize that never gets skipped ----------
   Starts when the canvas is well inside the viewport (not at the bottom edge), staggers,
   and keeps its own source so a theme change can recolor it without killing the animation. */
let MO=null;const MQ=new Map();
function mobs(){if(MO||!('IntersectionObserver' in window))return MO;
  MO=new IntersectionObserver(es=>es.forEach(e=>{const m=MQ.get(e.target);if(!m)return;
    if(e.isIntersecting&&m.state==='wait'){m.state='queued';setTimeout(()=>m.play(),m.delay);}
    if(!e.isIntersecting&&m.state==='done'&&m.replay&&e.boundingClientRect.top>innerHeight){m.state='wait';m.blank();}}),
    {rootMargin:'0px 0px -16% 0px',threshold:0.01});return MO;}
/* Retina-correct: the backing store is the canvas's CSS box times the device pixel ratio (capped at 2),
   measured when it plays, so nothing is drawn at one size and shown at another. getSrc(W,H) may use
   the size to draw a source exactly that big (the card drawings do); o.full() is an optional
   higher-resolution source for the finished frame (the gallery's full-size photos). */
function fitCanvas(c,aspect){const r=Math.min(devicePixelRatio||1,2),w=c.clientWidth,h=c.clientHeight||(aspect&&w?w/aspect:0);
  if(w>0&&h>0){const W=Math.round(w*r),H=Math.round(h*r);if(c.width!==W||c.height!==H){c.width=W;c.height=H;}}return r;}
function materialize(c,getSrc,o={}){
  const g=c.getContext('2d');let W=c.width,H=c.height,dot=0;const colsW=o.cols||140;
  let P=[],raf=null;const dur=o.duration||1700;
  /* o.dot is a dot size on a canvas o.refW wide (the prototype's fixed sizes), scaled to the real width */
  const measure=()=>{fitCanvas(c,o.aspect);W=c.width;H=c.height;dot=o.dot&&o.refW?o.dot*W/o.refW:0;};
  function build(){measure();const src=getSrc(W,H);const cols=colsW,rows=Math.max(1,Math.round(cols*H/W)),dz=dot||(W/cols)*.92;
    const s=document.createElement('canvas');s.width=cols;s.height=rows;const sg=s.getContext('2d');
    const sw=src.naturalWidth||src.width,sh=src.naturalHeight||src.height,k=o.contain?Math.min(cols/sw,rows/sh):Math.max(cols/sw,rows/sh);
    sg.drawImage(src,(cols-sw*k)/2,(rows-sh*k)/2,sw*k,sh*k);const d=sg.getImageData(0,0,cols,rows).data;const r=rnd(cols*7+rows);P=[];P.dz=dz;
    for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const q=(j*cols+i)*4;if(d[q+3]<10)continue;
      const a=r()*6.283,rad=(.25+r()*.9)*Math.max(W,H)*.5;
      P.push({tx:(i+.5)*W/cols,ty:(j+.5)*H/rows,sx:W/2+Math.cos(a)*rad,sy:H/2+Math.sin(a)*rad*.6,c:`rgba(${d[q]},${d[q+1]},${d[q+2]},${d[q+3]/255})`,s:r()});}}
  function final(){measure();g.clearRect(0,0,W,H);let src=(o.full&&o.full())||getSrc(W,H);if(!(src&&(src.naturalWidth||src.width)))src=getSrc(W,H);
    g.imageSmoothingQuality='high';
    if(o.contain){const sw=src.naturalWidth||src.width,sh=src.naturalHeight||src.height,k=Math.min(W/sw,H/sh);g.drawImage(src,(W-sw*k)/2,(H-sh*k)/2,sw*k,sh*k);}else cover(g,src,0,0,W,H);}
  const m={state:'wait',delay:o.delay||0,replay:!!o.replay,
    blank(){if(raf)cancelAnimationFrame(raf);raf=null;g.clearRect(0,0,W,H);},
    play(){if(reduce){m.state='done';final();if(o.onDone)o.onDone();return;}build();m.state='running';const t0=performance.now(),dz=P.dz;
      const run=now=>{const T=clamp((now-t0)/dur,0,1);g.clearRect(0,0,W,H);
        for(const p of P){const e=ease(clamp((T-p.s*.4)/.6,0,1));if(e<=0&&p.s>.9)continue;g.globalAlpha=.25+.75*e;g.fillStyle=p.c;
          const x=p.sx+(p.tx-p.sx)*e,y=p.sy+(p.ty-p.sy)*e,z=dz*(.6+.4*e);g.fillRect(x-z/2,y-z/2,z,z);}
        g.globalAlpha=1;if(T<1)raf=requestAnimationFrame(run);else{raf=null;m.state='done';if(o.final!==false)final();if(o.onDone)o.onDone();}};
      raf=requestAnimationFrame(run);},
    /* new colors, a new photo or a new size: finish the same way, with the new source */
    refresh(){if(m.state==='done'){if(o.final!==false)final();}else if(m.state==='running'){build();}},
    get done(){return m.state==='done';},get size(){return [W,H];}};
  g.clearRect(0,0,W,H);
  if(reduce||!mobs()){m.state='done';final();if(o.onDone)o.onDone();return m;}
  MQ.set(c,m);MO.observe(c);return m;}

/* ---------- frames for the full gallery: every photo in src/content/site.ts ---------- */
const CATS=AV.cats;
let FR=null;
function frames(){if(FR)return FR;FR=AV.photos.map(f=>({id:f.id,title:f.title,scene:f.cat,year:f.year,alt:f.alt,full:f.full,hdr:f.hdr,thumb:f.thumb,thumbS:f.thumbS,tone:f.tone,img:f.img||null,
    get src(){if(!this.img){const im=new Image();im.decoding='async';im.src=this.thumb;this.img=im;}return this.img;}}));
  return FR;}

/* ---------- film-roll project viewer ----------
   Click a card: it flies onto a strip of film, the roll unrolls to both sides, then the frame
   fills the screen and becomes the detail page. Next and previous zoom back out to the strip,
   advance the film, and zoom into the next frame. Close rolls it back up into the card. */
function roll(o){
  const PROJ=Lab2.PROJ,PL=Lab.PLATES,N=PROJ.length;
  const d=document.createElement('dialog');d.className='roll';d.setAttribute('aria-label','Project details');
  d.innerHTML=`<div class="strip" aria-hidden="true"><div class="track"></div></div><i class="spool l" aria-hidden="true"></i><i class="spool r" aria-hidden="true"></i>
  <div class="panel"><div class="ptop mono"><span class="pn"></span><span><button type="button" class="pprev">Previous</button><button type="button" class="pnext">Next</button><button type="button" class="pclose">Close</button></span></div>
  <div class="pbody"><div class="pvis"><canvas width="1200" height="520" aria-hidden="true"></canvas></div>
  <div class="ptext"><p class="prole mono"></p><h2></h2><p class="psum"></p><div class="pcols"><div><h4 class="mono">What I built</h4><ul class="pbuilt"></ul></div><div><h4 class="mono">Results</h4><ul class="pres"></ul><p class="pnote"></p></div></div>
  <div class="pstack"></div><div class="plinks mono"></div></div></div></div>`;
  document.body.appendChild(d);
  const q=s=>d.querySelector(s),strip=q('.strip'),track=q('.track'),panel=q('.panel'),spL=q('.spool.l'),spR=q('.spool.r'),pcv=q('.pvis canvas');
  const frs=PL.map((P,i)=>{const f=document.createElement('div');f.className='rf';
    f.innerHTML=`<span class="edge mono">AV ${String(i+1).padStart(2,'0')} <b>▸</b></span><canvas width="480" height="320"></canvas><span class="ft">${P.t}</span>`;track.appendChild(f);return f;});
  let i=0,busy=false,card=null,pm=null,praf=null,pend=0,pclose=false;const flush=()=>{busy=false;if(pclose&&d.open){pclose=false;pend=0;close();return;}if(pend&&d.open){const t=pend;pend=0;go(t);}};
  const paint=()=>frs.forEach((f,k)=>Lab2.motif(f.querySelector('canvas'),PL[k].motif,.6,o.ink()));
  const X=k=>{const f=frs[k];return innerWidth/2-(f.offsetLeft+f.offsetWidth/2);};
  const setX=x=>{track.style.transform=`translateX(${x}px)`;};
  const fr=k=>frs[k].getBoundingClientRect();
  const ins=r=>`inset(${r.top}px ${innerWidth-r.right}px ${innerHeight-r.bottom}px ${r.left}px round 2px)`;
  const FULL='inset(0px 0px 0px 0px round 0px)';
  function place(){const h=strip.offsetHeight;strip.style.top=((innerHeight-h)/2)+'px';
    [spL,spR].forEach(s=>{s.style.top=((innerHeight-h*1.14)/2)+'px';s.style.height=(h*1.14)+'px';});}
  function fill(k){i=mod(k,N);const P=PL[i],Xp=PROJ[i];
    q('.pn').textContent='Roll 01 · Frame '+String(i+1).padStart(2,'0')+' of '+String(N).padStart(2,'0');q('h2').textContent=P.t;q('.prole').textContent=Xp.role;q('.psum').textContent=Xp.sum;
    const list=(sel,a)=>{const ul=q(sel);ul.innerHTML='';a.forEach(b=>{const li=document.createElement('li');li.textContent=b;ul.appendChild(li);});};
    list('.pbuilt',Xp.built);list('.pres',Xp.res);q('.pnote').textContent=Xp.note||'';
    q('.pstack').innerHTML=Xp.stack.map(s=>`<span class="tag mono">${s}</span>`).join('');
    q('.plinks').innerHTML=Xp.links.map(([l,h])=>`<a href="${h}"${(/^https?:/.test(h)?' target="_blank" rel="noopener"':'')}>${l}</a>`).join('');
    panel.scrollTop=0;try{history.replaceState(null,'','#work/'+Xp.slug);}catch(e){}}
  function visual(){if(praf)cancelAnimationFrame(praf);const P=PL[i];const off=document.createElement('canvas');off.width=1200;off.height=520;Lab2.motif(off,P.motif,0,o.ink());
    const g=pcv.getContext('2d');g.clearRect(0,0,1200,520);
    if(reduce){g.drawImage(off,0,0);return;}
    pm={state:'run'};const P2=[],src=off.getContext('2d').getImageData(0,0,1200,520).data,r=rnd(i*31+5);
    for(let y=2;y<520;y+=5)for(let x=2;x<1200;x+=5){const a=src[(y*1200+x)*4+3];if(a>40)P2.push([x,y,r()*1200,r()*520,r()]);}
    const t0=performance.now(),D=1000,col=o.ink();
    const run=now=>{if(!d.open)return;const T=(now-t0)/D;
      if(T<1){g.clearRect(0,0,1200,520);g.fillStyle=col;for(const p of P2){const e=ease(clamp((T-p[4]*.35)/.65,0,1));g.globalAlpha=.3+.7*e;g.fillRect(p[2]+(p[0]-p[2])*e-1.6,p[3]+(p[1]-p[3])*e-1.6,3.2,3.2);}g.globalAlpha=1;}
      else Lab2.motif(pcv,P.motif,(T-1)*1.4,col);
      praf=requestAnimationFrame(run);};praf=requestAnimationFrame(run);}
  /* Motion. Earlier versions ran each phase after the last (fly, unroll, pause, zoom), which read
     as robotic. Now the phases overlap like one camera move: the frame lands while the roll is
     already spilling out, the push-in starts while the film is still coasting, and the strip
     settles with a little overshoot, skew and blur when it travels. */
  const EZO='cubic-bezier(.16,1,.3,1)',SPR='cubic-bezier(.34,1.3,.5,1)',PUSH='cubic-bezier(.6,0,.2,1)';
  let G=null;const geo=()=>{const r=fr(i);G={r,s:Math.max(innerWidth/r.width,innerHeight/r.height)*1.02,
    shut:`inset(0px ${innerWidth/2-r.width/2}px 0px ${innerWidth/2-r.width/2}px)`,open:'inset(0px 0px 0px 0px)'};return G;};
  const insAt=k=>{const r=G.r,cx=innerWidth/2,cy=r.top+r.height/2,w=r.width*k,h=r.height*k;
    return `inset(${cy-h/2}px ${innerWidth-(cx+w/2)}px ${innerHeight-(cy+h/2)}px ${cx-w/2}px round 2px)`;};
  function reveal(){/* the detail text arrives a beat after the frame, line by line */
    const els=[...panel.querySelectorAll('.ptext > *')];els.forEach((el,n)=>tw(el,[{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:520,delay:60+n*45,easing:EZO,fill:'both'}));}
  async function pushIn(from){/* from: the strip's current scale */visual();panel.style.visibility='visible';reveal();
    await Promise.all([tw(strip,[{transform:`scale(${from})`,opacity:1,filter:'blur(0px)'},{transform:`scale(${G.s})`,opacity:0,filter:'blur(3px)'}],{duration:640,easing:PUSH}),
      tw(panel,[{clipPath:insAt(from),opacity:0},{clipPath:insAt(from),opacity:1,offset:.14},{clipPath:FULL,opacity:1}],{duration:640,easing:PUSH})]);
    strip.style.transform='scale(1)';strip.style.filter='';strip.style.visibility='hidden';}
  async function pullBack(to){strip.style.visibility='visible';
    await Promise.all([tw(strip,[{transform:`scale(${G.s})`,opacity:0,filter:'blur(3px)'},{transform:`scale(${to})`,opacity:1,filter:'blur(0px)'}],{duration:480,easing:EZO}),
      tw(panel,[{clipPath:FULL,opacity:1},{clipPath:insAt(to),opacity:1,offset:.7},{clipPath:insAt(to),opacity:0}],{duration:480,easing:EZO})]);
    panel.style.visibility='hidden';}
  function spools(on){[spL,spR].forEach(s=>s.style.opacity=on?1:0);}
  function unroll(dir,delay=0){/* dir 1: spill out from the centre frame; -1: wind back into it */
    const r=G.r,a=innerWidth/2-r.width/2-14,b=innerWidth/2+r.width/2-14,D=dir>0?820:560,e=dir>0?EZO:'cubic-bezier(.55,0,.4,1)',o2={duration:D,easing:e,delay,fill:'both'};
    const spin=[{backgroundPosition:'0px 0px, 0px 0px'},{backgroundPosition:`${dir*90}px 0px, 0px 0px`}];
    return wait(delay).then(()=>{spools(true);return Promise.all([
      tw(strip,[{clipPath:dir>0?G.shut:G.open},{clipPath:dir>0?G.open:G.shut}],{duration:D,easing:e}),
      tw(spL,[{transform:`translateX(${dir>0?a:-40}px)`,...spin[0]},{transform:`translateX(${dir>0?-40:a}px)`,...spin[1]}],{duration:D,easing:e}),
      tw(spR,[{transform:`translateX(${dir>0?b:innerWidth+12}px)`,...spin[0]},{transform:`translateX(${dir>0?innerWidth+12:b}px)`,...spin[1]}],{duration:D,easing:e}),
      tw(track,[{transform:`translateX(${X(i)+dir*110}px)`},{transform:`translateX(${X(i)}px)`}],{duration:D+(dir>0?240:0),easing:e})]);})
      .then(()=>{if(dir<0)spools(false);else setTimeout(()=>spools(false),60);});}
  function fly(el,dir,delay=0){/* the card lifts off the page and lands as the centre frame, with a little give */
    const r=G.r,c=el&&el.getBoundingClientRect();if(!c||!c.width)return wait(delay);
    const s=c.width/r.width,dx=c.left+c.width/2-innerWidth/2,dy=c.top+c.height/2-(r.top+r.height/2);
    const away={transform:`translate(${dx}px,${dy}px) scale(${s}) rotate(${dir>0?-1.6:1.2}deg)`,opacity:dir>0?.5:0},home={transform:'translate(0px,0px) scale(1) rotate(0deg)',opacity:1};
    return tw(strip,dir>0?[away,home]:[home,away],{duration:dir>0?640:520,easing:dir>0?SPR:'cubic-bezier(.5,0,.2,1)',delay,fill:'both'});}
  async function open(k,el){if(busy)return;busy=true;card=el||null;fill(k);paint();
    strip.style.visibility='visible';strip.style.opacity=1;strip.style.transform='scale(1)';strip.style.filter='';panel.style.visibility='hidden';panel.style.opacity=0;
    if(!d.open)d.showModal();document.documentElement.classList.add('rolling');place();setX(X(i));geo();
    if(reduce){panel.style.visibility='visible';panel.style.opacity=1;panel.style.clipPath=FULL;strip.style.visibility='hidden';visual();busy=false;return;}
    strip.style.clipPath=G.shut;if(card)card.style.visibility='hidden';
    await Promise.all([fly(card,1),unroll(1,330),wait(330+600).then(()=>pushIn(1))]);
    flush();if(!busy)q('.pclose').focus({preventScroll:true});}
  async function go(dir){if(!d.open)return;if(busy){pend=Math.max(-2,Math.min(2,pend+dir));return;}busy=true;const k=mod(i+dir,N);
    if(reduce){fill(k);visual();busy=false;return;}
    if(praf)cancelAnimationFrame(praf);geo();const x0=X(i),x1=X(k),T=Math.min(1150,640+Math.abs(x1-x0)*.18),BACK=.84;
    const back=pullBack(BACK);
    await wait(200);
    const slide=tw(track,[{transform:`translateX(${x0}px) skewX(0deg)`,filter:'blur(0px)'},
      {transform:`translateX(${x0+(x1-x0)*.55}px) skewX(${dir*-2.2}deg)`,filter:'blur(1.4px)',offset:.45},
      {transform:`translateX(${x1+Math.sign(x1-x0)*9}px) skewX(${dir*.5}deg)`,filter:'blur(0px)',offset:.84},
      {transform:`translateX(${x1}px) skewX(0deg)`,filter:'blur(0px)'}],{duration:T,easing:'cubic-bezier(.45,0,.25,1)'});
    await wait(T*.6);await back;fill(k);await wait(T*.2);
    await Promise.all([slide,pushIn(BACK)]);track.style.filter='';flush();}
  async function close(){if(busy){pclose=true;return;}pend=0;pclose=false;busy=true;if(praf)cancelAnimationFrame(praf);try{history.replaceState(null,'',location.pathname+location.search);}catch(e){}
    const el=o.cardFor?o.cardFor(i):card;
    if(!reduce){geo();await Promise.all([pullBack(1),unroll(-1,300),fly(el,-1,300+430)]);}
    d.close();document.documentElement.classList.remove('rolling');strip.style.opacity=1;strip.style.filter='';
    if(card&&card!==el)card.style.visibility='';
    if(el){el.style.visibility='';if(!reduce&&el.animate)tw(el,[{opacity:0,transform:'scale(.985)'},{opacity:1,transform:'none'}],{duration:260,easing:EZO});}
    busy=false;if(el&&el.focus)el.focus({preventScroll:true});}
  q('.pprev').onclick=()=>go(-1);q('.pnext').onclick=()=>go(1);q('.pclose').onclick=close;
  d.addEventListener('cancel',e=>{e.preventDefault();close();});
  d.addEventListener('keydown',e=>{if(e.key==='ArrowRight')go(1);if(e.key==='ArrowLeft')go(-1);});
  let sx=null,sy=0;panel.addEventListener('pointerdown',e=>{sx=e.clientX;sy=e.clientY;});
  panel.addEventListener('pointerup',e=>{if(sx==null)return;const dx=e.clientX-sx,dy=e.clientY-sy;sx=null;if(Math.abs(dx)>70&&Math.abs(dy)<50)go(dx<0?1:-1);});
  addEventListener('resize',()=>{if(d.open){place();setX(X(i));if(G)geo();}});
  const m=location.hash.match(/^#work\/(\w+)/);if(m){const k=PROJ.findIndex(p=>p.slug===m[1]);if(k>=0)setTimeout(()=>open(k,o.cardFor&&o.cardFor(k)),400);}
  return {open,close,go,repaint:paint};}

/* ---------- light table: the full gallery ----------
   Tidy lays every frame out like a contact sheet; Scatter spills them across the table to drag.
   Filter chips sweep the rest off the table. A loupe reads the full-size frame under the pointer. */
function lightTable(o={}){
  const d=document.createElement('dialog');d.className='ltable';d.setAttribute('aria-label','All photographs');
  d.innerHTML=`<div class="lt-top mono"><span class="lt-title">Light table · <b class="lt-n"></b> frames</span>
  <span class="lt-f" role="group" aria-label="Filter"></span>
  <span class="lt-ctl"><button type="button" class="lt-mode" aria-pressed="false">Scatter</button><button type="button" class="lt-loupe" aria-pressed="false">Loupe</button><button type="button" class="lt-close">Close</button></span></div>
  <div class="lt-area" tabindex="-1"><div class="lt-sizer"></div></div><div class="lt-lp" aria-hidden="true"><canvas width="440" height="440"></canvas></div>
  <p class="lt-hint mono"></p>`;
  document.body.appendChild(d);const q=s=>d.querySelector(s),area=q('.lt-area'),sizer=q('.lt-sizer'),lp=q('.lt-lp'),lpc=lp.querySelector('canvas'),lpg=lpc.getContext('2d'),hint=q('.lt-hint');
  const F=frames(),lb=Lab2.lightbox();let mode='tidy',cat='all',yr='all',loupe=false,built=false,items=[];const BASE=240,SCATTER_MAX=120;
  const chips=[['all','All'],...CATS.map(c=>[c[0],c[1]])],years=[['all','Any year'],...(AV.years||[]).map(y=>[y,y])];
  q('.lt-f').innerHTML=chips.map(([k,l])=>`<button type="button" data-c="${k}" aria-pressed="${k==='all'}">${l}</button>`).join('')+'<i class="lt-sep" aria-hidden="true"></i>'+
    years.map(([k,l])=>`<button type="button" data-y="${k}" aria-pressed="${k==='all'}">${l}</button>`).join('');
  function build(){if(built)return;built=true;
    F.forEach((f,k)=>{const el=document.createElement('div');el.className='lp';el.tabIndex=0;el.setAttribute('role','button');el.setAttribute('aria-label','Frame '+f.id+', '+f.title+'. Open.');
      const c=document.createElement('img');c.alt=f.alt||f.title;c.decoding='async';c.loading='lazy';c.width=360;c.height=240;c.style.background=f.tone||'';el.appendChild(c);
      const cap=document.createElement('span');cap.className='mono';cap.textContent=f.id+' · '+f.title;el.appendChild(cap);area.appendChild(el);
      const it={el,c,f,k,x:0,y:0,r:0,s:1,on:true,drawn:false};items.push(it);
      let sx,sy,ox,oy,drag=false,moved=0;
      el.addEventListener('pointerdown',e=>{if(mode!=='scatter')return;drag=true;moved=0;el.setPointerCapture(e.pointerId);sx=e.clientX;sy=e.clientY;ox=it.x;oy=it.y;el.classList.add('lift');el.style.zIndex=++z;});
      el.addEventListener('pointermove',e=>{if(!drag)return;moved+=Math.abs(e.movementX||0)+Math.abs(e.movementY||0);it.x=ox+e.clientX-sx;it.y=oy+e.clientY-sy;it.r=clamp(it.r+(e.movementX||0)*.06,-14,14);put(it);});
      el.addEventListener('pointerup',()=>{if(!drag)return;drag=false;el.classList.remove('lift');});
      el.addEventListener('click',()=>{if(mode==='tidy')openFrame(it);});
      el.addEventListener('dblclick',()=>{if(mode==='scatter')openFrame(it);});
      el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openFrame(it);}});});}
  let z=10;
  const shown=()=>{match();return items.filter(it=>it.on);};
  function draw(it){if(it.drawn)return;it.drawn=true;it.c.src=it.f.thumbS||it.f.thumb;}
  function put(it){it.el.style.transform=`translate(${it.x}px,${it.y}px) rotate(${it.r}deg) scale(${it.s})`;}
  function layout(){area.style.top=(q('.lt-top').offsetHeight||58)+'px';/* the toolbar wraps on narrow screens */
    const W=area.clientWidth||innerWidth,H=area.clientHeight||innerHeight-64,pad=Math.max(16,W*.03);const S=shown();
    if(mode==='tidy'){const C=W>1250?6:W>960?5:W>640?4:2,gap=W*.012+4,cw=(W-pad*2-gap*(C-1))/C,ch=cw*2/3+30,s=cw/BASE;
      S.forEach((it,n)=>{it.x=pad+(n%C)*(cw+gap);it.y=pad+Math.floor(n/C)*(ch+gap);it.r=0;it.s=s;});sizer.style.height=(pad*2+Math.ceil(S.length/C)*(ch+gap))+'px';}
    else{const r=rnd(Date.now()&65535),s=W<640?.62:.9;S.forEach((it,n)=>{if(n>=SCATTER_MAX){it.on=false;return;}it.s=s;it.x=pad+r()*(W-pad*2-BASE*s);it.y=pad+r()*Math.max(10,H-pad*2-BASE*s*.8);it.r=(r()-.5)*18;});sizer.style.height=H+'px';}
    items.forEach((it,n)=>{it.el.style.transitionDelay=reduce?'0s':(Math.min(n,30)*14)+'ms';
      if(it.on){draw(it);it.el.classList.remove('off');put(it);}else{it.el.classList.add('off');it.el.style.transform=`translate(${it.x}px,${it.y+40}px) rotate(${it.r}deg) scale(${it.s*.7})`;}});
    const shownN=items.filter(it=>it.on).length;q('.lt-n').textContent=shownN;
    hint.textContent=mode==='tidy'?'Click a frame to develop it · Scatter to spread them out':(S.length>SCATTER_MAX?`Scatter takes the first ${SCATTER_MAX} of ${S.length}; filter to choose · `:'')+'Drag prints around · double-click one to develop it';}
  function openFrame(it){lb.open(it.k,F);}
  async function open(from){build();if(!d.open)d.showModal();document.documentElement.classList.add('rolling');
    const b=from&&from.getBoundingClientRect();
    if(b&&b.width&&!reduce){/* deal the prints out of the strip you clicked */
      const ar=area.getBoundingClientRect();items.forEach(it=>{it.el.style.transition='none';it.el.style.transform=`translate(${b.left+b.width/2-ar.left-BASE/2}px,${b.top-ar.top}px) scale(.3)`;});
      void area.offsetWidth;items.forEach(it=>it.el.style.transition='');
      tw(d,[{clipPath:`inset(${b.top}px ${innerWidth-b.right}px ${innerHeight-b.bottom}px ${b.left}px round 6px)`},{clipPath:'inset(0px 0px 0px 0px round 0px)'}],{duration:560,easing:EZ});}
    requestAnimationFrame(()=>layout());try{history.replaceState(null,'','#gallery');}catch(e){}area.focus({preventScroll:true});}
  function close(){lp.classList.remove('on');d.close();document.documentElement.classList.remove('rolling');try{history.replaceState(null,'',location.pathname+location.search);}catch(e){}}
  q('.lt-close').onclick=close;d.addEventListener('cancel',e=>{e.preventDefault();close();});
  q('.lt-mode').onclick=e=>{mode=mode==='tidy'?'scatter':'tidy';e.target.setAttribute('aria-pressed',mode==='scatter');e.target.textContent=mode==='scatter'?'Tidy':'Scatter';d.classList.toggle('scatter',mode==='scatter');layout();};
  const match=()=>items.forEach(it=>it.on=(cat==='all'||it.f.scene===cat)&&(yr==='all'||it.f.year===yr));
  q('.lt-f').onclick=e=>{const b=e.target.closest('button');if(!b)return;
    if(b.dataset.c){cat=b.dataset.c;q('.lt-f').querySelectorAll('[data-c]').forEach(x=>x.setAttribute('aria-pressed',x===b));}
    else{yr=b.dataset.y;q('.lt-f').querySelectorAll('[data-y]').forEach(x=>x.setAttribute('aria-pressed',x===b));}
    match();layout();};
  q('.lt-loupe').onclick=e=>{loupe=!loupe;e.target.setAttribute('aria-pressed',loupe);d.classList.toggle('looking',loupe);if(!loupe)lp.classList.remove('on');};
  area.addEventListener('pointermove',e=>{if(!loupe)return;const el=e.target.closest('.lp');if(!el){lp.classList.remove('on');return;}
    const it=items.find(x=>x.el===el),ar=area.getBoundingClientRect();
    /* undo the print's own translate, rotate and scale to find the point on the photo */
    let px=e.clientX-ar.left+area.scrollLeft-it.x,py=e.clientY-ar.top+area.scrollTop-it.y;const a=-it.r*Math.PI/180;
    const ux=(px*Math.cos(a)-py*Math.sin(a))/it.s,uy=(px*Math.sin(a)+py*Math.cos(a))/it.s;const fi=el.querySelector('img'),cw=fi.offsetWidth||BASE-16,ch=cw*2/3,off=(fi.offsetLeft||8);
    const fx=clamp((ux-off)/cw,0,1),fy=clamp((uy-off)/ch,0,1);const src=it.f.src,sw=src.naturalWidth||src.width,sh=src.naturalHeight||src.height;
    const k=Math.max(360/sw,240/sh),vx=(360-sw*k)/2,vy=(240-sh*k)/2;const cx=(fx*360-vx)/k,cy=(fy*240-vy)/k,R=sw*.09;
    lpg.fillStyle='#111';lpg.fillRect(0,0,440,440);lpg.drawImage(src,cx-R,cy-R,R*2,R*2,0,0,440,440);
    lp.style.left=e.clientX+'px';lp.style.top=e.clientY+'px';lp.classList.add('on');});
  area.addEventListener('pointerleave',()=>lp.classList.remove('on'));
  addEventListener('resize',()=>{if(d.open)layout();});
  Lab.onPhotos(()=>{items.forEach(it=>it.drawn=false);if(d.open)layout();});
  if(location.hash==='#gallery')setTimeout(()=>open(),400);
  return {open,close};}

/* ---------- video reel: real videos, scrubbed through YouTube's preview frames ---------- */
const VIDS=AV.videos;
function vdraw(){}
function reel(host,o={}){const cards=[];host.classList.add('reel');
  /* the cards are server-rendered links to YouTube; hover or focus plays through the video's preview frames */
  [...host.querySelectorAll('.vc')].forEach((b,k)=>{const V=VIDS[k];if(!V)return;const img=b.querySelector('.vf img'),bar=b.querySelector('.vbar i'),tc=b.querySelector('.vtc'),strip=b.querySelector('.vstrip');
    const urls=[1,2,3].map(n=>`https://i.ytimg.com/vi/${V.id}/hq${n}.jpg`),still=img.currentSrc||img.src;let t=0,live=false,raf=null,scrub=false,last=0,cur=-1,pre=null;
    const load=()=>{if(pre)return;pre=urls.map(u=>{const im=new Image();im.src=u;return im;});if(strip){strip.innerHTML='';urls.forEach(u=>{const s=new Image();s.src=u;s.alt='';strip.appendChild(s);});}};
    const show=n=>{if(n===cur)return;cur=n;img.src=n<0?still:urls[n];if(strip)[...strip.children].forEach((s,j)=>s.classList.toggle('on',j===n));};
    const paint=()=>{const n=Math.min(2,Math.floor((t%1)*3));show(n);bar.style.transform=`scaleX(${t%1})`;tc.textContent=['Start','Middle','End'][n];};
    const loop=now=>{if(!live)return;const dt=Math.min(.05,(now-last)/1000);last=now;if(!scrub)t=(t+dt/4.5)%1;paint();raf=requestAnimationFrame(loop);};
    const start=()=>{if(live||reduce)return;load();live=true;b.classList.add('live');last=performance.now();raf=requestAnimationFrame(loop);};
    const stop=()=>{live=false;scrub=false;b.classList.remove('live');cancelAnimationFrame(raf);t=0;show(-1);bar.style.transform='scaleX(0)';};
    b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')start();});b.addEventListener('pointerleave',stop);
    b.addEventListener('pointermove',e=>{if(!live||e.pointerType!=='mouse')return;const r=img.getBoundingClientRect();if(e.clientY>r.bottom)return;scrub=true;t=clamp((e.clientX-r.left)/r.width,0,.999);});
    b.addEventListener('focus',start);b.addEventListener('blur',stop);
    cards.push({b,paint});});
  return {cards};}

/* ---------- scroll iris: an eight-blade aperture opens from f/16 to f/1.4 onto the photography ---------- */
function iris(cv,o={}){const g=cv.getContext('2d');let W=0,H=0,DPR=1;const NB=8;
  function size(){DPR=Math.min(devicePixelRatio,2);W=cv.clientWidth;H=cv.clientHeight;cv.width=Math.max(1,Math.round(W*DPR));cv.height=Math.max(1,Math.round(H*DPR));}
  size();addEventListener('resize',size);
  function render(p,photo){/* p 0..1; returns the f-number shown */
    const q=ease(seg(p,.08,.82)),f=16*Math.pow(1.4/16,q);const D=Math.hypot(W,H)/2*1.04,r=Math.max(2,D*(1.4/f));
    g.setTransform(DPR,0,0,DPR,0,0);g.clearRect(0,0,W,H);cover(g,photo,0,0,W,H);
    const cx=W/2,cy=H/2,tw=(1-r/D)*1.1,half=Math.PI/NB,L1=r*Math.tan(half)*1.06,R=D*2.2;
    for(let k=0;k<=NB;k++){const i=k%NB,a=i*2*half+tw,n=[Math.cos(a),Math.sin(a)],t=[-Math.sin(a),Math.cos(a)];
      const P=(u,v)=>[cx+n[0]*u+t[0]*v,cy+n[1]*u+t[1]*v];const pts=[P(r,-L1),P(r,R),P(R,R),P(R,-L1)];
      if(k===NB){g.save();g.beginPath();g.moveTo(...P(r,-L1));g.lineTo(...P(r,L1*1.2));g.lineTo(...P(R,L1*1.2));g.lineTo(...P(R,-L1));g.closePath();g.clip();}
      const gr=g.createLinearGradient(...P(r,0),...P(r+D*.6,0));gr.addColorStop(0,'#2b2d31');gr.addColorStop(.25,'#17181b');gr.addColorStop(1,'#0c0d0f');
      g.beginPath();g.moveTo(...pts[0]);pts.slice(1).forEach(p2=>g.lineTo(...p2));g.closePath();g.fillStyle=gr;
      g.shadowColor='rgba(0,0,0,.55)';g.shadowBlur=18;g.fill();g.shadowBlur=0;
      g.strokeStyle='rgba(200,205,212,.28)';g.lineWidth=1.2;g.beginPath();g.moveTo(...P(r,-L1));g.lineTo(...P(r,R));g.stroke();
      if(k===NB)g.restore();}
    const vg=g.createRadialGradient(cx,cy,r*.6,cx,cy,r*1.05);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.35)');g.fillStyle=vg;g.beginPath();g.arc(cx,cy,r*1.05,0,7);g.fill();
    return f;}
  return {render,resize:size};}

/* ---------- headings that develop like a print, darkest strokes first ---------- */
function devHeads(els,o={}){if(reduce||!('IntersectionObserver' in window))return;
  const run=h=>{try{h.classList.remove('dev-wait');const b0=h.getBoundingClientRect(),dpr=Math.min(devicePixelRatio,2);if(!b0.width||!b0.height)throw 0;
      /* the canvas overhangs the heading, so descenders and italics are not clipped */
      const PAD=Math.ceil(b0.height*.45+8),b={left:b0.left-PAD,top:b0.top-PAD},W=Math.ceil(b0.width+PAD*2),H=Math.ceil(b0.height+PAD*2);
      const cv=document.createElement('canvas');cv.className='devc';cv.width=W*dpr;cv.height=H*dpr;cv.style.width=W+'px';cv.style.height=H+'px';cv.style.left=-PAD+'px';cv.style.top=-PAD+'px';cv.setAttribute('aria-hidden','true');
      const off=document.createElement('canvas');off.width=cv.width;off.height=cv.height;const og=off.getContext('2d');og.scale(dpr,dpr);og.textBaseline='alphabetic';
      /* drawn word by word at each word's own box, so a heading that wraps draws every line */
      const walk=n=>{n.childNodes.forEach(ch=>{if(ch.nodeType===3&&ch.textContent.trim()){const host=ch.parentElement,cs=getComputedStyle(host);
          og.font=`${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;og.fillStyle=cs.color;
          if('letterSpacing' in og)og.letterSpacing=cs.letterSpacing==='normal'?'0px':cs.letterSpacing;
          const T=ch.textContent,up=cs.textTransform==='uppercase',re=/\S+/g;let mm;
          while((mm=re.exec(T))){const rg=document.createRange();rg.setStart(ch,mm.index);rg.setEnd(ch,mm.index+mm[0].length);const r=rg.getClientRects()[0];if(!r)continue;
            const w=up?mm[0].toUpperCase():mm[0],m=og.measureText(w),asc=m.fontBoundingBoxAscent||parseFloat(cs.fontSize)*.8,des=m.fontBoundingBoxDescent||parseFloat(cs.fontSize)*.2;
            og.fillText(w,r.left-b.left,r.top-b.top+(r.height-(asc+des))/2+asc);}}
        else if(ch.nodeType===1&&!ch.classList.contains('devc'))walk(ch);});};
      walk(h);h.classList.add('dev-wait');const base=og.getImageData(0,0,off.width,off.height),bd=base.data,n=bd.length/4;
      const noise=new Float32Array(n);const r=rnd(W*3+H);for(let k=0;k<n;k++)noise[k]=r();
      h.appendChild(cv);const g=cv.getContext('2d'),out=g.createImageData(off.width,off.height),od=out.data;const lit=document.body.classList.contains('lit');
      const tint=lit?[120,78,46]:[255,96,72];const t0=performance.now(),D=2300;
      const step=now=>{const dev=ease(clamp((now-t0)/D,0,1));
        for(let k=0,p=0;k<n;k++,p+=4){const cov=bd[p+3]/255;if(cov<=0){od[p+3]=0;continue;}const kk=clamp((dev*1.45-(1-cov)-noise[k]*.32)/.36,0,1);const tt=(1-dev)*.75;
          od[p]=bd[p]+(tint[0]-bd[p])*tt;od[p+1]=bd[p+1]+(tint[1]-bd[p+1])*tt;od[p+2]=bd[p+2]+(tint[2]-bd[p+2])*tt;od[p+3]=bd[p+3]*kk;}
        g.putImageData(out,0,0);if(dev<1)requestAnimationFrame(step);else{h.classList.remove('dev-wait');h.classList.add('dev-done');cv.style.opacity=0;setTimeout(()=>cv.remove(),500);}};
      requestAnimationFrame(step);}catch(e){h.classList.remove('dev-wait');}};
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);run(e.target);}}),{rootMargin:'0px 0px -22% 0px'});
  els.forEach(h=>{h.classList.add('dev-wait');io.observe(h);});}

/* ---------- graphite pencil: strokes snap to a honeycomb, so a line comes out as graphene, then fades ---------- */
function pencil(cv,o={}){const g=cv.getContext('2d');let W=0,H=0,DPR=1;const R=o.r||9,S3=Math.sqrt(3),cells=new Map();let down=false,last=null,raf=null;
  function size(){DPR=Math.min(devicePixelRatio,2);W=cv.clientWidth;H=cv.clientHeight;cv.width=Math.round(W*DPR);cv.height=Math.round(H*DPR);kick();}
  const toAx=(x,y)=>{const qf=(S3/3*x-y/3)/R,rf=(2/3*y)/R,sf=-qf-rf;let qr=Math.round(qf),rr=Math.round(rf),sr=Math.round(sf);
    const dq=Math.abs(qr-qf),dr=Math.abs(rr-rf),ds=Math.abs(sr-sf);if(dq>dr&&dq>ds)qr=-rr-sr;else if(dr>ds)rr=-qr-sr;return[qr,rr];};
  const ctr=(q,r)=>[R*S3*(q+r/2),R*1.5*r];const NB=[[1,0],[1,-1],[0,-1],[-1,0],[-1,1],[0,1]];
  function mark(x,y){const [q,r]=toAx(x,y),k=q+','+r;const now=performance.now();if(!cells.has(k))cells.set(k,{q,r,t:now});else cells.get(k).t=now;}
  function along(p){if(!last){mark(...p);last=p;return;}const dx=p[0]-last[0],dy=p[1]-last[1],L=Math.hypot(dx,dy);for(let s=0;s<=L;s+=R*.6)mark(last[0]+dx*s/L,last[1]+dy*s/L);last=p;kick();}
  function draw(now){raf=null;g.setTransform(DPR,0,0,DPR,0,0);g.clearRect(0,0,W,H);const col=o.ink?o.ink():'#222';g.strokeStyle=col;g.fillStyle=col;g.lineWidth=1.1;
    const life=o.life||7000,fade=o.fade||3500;
    for(const [k,c] of cells){const age=now-c.t,a=1-clamp((age-life)/fade,0,1);if(a<=0){cells.delete(k);continue;}const [x,y]=ctr(c.q,c.r);
      g.globalAlpha=a*.85;g.beginPath();for(let s=0;s<6;s++){const nb=NB[s],nk=(c.q+nb[0])+','+(c.r+nb[1]),n=cells.get(nk);if(n&&nk<k)continue;
        const a0=Math.PI/180*(60*s-30),a1=Math.PI/180*(60*s+30);g.moveTo(x+R*Math.cos(a0),y+R*Math.sin(a0));g.lineTo(x+R*Math.cos(a1),y+R*Math.sin(a1));}g.stroke();
      for(let s=0;s<6;s+=2){const aa=Math.PI/180*(60*s-30);g.beginPath();g.arc(x+R*Math.cos(aa),y+R*Math.sin(aa),o.dot||1.5,0,7);g.fill();}}
    g.globalAlpha=1;if(!cells.size&&!down){if(o.empty)o.empty(true);return;}if(o.empty)o.empty(false);raf=requestAnimationFrame(draw);}
  function kick(){if(!raf)raf=requestAnimationFrame(draw);}
  const pos=e=>{const b=cv.getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top];};
  cv.addEventListener('pointerdown',e=>{down=true;cv.setPointerCapture(e.pointerId);last=null;along(pos(e));});
  cv.addEventListener('pointermove',e=>{if(down)along(pos(e));});cv.addEventListener('pointerup',()=>{down=false;last=null;});cv.addEventListener('pointercancel',()=>{down=false;last=null;});
  addEventListener('resize',size);size();
  return {clear(){cells.clear();kick();},resize:size};}

/* ---------- easter egg: type "graphite" anywhere and the page turns to pencil ---------- */
function graphiteEgg(onToggle){let buf='';
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('width','0');svg.setAttribute('height','0');svg.style.position='absolute';
  svg.innerHTML='<filter id="pencilfx"><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncR type="gamma" exponent="1.25"/><feFuncG type="gamma" exponent="1.25"/><feFuncB type="gamma" exponent="1.25"/></feComponentTransfer><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="2.2"/></filter>';
  document.body.appendChild(svg);const toast=document.createElement('div');toast.className='toast mono';toast.setAttribute('role','status');document.body.appendChild(toast);
  addEventListener('keydown',e=>{if(/INPUT|TEXTAREA/.test(document.activeElement.tagName)||e.metaKey||e.ctrlKey)return;buf=(buf+e.key.toLowerCase()).slice(-8);
    if(buf==='graphite'){buf='';const on=document.documentElement.classList.toggle('sketch');toast.textContent=on?'Pencil mode. Type graphite again to undo.':'Back to ink.';
      toast.classList.add('on');clearTimeout(toast._t);toast._t=setTimeout(()=>toast.classList.remove('on'),2600);if(onToggle)onToggle(on);}});}

return {tw,materialize,frames,CATS,roll,lightTable,reel,VIDS,vdraw,iris,devHeads,pencil,graphiteEgg};
})();

/* Engine v4: a film cassette viewer with project sheets,
   the XRD code-to-chart sequence, focus-ring navigation, per-section nav transitions, rack focus,
   a grease-pencil renderer and a resume sheet. */
const Lab4=(()=>{
const {clamp,ease,reduce,rnd,seg}=Lab;const tw=Lab3.tw;
const wait=ms=>new Promise(r=>setTimeout(r,ms));const mod=(a,n)=>((a%n)+n)%n;const pad=n=>String(n).padStart(2,'0');
const css=(k,el=document.body)=>getComputedStyle(el).getPropertyValue(k).trim();
const EZO='cubic-bezier(.16,1,.3,1)',SPR='cubic-bezier(.34,1.3,.5,1)',PUSH='cubic-bezier(.6,0,.2,1)',INOUT='cubic-bezier(.65,0,.35,1)';

/* ---------- content ---------- */
/* Projects reuse the v2 records, with the card's title, year line and drawing. */
const PROJ=Lab2.PROJ.map((p,i)=>({...p,t:Lab.PLATES[i].t,meta:Lab.PLATES[i].m,motif:Lab.PLATES[i].motif,kind:'Project'}));
const EXP=AV.experience.map((e,i)=>({slug:e.slug,kind:'Experience',t:e.t,meta:e.where+' · '+e.when,motif:e.motif,role:e.role,sum:e.sum,built:e.built,res:e.res,stack:e.stack,note:e.note,links:e.links,priv:e.priv,photos:e.photos||[],photoSrc:e.photos&&e.photos[0]?e.photos[0].src:null}));

/* ---------- the cassette viewer ----------
   A card flies onto a strip of 35mm film. The film is pulled out of a cassette on the right, its
   leader trailing off to the left, the cassette's spool knob turning as it feeds. Next pulls more
   film out of the cassette; Previous winds it back in. The frame then opens into the project's sheet.
   Every sheet has the same sections in the same order: header and links, View A, media, details,
   results, specs, stack. */
function roll2(o){
  const IT=o.items,N=IT.length,RN=o.roll||'01',LBL=o.label||'Projects';
  const d=document.createElement('dialog');d.className='roll roll2';d.setAttribute('aria-label',LBL+' details');
  d.innerHTML=`<div class="film" aria-hidden="true"><div class="strip"><div class="track"></div></div>
   <div class="cas"><i class="knob"></i><i class="body"><span class="lbl mono"><b>AV 400</b><em>${LBL} · ${N} exp.</em></span></i><i class="lip"></i><i class="nub"></i></div></div>
  <div class="panel" tabindex="-1"><div class="ptop mono"><span class="pn"></span><span><button type="button" class="pprev">Previous</button><button type="button" class="pnext">Next</button><button type="button" class="pclose">Close</button></span></div>
  <div class="sheet2"><div class="sframe"><div class="sg">
   <header class="sh"><p class="prole mono"></p><h2></h2><p class="psum"></p><div class="plinks mono"></div></header>
   <div class="sv va"><div class="vwrap"><canvas class="pvc" width="1200" height="560" aria-hidden="true"></canvas><div class="vx" hidden></div><img class="vprev" alt="" aria-hidden="true" decoding="async"><span class="vpcap mono" aria-hidden="true"></span></div><p class="vcap mono" hidden></p></div>
   <section class="pmedia" aria-label="Media" hidden><h4 class="mono">Media</h4><div class="vstrip2" role="list"></div></section>
   <div class="st"><section class="pdet"><h4 class="mono">Details</h4><ul class="pbuilt"></ul></section>
    <section class="pres-s"><h4 class="mono">Results</h4><ul class="pres"></ul></section>
    <section class="pspec" hidden><h4 class="mono">Specs</h4><div class="pds"></div></section>
    <section class="pstk"><h4 class="mono">Stack</h4><div class="pstack"></div></section>
    <p class="pnote mono"></p></div>
  </div></div></div></div>`;
  document.body.appendChild(d);
  const q=s=>d.querySelector(s),film=q('.film'),strip=q('.strip'),track=q('.track'),cas=q('.cas'),knob=q('.knob'),panel=q('.panel'),pcv=q('.pvc');
  const lead=document.createElement('div');lead.className='lead';track.appendChild(lead);
  const cells=IT.map((P,k)=>{const c=document.createElement('div');c.className='cell';
    c.innerHTML=`<span class="edge mono">${pad(k+1)} <b>▸</b> ${pad(k+1)}A</span><div class="rf"><canvas width="480" height="320"></canvas><span class="ft">${P.t}</span></div><span class="edge2 mono">AV ${RN}</span>`;track.appendChild(c);return c;});
  const tail=document.createElement('div');tail.className='tail';track.appendChild(tail);
  const frs=cells.map(c=>c.querySelector('.rf'));
  let i=0,busy=false,card=null,praf=null,pend=0,pclose=false,spin=0;
  const flush=()=>{busy=false;if(pclose&&d.open){pclose=false;pend=0;close();return;}if(pend&&d.open){const t=pend;pend=0;go(t);}};
  const paint=()=>frs.forEach((f,k)=>Lab2.motif(f.querySelector('canvas'),IT[k].motif,.6,o.ink()));
  const X=k=>innerWidth/2-(cells[k].offsetLeft+frs[k].offsetLeft+frs[k].offsetWidth/2);
  const setX=x=>{track.style.transform=`translateX(${x}px)`;};
  const seen=()=>{try{return sessionStorage.getItem('av-unroll')==='1';}catch(e){return false;}},markSeen=()=>{try{sessionStorage.setItem('av-unroll','1');}catch(e){}};
  const FULL='inset(0px 0px 0px 0px round 0px)';
  let G=null;
  function place(){const h=track.offsetHeight;strip.style.top=((innerHeight-h)/2)+'px';const ch=h*1.3;cas.style.height=ch+'px';cas.style.top=((innerHeight-ch)/2)+'px';}
  function geo(){const f=frs[i],w=f.offsetWidth,h=f.offsetHeight,top=(innerHeight-h)/2,left=innerWidth/2-w/2,r={left,right:left+w,top,bottom:top+h,width:w,height:h};
    /* the cassette sits clear of the frame, even on a narrow screen where it is partly off the edge */
    const cw=cas.offsetWidth,cx=Math.max(r.right+w*.08,Math.min(innerWidth-cw*.6,r.right+w*.5));cas.style.left=cx+'px';const mouth=cx+cw*.1;
    G={r,cw,cx,mouth,s:Math.max(innerWidth/r.width,innerHeight/r.height)*1.02,
      shut:`inset(0px ${innerWidth-r.right}px 0px ${r.left}px)`,half:`inset(0px ${innerWidth-mouth}px 0px ${r.left}px)`,out:`inset(0px ${innerWidth-mouth}px 0px 0px)`};return G;}
  const insAt=k=>{const r=G.r,cx=innerWidth/2,cy=innerHeight/2,w=r.width*k,h=r.height*k;return `inset(${cy-h/2}px ${innerWidth-(cx+w/2)}px ${innerHeight-(cy+h/2)}px ${cx-w/2}px round 2px)`;};
  function turn(px,D,delay=0){/* the spool knob turns with the film it feeds or takes up */
    const a=spin;spin+=px;return tw(knob,[{backgroundPosition:`${a}px 0px`},{backgroundPosition:`${spin}px 0px`}],{duration:D,easing:EZO,delay,fill:'both'});}
  function sheen(D){strip.classList.remove('moving');void strip.offsetWidth;strip.style.setProperty('--sd',D+'ms');strip.classList.add('moving');}
  const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const ext=h=>/^https?:/.test(h)?' target="_blank" rel="noopener"':'';
  function fill(k){i=mod(k,N);const P=IT[i];
    q('.pn').textContent=`Roll ${RN} · ${LBL} · Frame ${pad(i+1)} of ${pad(N)}`;q('h2').textContent=P.t;q('.prole').textContent=[P.role,P.meta].filter(Boolean).join(' · ');q('.psum').textContent=P.sum;
    /* links sit under the title, the first thing after the summary */
    const L=P.links||[];q('.plinks').innerHTML=L.map(([l,h])=>`<a class="chip" href="${esc(h)}"${ext(h)}>${esc(l)}<span aria-hidden="true"> ↗</span></a>`).join('')+(P.priv?`<span class="ph">${esc(P.priv)}</span>`:'');
    q('.plinks').hidden=!L.length&&!P.priv;
    const list=(sel,items)=>{const ul=q(sel);ul.innerHTML='';(items||[]).forEach(b=>{const li=document.createElement('li');li.textContent=b;ul.appendChild(li);});ul.closest('section').hidden=!(items||[]).length;};
    list('.pbuilt',P.built);list('.pres',P.res);
    q('.pnote').textContent=P.note?'Note: '+P.note:'';
    const DS=o.ds&&o.ds[P.slug];q('.pspec').hidden=!DS;q('.pds').innerHTML=DS?dsHTML(DS):'';
    q('.pstack').innerHTML=(P.stack||[]).map(s=>`<span class="tag mono">${esc(s)}</span>`).join('');q('.pstk').hidden=!(P.stack||[]).length;
    /* media: every photo, slide and poster, opening in the lightbox; a PDF also gets its own link.
       An experience sheet with one photo already shows it as View A. */
    {const ph=P.photos||[],lead=leadPhoto(P),sv=q('.vstrip2'),cap=q('.vcap');cap.hidden=!lead;cap.textContent=lead?lead.caption:'';sv.innerHTML='';unpeek(true);
      const show=lead?ph.length>1:ph.length>0;q('.pmedia').hidden=!show;
      if(show){const items=ph.map((f,j)=>{const im=new Image();im.decoding='async';im.loading='lazy';im.alt=f.alt;im.src=f.src.replace(/\.webp$/,'.480.webp');
          return{id:String(j+1).padStart(2,'0'),label:f.pdf?'Poster':'Photo',title:f.caption,alt:f.alt,full:f.src,hdr:f.hdr,src:im,img:im,pdf:f.pdf};});
        items.forEach((it,j)=>{const w=document.createElement('div');w.className='mi';w.setAttribute('role','listitem');
          const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',it.title+'. Open image '+(j+1)+' of '+items.length+'.');
          b.appendChild(it.img);b.onclick=()=>Lab2.lightbox().open(j,items);w.appendChild(b);
          /* hovering (or focusing) a thumbnail previews it in View A; leaving brings the drawing back */
          b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')peek(it);});b.addEventListener('pointerleave',()=>unpeek());
          b.addEventListener('focus',()=>peek(it));b.addEventListener('blur',()=>unpeek());
          const c=document.createElement('span');c.className='mono';c.textContent=it.title;w.appendChild(c);
          if(it.pdf){const a=document.createElement('a');a.className='mono pdf';a.href=it.pdf;a.target='_blank';a.rel='noopener';a.textContent='Open PDF ↗';w.appendChild(a);}
          sv.appendChild(w);});}}
    panel.scrollTop=0;try{history.replaceState(null,'','#'+(o.hash||'work')+'/'+P.slug);}catch(e){}}
  /* View A is the lead photo only on an experience sheet; a project shows its own drawing */
  const leadPhoto=P=>P.kind==='Experience'&&P.photos&&P.photos[0]&&!P.photos[0].pdf?P.photos[0]:null;
  const vx=q('.vx'),vprev=q('.vprev');let peekT=null;
  /* View A preview of a media item: the full image over the drawing, its caption under it */
  function peek(it){clearTimeout(peekT);if(q('.va').hidden)return;
    const u=Lab2.pick(it);if(vprev.dataset.src!==u){vprev.dataset.src=u;vprev.src=u;}q('.vpcap').textContent=it.title;q('.va').classList.add('peek');}
  function unpeek(now){clearTimeout(peekT);const f=()=>q('.va').classList.remove('peek');if(now)f();else peekT=setTimeout(f,120);}
  function fit(){const r=Math.min(devicePixelRatio||1,2),w=pcv.clientWidth||1200,h=pcv.clientHeight||w*560/1200;pcv.width=Math.round(w*r);pcv.height=Math.round(h*r);}
  function visual(){if(praf)cancelAnimationFrame(praf);praf=null;const P=IT[i],alive=()=>d.open&&IT[i]===P;
    /* a project can bring its own View A: the XRD analyzer plays its code to chart here */
    const V=o.views&&o.views[P.slug];vx.hidden=!V;pcv.hidden=!!V;q('.va').classList.toggle('own',!!V);
    if(vx.player)vx.player.stop();
    if(V){if(!vx.player)vx.player=V(vx);setTimeout(()=>{if(alive()){vx.player.size();vx.player.play();}},reduce?0:420);return;}
    /* an experience with neither a photo nor a drawing of its own shows no View A rather than filler */
    const none=P.kind==='Experience'&&!leadPhoto(P)&&!M.has(P.motif);q('.va').hidden=none;if(none)return;q('.va').hidden=false;
    fit();
    if(leadPhoto(P)&&o.reveal){o.reveal(pcv,null,P,alive);return;}
    /* the card's drawing, expanded: its dots gather into the finished picture, then the process
       loops, resting a moment on the finished picture each time round */
    const known=M.has(P.motif),PER=(M.PERIOD&&M.PERIOD[P.motif])||3600,REST=1400,col=()=>({ink:o.ink(),accent:css('--accent')||'#ff5a1f'});
    const draw=(c,u)=>{if(known)M.drawMotif(c,P.motif,u,col());else{Lab2.motif(c,P.motif,u*2.2,o.ink());}};
    const g=pcv.getContext('2d'),W=pcv.width,H=pcv.height;
    if(reduce){draw(pcv,0);return;}
    const off=document.createElement('canvas');off.width=W;off.height=H;Object.defineProperty(off,'clientWidth',{value:pcv.clientWidth});draw(off,0);
    const src=off.getContext('2d').getImageData(0,0,W,H).data,r=rnd(i*31+5),st=Math.max(3,Math.round(W/240)),P2=[];
    for(let y=1;y<H;y+=st)for(let x=1;x<W;x+=st){const q2=(y*W+x)*4;if(src[q2+3]>40)P2.push([x,y,r()*W,r()*H,r(),`rgb(${src[q2]},${src[q2+1]},${src[q2+2]})`]);}
    const t0=performance.now(),D=900,ds=st*.9;
    const run=now=>{if(!alive()){praf=null;return;}const T=(now-t0)/D;
      if(T<1){g.clearRect(0,0,W,H);for(const p of P2){const e=ease(clamp((T-p[4]*.3)/.7,0,1));g.globalAlpha=.25+.75*e;g.fillStyle=p[5];g.fillRect(p[2]+(p[0]-p[2])*e-ds/2,p[3]+(p[1]-p[3])*e-ds/2,ds,ds);}
        /* the last stretch cross-fades the dots into the crisp drawing */
        if(T>.75){g.globalAlpha=(T-.75)/.25;g.drawImage(off,0,0);}g.globalAlpha=1;}
      else{const tc=(now-t0-D)%(PER+REST);draw(pcv,tc<REST?0:(tc-REST)/PER);}
      praf=requestAnimationFrame(run);};
    praf=requestAnimationFrame(run);}
  /* the data sheet: the same facts as the notes, set out as a table */
  function dsHTML(D){return `<table><thead><tr><th scope="col">Property</th><th scope="col">Value</th><th scope="col">Basis</th></tr></thead><tbody>${D.rows.map(r=>`<tr><th scope="row">${r[0]}</th><td>${r[1]}</td><td>${r[2]||''}</td></tr>`).join('')}</tbody></table>`;}
  function reveal(){const els=[...panel.querySelectorAll('.sg > *:not([hidden])')];els.forEach((el,n)=>tw(el,[{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:460,delay:60+n*45,easing:EZO,fill:'both'}));}
  /* the frame grows to fill the screen while the sheet opens out of it; no blur, no step */
  async function pushIn(from,D=520){visual();panel.style.visibility='visible';reveal();
    tw(panel,[{opacity:0},{opacity:1}],{duration:D*.4,easing:'cubic-bezier(.2,0,.2,1)',fill:'both'});
    await Promise.all([tw(film,[{transform:`scale(${from})`,opacity:1},{transform:`scale(${G.s})`,opacity:0}],{duration:D,easing:PUSH}),
      tw(panel,[{clipPath:insAt(from)},{clipPath:FULL}],{duration:D,easing:PUSH,fill:'both'})]);
    film.style.transform='scale(1)';film.style.visibility='hidden';}
  async function pullBack(to,D=400){film.style.visibility='visible';
    tw(panel,[{opacity:1},{opacity:0}],{duration:D*.45,delay:D*.55,easing:'cubic-bezier(.4,0,1,1)',fill:'both'});
    await Promise.all([tw(film,[{transform:`scale(${G.s})`,opacity:0},{transform:`scale(${to})`,opacity:1}],{duration:D,easing:EZO}),
      tw(panel,[{clipPath:FULL},{clipPath:insAt(to)}],{duration:D,easing:EZO,fill:'both'})]);
    panel.style.visibility='hidden';}
  function casIn(delay){const off=innerWidth-G.cx+G.cw;return tw(cas,[{transform:`translateX(${off}px) rotate(12deg)`,opacity:0},{transform:'translateX(0px) rotate(0deg)',opacity:1}],{duration:560,easing:EZO,delay,fill:'both'});}
  function casOut(delay){const off=innerWidth-G.cx+G.cw;return tw(cas,[{transform:'translateX(0px) rotate(0deg)',opacity:1},{transform:`translateX(${off}px) rotate(10deg)`,opacity:0}],{duration:380,easing:'cubic-bezier(.5,0,.75,0)',delay,fill:'both'});}
  function pullOut(delay){/* the film is drawn out of the cassette in one stroke */
    const D=620;sheen(D);turn(-150,D,delay);
    return Promise.all([tw(strip,[{clipPath:G.shut},{clipPath:G.out}],{duration:D,easing:EZO,delay,fill:'both'}),
      tw(track,[{transform:`translateX(${X(i)+90}px)`},{transform:`translateX(${X(i)}px)`}],{duration:D,easing:EZO,delay,fill:'both'})]);}
  function windIn(delay){const D=460;sheen(D);turn(150,D,delay);
    return Promise.all([tw(strip,[{clipPath:G.out},{clipPath:G.shut}],{duration:D,easing:INOUT,delay,fill:'both'}),
      tw(track,[{transform:`translateX(${X(i)}px)`},{transform:`translateX(${X(i)+70}px)`}],{duration:D,easing:INOUT,delay,fill:'both'})]);}
  function fly(el,dir,delay=0){const r=G.r,c=el&&el.getBoundingClientRect();if(!c||!c.width)return wait(delay);
    const s=c.width/r.width,dx=c.left+c.width/2-innerWidth/2,dy=c.top+c.height/2-innerHeight/2;
    const away={transform:`translate(${dx}px,${dy}px) scale(${s})`,opacity:dir>0?.6:0},home={transform:'translate(0px,0px) scale(1)',opacity:1};
    return tw(strip,dir>0?[away,home]:[home,away],{duration:dir>0?520:440,easing:dir>0?EZO:'cubic-bezier(.5,0,.2,1)',delay,fill:'both'});}
  async function open(k,el){if(busy)return;busy=true;card=el||null;fill(k);paint();
    film.style.visibility='visible';film.style.opacity=1;film.style.transform='scale(1)';panel.style.visibility='hidden';panel.style.opacity=0;panel.style.transform='';
    if(!d.open)d.showModal();document.documentElement.classList.add('rolling');place();setX(X(i));geo();
    if(reduce){panel.style.visibility='visible';panel.style.opacity=1;panel.style.clipPath=FULL;film.style.visibility='hidden';visual();busy=false;return;}
    /* the full unroll plays once a visit; after that the sheet simply fades up, so browsing several is quick */
    if(seen()){film.style.visibility='hidden';panel.style.visibility='visible';panel.style.clipPath=FULL;visual();reveal();
      await tw(panel,[{opacity:0,transform:'scale(.985)'},{opacity:1,transform:'none'}],{duration:220,easing:EZO,fill:'both'});
      flush();if(!busy)q('.pclose').focus({preventScroll:true});return;}
    markSeen();strip.style.clipPath=G.shut;if(card)card.style.visibility='hidden';
    /* about 1.1 s: the card lands on the film as the cassette arrives, the film is drawn, the frame opens */
    await Promise.all([fly(card,1),casIn(40),pullOut(200),wait(640).then(()=>pushIn(1))]);
    flush();if(!busy)q('.pclose').focus({preventScroll:true});}
  async function go(dir){if(!d.open)return;if(busy){pend=Math.max(-2,Math.min(2,pend+dir));return;}busy=true;const k=mod(i+dir,N);
    if(reduce){fill(k);visual();busy=false;return;}
    /* next and previous are a quick cross-fade, not a film transport */
    {const sg=dir>0?1:-1;await tw(panel,[{opacity:1,transform:'none'},{opacity:0,transform:`translateX(${-sg*14}px)`}],{duration:120,easing:'cubic-bezier(.4,0,1,1)',fill:'both'});
      fill(k);panel.scrollTop=0;visual();reveal();
      await tw(panel,[{opacity:0,transform:`translateX(${sg*14}px)`},{opacity:1,transform:'none'}],{duration:200,easing:EZO,fill:'both'});flush();return;}
    if(praf)cancelAnimationFrame(praf);praf=null;geo();strip.style.clipPath=G.out;cas.style.transform='none';cas.style.opacity=1;
    const x0=X(i),x1=X(k),T=Math.min(640,380+Math.abs(x1-x0)*.12),BACK=.8;
    const back=pullBack(BACK,320);
    /* the film travels one frame, overshooting the gate a touch and settling */
    sheen(T);turn((x1-x0)*.9,T,180);
    const sg=Math.sign(x1-x0)||1,slide=tw(track,[{transform:`translateX(${x0}px)`},{transform:`translateX(${x1+sg*8}px)`,offset:.82},{transform:`translateX(${x1}px)`}],{duration:T,delay:180,easing:'cubic-bezier(.5,0,.3,1)',fill:'both'});
    /* the sheet swaps while the film is moving; it opens only once the old one has closed */
    await Promise.all([back,wait(180+T*.55)]);fill(k);geo();await wait(T*.3);
    await Promise.all([slide,pushIn(BACK,440)]);flush();}
  async function close(){if(busy){pclose=true;return;}pend=0;pclose=false;busy=true;if(praf)cancelAnimationFrame(praf);praf=null;if(vx.player)vx.player.stop();try{history.replaceState(null,'',location.pathname+location.search);}catch(e){}
    const el=o.cardFor?o.cardFor(i):card;
    if(!reduce){if(film.style.visibility==='hidden'&&!card?.style.visibility){await tw(panel,[{opacity:1},{opacity:0,transform:'scale(.985)'}],{duration:160,easing:'cubic-bezier(.4,0,1,1)',fill:'both'});}
      else{geo();strip.style.clipPath=G.out;await Promise.all([pullBack(1,380),windIn(200),casOut(360),fly(el,-1,500)]);}}
    d.close();document.documentElement.classList.remove('rolling');film.style.opacity=1;cas.style.opacity='';
    if(card&&card!==el)card.style.visibility='';
    if(el){el.style.visibility='';if(!reduce&&el.animate)tw(el,[{opacity:0,transform:'scale(.985)'},{opacity:1,transform:'none'}],{duration:240,easing:EZO});}
    busy=false;const fe=el&&(el.matches('button,a,[tabindex]')?el:el.querySelector('button.open'));if(fe&&fe.focus)fe.focus({preventScroll:true});}
  q('.pprev').onclick=()=>go(-1);q('.pnext').onclick=()=>go(1);q('.pclose').onclick=close;
  d.addEventListener('cancel',e=>{e.preventDefault();close();});
  d.addEventListener('keydown',e=>{if(e.key==='ArrowRight')go(1);if(e.key==='ArrowLeft')go(-1);});
  /* a swipe changes the project on touch screens only: a mouse drag (selecting text, say) never does */
  let sx=null,sy=0;panel.addEventListener('pointerdown',e=>{sx=e.pointerType==='touch'?e.clientX:null;sy=e.clientY;});
  panel.addEventListener('pointerup',e=>{if(sx==null||e.pointerType!=='touch')return;const dx=e.clientX-sx,dy=e.clientY-sy;sx=null;if(Math.abs(dx)>70&&Math.abs(dy)<50)go(dx<0?1:-1);});
  addEventListener('resize',()=>{if(d.open){place();setX(X(i));geo();}});
  const re=new RegExp('^#'+(o.hash||'work')+'/(\\w+)'),m=location.hash.match(re);if(m){const k=IT.findIndex(p=>p.slug===m[1]);if(k>=0)setTimeout(()=>open(k,o.cardFor&&o.cardFor(k)),400);}
  return {open,close,go,repaint:()=>{paint();if(d.open)visual();}};}

/* ---------- code to chart ----------
   Five lines of the analyzer run as you scroll. Each line types itself, then does its work on the
   chart: dots arrive and settle into a scan, the background drops out, a peak is fitted, d002 is
   read off the peak, and the degree of graphitization falls out. The scan is synthetic. */
const XCODE=[['scan','= load_xy("scan.xy")'],['scan','= scan - background(scan)'],['peak','= fit_pseudo_voigt(scan, near=26.5)'],['d002','= 1.5406 / (2 * sin(radians(peak.center / 2)))'],['g','= (3.440 - d002) / (3.440 - 3.354)']];
const XNOTE=['Raw diffraction scan, 15 to 35 degrees','Amorphous background removed','The 002 graphite peak, fitted','Interlayer spacing from Bragg’s law','Degree of graphitization, Maire and Mering'];
function xrdCode(sec,o={}){
  const pre=sec.querySelector('.xr-code'),cv=sec.querySelector('.xr-chart canvas'),read=sec.querySelector('.xr-read'),g=cv.getContext('2d');
  const lines=XCODE.map(([a,b],k)=>{const l=document.createElement('div');l.className='ln';l.innerHTML=`<span class="no">${k+1}</span><span class="tx"></span><span class="cm"></span>`;pre.appendChild(l);return l;});
  const r=rnd(26),X0=15,X1=35,NP=200,PK=26.42,HW=.62,LAM=1.5406;
  const pv=(x,c,w,eta=.45)=>{const z=(x-c)/w;return eta/(1+z*z)+(1-eta)*Math.exp(-Math.LN2*z*z);};
  const bgf=x=>34+90*Math.exp(-(x-X0)/7)+40*Math.exp(-(((x-22.5)/3.6)**2));
  const pts=[];for(let k=0;k<NP;k++){const x=X0+(X1-X0)*k/(NP-1);const y=bgf(x)+420*pv(x,PK,HW)+(r()-.5)*14;pts.push({x,y,b:bgf(x),sx:r(),sy:r(),dl:r()});}
  const d002=LAM/(2*Math.sin(PK/2*Math.PI/180)),gval=(3.440-d002)/(3.440-3.354);
  let W=0,H=0,DP=1,last=-1;
  function size(){DP=Math.min(devicePixelRatio||1,2);W=cv.clientWidth||600;H=cv.clientHeight||380;cv.width=Math.round(W*DP);cv.height=Math.round(H*DP);last=-1;}
  const win=k=>[.06+k*.17,.06+k*.17+.15];
  function draw(p){if(!W)size();const ink=css('--fg')||'#111',mut=css('--mut')||'#888',rule=css('--rule')||'rgba(0,0,0,.1)',acc=css('--accent')||'#e55',mono=css('--mono')||'monospace';
    const q=XCODE.map((_,k)=>seg(p,...win(k)));
    /* code: each line types over the first third of its window, then runs */
    lines.forEach((l,k)=>{const t=clamp(q[k]/.35,0,1),[a,b]=XCODE[k],full=a.padEnd(5,' ')+' '+b,n=Math.floor(t*full.length);
      l.querySelector('.tx').textContent=full.slice(0,n);l.querySelector('.cm').textContent=q[k]>.98?'# '+XNOTE[k]:'';
      l.classList.toggle('on',q[k]>0&&q[k]<1);l.classList.toggle('done',q[k]>=1);l.classList.toggle('wait',q[k]<=0);l.classList.toggle('typing',t>0&&t<1);});
    const run=k=>seg(q[k],.35,1);
    g.setTransform(DP,0,0,DP,0,0);g.clearRect(0,0,W,H);
    const L=48,R=W-18,T=18,B=H-40,ymax=520;const sx=x=>L+(x-X0)/(X1-X0)*(R-L),sy=y=>B-y/ymax*(B-T);
    /* graph paper */
    g.strokeStyle=rule;g.lineWidth=1;g.beginPath();for(let x=X0;x<=X1;x+=1){g.moveTo(sx(x)+.5,T);g.lineTo(sx(x)+.5,B);}for(let y=0;y<=ymax;y+=40){g.moveTo(L,sy(y)+.5);g.lineTo(R,sy(y)+.5);}g.stroke();
    g.globalAlpha=.9;g.lineWidth=1.4;g.strokeStyle=mut;g.beginPath();for(let x=X0;x<=X1;x+=5){g.moveTo(sx(x)+.5,T);g.lineTo(sx(x)+.5,B);}g.stroke();g.globalAlpha=1;
    g.strokeStyle=ink;g.lineWidth=1.5;g.beginPath();g.moveTo(L,T);g.lineTo(L,B);g.lineTo(R,B);g.stroke();
    g.fillStyle=mut;g.font=`11px ${mono}`;g.textAlign='center';g.textBaseline='top';for(let x=X0;x<=X1;x+=5)g.fillText(x+'°',sx(x),B+8);
    g.textAlign='right';g.fillText('2θ',R,B+24);g.save();g.translate(14,T+40);g.rotate(-Math.PI/2);g.textAlign='right';g.fillText('INTENSITY',0,0);g.restore();
    const e1=run(0),e2=run(1),e3=run(2),e4=run(3),e5=run(4);
    /* 2: the background line draws in, then the scan drops onto the baseline */
    if(e2>0){const bd=seg(e2,0,.45),drop=ease(seg(e2,.45,1));g.strokeStyle=acc;g.setLineDash([6,5]);g.lineWidth=1.4;g.globalAlpha=1-drop*.85;g.beginPath();
      pts.forEach((pt,k)=>{if(k/NP>bd)return;const y=sy(pt.b*(1-drop));k?g.lineTo(sx(pt.x),y):g.moveTo(sx(pt.x),y);});g.stroke();g.setLineDash([]);g.globalAlpha=1;}
    const drop=ease(seg(e2,.45,1));
    /* 1: dots arrive from a scatter and settle into the scan, the same dots as everywhere else */
    if(e1>0){g.fillStyle=ink;pts.forEach(pt=>{const t=ease(clamp((e1-pt.dl*.4)/.6,0,1));const tx=sx(pt.x),ty=sy(pt.y-pt.b*drop);
      const fx=L+pt.sx*(R-L),fy=T+pt.sy*(B-T);g.globalAlpha=.25+.75*t;g.beginPath();g.arc(fx+(tx-fx)*t,fy+(ty-fy)*t,2.1,0,7);g.fill();});g.globalAlpha=1;}
    /* 3: the fitted peak traces through the dots, left to right */
    if(e3>0){const xe=X0+(X1-X0)*ease(e3);g.strokeStyle=acc;g.lineWidth=2.2;g.beginPath();let st=false;
      for(let x=X0;x<=xe;x+=.05){const y=sy(420*pv(x,PK,HW)+(1-drop)*bgf(x));if(!st){g.moveTo(sx(x),y);st=true;}else g.lineTo(sx(x),y);}g.stroke();
      if(e3>.95){g.globalAlpha=.12;g.fillStyle=acc;g.beginPath();g.moveTo(sx(PK-3),sy(0));for(let x=PK-3;x<=PK+3;x+=.05)g.lineTo(sx(x),sy(420*pv(x,PK,HW)));g.lineTo(sx(PK+3),sy(0));g.fill();g.globalAlpha=1;}}
    /* 4: a dimension line at the peak, and the spacing read off it */
    if(e4>0){const h=ease(seg(e4,0,.5)),X=sx(PK),ytop=sy(420*pv(PK,PK,HW))-10;g.strokeStyle=ink;g.lineWidth=1;g.setLineDash([3,3]);g.beginPath();g.moveTo(X,B);g.lineTo(X,B-(B-ytop)*h);g.stroke();g.setLineDash([]);
      if(h>=1){g.fillStyle=ink;g.font=`12px ${mono}`;g.textAlign='left';g.textBaseline='middle';g.fillText('2θ = '+PK.toFixed(2)+'°',X+10,ytop+4);}}
    /* readout */
    const rows=[];if(e1>.6)rows.push(['points',String(NP)]);if(e3>.9)rows.push(['peak',PK.toFixed(2)+'°']);if(e4>.6)rows.push(['d002',d002.toFixed(3)+' Å']);if(e5>.3)rows.push(['g',(gval*ease(seg(e5,.3,1))).toFixed(2)]);
    const html=rows.map(([a,b])=>`<span><i>${a}</i><b>${b}</b></span>`).join('');if(read.innerHTML!==html)read.innerHTML=html;
    /* 5: a gauge from turbostratic carbon to ideal graphite */
    if(e5>0){const k=ease(seg(e5,0,.4)),gx0=L+20,gx1=Math.max(gx0+90,sx(PK-2.2)),gy=T+(B-T)*.34;/* left of the peak, clear of its label and the readout */g.globalAlpha=k;g.strokeStyle=ink;g.lineWidth=1.5;g.beginPath();g.moveTo(gx0,gy);g.lineTo(gx1,gy);
      for(let t=0;t<=10;t++){const x=gx0+(gx1-gx0)*t/10;g.moveTo(x,gy-(t%5?3:6));g.lineTo(x,gy+(t%5?3:6));}g.stroke();
      g.fillStyle=mut;g.font=`10px ${mono}`;g.textBaseline='top';g.textAlign='left';g.fillText('3.440 Å',gx0,gy+10);g.fillText('DISORDERED',gx0,gy+23);g.textAlign='right';g.fillText('3.354 Å',gx1,gy+10);g.fillText('GRAPHITE',gx1,gy+23);
      const m=gx0+(gx1-gx0)*gval*ease(seg(e5,.3,1));g.fillStyle=acc;g.beginPath();g.moveTo(m,gy-4);g.lineTo(m-6,gy-14);g.lineTo(m+6,gy-14);g.closePath();g.fill();g.globalAlpha=1;}}
  let raf=null,vis=false,lastP=0;const frame=()=>{raf=null;if(!vis)return;const p=reduce?1:Lab.scrollP(sec);draw(p);};
  if(o.manual){addEventListener('resize',()=>{if(W){size();draw(lastP);}});const d0=draw;draw=p=>{lastP=p;d0(p);};}
  else{new IntersectionObserver(es=>{vis=es[es.length-1].isIntersecting;if(vis){size();frame();}}).observe(sec);
  addEventListener('scroll',()=>{if(vis&&!raf)raf=requestAnimationFrame(frame);},{passive:true});addEventListener('resize',()=>{size();frame();});}
  return{draw:p=>draw(p),size,refresh:()=>{last=-1;o.manual?draw(lastP):frame();},values:{d002,g:gval}};}

/* ---------- focus-ring navigation ----------
   The sections sit on a lens distance scale. As you scroll, the ring turns under the index mark.
   Hover or focus it and the ring widens until every section is in view and readable. */
function focusNav(host,o){const S=o.items,n=S.length,GAP=o.gap||118;
  host.className='fring';host.setAttribute('role','navigation');host.setAttribute('aria-label','Sections');
  host.innerHTML=`<div class="fr-win"><div class="fr-scale"></div></div><i class="fr-idx" aria-hidden="true"></i>`;
  const win=host.querySelector('.fr-win'),sc=host.querySelector('.fr-scale');
  for(let t=-12;t<=(n-1)*6+12;t++){const k=document.createElement('i');k.className='tk'+(t%6===0?' m':'');k.style.setProperty('--t',t);sc.appendChild(k);}
  const marks=S.map((s,k)=>{const b=document.createElement('button');b.type='button';b.style.setProperty('--i',k);b.innerHTML=`<span class="d">${s.d}</span><span class="l">${s.label}</span>`;b.setAttribute('aria-label','Go to '+s.label);
    b.onclick=()=>{o.go(s,k);host.blur&&b.blur();};sc.appendChild(b);return b;});
  let f=0,open=false,hov=false,foc=false;
  function where(){const y=scrollY+innerHeight*.35;let v=0;const tops=S.map(s=>{const el=document.getElementById(s.id);return el?el.getBoundingClientRect().top+scrollY:0;});
    for(let k=0;k<n;k++){const a=tops[k],b=k<n-1?tops[k+1]:a+1;if(y>=a&&(k===n-1||y<b)){v=k+(k<n-1?clamp((y-a)/(b-a),0,1):0);break;}}
    if(innerHeight+scrollY>=document.documentElement.scrollHeight-2)v=n-1;return v;}
  function lay(){const w=win.clientWidth||300;/* open: squeeze the spacing if the screen is narrow, so every mark still fits */
    const gp=open?Math.min(GAP,Math.max(54,(w-70)/(n-1))):GAP;sc.style.setProperty('--g',gp+'px');
    if(open){const span=(n-1)*gp;sc.style.transform=`translateX(${(w-span)/2}px)`;}else sc.style.transform=`translateX(${w/2-f*gp}px)`;
    marks.forEach((m,k)=>{m.classList.toggle('on',Math.abs(k-f)<.5);});}
  function upd(){f=where();lay();}
  const setOpen=v=>{if(v===open)return;open=v;host.classList.toggle('open',v);host.style.setProperty('--fw',v?Math.min((n-1)*GAP+130,innerWidth-16)+'px':'');requestAnimationFrame(lay);setTimeout(lay,30);};
  host.addEventListener('pointerenter',e=>{if(e.pointerType==='touch')return;hov=true;setOpen(true);});host.addEventListener('pointerleave',()=>{hov=false;setOpen(foc);});
  host.addEventListener('focusin',()=>{foc=true;setOpen(true);});host.addEventListener('focusout',()=>{setTimeout(()=>{foc=host.contains(document.activeElement);setOpen(hov||foc);},0);});
  host.addEventListener('keydown',e=>{if(e.key==='Escape'){document.activeElement.blur();setOpen(false);}});
  /* touch: the first tap opens the ring, the next picks a section */
  host.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'&&!open){e.preventDefault();setOpen(true);foc=true;}},{passive:false});
  document.addEventListener('pointerdown',e=>{if(open&&!host.contains(e.target)){foc=false;hov=false;setOpen(false);}});
  let raf=null;addEventListener('scroll',()=>{if(!raf)raf=requestAnimationFrame(()=>{raf=null;upd();});},{passive:true});addEventListener('resize',upd);upd();
  return{update:upd,get open(){return open;}};}

/* ---------- nav transitions ----------
   Only when you click the navigation; ordinary scrolling stays clean. Each section has its own:
   a drafting wipe for engineering, a focal-plane shutter for photography, a film gate for video,
   a sheet of paper for contact, and the iris for the top. */
const NT={draft:['inset(0 100% 0 0)','inset(0 0 0 0)','inset(0 0 0 100%)'],paper:null,shutter:['inset(0 0 100% 0)','inset(0 0 0 0)','inset(100% 0 0 0)']};
let ntEl=null,ntBusy=false;
function navTo(kind,jump){if(reduce||!document.body.animate){jump();return Promise.resolve();}if(ntBusy)return Promise.resolve();ntBusy=true;
  if(!ntEl){ntEl=document.createElement('div');ntEl.className='nt';ntEl.setAttribute('aria-hidden','true');ntEl.innerHTML='<i class="pen"></i><i class="slit"></i><i class="ap"></i><span class="lbl mono"></span>';document.body.appendChild(ntEl);}
  const el=ntEl;el.className='nt '+kind;el.style.visibility='visible';const pen=el.querySelector('.pen'),ap=el.querySelector('.ap');let A,B;
  if(kind==='draft'){A=()=>Promise.all([tw(el,[{clipPath:NT.draft[0]},{clipPath:NT.draft[1]}],{duration:300,easing:INOUT,fill:'both'}),tw(pen,[{left:'0%'},{left:'100%'}],{duration:300,easing:INOUT,fill:'both'})]);
    B=()=>Promise.all([tw(el,[{clipPath:NT.draft[1]},{clipPath:NT.draft[2]}],{duration:340,easing:INOUT,fill:'both'}),tw(pen,[{left:'0%'},{left:'100%'}],{duration:340,easing:INOUT,fill:'both'})]);}
  else if(kind==='shutter'){A=()=>tw(el,[{clipPath:NT.shutter[0]},{clipPath:NT.shutter[1]}],{duration:170,easing:'cubic-bezier(.7,0,.6,1)',fill:'both'});
    B=()=>tw(el,[{clipPath:NT.shutter[1]},{clipPath:NT.shutter[2]}],{duration:210,easing:'cubic-bezier(.4,0,.3,1)',fill:'both'});}
  else if(kind==='gate'){A=()=>tw(el,[{transform:'translateY(-100%)'},{transform:'translateY(0%)'}],{duration:220,easing:'cubic-bezier(.6,0,.4,1)',fill:'both'});
    B=()=>tw(el,[{transform:'translateY(0%)',opacity:1},{transform:'translateY(0%)',opacity:.86,offset:.15},{transform:'translateY(0%)',opacity:1,offset:.3},{transform:'translateY(100%)',opacity:1}],{duration:380,easing:'cubic-bezier(.4,0,.2,1)',fill:'both'});}
  else if(kind==='paper'){A=()=>tw(el,[{transform:'translateY(100%) rotate(1.5deg)'},{transform:'translateY(0%) rotate(0deg)'}],{duration:340,easing:EZO,fill:'both'});
    B=()=>tw(el,[{transform:'translateY(0%)',opacity:1},{transform:'translateY(-30%)',opacity:0}],{duration:360,easing:'cubic-bezier(.5,0,.2,1)',fill:'both'});}
  else{const big=Math.hypot(innerWidth,innerHeight)*1.15;A=()=>tw(ap,[{width:big+'px',height:big+'px'},{width:'0px',height:'0px'}],{duration:320,easing:'cubic-bezier(.7,0,.4,1)',fill:'both'});
    B=()=>tw(ap,[{width:'0px',height:'0px'},{width:big+'px',height:big+'px'}],{duration:420,easing:EZO,fill:'both'});}
  return A().then(()=>{jump();return wait(kind==='gate'?60:90);}).then(B).then(()=>{el.style.visibility='hidden';ntBusy=false;});}

/* ---------- rack focus ----------
   Elements away from the focal plane, the middle of the screen, soften by a pixel or two. */
function rackFocus(els,o={}){const out=o.readout,cap=o.cap||2.2;let raf=null,on=true;
  function run(){raf=null;const mid=innerHeight/2;let any=false,best=1e9;
    els.forEach(el=>{const r=el.getBoundingClientRect();if(r.bottom<-50||r.top>innerHeight+50){return;}any=true;const c=r.top+r.height/2,dd=Math.abs(c-mid)/innerHeight;best=Math.min(best,dd);
      el.style.filter=on&&!reduce?(dd>.24?`blur(${Math.min(cap,(dd-.24)*4.5).toFixed(2)}px)`:''):'';});
    if(out){out.classList.toggle('on',any&&on);out.textContent='Focus '+(0.5+best*6).toFixed(1)+' m';}}
  addEventListener('scroll',()=>{if(!raf)raf=requestAnimationFrame(run);},{passive:true});addEventListener('resize',run);run();
  return{set(v){on=v;if(!v)els.forEach(e=>e.style.filter='');run();}};}

/* ---------- grease pencil ----------
   A china marker on a contact sheet: waxy, grainy, pressure that swells and tapers, a hand that
   starts slow, sweeps fast and overshoots where it began. Drawn on canvas, not as an SVG line. */
const GRAIN=new Map();
function grain(w,h){const k=w+'x'+h;if(GRAIN.has(k))return GRAIN.get(k);const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d'),r=rnd(w*7+h);
  const n=Math.round(w*h*.06);for(let i=0;i<n;i++){g.fillStyle=`rgba(0,0,0,${(.25+r()*.75).toFixed(2)})`;const s=r()<.85?1:2;g.fillRect(r()*w|0,r()*h|0,s,s);}
  GRAIN.set(k,c);return c;}
function greasePaths(kind,seed){const r=rnd(seed);
  if(kind==='pick'){const tilt=(r()-.5)*.22,a0=-2.3+(r()-.5)*.6,turn=-(Math.PI*2*1.1+r()*.32),rx=.4+r()*.02,ry=.37+r()*.02,ph=r()*6,P=[];
    for(let k=0;k<=110;k++){const t=k/110,a=a0+turn*t,w=.95+.035*Math.sin(t*Math.PI*2*1.7+ph)+.018*Math.sin(t*Math.PI*2*3.3+ph*2)+.11*t,egg=1+.06*Math.cos(a+ph),x=rx*w*egg*Math.cos(a),y=ry*w*Math.sin(a)*(1+.04*Math.sin(a*2+ph));
      P.push([.5+x*Math.cos(tilt)-y*Math.sin(tilt),.5+x*Math.sin(tilt)+y*Math.cos(tilt),t]);}
    return[{P,D:640,delay:0,pr:t=>(.38+.62*Math.pow(Math.sin(Math.PI*Math.min(1,t*1.25)),.55))*(t>.86?.25+.75*(1-t)/.14:1)}];}
  const j=()=>(r()-.5)*.05,line=(x0,y0,x1,y1,bow)=>{const P=[];for(let k=0;k<=40;k++){const t=k/40,bx=-(y1-y0)*bow*Math.sin(Math.PI*t),by=(x1-x0)*bow*Math.sin(Math.PI*t);P.push([x0+(x1-x0)*t+bx,y0+(y1-y0)*t+by,t]);}return P;};
  const pr=t=>.3+.7*Math.pow(Math.sin(Math.PI*clamp(t*1.1,0,1)),.5);
  return[{P:line(.14+j(),.16+j(),.86+j(),.84+j(),.04+r()*.03),D:200,delay:0,pr},{P:line(.85+j(),.15+j(),.15+j(),.86+j(),-.03-r()*.03),D:220,delay:270,pr}];}
function grease(cv,o={}){const g=cv.getContext('2d'),ink=document.createElement('canvas'),ig=ink.getContext('2d');let raf=null,kind='',seed=0,job=0;
  const col=()=>o.color?o.color():(css('--grease')||'#d8332b');
  function sz(){const DP=Math.min(devicePixelRatio||1,2),w=Math.max(40,Math.round((cv.clientWidth||200)*DP)),h=Math.max(30,Math.round((cv.clientHeight||140)*DP));
    if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;}ink.width=w;ink.height=h;return[w,h];}
  function compose(){const w=cv.width,h=cv.height;g.clearRect(0,0,w,h);g.drawImage(ink,0,0);g.save();g.globalCompositeOperation='destination-out';g.globalAlpha=.55;g.drawImage(grain(w,h),0,0);g.restore();}
  function stamp(S,u0,u1,w,h,base,r){/* lay wax from u0 to u1 along the stroke */const P=S.P,n=P.length-1;ig.fillStyle=col();
    const at=u=>{const f=clamp(u,0,1)*n,k=Math.min(n-1,Math.floor(f)),t=f-k;return[P[k][0]+(P[k+1][0]-P[k][0])*t,P[k][1]+(P[k+1][1]-P[k][1])*t];};
    let len=0,m=Math.max(2,Math.ceil((u1-u0)*n*4)),[px,py]=at(u0);for(let j=1;j<=m;j++){const [x,y]=at(u0+(u1-u0)*j/m);len+=Math.hypot((x-px)*w,(y-py)*h);px=x;py=y;}const steps=Math.max(1,Math.ceil(len/(base*.18)));
    for(let s=1;s<=steps;s++){const u=u0+(u1-u0)*s/steps,[x,y]=at(u),rad=base*S.pr(u)*(.9+r()*.2);ig.globalAlpha=.72+r()*.22;
      ig.beginPath();ig.ellipse(x*w+(r()-.5)*base*.25,y*h+(r()-.5)*base*.25,rad,rad*(.82+r()*.12),r()*3,0,7);ig.fill();}}
  function draw(k,sd,anim=true){job++;const my=job;kind=k;seed=sd;if(raf)cancelAnimationFrame(raf);const [w,h]=sz();ig.clearRect(0,0,w,h);
    if(!k){compose();return Promise.resolve();}
    const SS=greasePaths(k,sd),base=Math.max(1.6,Math.min(w,h)*(o.weight||.019)),r=rnd(sd*3+1);
    if(!anim||reduce){SS.forEach(S=>stamp(S,0,1,w,h,base,r));compose();return Promise.resolve();}
    const prog=SS.map(()=>0),t0=performance.now(),END=Math.max(...SS.map(S=>S.delay+S.D));
    /* the hand: eases in, sweeps fast through the middle, and still has speed at the flick */
    const hand=t=>.3*t+.7*(1-Math.cos(Math.PI*t))/2;
    return new Promise(res=>{const run=now=>{if(my!==job)return res();const T=now-t0;
      SS.forEach((S,k2)=>{const u=hand(clamp((T-S.delay)/S.D,0,1));if(u>prog[k2]){stamp(S,prog[k2],u,w,h,base,r);prog[k2]=u;}});compose();
      if(T<END)raf=requestAnimationFrame(run);else{raf=null;res();}};raf=requestAnimationFrame(run);});}
  function rub(){/* rubbing it out: a quick smear and fade */job++;const my=job;if(raf)cancelAnimationFrame(raf);if(reduce||!kind){kind='';ig.clearRect(0,0,ink.width,ink.height);compose();return Promise.resolve();}
    kind='';return tw(cv,[{opacity:1,filter:'blur(0px)',transform:'translateX(0px)'},{opacity:0,filter:'blur(2px)',transform:'translateX(4px)'}],{duration:260,easing:'cubic-bezier(.4,0,.6,1)'}).then(()=>{if(my!==job)return;ig.clearRect(0,0,ink.width,ink.height);compose();cv.style.opacity='';cv.style.filter='';cv.style.transform='';});}
  return{draw,rub,redraw:()=>draw(kind,seed,false),get kind(){return kind;}};}

/* ---------- resume sheet ----------
   The resume replaces the index: one drawing sheet, the same title block as the contact card. */
const CV=AV.cv;
function resume(){const d=document.createElement('dialog');d.className='cvd';d.setAttribute('aria-label','Resume');
  d.innerHTML=`<div class="cvtop mono"><span>Resume</span><span><a class="cvpdf" href="/resume.pdf" download>Download PDF</a><button type="button" class="cvx">Close</button></span></div>
  <div class="dsheet cvs"><div class="zn top mono" aria-hidden="true"><span>6</span><span>5</span><span>4</span><span>3</span><span>2</span><span>1</span></div>
   <div class="cvhead"><h2 class="serif">Arun Vaithianathan</h2><p class="mono">Chemical engineering · software · photography</p></div>
   <div class="cvbody">${CV.map(([h,rows])=>`<section><h4 class="mono">${h}</h4>${rows.map(([a,b,c])=>`<div class="cvr"><b>${a}</b><span>${b}</span><i class="mono">${c}</i></div>`).join('')}</section>`).join('')}</div>
   <div class="tb mono"><div class="c w"><i>Title</i><b class="big">Resume</b></div><div class="c"><i>Dwg no.</i><b>AV-2027-R</b></div><div class="c"><i>Rev</i><b>Nov 2026</b></div>
    <div class="c"><i>Drawn</i><b>A. Vaithianathan</b></div><div class="c"><i>Sheet</i><b>1 of 1</b></div></div>
   <div class="zn bot mono" aria-hidden="true"><span>6</span><span>5</span><span>4</span><span>3</span><span>2</span><span>1</span></div></div>`;
  document.body.appendChild(d);d.querySelector('.cvx').onclick=()=>shut();d.addEventListener('cancel',e=>{e.preventDefault();shut();});
  function open(){if(!d.open)d.showModal();document.documentElement.classList.add('rolling');if(!reduce){tw(d.querySelector('.cvs'),[{transform:'translateY(40px) rotate(.6deg)',opacity:0},{transform:'none',opacity:1}],{duration:560,easing:EZO});
    [...d.querySelectorAll('.cvr')].forEach((el,n)=>tw(el,[{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:420,delay:120+n*30,easing:EZO,fill:'both'}));}}
  function shut(){const go=()=>{d.close();document.documentElement.classList.remove('rolling');};if(reduce||!d.open)return go();tw(d.querySelector('.cvs'),[{transform:'none',opacity:1},{transform:'translateY(30px)',opacity:0}],{duration:260,easing:'cubic-bezier(.5,0,.75,0)'}).then(go);}
  return{open,close:shut,el:d};}

return {PROJ,EXP,roll2,xrdCode,focusNav,navTo,rackFocus,grease,greasePaths,resume,CV};
})();

/* engine5: round 6. The intro's code screen in dots, a refined lens ring (focus or zoom),
   nav clicks that travel the real page, a white-balance theme, and the XRD sheet player. */
const Lab5=(()=>{
const {clamp,ease,reduce,rnd,seg}=Lab;const tw=Lab3.tw;
/* ---------- a 5x7 dot font, just the characters the intro needs ---------- */
const F={a:'.....|.....|.###.|....#|.####|#...#|.####',b:'#....|#....|####.|#...#|#...#|#...#|####.',c:'.....|.....|.###.|#....|#....|#...#|.###.',
 d:'....#|....#|.##.#|#..##|#...#|#...#|.####',e:'.....|.....|.###.|#...#|#####|#....|.###.',f:'..##.|.#..#|.#...|###..|.#...|.#...|.#...',
 g:'.....|.####|#...#|#...#|.####|....#|.###.',i:'..#..|.....|.##..|..#..|..#..|..#..|.###.',k:'#....|#....|#..#.|#.#..|##...|#.#..|#..#.',
 l:'.##..|..#..|..#..|..#..|..#..|..#..|.###.',n:'.....|.....|#.##.|##..#|#...#|#...#|#...#',o:'.....|.....|.###.|#...#|#...#|#...#|.###.',
 p:'.....|.....|####.|#...#|####.|#....|#....',r:'.....|.....|#.##.|##..#|#....|#....|#....',s:'.....|.....|.####|#....|.###.|....#|####.',
 t:'.#...|.#...|###..|.#...|.#...|.#..#|..##.',x:'.....|.....|#...#|.#.#.|..#..|.#.#.|#...#',y:'.....|.....|#...#|#...#|.####|....#|.###.',
 0:'.###.|#...#|#..##|#.#.#|##..#|#...#|.###.',1:'..#..|.##..|..#..|..#..|..#..|..#..|.###.',2:'.###.|#...#|....#|...#.|..#..|.#...|#####',
 3:'#####|...#.|..#..|...#.|....#|#...#|.###.',4:'...#.|..##.|.#.#.|#..#.|#####|...#.|...#.',5:'#####|#....|####.|....#|....#|#...#|.###.',
 6:'..##.|.#...|#....|####.|#...#|#...#|.###.',7:'#####|....#|...#.|..#..|.#...|.#...|.#...',8:'.###.|#...#|#...#|.###.|#...#|#...#|.###.',
 9:'.###.|#...#|#...#|.####|....#|...#.|.##..','=':'.....|.....|#####|.....|#####|.....|.....','(':'...#.|..#..|.#...|.#...|.#...|..#..|...#.',
 ')':'.#...|..#..|...#.|...#.|...#.|..#..|.#...','.':'.....|.....|.....|.....|.....|.##..|.##..','/':'.....|....#|...#.|..#..|.#...|#....|.....',
 '-':'.....|.....|.....|#####|.....|.....|.....',',':'.....|.....|.....|.....|.##..|..#..|.#...','_':'.....|.....|.....|.....|.....|.....|#####',
 '"':'.#.#.|.#.#.|.....|.....|.....|.....|.....','#':'.#.#.|#####|.#.#.|.#.#.|#####|.#.#.|.....'};
/* the screen: four lines that read a scan, then the scan itself, plotted in dots.
   Textbook constants only; the curve is a generic shape, not lab data. */
const CODE_LINES=['scan = load("scan.xy")','peak = fit(scan, 26.5)','d002 = bragg(peak)','g = (3.440-d002)/0.086'];
function codeCells(lines=CODE_LINES){const LH=11,cw=Math.max(...lines.map(l=>l.length))*6-1,top=lines.length*LH-4+8,chH=40,ch=top+chH;
  const cells=[],r=rnd(77),lit=new Set();
  for(let y=0;y<ch;y++)for(let x=0;x<cw;x++)cells.push([x,y,1,r()*.25]);/* the faint dot-grid paper the code sits on */
  const total=lines.reduce((a,l)=>a+l.length,0);let n=0;
  lines.forEach((ln,li)=>{[...ln].forEach((chr,ci)=>{const G=F[chr];n++;if(!G)return;const rows=G.split('|'),d=.22+.48*(n/total);
    rows.forEach((row,ry)=>[...row].forEach((v,rx)=>{if(v==='#')cells.push([ci*6+rx,li*LH+ry,2,d+r()*.012]);}));});});
  /* the plot: an axis, the scan as dots, then the fitted peak and its marker in the accent */
  const X0=15,X1=35,PK=26.42,HW=.62,pv=(x,c,w)=>{const z=(x-c)/w;return .45/(1+z*z)+.55*Math.exp(-Math.LN2*z*z);};
  const yOf=x=>{const v=.07+.2*Math.exp(-(x-X0)/7)+.11*Math.exp(-(((x-22.5)/3.6)**2))+.95*pv(x,PK,HW);return Math.round(top+chH-2-v*(chH-6));};
  for(let x=0;x<cw;x++){cells.push([x,top+chH-1,4,.7+.12*x/cw]);if(x%22===0)cells.push([x,top+chH-2,4,.7+.12*x/cw]);}
  let prev=null;for(let x=0;x<cw;x+=1){const X=X0+(X1-X0)*x/(cw-1),y=yOf(X);const a=prev==null?y:prev;
    for(let yy=Math.min(a,y);yy<=Math.max(a,y);yy++)if(yy===y||Math.abs(x)%1===0)cells.push([x,yy,5,.78+.2*x/cw]);prev=y;}
  const px=Math.round((PK-X0)/(X1-X0)*(cw-1));for(let y=top+2;y<top+chH-2;y+=2)cells.push([px,y,3,.95]);
  return {cells,w:cw,h:ch};}

/* ---------- lens ring: a real barrel, focus distances or focal lengths ----------
   Closed, the scale wraps round a cylinder: marks foreshorten and fade toward the edges and a knurled
   grip turns with it. Hover or focus and it unrolls flat so every section reads. Scroll turns it. */
function ring(host,o){const S=o.items,n=S.length,mode=o.mode||'focus';
  host.className='lring '+mode;host.setAttribute('role','navigation');host.setAttribute('aria-label','Sections');
  host.innerHTML=`<div class="lr-barrel"><i class="lr-grip" aria-hidden="true"></i><div class="lr-scale"></div><i class="lr-shade" aria-hidden="true"></i></div><i class="lr-idx" aria-hidden="true"></i><i class="lr-dof" aria-hidden="true"><b></b><b></b></i><span class="lr-read mono" aria-hidden="true"></span>`;
  const sc=host.querySelector('.lr-scale'),grip=host.querySelector('.lr-grip'),read=host.querySelector('.lr-read'),bar=host.querySelector('.lr-barrel');
  const TPS=6;/* ticks per section */const ticks=[];for(let t=-TPS*2;t<=(n-1)*TPS+TPS*2;t++){const k=document.createElement('i');k.className='tk'+(t%TPS===0?' m':'');sc.appendChild(k);ticks.push([k,t/TPS]);}
  const marks=S.map((s,k)=>{const b=document.createElement('button');b.type='button';/* the label only: the focus distance lives in the readout under the ring, where it can't be read as a count */b.innerHTML=`<span class="l">${s.label}</span>`;b.setAttribute('aria-label','Go to '+s.label);
    b.onclick=()=>{o.go(s,k);b.blur();};sc.appendChild(b);return b;});
  let f=0,fv=0,u=0,uv=0,open=false,hov=false,foc=false,raf=null,W=0;
  const STEP=.42;/* radians between sections on the closed barrel */
  function where(){const y=scrollY+innerHeight*.35;let v=0;const tops=S.map(s=>{const el=document.getElementById(s.id);return el?el.getBoundingClientRect().top+scrollY:0;});
    for(let k=0;k<n;k++){const a=tops[k],b=k<n-1?tops[k+1]:a+1;if(y>=a&&(k===n-1||y<b)){v=k+(k<n-1?clamp((y-a)/(b-a),0,1):0);break;}}
    if(innerHeight+scrollY>=document.documentElement.scrollHeight-2)v=n-1;return v;}
  function lay(){W=bar.clientWidth||300;const R=W*.5,gap=Math.min(118,Math.max(56,(W-80)/Math.max(1,n-1)));
    const place=(el,pos,isMark)=>{const th=(pos-fv)*STEP,vis=Math.abs(th)<Math.PI/2;
      const cx=R*Math.sin(clamp(th,-1.57,1.57)),cs=Math.max(0,Math.cos(clamp(th,-1.57,1.57)));
      const fx=(pos-(n-1)/2)*gap;/* flat: the whole scale centred */
      const x=W/2+cx*(1-uv)+fx*uv,sx=cs*(1-uv)+uv,op=(vis?Math.pow(cs,.7):0)*(1-uv)+uv*(isMark?1:.8);
      el.style.transform=`translateX(${x.toFixed(1)}px) translateX(-50%) scaleX(${Math.max(.05,sx).toFixed(3)})`;el.style.opacity=op.toFixed(3);};
    ticks.forEach(([el,pos])=>place(el,pos,false));marks.forEach((m,k)=>{place(m,k,true);m.classList.toggle('on',Math.abs(k-fv)<.5);m.tabIndex=0;});
    grip.style.backgroundPositionX=(-fv*STEP*R).toFixed(1)+'px';
    if(o.readout)read.textContent=o.readout(fv);}
  function tick(){raf=null;const target=f,tu=open?1:0;fv+=(target-fv)*(reduce?1:.16);uv+=(tu-uv)*(reduce?1:.2);
    if(Math.abs(target-fv)<.001)fv=target;if(Math.abs(tu-uv)<.002)uv=tu;lay();host.style.setProperty('--u',uv.toFixed(3));
    if(fv!==target||uv!==tu)raf=requestAnimationFrame(tick);}
  const kick=()=>{if(!raf)raf=requestAnimationFrame(tick);};
  function upd(){f=where();kick();}
  const setOpen=v=>{if(v===open)return;open=v;host.classList.toggle('open',v);host.style.setProperty('--fw',v?Math.min((n-1)*118+140,innerWidth-16)+'px':'');setTimeout(kick,20);kick();};
  host.addEventListener('pointerenter',e=>{if(e.pointerType==='touch')return;hov=true;if(!turning)setOpen(true);});host.addEventListener('pointerleave',()=>{hov=false;setOpen(foc);});
  host.addEventListener('focusin',()=>{foc=true;setOpen(true);});host.addEventListener('focusout',()=>{setTimeout(()=>{foc=host.contains(document.activeElement);setOpen(hov||foc);},0);});
  host.addEventListener('keydown',e=>{if(e.key==='Escape'){document.activeElement.blur();setOpen(false);}});
  host.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'&&!open){e.preventDefault();setOpen(true);foc=true;}},{passive:false});
  document.addEventListener('pointerdown',e=>{if(open&&!host.contains(e.target)){foc=false;hov=false;setOpen(false);}});
  /* grab and turn it like a real ring: it closes back into a barrel while you turn, the page scrolls
     with it, and a flick keeps it spinning for a moment before it settles */
  let dx0=null,f0=0,turning=false,lx=0,lt=0,vel=0,spin=null;
  bar.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'||!o.scrollTo)return;cancelAnimationFrame(spin);dx0=e.clientX;f0=f;lx=e.clientX;lt=performance.now();vel=0;});
  addEventListener('pointermove',e=>{if(dx0==null)return;const dx=e.clientX-dx0;if(!turning&&Math.abs(dx)<6)return;
    if(!turning){turning=true;host.classList.add('turning');open=false;host.classList.remove('open');host.style.setProperty('--fw','');kick();}
    const now=performance.now(),k=W*.5*STEP;vel=.8*vel+.2*((e.clientX-lx)/Math.max(1,now-lt));lx=e.clientX;lt=now;o.scrollTo(clamp(f0-dx/k,0,n-1));});
  addEventListener('pointerup',()=>{if(dx0==null)return;dx0=null;if(!turning)return;
    const k=W*.5*STEP;let v=-vel/k,t0=performance.now();/* sections per ms */
    const run=now=>{const dt=now-t0;t0=now;v*=Math.pow(.994,dt);const nf=clamp(f+v*dt,0,n-1);o.scrollTo(nf);
      if(Math.abs(v)>.00004&&nf>0&&nf<n-1)spin=requestAnimationFrame(run);else{turning=false;host.classList.remove('turning');setTimeout(()=>{if(hov)setOpen(true);},120);}};
    if(reduce){turning=false;host.classList.remove('turning');}else spin=requestAnimationFrame(run);});
  host.addEventListener('click',e=>{if(turning||host.classList.contains('turning')){e.stopPropagation();e.preventDefault();}},true);
  addEventListener('scroll',upd,{passive:true});addEventListener('resize',()=>{lay();upd();});upd();
  return{update:upd,get open(){return open;},get f(){return f;}};}
/* focal lengths for the zoom ring: log spaced, like a real zoom scale */
const ZOOM=[10,16,24,35,50,85,135,200];
const zoomAt=v=>{const k=clamp(Math.floor(v),0,ZOOM.length-2),t=clamp(v-k,0,1);return Math.round(ZOOM[k]*Math.pow(ZOOM[k+1]/ZOOM[k],t));};

/* ---------- nav: travel the real page, so it reads as one continuous sheet ---------- */
let travelRaf=null;
function travel(y,o={}){cancelAnimationFrame(travelRaf);const y0=scrollY,d=y-y0;if(reduce||Math.abs(d)<2){scrollTo(0,y);return Promise.resolve();}
  const D=o.duration||clamp(420+Math.sqrt(Math.abs(d))*14,520,1500),t0=performance.now();
  /* the speed hint: a faint vertical smear while the page moves fast, gone when it lands */
  const blur=o.blur===true;
  return new Promise(res=>{const step=now=>{const t=clamp((now-t0)/D,0,1),e=t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;scrollTo(0,y0+d*e);
    if(blur){const v=Math.sin(Math.PI*t);document.documentElement.style.setProperty('--travel',(v*Math.min(1,Math.abs(d)/2500)).toFixed(3));}
    if(t<1)travelRaf=requestAnimationFrame(step);else{document.documentElement.style.setProperty('--travel','0');res();}};travelRaf=requestAnimationFrame(step);
    const stop=()=>{cancelAnimationFrame(travelRaf);document.documentElement.style.setProperty('--travel','0');removeEventListener('wheel',stop);removeEventListener('touchstart',stop);res();};
    addEventListener('wheel',stop,{passive:true,once:true});addEventListener('touchstart',stop,{passive:true,once:true});});}

/* ---------- white balance: the paper's colour follows the clock, so no two visits match ---------- */
function kelvinAt(d=new Date()){const h=d.getHours()+d.getMinutes()/60;const c=Math.cos((h-13)/12*Math.PI);return Math.round((2900+(6500-2900)*clamp((c+.3)/1.3,0,1))/50)*50;}
function wbPaper(K){/* paper and ink, warm at tungsten, neutral at daylight, a touch cool in shade */
  const t=clamp((K-2900)/(5600-2900),0,1),cool=clamp((K-5600)/900,0,1);
  const warm=[240,228,206],day=[236,235,231],shade=[230,234,236];
  const mix=(a,b,k)=>a.map((x,i)=>Math.round(x+(b[i]-x)*k));const bg=mix(mix(warm,day,t),shade,cool);
  const card=bg.map(v=>v-9);return{bg:`rgb(${bg})`,card:`rgb(${card})`,scrim:`rgba(${bg},.8)`,name:K<3300?'Tungsten':K<4400?'Golden hour':K<5800?'Daylight':'Shade'};}
function whiteBalance(o={}){const Q=DEVQ();const K=+Q.get('wb')||kelvinAt();const P=wbPaper(K);
  const st=document.createElement('style');st.textContent=`body.lit{--bg:${P.bg};--card:${P.card};--scrim:${P.scrim}}`;document.head.appendChild(st);
  return{K,name:P.name,set(k){const p=wbPaper(k);st.textContent=`body.lit{--bg:${p.bg};--card:${p.card};--scrim:${p.scrim}}`;return p;}};}

/* ---------- the XRD sheet: code to chart as View A of the analyzer's drawing sheet ---------- */
function xrdSheet(host){host.classList.add('xs');host.innerHTML=`<div class="xr-code mono" aria-hidden="true"></div><div class="xr-chart"><canvas aria-hidden="true"></canvas><div class="xr-read mono"></div></div>
  <div class="xs-ctl mono"><button type="button" class="xs-play">Replay</button><span class="xs-note">Synthetic scan, not lab data</span></div>`;
  const X=Lab4.xrdCode(host,{manual:true});let raf=null;
  const parts=[host.querySelector('.xr-code'),host.querySelector('.xr-chart')],fade=a=>parts.forEach(e=>e.style.opacity=a);
  /* one continuous pass, then the finished chart rests, fades, and the code starts again. Lines keep
     their height while empty, so nothing moves when it restarts. */
  function play(){cancelAnimationFrame(raf);X.size();fade(1);if(reduce){X.draw(1);return;}
    const D=6200,HOLD=2800,OUT=500,IN=350;let t0=performance.now(),done=false;
    const run=now=>{const t=now-t0;
      if(t<D){fade(Math.min(1,t/IN));X.draw(t/D);done=false;}
      else if(t<D+HOLD){if(!done){X.draw(1);done=true;}}
      else if(t<D+HOLD+OUT)fade(1-(t-D-HOLD)/OUT);
      else{t0=now;fade(0);X.draw(0);}
      raf=requestAnimationFrame(run);};
    raf=requestAnimationFrame(run);}
  host.querySelector('.xs-play').onclick=()=>play();
  return{play,stop(){cancelAnimationFrame(raf);raf=null;},size:X.size};}

/* ---------- the sun over College Station, for daylight on the paper ---------- */
const SUN_LAT=30.628,SUN_LON=-96.334,RD=Math.PI/180;
function sunAt(date=new Date(),lat=SUN_LAT,lon=SUN_LON){const d=(date.getTime()-Date.UTC(2000,0,1,12))/864e5;const g=(357.529+.98560028*d)*RD,q=280.459+.98564736*d;
  const L=(q+1.915*Math.sin(g)+.02*Math.sin(2*g))*RD,e=(23.439-3.6e-7*d)*RD;const ra=Math.atan2(Math.cos(e)*Math.sin(L),Math.cos(L)),dec=Math.asin(Math.sin(e)*Math.sin(L));
  const gmst=(18.697374558+24.06570982441908*d)%24,H=((gmst*15+lon)*RD-ra),la=lat*RD;
  const alt=Math.asin(Math.sin(la)*Math.sin(dec)+Math.cos(la)*Math.cos(dec)*Math.cos(H));const az=Math.atan2(-Math.sin(H),Math.cos(la)*Math.tan(dec)-Math.sin(la)*Math.cos(H));
  return{alt:alt/RD,az:((az/RD)+360)%360};}
/* College Station wall-clock minutes, so a preview means the same hour wherever the visitor is */
function csMin(d=new Date()){try{const p=new Intl.DateTimeFormat('en-US',{timeZone:'America/Chicago',hour:'numeric',minute:'numeric',hourCycle:'h23'}).formatToParts(d);
  const g=t=>+p.find(x=>x.type===t).value;return g('hour')*60+g('minute');}catch(e){return d.getHours()*60+d.getMinutes();}}
const csAt=m=>{const n=new Date();return new Date(n.getTime()+(m-csMin(n))*6e4);};
const dirName=a=>['north','northeast','east','southeast','south','southwest','west','northwest'][Math.round(a/45)%8];
const sunKelvin=alt=>alt<=0?2900:Math.round((3000+(5800-3000)*clamp(alt/38,0,1))/50)*50;
/* daylight: real shadows on prints and a window's light lying across the paper, fixed while the page slides under it */
function daylight(o={}){const wb=o.wb,root=document.documentElement;let at=o.at||null,lay=null,timer=null;
  if(!reduce){lay=document.createElement('canvas');lay.className='daylight';lay.setAttribute('aria-hidden','true');document.body.appendChild(lay);}
  function paint(alt,az){if(!lay)return;const W=innerWidth||1200,H=innerHeight||800,k=.5;lay.width=Math.round(W*k);lay.height=Math.round(H*k);const g=lay.getContext('2d');if(!g)return;
    g.setTransform(k,0,0,k,0,0);g.clearRect(0,0,W,H);
    if(alt<=0){/* after dark: one warm lamp, top left */const r=g.createRadialGradient(W*.12,-H*.1,40,W*.12,-H*.1,Math.max(W,H)*1.05);
      r.addColorStop(0,'rgba(255,214,150,.0)');r.addColorStop(.55,'rgba(60,40,20,.05)');r.addColorStop(1,'rgba(30,20,10,.13)');g.fillStyle=r;g.fillRect(0,0,W,H);return;}
    /* shade over the room, then cut a window of light whose slant and length follow the sun */
    g.fillStyle=`rgba(70,55,38,${(.075-.03*clamp(alt/60,0,1)).toFixed(3)})`;g.fillRect(0,0,W,H);
    const len=clamp(1/Math.tan(Math.max(alt,4)*RD),.35,3.2),sx=Math.sin(az*RD),side=sx>=0?1:-1;/* facing south, the morning sun comes in on the left */
    const wx=side>0?W*.06:W*.94,wy=H*.08,ww=W*.36,wh=H*.34*clamp(len,.6,2.2),skew=sx*ww*.55*clamp(len,.4,1.6);
    g.save();g.globalCompositeOperation='destination-out';try{g.filter='blur(26px)';}catch(e){}
    const x0=side>0?wx:wx-ww;g.beginPath();g.moveTo(x0,wy);g.lineTo(x0+ww,wy);g.lineTo(x0+ww+skew,wy+wh);g.lineTo(x0+skew,wy+wh);g.closePath();g.fillStyle='rgba(0,0,0,.9)';g.fill();
    g.restore();try{g.filter='none';}catch(e){}
    /* mullions: two soft bars of shadow inside the window */
    g.save();try{g.filter='blur(5px)';}catch(e){}g.strokeStyle='rgba(70,55,38,.05)';g.lineWidth=10;
    g.beginPath();g.moveTo(x0+ww/2,wy);g.lineTo(x0+ww/2+skew,wy+wh);g.moveTo(x0+skew/2,wy+wh/2);g.lineTo(x0+ww+skew/2,wy+wh/2);g.stroke();g.restore();
    /* a warm wash where the light lands, stronger near sunrise and sunset */
    const warm=clamp(1-alt/25,0,1)*.08;if(warm>.005){g.save();g.globalCompositeOperation='source-over';g.fillStyle=`rgba(255,170,90,${warm.toFixed(3)})`;g.beginPath();g.moveTo(x0,wy);g.lineTo(x0+ww,wy);g.lineTo(x0+ww+skew,wy+wh);g.lineTo(x0+skew,wy+wh);g.closePath();try{g.filter='blur(30px)';}catch(e){}g.fill();g.restore();}}
  function apply(){const date=at||new Date(),{alt,az}=sunAt(date);
    if(alt<=0){root.style.setProperty('--sun','0 2px 10px rgba(40,28,16,.14)');root.style.setProperty('--sunlift','0 10px 26px rgba(40,28,16,.18)');}
    else{/* the top of the screen faces south, toward the sun, so shadows fall down the page and swing with the hour */
      const len=clamp(7/Math.tan(Math.max(alt,3)*RD),1.5,34),dx=Math.sin(az*RD)*len,dy=-Math.cos(az*RD)*len,bl=3+len*.5,op=clamp(.1+alt/150,.1,.24);
      const sh=(m)=>`${(dx*m).toFixed(1)}px ${(dy*m).toFixed(1)}px ${(bl*m).toFixed(1)}px rgba(48,34,20,${op.toFixed(2)})`;
      root.style.setProperty('--sun',sh(1)+', 0 1px 2px rgba(48,34,20,.12)');root.style.setProperty('--sunlift',sh(2.2)+', 0 2px 4px rgba(48,34,20,.12)');}
    const K=sunKelvin(alt);if(wb&&!DEVQ().get('wb'))wb.set(K);paint(alt,az);
    const tm=date.toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit',timeZone:'America/Chicago'})+' in College Station';
    const text=alt<=0?`${tm}, after dark. Lamp light, ${K} K`:`${tm}, sun ${Math.round(alt)}° up in the ${dirName(az)}, ${K} K`;
    o.onread&&o.onread(text,{alt,az,K});return{alt,az,K,text};}
  addEventListener('resize',()=>{const {alt,az}=sunAt(at||new Date());paint(alt,az);});
  timer=setInterval(()=>{if(!at)apply();},60000);
  const r=apply();return{...r,apply,preview(d){at=d;return apply();},live(){at=null;return apply();}};}

/* ---------- camera settings: read EXIF from a JPEG, show it like a viewfinder ---------- */
function exif(buf){try{const v=new DataView(buf);if(v.getUint16(0)!==0xFFD8)return null;let o=2;
  while(o<v.byteLength-4){const m=v.getUint16(o),L=v.getUint16(o+2);if(m===0xFFE1&&v.getUint32(o+4)===0x45786966)return tiff(v,o+10);if((m&0xFF00)!==0xFF00)break;o+=2+L;}}catch(e){}return null;}
function tiff(v,t){const le=v.getUint16(t)===0x4949,u16=p=>v.getUint16(p,le),u32=p=>v.getUint32(p,le),s32=p=>v.getInt32(p,le);const out={};
  const read=(ifd,want)=>{const n=u16(t+ifd);for(let k=0;k<n;k++){const e=t+ifd+2+k*12,tag=u16(e),type=u16(e+2),cnt=u32(e+4),vo=e+8;if(!(tag in want))continue;let val;
      if(type===3)val=u16(vo);else if(type===4)val=u32(vo);
      else if(type===5||type===10){const p=t+u32(vo),a=type===5?u32(p):s32(p),b=type===5?u32(p+4):s32(p+4);val=b?a/b:0;}
      else if(type===2){const p=cnt>4?t+u32(vo):vo;let s='';for(let i=0;i<cnt-1;i++)s+=String.fromCharCode(v.getUint8(p+i));val=s.trim();}
      out[want[tag]]=val;}};
  read(u32(t+4),{0x0110:'cam',0x8769:'exifp'});if(out.exifp)read(out.exifp,{0x829A:'t',0x829D:'f',0x8827:'iso',0x920A:'mm',0x9204:'ev',0xA434:'lens',0x9003:'when'});return out;}
const shutterTxt=t=>!t?'?':t>=1?t.toFixed(t<10?1:0)+'s':'1/'+Math.round(1/t);
const SAMPLES=[{t:1/250,f:2,iso:200,mm:85,ev:0},{t:1/60,f:1.8,iso:1600,mm:35,ev:-.7},{t:1/1000,f:4,iso:100,mm:135,ev:.3},{t:1/500,f:2.8,iso:400,mm:50,ev:0},{t:1/125,f:5.6,iso:800,mm:24,ev:.7},{t:1/320,f:1.4,iso:100,mm:56,ev:-.3}];
function vfHTML(E,real){let s='';for(let i=-6;i<=6;i++){const on=Math.round((E.ev||0)*3)===i;s+=`<i class="${on?'on':i%3===0?'m':''}"></i>`;}
  return `<b>${shutterTxt(E.t)}</b><span>f/${E.f?(+E.f).toFixed(1).replace(/\.0$/,''):'?'}</span><span>ISO ${E.iso||'?'}</span><span>${E.mm?Math.round(E.mm)+' mm':''}</span><span class="ev" title="Exposure compensation">${s}</span><span class="src">${real?(E.cam||'Your camera')+(E.lens?' · '+E.lens:''):'Sample settings · stand-in photo'}</span>`;}
/* remember the EXIF of photos loaded with Use my photos, in the order they were picked */
const MYEX=[];function readExif(input,cb){if(!input)return;input.addEventListener('change',async e=>{const fs=[...(e.target.files||[])];MYEX.length=0;
  for(const f of fs){let x=null;try{if(f.arrayBuffer)x=exif(await f.arrayBuffer());}catch(err){}MYEX.push(x&&(x.t||x.f||x.iso)?x:null);}cb&&cb(MYEX);});}

/* ---------- sketch to photograph: graphite outlines first, then tone, then the color develops ---------- */
function sketch(cv,getSrc,o={}){const g=cv.getContext('2d');const SW=Math.round(cv.width/2),SH=Math.round(cv.height/2);let K=null,raf=null,T=0;const PA=o.paper||[242,239,232],GR=[58,60,64];
  const cov=(gg,src,w,h)=>{const sw=src.naturalWidth||src.width,sh=src.naturalHeight||src.height,k=Math.max(w/sw,h/sh);gg.drawImage(src,(w-sw*k)/2,(h-sh*k)/2,sw*k,sh*k);};
  function prep(){const src=getSrc();if(!g||!src)return;const c=document.createElement('canvas');c.width=SW;c.height=SH;const cg=c.getContext('2d');if(!cg)return;
    cg.fillStyle=`rgb(${PA})`;cg.fillRect(0,0,SW,SH);cov(cg,src,SW,SH);const id=cg.getImageData(0,0,SW,SH);if(!id||!id.data)return;const d=id.data,N=SW*SH,gray=new Float32Array(N),A=new Float32Array(N),R=new Float32Array(N);
    for(let i=0;i<N;i++)gray[i]=(d[i*4]*.3+d[i*4+1]*.59+d[i*4+2]*.11)/255;
    let seed=11;const rn=()=>(seed=(seed*16807)%2147483647)/2147483647;const CS=28,VW=Math.ceil(SW/CS)+2,VH=Math.ceil(SH/CS)+2,VN=new Float32Array(VW*VH);for(let k=0;k<VN.length;k++)VN[k]=rn();
    const sm=t=>t*t*(3-2*t),V=(a,b)=>VN[(b%VH)*VW+(a%VW)];
    for(let y=1;y<SH-1;y++)for(let x=1;x<SW-1;x++){const i=y*SW+x,gx=gray[i+1]-gray[i-1]+(gray[i-SW+1]-gray[i-SW-1]+gray[i+SW+1]-gray[i+SW-1])*.5,gy=gray[i+SW]-gray[i-SW]+(gray[i+SW+1]-gray[i-SW+1]+gray[i+SW-1]-gray[i-SW-1])*.5;
      const e=Math.min(1,Math.hypot(gx,gy)*2.2),dark=1-gray[i],h1=((x+y)%6)<1?1:0,h2=((x-y+6000)%8)<1?1:0;
      A[i]=Math.min(1,e*1.3+(h1*clamp((dark-.35)*1.6,0,1)+h2*clamp((dark-.62)*2.4,0,1))*.55)*(.85+.15*rn());
      const gx2=x/CS,gy2=y/CS,ix=Math.floor(gx2),iy=Math.floor(gy2),fx=sm(gx2-ix),fy=sm(gy2-iy);
      const nz=V(ix,iy)*(1-fx)*(1-fy)+V(ix+1,iy)*fx*(1-fy)+V(ix,iy+1)*(1-fx)*fy+V(ix+1,iy+1)*fx*fy;
      R[i]=clamp(.42*nz+.4*((x/SW)*.7+(y/SH)*.3)+.12*rn()-.25*e+.08,0,1);}
    const tmp=document.createElement('canvas');tmp.width=SW;tmp.height=SH;K={gray,A,R,src,tmp,tg:tmp.getContext('2d'),img:cg.createImageData(SW,SH)};}
  function draw(t){T=t;if(!K||!K.img||!K.img.data||!K.tg)return;const p1=seg(t,0,.5)*1.08,p2=seg(t,.45,.75),p3=seg(t,.7,1),od=K.img.data;
    for(let i=0,N=SW*SH;i<N;i++){const a=K.R[i]<p1?K.A[i]*.9:0;let r=PA[0]+(GR[0]-PA[0])*a,gg=PA[1]+(GR[1]-PA[1])*a,b=PA[2]+(GR[2]-PA[2])*a;
      if(p2>0){const v=K.gray[i],k=p2*.8;r+=(PA[0]*v-r)*k;gg+=(PA[1]*v-gg)*k;b+=(PA[2]*v-b)*k;}od[i*4]=r;od[i*4+1]=gg;od[i*4+2]=b;od[i*4+3]=255;}
    K.tg.putImageData(K.img,0,0);g.globalAlpha=1;g.drawImage(K.tmp,0,0,cv.width,cv.height);if(p3>0){g.globalAlpha=p3;cov(g,K.src,cv.width,cv.height);g.globalAlpha=1;}}
  function play(D=o.duration||4200){cancelAnimationFrame(raf);prep();if(reduce){draw(1);return Promise.resolve();}const t0=performance.now();
    return new Promise(res=>{const run=now=>{draw(clamp((now-t0)/D,0,1));if(T<1)raf=requestAnimationFrame(run);else res();};raf=requestAnimationFrame(run);});}
  return{play,stop(){cancelAnimationFrame(raf);},draw,prep};}
/* a stand-in "project photo" made from a line motif: lit like a product shot, until real photos replace it */
function studioShot(line,W=1200,H=560){const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');if(!g)return c;
  const bg=g.createRadialGradient(W*.42,H*.38,40,W*.5,H*.5,W*.75);bg.addColorStop(0,'#4a4c52');bg.addColorStop(.6,'#1f2024');bg.addColorStop(1,'#0c0d0f');g.fillStyle=bg;g.fillRect(0,0,W,H);
  const m=document.createElement('canvas');m.width=W;m.height=H;const mg=m.getContext('2d');if(mg){mg.drawImage(line,0,0,W,H);mg.globalCompositeOperation='source-in';
    const lg=mg.createLinearGradient(0,0,W,H);lg.addColorStop(0,'#f1ede4');lg.addColorStop(.5,'#b9b4aa');lg.addColorStop(1,'#77736c');mg.fillStyle=lg;mg.fillRect(0,0,W,H);
    g.globalAlpha=.35;g.drawImage(m,6,10);g.globalAlpha=1;g.drawImage(m,0,0);
    mg.globalCompositeOperation='source-in';mg.fillStyle='#f2a65a';mg.fillRect(0,0,W,H);g.globalAlpha=.28;g.globalCompositeOperation='lighter';g.drawImage(m,-2,-1);g.globalCompositeOperation='source-over';g.globalAlpha=1;}
  const vg=g.createRadialGradient(W/2,H/2,H*.3,W/2,H/2,W*.65);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.5)');g.fillStyle=vg;g.fillRect(0,0,W,H);return c;}

/* ---------- a card that tilts toward the cursor and catches a glint from the sun's side ---------- */
function sunTilt(el,o={}){const max=o.max||6;let gl=el.querySelector(':scope > .glint');if(!gl){gl=document.createElement('i');gl.className='glint';gl.setAttribute('aria-hidden','true');el.appendChild(gl);}
  const GSx=typeof gsap!=='undefined'&&!reduce,rx=GSx?gsap.quickTo(el,'rotationX',{duration:.5,ease:'power3.out'}):null,ry=GSx?gsap.quickTo(el,'rotationY',{duration:.5,ease:'power3.out'}):null;
  const set=(px,py)=>{if(reduce)return;const on=!o.when||o.when();const X=on?clamp(px,-1,1)*max:0,Y=on?clamp(py,-1,1)*-max:0;if(rx){rx(Y);ry(X);}else el.style.transform=`perspective(800px) rotateX(${Y}deg) rotateY(${X}deg)`;
    const {alt,az}=sunAt(new Date()),sx=alt>0?Math.sin(az*RD):0;el.style.setProperty('--ga',(105+sx*35)+'deg');el.style.setProperty('--gx',(-px*18-sx*10)+'%');el.style.setProperty('--gy',(-py*14)+'%');};
  if(GSx)gsap.set(el,{transformPerspective:800});
  el.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;const r=el.getBoundingClientRect();set(((e.clientX-r.left)/(r.width||1))*2-1,((e.clientY-r.top)/(r.height||1))*2-1);});
  el.addEventListener('pointerleave',()=>set(0,0));}

/* ---------- shutter drag: fast scrolls smear photos along the direction of travel. CSS blur plus a stretch, so it works in every browser ---------- */
function shutterDrag(sel,o={}){if(reduce)return{set(){}};let on=true,ly=scrollY,lt=performance.now(),vel=0,raf=null,els=[];const refresh=()=>{els=[...document.querySelectorAll(sel)];};refresh();
  function tick(now){raf=null;const dt=Math.max(8,now-lt),dy=scrollY-ly;ly=scrollY;lt=now;const inst=dy/dt*1000;vel=vel*.75+inst*.25;const sp=Math.abs(vel);
    const k=on?clamp((sp-(o.from||650))/1800,0,1):0;/* 0 to 1 */
    els.forEach(el=>{if(k>.01){el.style.filter=`blur(${(k*5).toFixed(2)}px)`;el.style.transform=`scaleY(${(1+k*.05).toFixed(3)})`;el.style.transformOrigin=vel>0?'50% 0':'50% 100%';}else if(el.style.filter){el.style.filter='';el.style.transform='';}});
    o.onspeed&&o.onspeed(sp,k);if(sp>4)raf=requestAnimationFrame(tick);else{vel=0;o.onspeed&&o.onspeed(0,0);}}
  addEventListener('scroll',()=>{if(!raf){lt=performance.now();raf=requestAnimationFrame(tick);}},{passive:true});
  return{set(v){on=v;},refresh};}

return {exif,vfHTML,SAMPLES,MYEX,readExif,sketch,studioShot,sunTilt,shutterDrag,F,CODE_LINES,codeCells,ring,ZOOM,zoomAt,travel,kelvinAt,wbPaper,whiteBalance,xrdSheet,sunAt,dirName,sunKelvin,daylight,csMin,csAt};})();

export { Lab, Lab2, Lab3, Lab4, Lab5, DEVQ, windows };
