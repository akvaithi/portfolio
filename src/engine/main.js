/* ---------- page wiring ----------
   The text is server-rendered (src/app/(site)/page.tsx). This adopts that markup: it adds the
   canvases, dialogs and motion, and never replaces copy. */
/* eslint-disable */
import { Lab, Lab2, Lab3, Lab4, Lab5, DEVQ, windows } from './lab.js';
import * as M from './motifs.js';
const AV = globalThis.__AV;
export function init(){
const {seg,clamp,reduce}=Lab;
const Q=DEVQ();
/* final settings; in development the old Lab toggles still work from the address bar */
const cfg={rack:Q.get('rack')!=='0',ring:Q.get('ring')||'focus',code:Q.get('code')!=='0',theme:Q.get('theme')||'auto',hue:Q.get('hue')!=='0',bonds:Q.get('bonds')!=='0',iris:Q.get('iris')!=='0',dev:Q.get('dev')!=='0',len:Q.get('len')||'long',sun:Q.get('sun')!=='0',cad:Q.get('cad')!=='0'};
const WB=Lab5.whiteBalance();
const INK=()=>getComputedStyle(document.body).getPropertyValue('--fg').trim()||'#e9ebee';
const SERIF=()=>getComputedStyle(document.body).getPropertyValue('--serif').trim()||'Georgia,serif';
Lab.mark(document.querySelector('.mark'));
document.documentElement.classList.add('js','eng');

/* ---- hero: coke, graphite, film, print ---- */
const st=document.querySelector('.story'),cv=st.querySelector('canvas.eng'),fb=st.querySelector('.fallback');
const portrait=Lab.heroPhoto;
const eng=Lab2.carbon(cv,{photo:portrait,code:cfg.code?Lab5.codeCells():null});
/* how far the sharp film and print layers have faded in (0..1), read by the smoke test */
cv.sharpState=()=>eng.sharp?eng.sharp():null;
const chs=[...st.querySelectorAll('.ch')],rail=[...st.querySelectorAll('.rail span')],credit=st.querySelector('.credit'),hint=st.querySelector('.hint');
if(!eng.ok)document.body.classList.add('nogl');
const G=[.039,.043,.047],DR=[.047,.035,.031],PAPER=[.925,.92,.906];
const mixc=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);
const chapter=windows([[0,.06],[.10,.29],[.33,.48],[.58,.70],[.83,1.01]]);
let cur=0,raf=null,vis=true,lit=null,lastCi=-2;
const SPL=new Map();function splitIn(ch){if(reduce||typeof gsap==='undefined'||typeof SplitText==='undefined')return;const h=ch.querySelector('h2,h1');if(!h)return;
  let sp=SPL.get(h);if(sp&&sp.src!==h.textContent){sp.s.revert();sp=null;}
  if(!sp){sp={s:new SplitText(h,{type:'words',mask:'words'}),src:h.textContent};SPL.set(h,sp);}
  gsap.fromTo(sp.s.words,{yPercent:135},{yPercent:0,duration:.9,ease:'expo.out',stagger:.045,overwrite:true});}
function setLit(v){if(v===lit)return;lit=v;document.body.classList.toggle('lit',v);recolor();}
function frame(now){raf=null;const target=Lab.scrollP(st);cur=reduce?target:cur+(target-cur)*.11;const p=cur,t=now/1000;
  const light=cfg.theme==='light',w1=seg(p,.06,.16),w2=seg(p,.48,.61),w3=seg(p,.68,.80);
  const dev=seg(p,.71,.83),on=light?1:seg(p,.83,.89);
  let bg=light?PAPER:mixc(G,DR,w2);if(!light)bg=mixc(bg,cfg.theme==='auto'?PAPER:G,on);
  const s={w1,w2,w3,time:t,dev,light:on,flight:light?1:.5,hue:cfg.hue?1-w1*.85:0,slide:(seg(p,.52,.72)-.45)*1.5*(1-w3),code:seg(p,.31,.46),
    zoom:1+.14*w1*(1-w2)+.06*seg(p,.18,.30)*(1-w2)+.22*w3,spin:seg(p,.16,.47)*1.25,bg,tint:light?[.1,.11,.12]:[.8,.82,.86],
    bond:cfg.bonds?.5*clamp((w1-.8)/.2,0,1)*(1-seg(p,cfg.code?.29:.45,cfg.code?.33:.5)):0,bondCol:light?[.1,.11,.12]:[.8,.82,.86],still:reduce};
  if(eng.ok&&vis)eng.render(s);
  const ci=chapter(p);chs.forEach((c,i)=>c.classList.toggle('on',i===ci));if(ci!==lastCi){const first=lastCi===-2&&ci===0;lastCi=ci;if(ci>=0&&!first)splitIn(chs[ci]);}/* the name was already on screen as plain text */rail.forEach((r,i)=>r.classList.toggle('on',i===ci-1));
  credit.style.opacity=p>.84&&p<.985?1:0;hint.style.opacity=p<.9?1:0;hint.style.pointerEvents=p<.9?'auto':'none';
  setLit(cfg.theme==='light'||(cfg.theme==='auto'&&(on>.5||Lab.scrollP(st)>=1)));
  if(vis&&!reduce)raf=requestAnimationFrame(frame);}
