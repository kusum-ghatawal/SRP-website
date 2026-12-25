// Real-time 3D mattress. three.js loads only when a product page opens it.
let threeLoad;
const loadThree=()=>threeLoad||(threeLoad=new Promise((ok,no)=>{const s=document.createElement('script');s.src='three.min.js';s.onload=ok;s.onerror=()=>{threeLoad=null;no()};document.head.append(s)}));
const QUILT={
 diamond:(x,y,s)=>(Math.abs(Math.sin(Math.PI*(x+y)/s/1.4)*Math.sin(Math.PI*(x-y)/s/1.4)))**.4,
 square:(x,y,s)=>(Math.abs(Math.sin(Math.PI*x/s)*Math.sin(Math.PI*y/s)))**.4,
 channel:(x,y,s)=>Math.abs(Math.sin(Math.PI*y/(s*.6)))**.5,
 wave:(x,y,s)=>Math.abs(Math.sin(Math.PI*(y+.035*Math.sin(2*Math.PI*x/.34))/(s*.62)))**.5,
 onion:(x,y,s)=>Math.abs(Math.sin(Math.PI*(x+.05*Math.sin(2*Math.PI*y/.4))/(s*.8))*Math.sin(Math.PI*(x-.05*Math.sin(2*Math.PI*y/.4)+s*.4)/(s*.8)))**.35,
 tuft:(x,y,s)=>{const w=t=>((t%1)+1)%1-.5,u=w(x/s/1.3+.5),v=w(y/s/1.3+.5);return 2*(1-Math.exp(-(u*u+v*v)*26))}};
