// Real-time 3D mattress. three.js loads only when a product page opens it.
let threeLoad;
const loadThree=()=>threeLoad||(threeLoad=new Promise((ok,no)=>{const s=document.createElement('script');s.src='three.min.js';s.onload=ok;s.onerror=()=>{threeLoad=null;no()};document.head.append(s)}));
const QUILT={
 diamond:(x,y,s)=>(Math.abs(Math.sin(Math.PI*(x+y)/s/1.4)*Math.sin(Math.PI*(x-y)/s/1.4)))**.4,
 square:(x,y,s)=>(Math.abs(Math.sin(Math.PI*x/s)*Math.sin(Math.PI*y/s)))**.4,
 zigzag:(x,y,s)=>{const t=x/(s*1.5),z=Math.abs(t-Math.floor(t)-.5)*2;return Math.abs(Math.sin(Math.PI*(y+z*s*.55)/(s*.62)))**.5},
 channel:(x,y,s)=>Math.abs(Math.sin(Math.PI*y/(s*.6)))**.5,
 wave:(x,y,s)=>Math.abs(Math.sin(Math.PI*(y+.035*Math.sin(2*Math.PI*x/.34))/(s*.62)))**.5,
 onion:(x,y,s)=>Math.abs(Math.sin(Math.PI*(x+.05*Math.sin(2*Math.PI*y/.4))/(s*.8))*Math.sin(Math.PI*(x-.05*Math.sin(2*Math.PI*y/.4)+s*.4)/(s*.8)))**.35,
 hex:(x,y,s)=>{const w=1.5*s,h=Math.sqrt(3)*s,c=Math.round(x/w),o=c&1?h/2:0,f=(X,Y)=>Math.max(Math.abs(Y)/(h/2),(Math.abs(X)*1.5+Math.abs(Y)*Math.sqrt(3)/2)/(1.5*s)),d=Math.min(...[c-1,c,c+1].map(i=>{const O=i&1?h/2:0,Y=y-O;return f(x-i*w,Y-Math.round(Y/h)*h)}));return Math.abs(Math.sin(Math.PI*d*4))**.5*.6+.4*(1-d)},
 tuft:(x,y,s)=>{const w=t=>((t%1)+1)%1-.5,u=w(x/s/1.3+.5),v=w(y/s/1.3+.5);return 2*(1-Math.exp(-(u*u+v*v)*26))}};
