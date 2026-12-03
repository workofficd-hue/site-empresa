/* Showroom 3D (Three.js r128) — modelos procedurais, sem arquivos externos */
(function(){const stage=$('#stage'),cv=$('#c3d'),load=$('#load');let R=null;
const fail=()=>{stage.classList.add('nogl');load.style.display='none'};
try{if(!window.THREE)throw 0;R=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true,powerPreference:'low-power'});}catch(e){return fail()}
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();fail()});
R.setPixelRatio(Math.min(devicePixelRatio||1,2));R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
const S=new THREE.Scene(),cam=new THREE.PerspectiveCamera(38,1,.1,60);
S.add(new THREE.HemisphereLight(0xffffff,0x333338,1.0));
const dl=new THREE.DirectionalLight(0xffffff,.95);dl.position.set(4,7,4);dl.castShadow=true;dl.shadow.mapSize.set(1024,1024);Object.assign(dl.shadow.camera,{left:-4,right:4,top:4,bottom:-4});S.add(dl);
const rim=new THREE.DirectionalLight(0xffc400,.45);rim.position.set(-5,2,-4);S.add(rim);const fill=new THREE.DirectionalLight(0xbfd4ff,.35);fill.position.set(-4,3,5);S.add(fill);
const fl=new THREE.Mesh(new THREE.CircleGeometry(5,64),new THREE.MeshStandardMaterial({color:0x171717,roughness:.8,metalness:.2}));fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;S.add(fl);
const ring=new THREE.Mesh(new THREE.RingGeometry(4.75,4.82,64),new THREE.MeshBasicMaterial({color:0xffc400}));ring.rotation.x=-Math.PI/2;ring.position.y=.005;S.add(ring);
const M=(c,m,r,x)=>new THREE.MeshStandardMaterial(Object.assign({color:c,metalness:m,roughness:r},x));
const cvTex=(w,h,fn)=>{const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.anisotropy=4;return t};
const wood=cvTex(256,256,(g,w,h)=>{g.fillStyle='#c99a62';g.fillRect(0,0,w,h);for(let i=0;i<8;i++){g.fillStyle=`rgba(${120+i*6},80,30,.18)`;g.fillRect(i*32,0,32,h);g.fillStyle='#7a5524';g.fillRect(i*32,0,2,h)}for(let i=0;i<60;i++){g.fillStyle='rgba(90,55,20,.12)';g.fillRect(Math.random()*w,Math.random()*h,1+Math.random()*2,10+Math.random()*40)}});
const stripe=cvTex(256,256,(g,w,h)=>{g.fillStyle='#d3d6da';g.fillRect(0,0,w,h);for(let i=0;i<14;i++){const y=i*h/14;g.fillStyle='#8c9096';g.fillRect(0,y,w,3);g.fillStyle='#f4f6f8';g.fillRect(0,y+3,w,3)}});
const yel=M(0xf0a800,.15,.45),blk=M(0x0f0f0f,.55,.45),tire=M(0x141414,0,.95),sil=M(0xffffff,.55,.42,{map:stripe}),wd=M(0xffffff,0,.8,{map:wood}),rimM=M(0x181818,.7,.4),steel=M(0xaaaaaa,.9,.3),org=M(0xff7a00,0,.4,{emissive:0xff4400,emissiveIntensity:.5}),red=M(0xcc1111,0,.4,{emissive:0x880000,emissiveIntensity:.5});
function bx(g,w,h,d,m,x,y,z){const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;g.add(o);return o}
function cy(g,r,h,m,x,y,z,rx,rz){const o=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,20),m);o.position.set(x,y,z);o.rotation.x=rx||0;o.rotation.z=rz||0;o.castShadow=true;g.add(o);return o}
function wheel(g,x,z){const w=new THREE.Group(),h=Math.PI/2;cy(w,.3,.2,tire,0,0,0,h);
[-1,1].forEach(s=>{const t=new THREE.Mesh(new THREE.TorusGeometry(.285,.03,8,36),tire);t.position.z=s*.095;w.add(t);cy(w,.19,.02,rimM,0,0,s*.105,h);cy(w,.07,.03,steel,0,0,s*.115,h);for(let i=0;i<5;i++){const a=i*Math.PI*2/5;cy(w,.014,.03,steel,Math.cos(a)*.1,Math.sin(a)*.1,s*.115,h)}for(let i=0;i<8;i++){const a=i*Math.PI/4;cy(w,.02,.03,tire,Math.cos(a)*.14,Math.sin(a)*.14,s*.108,h)}});
for(let i=0;i<28;i++){const a=i*Math.PI*2/28,b=bx(w,.05,.06,.2,tire,Math.cos(a)*.305,Math.sin(a)*.305,0);b.rotation.z=a}
w.position.set(x,.3,z);g.add(w)}
function tongue(g,x0,y){[1,-1].forEach(s=>{const b=bx(g,.95,.06,.06,blk,x0-.4,y,s*.25);b.rotation.y=-s*.56});bx(g,.22,.1,.12,blk,x0-.85,y,0);cy(g,.05,.1,steel,x0-.9,y+.08,0);bx(g,.05,.05,.18,steel,x0-.97,y+.05,0);cy(g,.012,.35,steel,x0-.6,y-.1,0,0,.6)}
function lights(g,x,y,z,m){[1,-1].forEach(s=>cy(g,.07,.05,m,x,y,s*z,0,Math.PI/2))}
function plate(g,x,y){bx(g,.02,.14,.36,M(0xf2f2f2,0,.5),x,y,0);bx(g,.025,.035,.36,M(0x1f4fb0,0,.5),x,y+.085,0)}
/* modelo 1: aberta */
const A=new THREE.Group();{const L=3,W=1.5;
[.7,-.7].forEach(z=>bx(A,L,.1,.08,blk,0,.45,z));for(let x=-1.4;x<=1.45;x+=.46)bx(A,.06,.08,W,blk,x,.45,0);
bx(A,L-.04,.04,W-.08,wd,0,.51,0);
[.75,-.75].forEach(z=>{bx(A,L,.4,.03,yel,0,.73,z);bx(A,L+.06,.05,.06,blk,0,.52,z);bx(A,L+.06,.05,.06,blk,0,.95,z);bx(A,L+.06,.05,.05,blk,0,1.3,z);bx(A,L,.03,.03,blk,0,1.12,z);[-1.5,-.75,0,.75,1.5].forEach(x=>bx(A,.05,.8,.06,blk,x,.9,z))});
[-1,1].forEach(s=>{bx(A,.03,.4,W,yel,s*L/2,.73,0);bx(A,.06,.05,W+.06,blk,s*L/2,.95,0);bx(A,.05,.05,W+.06,blk,s*L/2,1.3,0);bx(A,.03,.03,W,blk,s*L/2,1.12,0)});
const ax=[.1,.75];ax.forEach(x=>{bx(A,.06,.06,1.8,blk,x,.3,0);[.88,-.88].forEach(z=>wheel(A,x,z))});
[.88,-.88].forEach(z=>{bx(A,1.35,.05,.34,blk,.43,.7,z);bx(A,.55,.07,.3,blk,.43,.76,z);bx(A,.05,.2,.34,blk,-.22,.62,z);bx(A,.05,.2,.34,blk,1.08,.62,z)});
bx(A,.1,.1,1.4,blk,L/2+.12,.4,0);[.5,-.5].forEach(z=>bx(A,.2,.06,.06,blk,L/2+.05,.43,z));lights(A,L/2+.02,.72,.7,org);plate(A,L/2+.03,.74);tongue(A,-L/2+.1,.45)}
/* modelo 2: fechada */
const B=new THREE.Group();{const L=2.8,W=1.6,H=1.8,y0=.62;
[.72,-.72].forEach(z=>bx(B,3,.1,.08,blk,-.1,.5,z));for(let x=-1.4;x<=1.45;x+=.46)bx(B,.06,.08,W,blk,x,.5,0);
bx(B,L,.03,W,wd,0,y0,0);[.8,-.8].forEach(z=>bx(B,L,H,.04,sil,0,y0+H/2,z));bx(B,.04,H,W,sil,-L/2,y0+H/2,0);bx(B,L+.04,.05,W+.04,sil,0,y0+H+.02,0);
[[-1,1],[-1,-1],[1,1],[1,-1]].forEach(([a,b])=>bx(B,.07,H+.06,.07,blk,a*(L/2+.01),y0+H/2,b*(W/2+.01)));
[0,H+.05].forEach(dy=>{[.82,-.82].forEach(z=>bx(B,L+.1,.05,.05,blk,0,y0+dy,z));bx(B,.05,.05,W+.1,blk,-L/2-.01,y0+dy,0)});
bx(B,L+.1,.04,.05,blk,0,y0+H+.05,0);
B.doors=[1,-1].map(s=>{const p=new THREE.Group();p.position.set(L/2,y0+H/2,s*.8);bx(p,.04,H,.8,sil,0,0,-s*.4);bx(p,.06,.3,.04,blk,.02,-.1,-s*.76);p.userData.open=s>0?-1.75:1.75;B.add(p);return p});
const il=new THREE.PointLight(0xffffff,.8,4);il.position.set(0,y0+H-.2,0);B.add(il);
[0.1,.75+.35].forEach(x=>{bx(B,.06,.06,1.84,blk,x,.3,0);[.92,-.92].forEach(z=>wheel(B,x,z))});
[.92,-.92].forEach(z=>{bx(B,1.35,.05,.34,blk,.62,.7,z);bx(B,.55,.07,.3,blk,.62,.76,z)});
bx(B,.1,.1,1.4,blk,L/2+.2,.42,0);lights(B,L/2+.04,.9,.74,red);tongue(B,-L/2-.1,.5)}
const mods=[A,B],tg=[new THREE.Vector3(0,.8,0),new THREE.Vector3(0,1.2,0)],D=[7.2,8.2];S.add(A,B);B.visible=false;
const V={full:[.85,.38,1],front:[-Math.PI/2,.1,1],rear:[Math.PI/2,.1,1],side:[0,.05,1],top:[.2,1.5,1.05]};
let m=0,cur={a:.85,e:.38,d:7.2},go={a:.85,e:.38,d:7.2},idle=true,dr=false,vis=true;
function view(k){const v=V[k];go.a=v[0];go.e=v[1];go.d=D[m]*v[2];idle=false;$$('.ctl [data-v]').forEach(b=>b.classList.toggle('on',b.dataset.v===k))}
function setM(i){m=i;mods.forEach((o,j)=>o.visible=j===i);$$('.tabs button').forEach((b,j)=>b.classList.toggle('on',j===i));$('#door').hidden=i!==1;$('#fbi').src=$$('.card img')[i].src;view('full');idle=true}
$$('[data-m]').forEach(b=>b.addEventListener('click',()=>{setM(+b.dataset.m);if(b.closest('.card'))$('#modelos').scrollIntoView()}));
$$('.ctl [data-v]').forEach(b=>b.onclick=()=>view(b.dataset.v));$('#rst').onclick=()=>{doors=false;$('#door').textContent='Abrir portas';setM(m)};
let doors=false;$('#door').onclick=e=>{doors=!doors;e.target.textContent=doors?'Fechar portas':'Abrir portas';if(doors){view('rear');go.e=.3;go.d=5}};
const pts=new Map();let pd=0;
cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.clientX,e.clientY]);idle=false;if(pts.size==2){const[a,b]=[...pts.values()];pd=Math.hypot(a[0]-b[0],a[1]-b[1])}});
cv.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId))return;const o=pts.get(e.pointerId);if(pts.size==1){go.a-=(e.clientX-o[0])*.008;go.e=Math.max(.02,Math.min(1.5,go.e+(e.clientY-o[1])*.006));cur.a=go.a;cur.e=go.e}pts.set(e.pointerId,[e.clientX,e.clientY]);if(pts.size==2){const[a,b]=[...pts.values()],n=Math.hypot(a[0]-b[0],a[1]-b[1]);go.d=Math.max(3,Math.min(11,go.d*pd/n));pd=n}});
const up=e=>pts.delete(e.pointerId);cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
cv.addEventListener('wheel',e=>{e.preventDefault();go.d=Math.max(3,Math.min(11,go.d*(1+e.deltaY*.001)));idle=false},{passive:false});
function size(){const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();if(w<h)cam.fov=55;else cam.fov=38}
new ResizeObserver(size).observe(stage);size();
new IntersectionObserver(es=>vis=es[0].isIntersecting).observe(stage);
const tmp=new THREE.Vector3();
function tick(){requestAnimationFrame(tick);if(!vis||document.hidden)return;
if(idle&&pts.size==0)go.a+=.0035;cur.a+=(go.a-cur.a)*.09;cur.e+=(go.e-cur.e)*.09;cur.d+=(go.d-cur.d)*.09;
const t=tg[m],c=Math.cos(cur.e);cam.position.set(t.x+Math.sin(cur.a)*c*cur.d,t.y+Math.sin(cur.e)*cur.d,t.z+Math.cos(cur.a)*c*cur.d);cam.lookAt(t);
B.doors.forEach(p=>p.rotation.y+=((doors?p.userData.open:0)-p.rotation.y)*.08);R.render(S,cam)}
tick();setTimeout(()=>{load.style.opacity=0;setTimeout(()=>load.style.display='none',500)},400);
})();