async function mattress3d(host,p,size){
 await loadThree();const T=THREE,cv=document.createElement('canvas');cv.setAttribute('role','img');cv.setAttribute('aria-label',p.name+' in 3D. Drag to turn.');
 const R=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true});R.outputEncoding=T.sRGBEncoding;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.02;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
 const S=new T.Scene(),C=new T.PerspectiveCamera(30,4/3,.1,30),G=new T.Group();S.add(G);
 S.add(new T.HemisphereLight('#fff6ff','#b9a3c4',.62));for(let i=0;i<6;i++){const k=new T.DirectionalLight('#fff0dc',1.15/6),t=i/6*Math.PI*2;k.position.set(-2+.55*Math.cos(t),2.5+.3*Math.sin(t*2),-1.6+.55*Math.sin(t));k.castShadow=true;k.shadow.mapSize.set(1024,1024);Object.assign(k.shadow.camera,{left:-1.9,right:1.9,top:1.9,bottom:-1.9,near:.1,far:8});k.shadow.bias=-.0008;k.shadow.normalBias=.015;S.add(k)}const f=new T.DirectionalLight('#eee4ff',.42);f.position.set(1.5,1.8,3);S.add(f);
 const fl=new T.Mesh(new T.PlaneGeometry(14,14),new T.ShadowMaterial({opacity:.24}));fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;S.add(fl);
 const wv=document.createElement('canvas');wv.width=wv.height=128;const x=wv.getContext('2d'),im=x.createImageData(128,128);for(let i=0;i<128*128;i++){const v=150+45*((i%4<2)^((i>>7)%4<2))+Math.random()*55;im.data.set([v,v,v,255],i*4)}x.putImageData(im,0,0);const wt=new T.CanvasTexture(wv);wt.wrapS=wt.wrapT=T.RepeatWrapping;
 const mat=(c,b=.0012)=>new T.MeshStandardMaterial({color:new T.Color(c).convertSRGBToLinear(),roughness:.92,shadowSide:T.DoubleSide,bumpMap:wt,bumpScale:b});
 const rr=(a,b,r,n)=>{const P=[];r=Math.max(Math.min(r,a*.98,b*.98),1e-5);[[a-r,b-r,0],[r-a,b-r,1],[r-a,r-b,2],[a-r,r-b,3]].forEach(([cx,cy,s])=>{for(let i=0;i<12;i++){const t=Math.PI/2*(s+i/11);P.push([cx+r*Math.cos(t),cy+r*Math.sin(t)])}const e=[[r-a,b],[-a,r-b],[a-r,-b],[a,b-r]][s],q=P[P.length-1];for(let i=1;i<n;i++)P.push([q[0]+(e[0]-q[0])*i/n,q[1]+(e[1]-q[1])*i/n])});return P};
 function slab(a,b,h,er,cr,q,A,mt,ms,rings){const L=[];for(let i=0;i<5;i++){const t=Math.PI/8*i;L.push([er*(1-Math.sin(t)),er*(1-Math.cos(t)),0,0])}for(let i=1;i<9;i++){const u=i/9;L.push([-.007*Math.sin(Math.PI*u),er+(h-2*er)*u,0,0])}for(let i=0;i<6;i++){const t=Math.PI/10*i;L.push([er*(1-Math.cos(t)),h-er+er*Math.sin(t),0,i>1?1:0])}for(let i=1;i<=rings;i++)L.push([er+(Math.min(a,b)-er-.001)*i/rings,h,1,1]);
  const v=[],uv=[],I=[[],[]];let n=0;L.forEach(([t,z,inn])=>{const P=rr(a-t,b-t,Math.max(cr-t,.002),q?64:10);n=P.length;P.forEach(([X,Y],i)=>{const d=inn&&q?q(X,Y)*A*Math.min(1,(t-er)/.05)**.7:0;v.push(X,z+d,-Y);inn||t>er*.3&&z>h/2?uv.push(X*22,Y*22):uv.push(i/n*110,z*22)})});
  for(let j=0;j<L.length-1;j++)for(let i=0;i<n;i++){const a0=j*n+i,b0=j*n+(i+1)%n;I[L[j+1][3]].push(a0,b0,b0+n,a0,b0+n,a0+n)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex([...I[0],...I[1]]);g.addGroup(0,I[0].length,0);g.addGroup(I[0].length,I[1].length,1);g.computeVertexNormals();const m=new T.Mesh(g,[ms,mt]);m.castShadow=m.receiveShadow=true;return m}
 const pipe=(a,b,y,m)=>{const c=new T.CatmullRomCurve3(rr(a,b,.07,5).map(([X,Y])=>new T.Vector3(X,y,-Y)),true),o=new T.Mesh(new T.TubeGeometry(c,320,.0085,8,true),m);o.castShadow=true;return o};
 let open=0,want=0,parts=[],yaw=-.62,pit=.42,ty=yaw,tp=pit,dist=4.15,td=dist,col=p.c[0],raf=0,dead=false;
 function build(sz){G.traverse(o=>o.geometry&&o.geometry.dispose());G.clear();parts=[];const a=SIZES[sz][3]*.0127,b=SIZES[sz][2]*.0127,H=p.inch*.0254,q=(x,y)=>QUILT[p.q](x,y,p.s||.2),mt=mat(p.c[2]),bs=mat(col),pm=mat(p.c[1],0),L=[...p.layers].reverse();
  const top=.055,inner=(H-top)/(L.length-1);let y=0;
  L.forEach((l,i)=>{const g=new T.Group();g.userData={y,i};g.position.y=y;
   if(l=='cover'){g.add(slab(a,b,top,.018,.07,q,.026,mt,bs,110));if(p.euro){const e=slab(a-.01,b-.01,.07,.026,.07,q,.026,mt,mt,110);e.position.y=top;g.add(e,pipe(a-.006,b-.006,top+.052,pm))}g.add(pipe(a+.002,b+.002,top-.018,pm))}
   else{const m=mat(LAYERS[l][2],.002);
    if(l=='springs'){const r=.047,nx=Math.floor(2*a/.096),ny=Math.floor(2*b/.098),geo=new T.LatheGeometry([[0,0],[.04,0],[r,.01],[r,inner*.9],[.036,inner*.98],[0,inner]].map(z=>new T.Vector2(...z)),16),im=new T.InstancedMesh(geo,m,nx*ny),d=new T.Matrix4();for(let i=0;i<nx*ny;i++){d.setPosition((i%nx-(nx-1)/2)*.096,0,(Math.floor(i/nx)-(ny-1)/2)*.098);im.setMatrixAt(i,d)}im.castShadow=im.receiveShadow=true;g.add(im)}
    else g.add(slab(a-.012,b-.012,inner,.01,.06,null,0,m,m,8));}
   parts.push(g);G.add(g);y+=l=='cover'?top:inner});
  // the side border that wraps the closed mattress
  const w=slab(a,b,H-top+.004,.018,.07,null,0,bs,bs,4);w.userData.wrap=1;G.add(w);const p1=pipe(a+.002,b+.002,.02,pm);p1.userData.wrap=1;G.add(p1);G.scale.setScalar(1/Math.max(b,.92)*.95);kick()}
 function draw(){raf=0;if(dead)return;if(!host.isConnected){dead=true;ro.disconnect();R.dispose();return}
  yaw+=(ty-yaw)*.14;pit+=(tp-pit)*.14;dist+=(td-dist)*.14;open+=(want-open)*.09;
  G.children.forEach(o=>{if(o.userData.wrap)o.visible=open<.03;else o.position.y=o.userData.y+o.userData.i*open*.2});
  const cy=.08+open*.3;C.position.set(Math.sin(yaw)*Math.cos(pit)*dist,cy+Math.sin(pit)*dist,Math.cos(yaw)*Math.cos(pit)*dist);C.lookAt(0,cy,0);R.render(S,C);
  if(Math.abs(ty-yaw)+Math.abs(tp-pit)+Math.abs(td-dist)+Math.abs(want-open)>.002)kick()}
 function kick(){if(!raf&&!dead)raf=requestAnimationFrame(draw)}
 const ro=new ResizeObserver(()=>{const w=host.clientWidth,h=host.clientHeight;if(!w)return;R.setPixelRatio(Math.min(devicePixelRatio,2));R.setSize(w,h,false);C.aspect=w/h;C.updateProjectionMatrix();kick()});
 host.append(cv);ro.observe(host);let dr=null;cv.onpointerdown=e=>{dr=[e.clientX,e.clientY];cv.setPointerCapture(e.pointerId)};cv.onpointermove=e=>{if(!dr)return;ty-=(e.clientX-dr[0])*.008;tp=Math.min(1.35,Math.max(.12,tp+(e.clientY-dr[1])*.006));dr=[e.clientX,e.clientY];kick()};cv.onpointerup=cv.onpointercancel=()=>dr=null;
 build(size);
 return{turn(d){ty+=d;kick()},zoom(d){td=Math.min(7,Math.max(2.6,td+d));kick()},open(v){want=v?1:0;td=v?5.1:4.15;kick()},size:build,color(c,s){col=c;build(s)}}}