// Fabric patterns: [tile width, tile height in metres, canvas width, canvas height, draw].
const PRINT=(()=>{let n=7;const rnd=()=>(n=n*16807%2147483647)/2147483647;const fill=(x,c,w,h)=>{x.fillStyle=c;x.fillRect(0,0,w,h)};return{
 dash:[.16,.16,512,512,x=>{fill(x,'#2f2d32',512,512);x.lineCap='round';x.lineWidth=6;for(let i=0;i<8;i++)for(let k=0;k<8;k++){const X=i*64+32,Y=k*64+32,a=(i+k)%2?.75:-.75,l=17;x.strokeStyle=(i*3+k*5)%4?'#b97a35':'#6d655f';x.beginPath();x.moveTo(X-l*Math.cos(a),Y-l*Math.sin(a));x.lineTo(X+l*Math.cos(a),Y+l*Math.sin(a));x.stroke()}}],
 hex:[.345,.1992,768,444,x=>{fill(x,'#3b434b',768,444);const R=256,H=444;x.lineWidth=3;x.strokeStyle='#b58450';for(const [X,Y] of [[0,0],[0,H],[768,0],[768,H],[384,H/2]])for(const k of [.88,.63,.38,.14]){x.beginPath();for(let i=0;i<7;i++){const a=i*Math.PI/3;x.lineTo(X+R*k*Math.cos(a),Y+R*k*Math.sin(a))}x.stroke()}}],
 dots:[.09,.09,256,256,x=>{fill(x,'#b98552',256,256);x.fillStyle='#ecd6b4';for(let i=0;i<8;i++)for(let k=0;k<8;k++){x.save();x.translate(i*32+(k%2)*16+8,k*32+16);x.rotate(.6);x.fillRect(-5,-2,10,4);x.restore()}}],
 geo:[.12,.12,256,256,x=>{fill(x,'#f1eadc',256,256);x.lineWidth=3;x.strokeStyle='#d9cfbb';for(let i=0;i<4;i++)for(let k=0;k<4;k++){const X=i*64,Y=k*64;x.strokeRect(X+4,Y+4,56,56);x.beginPath();x.moveTo(X+8,Y+56);x.lineTo(X+32,Y+10);x.lineTo(X+56,Y+56);x.stroke();if((i+k)%2){x.fillStyle='#c9c2b4';for(let j=0;j<3;j++)x.fillRect(X+22+j*8,Y+40,4,6)}}}],
 magesto:[.62,.5,1024,1024,x=>{fill(x,'#f4f2ed',1024,1024);const T=Math.PI*2/1024;[['#5f9fbd',60,50],['#c3b6a2',150,34],['#c3b6a2',330,40],['#4f93b5',420,56],['#d3c9b9',560,30],['#6aa6c2',690,44],['#c3b6a2',800,38],['#5f9fbd',925,36]].forEach(([c,X,w],j)=>{x.fillStyle=c;for(let i=0;i<2600;i++){const y=rnd()*1024,e=w*(.65+.35*Math.sin(y*T*(6+j%3)+j)),u=(rnd()*2-1);x.globalAlpha=.35+.6*rnd();x.fillRect(X+u*e+10*Math.sin(y*T*4+j),y,7,5)}});x.globalAlpha=1;x.fillStyle='#d8d4cb';for(let i=0;i<1600;i++)x.fillRect(rnd()*1024,rnd()*1024,3,3)}],
 stripe:[.34,.08,1024,240,x=>{fill(x,'#7b7a81',1024,240);x.fillStyle='#c9cace';for(let i=0;i<128;i++)for(let k=0;k<20;k++){const X=i*8,s=(X%512)/512,on=s<.42;if(on&&(i+k)%2===0)x.fillRect(X,k*12+2,5,6);else if(!on&&(i*7+k*3)%23===0)x.fillRect(X,k*12+4,3,3)}}],
 lattice:[.2,.1,512,256,x=>{fill(x,'#47464b',512,256);x.strokeStyle='#8a8990';x.lineWidth=2;for(let i=-256;i<=512;i+=32){x.beginPath();x.moveTo(i,0);x.lineTo(i+256,256);x.moveTo(i+256,0);x.lineTo(i,256);x.stroke()}x.fillStyle='#d9d9dc';for(let i=0;i<16;i++)for(let k=0;k<8;k++)if(i%8<4)x.fillRect(i*32+13,k*32+13,6,6)}]}})();