function kick(){if(!raf)raf=requestAnimationFrame(frame);}
new IntersectionObserver(es=>{vis=es[es.length-1].isIntersecting;if(vis)kick();else{setLit(cfg.theme==='light'||(cfg.theme==='auto'&&Lab.scrollP(st)>=.99));}}).observe(st);
addEventListener('scroll',kick,{passive:true});addEventListener('resize',()=>{eng.resize();kick();});

/* ---- engineering: cards materialize as they reach you, then unroll as film ---- */
const plates=document.getElementById('plates'),cards=[...plates.querySelectorAll('.plate2')],pm=[];
/* each card's drawing (src/engine/motifs.js): materializes crisp at the canvas's real size; hover or
   focus replays its process, and leaving finishes the current cycle so it always lands on the still */
const ACC=()=>getComputedStyle(document.body).getPropertyValue('--accent').trim()||'#ff5a1f';
const COLS=()=>({ink:INK(),accent:ACC()});
cards.forEach((d,i)=>{const P=Lab.PLATES[i],c=d.querySelector('canvas'),known=M.has(P.motif),PER=M.PERIOD[P.motif]||3600;
  const src=(W,H)=>{const off=document.createElement('canvas');off.width=W;off.height=H;
    Object.defineProperty(off,'clientWidth',{value:c.clientWidth});
    if(known)M.drawMotif(off,P.motif,0,COLS());else Lab2.motif(off,P.motif,0,INK());return off;};
  let rf=null,live=false,t0=0,stopAt=null;
  const frame=now=>{const u=(now-t0)/PER;
    if(!live){if(stopAt===null)stopAt=Math.max(1,Math.ceil(u));if(u>=stopAt){M.drawMotif(c,P.motif,0,COLS());rf=null;return;}}
    M.drawMotif(c,P.motif,u,COLS());rf=requestAnimationFrame(frame);};
  const play=once=>{if(reduce||!known||!pm[i]||!pm[i].done)return;live=!once;stopAt=once?1:null;if(!rf){t0=performance.now();rf=requestAnimationFrame(frame);}};
  const stop=()=>{live=false;};
  pm.push(Lab3.materialize(c,src,{cols:150,delay:(i%3)*140,duration:1500,onDone:()=>{if(!Lab.finePointer)play(true);}}));
  d.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')play(false);});d.addEventListener('pointerleave',stop);
  d.addEventListener('focusin',()=>play(false));d.addEventListener('focusout',stop);
  d.onclick=e=>{if(e.target.closest('a'))return;film.open(i,d);};});
/* engineering sheets: View A arrives as a pencil sketch, then the tones, then the color of the photo.
   Projects without a photo get a studio shot lit from their line drawing. */
const PHOTOS=new Map();const photoOf=s=>{if(!PHOTOS.has(s))PHOTOS.set(s,new Promise(res=>{const im=new Image();im.onload=()=>res(im);im.onerror=()=>res(null);im.src=s;}));return PHOTOS.get(s);};
let SKR=null,SKN=0;
function sketchReveal(pcv,off,P){if(SKR)SKR.stop();const n=++SKN,fr=pcv.closest('.sframe')||pcv.parentNode,bc=getComputedStyle(fr).backgroundColor||'',m=bc.match(/\d+/g);
  const paper=m&&m.length>=3&&!(m.length>3&&+m[3]===0)?m.slice(0,3).map(Number):[242,239,232];
  const run=photo=>{if(n!==SKN)return;SKR=Lab5.sketch(pcv,()=>photo,{paper,duration:4200});SKR.play();};
  if(P.photoSrc)photoOf(P.photoSrc).then(im=>run(im||Lab5.studioShot(off)));else run(Lab5.studioShot(off));}
const film=Lab4.roll2({ds:AV.ds,items:Lab4.PROJ,roll:'01',label:'Projects',hash:'work',ink:INK,cardFor:i=>cards[i],views:{xrd:Lab5.xrdSheet}});