const ROOM={wall:'#1d3050',bed:'#ece4d8'};
// Camera positions used by the product gallery.
const VIEWS={bed:{label:'In a room',yaw:-.42,pit:.24,dist:4.9,bed:1},main:{label:'Mattress',yaw:-.62,pit:.42,dist:4.15},top:{label:'Top',yaw:-.35,pit:1.05,dist:4.3},side:{label:'Height',yaw:-.12,pit:.12,dist:3.4},layers:{label:'Layers',yaw:-.62,pit:.28,dist:5.1,open:1}};
async function mattress3d(host,p,size,shift=0){
 await loadThree();const T=THREE,cv=document.createElement('canvas');cv.setAttribute('role','img');cv.setAttribute('aria-label',p.name+' in 3D. Drag to turn.');
 const R=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true});R.outputEncoding=T.sRGBEncoding;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.02;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
 const S=new T.Scene(),C=new T.PerspectiveCamera(30,4/3,.1,30),G=new T.Group();S.add(G);
 S.add(new T.HemisphereLight('#fff6ff','#b9a3c4',.62));for(let i=0;i<6;i++){const k=new T.DirectionalLight('#fff0dc',1.15/6),t=i/6*Math.PI*2;k.position.set(-2+.55*Math.cos(t),2.5+.3*Math.sin(t*2),-1.6+.55*Math.sin(t));k.castShadow=true;k.shadow.mapSize.set(1024,1024);Object.assign(k.shadow.camera,{left:-1.9,right:1.9,top:1.9,bottom:-1.9,near:.1,far:8});k.shadow.bias=-.0008;k.shadow.normalBias=.015;S.add(k)}const f=new T.DirectionalLight('#eee4ff',.42);f.position.set(1.5,1.8,3);S.add(f);
 const fl=new T.Mesh(new T.PlaneGeometry(14,14),new T.ShadowMaterial({opacity:.15}));fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;S.add(fl);
 const wv=document.createElement('canvas');wv.width=wv.height=128;const x=wv.getContext('2d'),im=x.createImageData(128,128);for(let i=0;i<128*128;i++){const v=150+45*((i%4<2)^((i>>7)%4<2))+Math.random()*55;im.data.set([v,v,v,255],i*4)}x.putImageData(im,0,0);const wt=new T.CanvasTexture(wv);wt.wrapS=wt.wrapT=T.RepeatWrapping;
 const mat=(c,b=.0012)=>new T.MeshStandardMaterial({color:new T.Color(c).convertSRGBToLinear(),roughness:.92,shadowSide:T.DoubleSide,bumpMap:wt,bumpScale:b});
 const cloth=(k,c)=>{const [w,h,W,H,f]=PRINT[k]||[];if(!f)return mat(c);const t=cloth[k]||(cloth[k]=(()=>{const e=document.createElement('canvas');e.width=W;e.height=H;f(e.getContext('2d'));const t=new T.CanvasTexture(e);t.encoding=T.sRGBEncoding;t.anisotropy=8;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(1/(22*w),1/(22*h));return t})());return new T.MeshStandardMaterial({map:t,roughness:.9,shadowSide:T.DoubleSide})};
 const rr=(a,b,r,n)=>{const P=[];r=Math.max(Math.min(r,a*.98,b*.98),1e-5);[[a-r,b-r,0],[r-a,b-r,1],[r-a,r-b,2],[a-r,r-b,3]].forEach(([cx,cy,s])=>{for(let i=0;i<12;i++){const t=Math.PI/2*(s+i/11);P.push([cx+r*Math.cos(t),cy+r*Math.sin(t)])}const e=[[r-a,b],[-a,r-b],[a-r,-b],[a,b-r]][s],q=P[P.length-1];for(let i=1;i<n;i++)P.push([q[0]+(e[0]-q[0])*i/n,q[1]+(e[1]-q[1])*i/n])});return P};
 function slab(a,b,h,er,cr,q,A,mt,ms,rings){const L=[];for(let i=0;i<5;i++){const t=Math.PI/8*i;L.push([er*(1-Math.sin(t)),er*(1-Math.cos(t)),0,0])}for(let i=1;i<9;i++){const u=i/9;L.push([-.007*Math.sin(Math.PI*u),er+(h-2*er)*u,0,0])}for(let i=0;i<6;i++){const t=Math.PI/10*i;L.push([er*(1-Math.cos(t)),h-er+er*Math.sin(t),0,i>1?1:0])}for(let i=1;i<=rings;i++)L.push([er+(Math.min(a,b)-er-.001)*i/rings,h,1,1]);
  const v=[],uv=[],I=[[],[]];let n=0;L.forEach(([t,z,inn])=>{const P=rr(a-t,b-t,Math.max(cr-t,.002),q?64:10);P.push(P[0]);n=P.length;let run=0;P.forEach(([X,Y],i)=>{if(i)run+=Math.hypot(X-P[i-1][0],Y-P[i-1][1]);const d=inn&&q?q(X,Y)*A*Math.min(1,(t-er)/.05)**.7:0;v.push(X,z+d,-Y);inn||t>er*.3&&z>h/2?uv.push(X*22,Y*22):uv.push(run*22,z*22)})});
  for(let j=0;j<L.length-1;j++)for(let i=0;i<n-1;i++){const a0=j*n+i,b0=a0+1;I[L[j+1][3]].push(a0,b0,b0+n,a0,b0+n,a0+n)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex([...I[0],...I[1]]);g.addGroup(0,I[0].length,0);g.addGroup(I[0].length,I[1].length,1);g.computeVertexNormals();const m=new T.Mesh(g,[ms,mt]);m.castShadow=m.receiveShadow=true;return m}
 const pipe=(a,b,y,m)=>{const c=new T.CatmullRomCurve3(rr(a,b,.07,5).map(([X,Y])=>new T.Vector3(X,y,-Y)),true),o=new T.Mesh(new T.TubeGeometry(c,320,.0085,8,true),m);o.castShadow=true;return o};
 let open=0,want=0,bed=null,bedOn=false,lit=-1,parts=[],yaw=-.62,pit=.42,ty=yaw,tp=pit,dist=4.15,td=dist,col=p.c[0],raf=0,dead=false;
 function build(sz){G.traverse(o=>o.geometry&&o.geometry.dispose());G.clear();parts=[];const a=SIZES[sz][3]*.0127,b=SIZES[sz][2]*.0127,H=p.inch*.0254,q=(x,y)=>QUILT[p.q](x,y,p.s||.2),mt=cloth(p.print?.[0],p.c[2]),bs=cloth(p.print?.[1],col),pm=mat(p.c[1],0),L=[...p.layers].reverse();
  const top=.055,inner=(H-top)/(L.length-1);let y=0;
  L.forEach((l,i)=>{const g=new T.Group();g.userData={y,i};g.position.y=y;
   if(l=='cover'){g.add(slab(a,b,top,.018,.07,q,.026,mt,bs,110));if(p.euro){const e=slab(a-.01,b-.01,.07,.026,.07,q,.026,mt,mt,110);e.position.y=top;g.add(e,pipe(a-.006,b-.006,top+.052,pm))}g.add(pipe(a+.002,b+.002,top-.018,pm))}
   else{const m=mat((p.info?.[l]||LAYERS[l])[2],.002);
    if(l=='springs'){const r=.047,nx=Math.floor(2*a/.096),ny=Math.floor(2*b/.098),geo=new T.LatheGeometry([[0,0],[.04,0],[r,.01],[r,inner*.9],[.036,inner*.98],[0,inner]].map(z=>new T.Vector2(...z)),16),im=new T.InstancedMesh(geo,m,nx*ny),d=new T.Matrix4();for(let i=0;i<nx*ny;i++){d.setPosition((i%nx-(nx-1)/2)*.096,0,(Math.floor(i/nx)-(ny-1)/2)*.098);im.setMatrixAt(i,d)}im.castShadow=im.receiveShadow=true;g.add(im)}
    else g.add(slab(a-.012,b-.012,inner,.01,.06,null,0,m,m,8));}
   parts.push(g);G.add(g);y+=l=='cover'?top:inner});
  // the side border that wraps the closed mattress
  const w=slab(a,b,H-top+.004,.018,.07,null,0,bs,bs,4);w.userData.wrap=1;G.add(w);const p1=pipe(a+.002,b+.002,.02,pm);p1.userData.wrap=1;G.add(p1);
  // cloth label on the foot side
  const lc=document.createElement('canvas');lc.width=512;lc.height=128;const lx=lc.getContext('2d');lx.fillStyle=p.label?.[1]||(p.brand?'#d9281f':'#fdfdfb');lx.fillRect(0,0,512,128);lx.fillStyle=p.label?.[2]||(p.brand?'#fff':'#14264a');lx.font='600 88px Gabarito,sans-serif';lx.textAlign='center';lx.textBaseline='middle';lx.fillText(p.label?.[0]||p.brand||'SRP',256,66,470);
  const lt=new T.CanvasTexture(lc);lt.encoding=T.sRGBEncoding;const lb=new T.Mesh(new T.PlaneGeometry(.26,.065),new T.MeshStandardMaterial({map:lt,roughness:.9}));lb.position.set(0,H*.48,b+.01);lb.userData.wrap=1;G.add(lb);
  // The room view: an upholstered bed with a buttoned headboard in a navy panelled room.
  bed=new T.Group();bed.userData.bed=1;const wz=-b-.42,FL=-.264;
  const flat=(c,o={})=>new T.MeshBasicMaterial({color:new T.Color(c).convertSRGBToLinear(),toneMapped:false,...o});
  const add=(g,m,X,Y,Z,sh=true)=>{const o=g.isMesh?g:new T.Mesh(g,m);o.position.set(X,Y,Z);o.castShadow=sh;o.receiveShadow=true;bed.add(o);return o};
  const paint=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;return t},cyl=(r1,r2,h,n=24)=>new T.CylinderGeometry(r1,r2,h,n);
  const cream=mat(ROOM.bed,.0008),gold=new T.MeshStandardMaterial({color:new T.Color('#c79a4b').convertSRGBToLinear(),roughness:.38,metalness:.35}),dark=mat('#2a1d18',0);
  // walls: one panel drawn once and repeated, on three sides so no edge can show
  const panel=paint(512,1024,x=>{x.fillStyle=ROOM.wall;x.fillRect(0,0,512,1024);const box=(X,Y,W,H)=>{[[0,'#0f1c31'],[5,'#33507a'],[10,'#152540']].forEach(([o,c])=>{x.strokeStyle=c;x.lineWidth=5;x.strokeRect(X+o,Y+o,W-2*o,H-2*o)})};box(46,60,420,610);box(46,730,420,240)});
  const side=(w,X,Z,r,tint)=>{const t=panel.clone();t.needsUpdate=true;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(w/1.3,2.4);const m=new T.Mesh(new T.PlaneGeometry(w,6.24),flat(tint,{map:t}));m.position.set(X,FL+3.12,Z);m.rotation.y=r;bed.add(m)};
  side(13,0,wz,0,'#ffffff');side(18,-6.5,wz+9,Math.PI/2,'#c4c9d2');side(18,6.5,wz+9,-Math.PI/2,'#c4c9d2');
  [[13,0,wz+.015,0],[18,-6.485,wz+9,Math.PI/2],[18,6.485,wz+9,-Math.PI/2]].forEach(([w,X,Z,r])=>{const k=new T.Mesh(new T.PlaneGeometry(w,.13),flat('#2c4468'));k.position.set(X,FL+.065,Z);k.rotation.y=r;bed.add(k)});
  // soft light on the wall behind the bed
  const glow=paint(256,256,x=>{const g=x.createRadialGradient(128,128,0,128,128,128);g.addColorStop(0,'rgba(255,226,180,.34)');g.addColorStop(1,'rgba(255,226,180,0)');x.fillStyle=g;x.fillRect(0,0,256,256)});
  const gl=new T.Mesh(new T.PlaneGeometry(4.6,3.2),flat('#ffffff',{map:glow,transparent:true,depthWrite:false}));gl.position.set(0,.75,wz+.01);bed.add(gl);
  // dark walnut floor
  const ft=paint(1024,1024,x=>{x.fillStyle='#20130e';x.fillRect(0,0,1024,1024);for(let r=0;r<8;r++){let X=-(r*337%500);while(X<1024){const L=440+(r*131+X*7&127),t=Math.abs(Math.sin(r*12.9+X*.37));x.fillStyle=`rgb(${58+t*17|0},${42+t*13|0},${35+t*11|0})`;x.fillRect(X,r*128,L-3,125);x.globalAlpha=.16;x.fillStyle='#1c0f09';for(let g=0;g<16;g++)x.fillRect(X,r*128+(g*37+r*11)%122,L-3,1+g%2);x.globalAlpha=1;X+=L}}});
  ft.wrapS=ft.wrapT=T.RepeatWrapping;ft.repeat.set(6.5,9);const floor=new T.Mesh(new T.PlaneGeometry(13,18),new T.MeshStandardMaterial({map:ft,roughness:.8}));floor.rotation.x=-Math.PI/2;floor.position.set(0,FL,wz+9);floor.receiveShadow=true;bed.add(floor);
  // rug
  const rug=slab(a+.62,b*.72,.022,.01,.05,(x,y)=>.5+.5*Math.sin(x*61+Math.sin(y*47)*2)*Math.sin(y*67+Math.sin(x*53)*2),.012,mat('#e9e4dc',.004),mat('#e9e4dc',.004),70);add(rug,0,0,FL+.002,b*.5);
  // frame, feet, buttoned headboard
  add(slab(a+.075,b+.075,.2,.035,.06,null,0,cream,cream,4),0,0,-.2,0);
  [-1,1].forEach(X=>[-1,1].forEach(Z=>add(cyl(.028,.02,.07),dark,X*(a-.02),FL+.033,Z*(b-.02))));
  const hs=.27,hh=.52,hy=FL+.06+hh,tq=(x,y)=>Math.abs(Math.sin(Math.PI*(x+y)/hs)*Math.sin(Math.PI*(x-y)/hs))**.42;
  const hb=slab(a+.13,hh,.1,.03,.05,tq,.042,cream,cream,90);hb.rotation.x=Math.PI/2;add(hb,0,0,hy,-b-.2);
  const bt=new T.SphereGeometry(.013,14,10);for(let m=-14;m<15;m++)for(let n=-14;n<15;n++){const X=(m+n)*hs/2,Y=(m-n)*hs/2;if(Math.abs(X)<a+.05&&Math.abs(Y)<hh-.07&&hy+Y>H)add(bt,cream,X,hy+Y,-b-.095,false)}
  // pillows: two white, two patterned silver
  const dam=paint(256,256,x=>{x.fillStyle='#8f8a85';x.fillRect(0,0,256,256);x.strokeStyle='#cfcac3';x.lineWidth=5;for(let i=0;i<5;i++)for(let k=0;k<5;k++){const X=i*64+(k%2)*32,Y=k*64;x.beginPath();x.ellipse(X,Y,13,26,0,0,7);x.stroke();x.beginPath();x.ellipse(X,Y,26,9,0,0,7);x.stroke()}});
  dam.wrapS=dam.wrapT=T.RepeatWrapping;dam.repeat.set(3,2);const silver=new T.MeshStandardMaterial({map:dam,roughness:.6}),white=mat('#f1efeb',.0006);
  const pg=(w,d,h)=>{const g=new T.SphereGeometry(1,48,32),q=g.attributes.position,e=(v,k)=>Math.sign(v)*Math.abs(v)**k;for(let i=0;i<q.count;i++)q.setXYZ(i,e(q.getX(i),.55)*w,q.getY(i)*h,e(q.getZ(i),.55)*d);g.computeVertexNormals();return g};
  const two=a>.55,pw=two?Math.min(.31,a/2-.02):.31,up=H+(p.euro?.07:0);(two?[-1,1]:[0]).forEach(s=>{const X=s*a/2;add(pg(pw,.2,.075),white,X,up+.15,-b+.1).rotation.x=.95;add(pg(pw*.72,.17,.07),silver,X*.72,up+.13,-b+.3).rotation.x=.85});
  // gold side table with candles and a small frame
  const tx=-(a+.52),tz=-b+.12;add(cyl(.2,.2,.022,48),mat('#f0ede8',0),tx,.24,tz);add(new T.TorusGeometry(.2,.009,10,48),gold,tx,.228,tz).rotation.x=Math.PI/2;add(new T.TorusGeometry(.17,.008,10,48),gold,tx,FL+.012,tz).rotation.x=Math.PI/2;
  for(let i=0;i<5;i++){const t=i/5*Math.PI*2;add(cyl(.007,.007,.49,10),gold,tx+.17*Math.cos(t),-.018,tz+.17*Math.sin(t))}
  [[-.07,.15,.02],[.03,.21,-.05],[.09,.11,.05]].forEach(([X,h,Z])=>{add(cyl(.026,.03,.02),gold,tx+X,.262,tz+Z);add(cyl(.017,.017,h),mat('#f7f1e4',0),tx+X,.272+h/2,tz+Z);add(new T.SphereGeometry(.011,10,8).scale(1,1.9,1),flat('#ffd27a'),tx+X,.292+h,tz+Z,false)});
  // framed picture
  const art=paint(256,340,x=>{const g=x.createLinearGradient(0,0,0,340);g.addColorStop(0,'#c9d3df');g.addColorStop(.55,'#7f93ad');g.addColorStop(1,'#1c2c47');x.fillStyle=g;x.fillRect(0,0,256,340);x.fillStyle='#f2ead9';x.beginPath();x.arc(170,95,34,0,7);x.fill();x.fillStyle='#33496b';x.beginPath();x.moveTo(0,230);x.quadraticCurveTo(80,150,150,215);x.quadraticCurveTo(200,250,256,200);x.lineTo(256,340);x.lineTo(0,340);x.fill()});
  const fx=-(a+.52);add(new T.BoxGeometry(.5,.64,.03),gold,fx,1.02,wz+.03,false);const pi=new T.Mesh(new T.PlaneGeometry(.44,.58),flat('#ffffff',{map:art}));pi.position.set(fx,1.02,wz+.047);bed.add(pi);
  // armchair in the corner
  const ch=new T.Group(),gr=mat('#c3ccd8',.001),part=(w,d,h,X,Y,Z)=>{const o=slab(w,d,h,.03,.07,null,0,gr,gr,6);o.position.set(X,Y,Z);ch.add(o);return o};part(.34,.32,.2,0,.09,0);part(.4,.07,.52,0,.09,-.3);part(.065,.32,.33,-.36,.09,.02);part(.065,.32,.33,.36,.09,.02);[-1,1].forEach(X=>[-1,1].forEach(Z=>{const l=new T.Mesh(cyl(.016,.011,.1,12),gold);l.position.set(X*.33,.045,Z*.27);l.castShadow=true;ch.add(l)}));
  ch.position.set(a+1.0,FL,-b+.42);ch.rotation.y=-.6;bed.add(ch);
  G.add(bed);G.scale.setScalar(1/Math.max(b,.92)*.95);if(lit>=0)light();kick()}
 // fade every layer except the chosen one (0 is the top layer, -1 shows all)
 function light(){parts.forEach((g,i)=>{const on=lit<0||i===parts.length-1-lit;g.traverse(o=>{if(!o.isMesh)return;o.material=[].concat(o.material).map(m=>{m=m.clone();m.transparent=!on;m.opacity=on?1:.22;return m});if(o.material.length===1)o.material=o.material[0];o.castShadow=on})});kick()}
 function place(){const s=G.scale.x;fl.position.y=bedOn?-.255*s:0;fl.visible=!bedOn;if(bed)bed.visible=bedOn;if(shift&&C.aspect>1.3){const w=host.clientWidth,h=host.clientHeight;C.setViewOffset(w,h,-w*shift,0,w,h)}else if(C.view)C.clearViewOffset();
  G.children.forEach(o=>{if(o.userData.bed)return;if(o.userData.wrap)o.visible=open<.03;else o.position.y=o.userData.y+o.userData.i*open*.2});
  const cy=(bedOn?.06:.08)+open*.3;C.position.set(Math.sin(yaw)*Math.cos(pit)*dist,cy+Math.sin(pit)*dist,Math.cos(yaw)*Math.cos(pit)*dist);C.lookAt(0,cy,0);R.render(S,C)}
 function kill(){if(dead)return;dead=true;ro.disconnect();R.dispose();R.forceContextLoss()}
 function fit(){const w=host.clientWidth,h=host.clientHeight;if(!w)return;R.setPixelRatio(Math.min(devicePixelRatio,2));R.setSize(w,h,false);C.aspect=w/h;C.updateProjectionMatrix()}
 function view(v){ty=v.yaw;tp=v.pit;td=v.dist;want=v.open?1:0;bedOn=!!v.bed;kick()}
 // a still picture of any view, for thumbnails
 function snap(v,w,h){const keep=[yaw,pit,dist,open,bedOn],c=document.createElement('canvas');c.width=w;c.height=h;yaw=v.yaw;pit=v.pit;dist=v.dist;open=+v.open||0;bedOn=!!v.bed;const asp=C.aspect;R.setPixelRatio(1);R.setSize(w,h,false);C.aspect=w/h;C.updateProjectionMatrix();place();c.getContext('2d').drawImage(cv,0,0,w,h);[yaw,pit,dist,open,bedOn]=keep;C.aspect=asp;fit();place();return c.toDataURL('image/webp',.86)}
 function draw(){raf=0;if(bedOn){ty=Math.max(-.9,Math.min(shift?.6:.9,ty));tp=Math.min(.85,tp);td=Math.min(5.6,td)}if(dead)return;if(!host.isConnected)return kill();
  yaw+=(ty-yaw)*.14;pit+=(tp-pit)*.14;dist+=(td-dist)*.14;open+=(want-open)*.09;
  place();
  if(Math.abs(ty-yaw)+Math.abs(tp-pit)+Math.abs(td-dist)+Math.abs(want-open)>.002)kick()}
 function kick(){if(!raf&&!dead)raf=requestAnimationFrame(draw)}
 const ro=new ResizeObserver(()=>{if(!host.isConnected)return kill();fit();kick()});
 host.append(cv);fit();ro.observe(host);let dr=null;cv.onpointerdown=e=>{dr=[e.clientX,e.clientY];cv.setPointerCapture(e.pointerId)};cv.onpointermove=e=>{if(!dr)return;ty-=(e.clientX-dr[0])*.008;tp=Math.min(1.35,Math.max(.12,tp+(e.clientY-dr[1])*.006));dr=[e.clientX,e.clientY];kick()};cv.onpointerup=cv.onpointercancel=()=>dr=null;
 build(size);
 return{el:cv,turn(d){ty+=d;kick()},zoom(d){td=Math.min(7,Math.max(2.6,td+d));kick()},view,snap,kill,focus(i){lit=i;light()},size:build,color(c,s){col=c;build(s)}}}