/* ---- experience: a revision table; each row opens its own drawing sheet ---- */
const revt=document.getElementById('revt'),rows=[...revt.querySelectorAll('.rr')];
rows.forEach((b,k)=>{b.onclick=()=>xfilm.open(k,b);if(!reduce&&b.animate)b.style.opacity=0;});
const xfilm=Lab4.roll2({reveal:sketchReveal,items:Lab4.EXP,roll:'02',label:'Experience',hash:'exp',ink:INK,cardFor:k=>rows[k]});
if(!reduce&&'IntersectionObserver' in window){const io=new IntersectionObserver(es=>{if(!es.some(e=>e.isIntersecting))return;io.disconnect();
  rows.forEach((r,n)=>Lab3.tw(r,[{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:520,delay:n*70,easing:'cubic-bezier(.16,1,.3,1)',fill:'both'}).then(()=>r.style.opacity=''));},{rootMargin:'0px 0px -15% 0px'});io.observe(revt);}
else rows.forEach(r=>r.style.opacity='');

/* ---- iris: the aperture opens from f/16 to f/1.4 onto the photography ---- */
const ix=document.getElementById('irisx'),ic=ix.querySelector('canvas'),ititle=ix.querySelector('.ix-title'),fnum=document.getElementById('fnum');
const IR=Lab3.iris(ic);let iraf=null,ivis=false;
function irisFrame(){iraf=null;if(!ivis)return;const p=Lab.scrollP(ix);const f=IR.render(p,AV.heroFull&&AV.heroFull.naturalWidth?AV.heroFull:Lab.PRINTS[0].src);
  fnum.textContent='f/'+(f>=10?Math.round(f):f.toFixed(1));ititle.style.opacity=clamp((p-.5)/.25,0,1);ititle.style.transform=`translateY(${(1-clamp((p-.5)/.25,0,1))*16}px)`;}
new IntersectionObserver(es=>{ivis=es[es.length-1].isIntersecting;if(ivis){IR.resize();irisFrame();}}).observe(ix);
addEventListener('scroll',()=>{if(ivis&&!iraf)iraf=requestAnimationFrame(irisFrame);},{passive:true});
addEventListener('resize',()=>{IR.resize();irisFrame();});

/* ---- photography: featured prints materialize over the server-rendered photos ---- */
const lb=Lab2.lightbox(),gal=document.getElementById('gallery'),gm=[],GW=[];
[...gal.querySelectorAll('button')].forEach((b,n)=>{const k=+b.dataset.k,big=n===0,fr=b.querySelector('.fr'),im=fr.querySelector('img');
  const c=document.createElement('canvas');c.width=big?1200:600;c.height=big?800:400;c.setAttribute('aria-hidden','true');fr.insertBefore(c,im);im.hidden=true;
  b.onclick=()=>lb.open(k);
  /* dots from the thumbnail; the finished print from the full-size photo, fetched as the gallery nears */
  let full=k===0&&AV.heroFull?AV.heroFull:null;const want=()=>{if(!full){full=new Image();full.decoding='async';full.src=AV.photos[k].full;}
    if(!full.complete)full.addEventListener('load',()=>{if(m.done)m.refresh();},{once:true});};
  /* then the HDR original takes over from the canvas, as a plain <img src> */
  const hdr=()=>{const u=Lab2.pick(AV.photos[k]);if(!/\.avif$/i.test(u)||im.classList.contains('hdr'))return;im.classList.add('hdr');im.alt=AV.photos[k].alt||'';
    im.onload=()=>{im.hidden=false;requestAnimationFrame(()=>im.classList.add('on'));};im.loading='eager';im.removeAttribute('srcset');im.removeAttribute('sizes');im.src=u;};
  const m=Lab3.materialize(c,()=>Lab.PRINTS[k].src,{full:()=>full&&full.complete&&full.naturalWidth?full:null,cols:big?170:110,delay:n===1?160:n>2?(n-2)*150:0,duration:big?2100:1600,onDone:()=>{want();hdr();}});
  gm.push(m);GW.push(want);});
new IntersectionObserver((es,o)=>{if(es.some(e=>e.isIntersecting)){o.disconnect();GW.forEach(f=>f());}},{rootMargin:'900px 0px'}).observe(gal);
/* keep the daylight multiply layer off the HDR prints while they are on screen */
new IntersectionObserver(es=>{document.body.classList.toggle('hdrview',es[0].isIntersecting);}).observe(gal);
const table=Lab3.lightTable(),tease=document.getElementById('tease'),tc=tease.querySelector('canvas');
function stripArt(){const W=2400,H=300,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');const F=Lab3.frames();
  g.fillStyle='#17120e';g.fillRect(0,0,W,H);const reb=H*.15,fh=H-reb*2,fw=fh*1.5,gap=fw*.08;let x=gap;
  for(let n=0;x<W;n++,x+=fw+gap){const f=F[n%F.length];g.save();g.beginPath();g.rect(x,reb,fw,fh);g.clip();const s=f.src,sw=s.naturalWidth||s.width,sh=s.naturalHeight||s.height;
    if(sw&&sh){const k=Math.max(fw/sw,fh/sh);g.drawImage(s,x+(fw-sw*k)/2,reb+(fh-sh*k)/2,sw*k,sh*k);}g.restore();g.fillStyle='#d08a3a';g.font=`${reb*.42}px ui-monospace,Menlo,monospace`;g.fillText(String(n+1).padStart(2,'0')+' ▸',x+6,H-reb*.3);}
  g.fillStyle='#e9e3d6';for(let hx=reb*.4;hx<W;hx+=reb*1.25){g.fillRect(hx,reb*.25,reb*.55,reb*.45);g.fillRect(hx,H-reb*.7,reb*.55,reb*.45);}return c;}
Lab3.materialize(tc,stripArt,{cols:320,dot:4,refW:2400,duration:1800});
tease.onclick=()=>table.open(tease);

/* ---- video: numbers, then the real videos ---- */
function numeral(text,W=520,H=150){const src=document.createElement('canvas');src.width=W;src.height=H;const g=src.getContext('2d');const k=H/150;
  g.fillStyle=INK();g.font=`400 ${128*k}px ${SERIF()}`;g.fillText(text,2*k,124*k);return src;}
const nm=[['n1',Lab.REELS.subs],['n2',Lab.REELS.views]].map(([id,t],n)=>{const c=document.getElementById(id);
  return Lab3.materialize(c,(W,H)=>numeral(t,W,H),{cols:150,dot:2.6,refW:520,delay:n*180,duration:1500,contain:true});});
Lab3.reel(document.getElementById('reel'),{ink:INK});

/* ---- the signature box on the title block ---- */

function recolor(){pm.forEach(m=>m.refresh());nm.forEach(m=>m.refresh());if(typeof film!=='undefined')film.repaint();if(typeof xfilm!=='undefined')xfilm.repaint();}

/* ---- rack focus on the photography and video, a pixel or two at most ---- */
const rack=Lab4.rackFocus([...document.querySelectorAll('.gallery > button, #tease, .nums > div, #reel > *')],{readout:document.getElementById('rackout')});

/* ---- lens ring navigation. Clicking travels the real page, so it reads as one continuous sheet ---- */
const NAV=AV.nav;
const yOf=id=>{if(id==='top')return 0;const el=document.getElementById(id);return el.getBoundingClientRect().top+scrollY-(id==='sign'?40:0)-(parseFloat(getComputedStyle(el).scrollMarginTop)||0);};
const goNav=s=>Lab5.travel(yOf(s.id));
(function makeRing(){const host=document.getElementById('lring');const zoom=cfg.ring==='zoom';
  const items=NAV.map((s,k)=>({...s,d:zoom?Lab5.ZOOM[Math.round(k*(Lab5.ZOOM.length-1)/(NAV.length-1))]+' mm':s.d}));
  Lab5.ring(host,{items,mode:cfg.ring,go:goNav,
    readout:v=>zoom?Lab5.zoomAt(v*(Lab5.ZOOM.length-1)/(NAV.length-1))+' MM':'FOCUS '+(['∞','10 M','5 M','3 M','2 M','1 M'][Math.round(v)]||''),
    scrollTo:(v)=>{const k=Math.floor(v),t=v-k,a=yOf(NAV[k].id),b=k<NAV.length-1?yOf(NAV[k+1].id):a;scrollTo(0,a+(b-a)*t);}});})();
const cvs=Lab4.resume();document.getElementById('cvbtn').onclick=cvs.open;

/* ---- headings develop like prints ---- */
if(cfg.dev)Lab3.devHeads([...document.querySelectorAll('.wrap .head h2')]);
Lab3.graphiteEgg();

function applyCfg(){st.classList.toggle('short',cfg.len==='short');ix.hidden=!cfg.iris;rack.set(cfg.rack);if(cfg.theme==='dark')setLit(false);if(cfg.theme==='light')setLit(true);kick();}
const go=id=>()=>goNav(NAV.find(n=>n.id===id)||{id});
const pal=Lab2.palette(()=>[
  {label:'Engineering',group:'Go to',go:go('eng')},{label:'Experience',group:'Go to',go:go('exp')},{label:'Photography',group:'Go to',go:go('photo')},{label:'Video',group:'Go to',go:go('video')},{label:'Contact',group:'Go to',go:go('sign')},{label:'Top',group:'Go to',go:go('top')},
  ...Lab.PLATES.map((P,i)=>({label:P.t,group:'Project',k:Lab2.PROJ[i].slug,go:()=>film.open(i,cards[i])})),
  ...Lab4.EXP.map((E,k)=>({label:E.t,group:'Experience',k:E.slug+' '+E.meta,go:()=>xfilm.open(k,rows[k])})),
  {label:'Light table, every photo',group:'Photography',k:'gallery all photos',go:()=>table.open(tease)},
  {label:'Cloud 9 run photos',group:'Photography',k:'cloud9 running',go:()=>{location.href=AV.links.cloud9;}},
  {label:'Auto theme',group:'Theme',go:()=>{cfg.theme='auto';lit=null;applyCfg();}},{label:'Light theme',group:'Theme',go:()=>{cfg.theme='light';applyCfg();}},{label:'Dark theme',group:'Theme',go:()=>{cfg.theme='dark';applyCfg();}},
  {label:'Resume',group:'View',k:'cv',go:()=>cvs.open()},{label:'Resume as PDF',group:'View',k:'cv pdf download',go:()=>{location.href=AV.links.resume;}},
  {label:'Email Arun',group:'Contact',k:'mail',go:()=>{location.href=AV.links.email;}},{label:'GitHub',group:'Contact',k:'code',go:()=>window.open(AV.links.github,'_blank','noopener')},{label:'LinkedIn',group:'Contact',go:()=>window.open(AV.links.linkedin,'_blank','noopener')}]);
document.getElementById('cmdk').onclick=pal.open;
/* once the work starts, the bar gets a backing so the ring and buttons never sit on top of text */
{const eng=document.getElementById('eng'),bg=()=>document.body.classList.toggle('barbg',eng.getBoundingClientRect().top<110);addEventListener('scroll',bg,{passive:true});bg();}
/* daylight: the real sun over College Station sets the shadows under prints, a window's light on the paper and the white balance */
if(!cfg.sun)document.body.classList.add('nosun');
const DL=cfg.sun?Lab5.daylight({wb:WB,onread:()=>{}}):null;
if(DL){const qa=Q.get('at');if(qa&&/^\d{1,2}:\d{2}$/.test(qa)){const [h,m]=qa.split(':').map(Number);DL.preview(Lab5.csAt(h*60+m));}}
applyCfg();kick();

/* project cards tilt toward the cursor in the light, and catch a glint from the sun's side */
cards.forEach(el=>Lab5.sunTilt(el,{max:4,when:()=>document.body.classList.contains('lit')}));

/* ---- contact: a print order envelope, sent to /api/contact ---- */
{const env=document.getElementById('env'),envr=document.getElementById('envr');if(env){
  document.getElementById('envno').textContent='No. '+String(1+Math.floor(Math.random()*9998)).padStart(4,'0');
  env.querySelector('input[name=t]').value=String(Date.now());
  env.addEventListener('submit',async e=>{e.preventDefault();const bt=env.querySelector('button[type=submit]');
    if(env.classList.contains('sealed')){env.classList.remove('sealed');env.reset();env.querySelector('input[name=t]').value=String(Date.now());envr.textContent='';bt.textContent='Seal and send';return;}
    const fd=new FormData(env),about=fd.getAll('f').map(String);
    bt.disabled=true;envr.textContent='Sending';
    try{const r=await fetch(env.action,{method:'POST',headers:{'content-type':'application/json',accept:'application/json'},
        body:JSON.stringify({name:fd.get('n'),email:fd.get('e'),about,message:fd.get('m'),website:fd.get('website'),t:+fd.get('t')})});
      const j=await r.json().catch(()=>({}));if(!r.ok||!j.ok)throw new Error(j.error||'failed');
      env.classList.add('sealed');bt.textContent='New envelope';
      envr.textContent='Sealed and sent'+(about.length?', about '+about.map(s=>s.toLowerCase()).join(' and '):'')+'. I will write back to '+fd.get('e')+'.';}
    catch(err){envr.innerHTML='';const a=document.createElement('a');a.href=AV.links.email;a.textContent='email me instead';
      envr.append(err.message==='slow down'?'Too many envelopes from here at once. Try again in a few minutes, or ':'That did not go through. Please ',a,'.');}
    finally{bt.disabled=false;}});}}
}

