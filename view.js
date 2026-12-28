// Visor 3D con shaders. Necesita THREE, BLOCKS y BUILDS; TEX son las texturas de app.js.
const makeView=(cv,TEX)=>{const T=window.THREE;if(!T)return null;try{
const ren=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true,preserveDrawingBuffer:true}),cam=new T.PerspectiveCamera(32,1,1,600),scene=new T.Scene();
ren.outputEncoding=T.sRGBEncoding;ren.toneMapping=T.ACESFilmicToneMapping;ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;ren.shadowMap.autoUpdate=false;
const hemi=new T.HemisphereLight(),sun=new T.DirectionalLight();scene.add(hemi,sun,sun.target);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0006;sun.shadow.normalBias=.05;
// Horas: dirección y color del sol, cielo y rebote, exposición, fuerza de los faroles, color que reflejan agua y cristal
const HOURS={dia:{d:[-.8,1.05,.62],s:0xffedc8,si:2.35,h:0xb4d6ff,g:0x86725c,hi:.72,e:.86,w:.35,r:0x7cc0f5},tarde:{d:[-1.15,.5,.62],s:0xff9148,si:3.2,h:0xa58fe0,g:0x6d4a4a,hi:.72,e:.95,w:.9,r:0xff9d70},noche:{d:[-.7,1,.7],s:0x8fb0ff,si:.7,h:0x6584d6,g:0x28324d,hi:.62,e:1.15,w:1.5,r:0x3a5cab}};
const U={uGlow:{value:0},uT:{value:0},uWarm:{value:0},uSky:{value:new T.Color()},uFx:{value:1}};let hour='dia',fx=true;
// ---- Materiales: cada vértice trae la luz de cielo y la de faroles (aL)
const patch=(m,kind)=>{m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);
 const wave={leaf:'transformed.xz+=uFx*.035*vec2(sin(uT*1.3+position.x*.9+position.y*1.7),cos(uT*1.1+position.z*.8+position.y));',plant:'transformed.xz+=uFx*uv.y*.09*vec2(sin(uT*1.9+position.x*.8+position.z*.5),cos(uT*1.5+position.z));',water:'transformed.y+=uFx*step(.1,fract(position.y))*.035*sin(uT*1.2+position.x*.7+position.z*.9);'}[kind]||'';
 s.vertexShader='attribute vec2 aL;varying vec2 vL;varying vec3 vW;varying float vUp;uniform float uT,uFx;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvL=aL;vW=position;vUp=normal.y;'+wave);
 let f='varying vec2 vL;varying vec3 vW;varying float vUp;uniform float uT,uFx,uWarm,uGlow;uniform vec3 uSky;\n'+s.fragmentShader;
 f=f.replace('#include <aomap_fragment>','reflectedLight.indirectDiffuse*=mix(.28,1.,vL.x*vL.x);reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(1.,.5,.17)*uWarm*pow(vL.y,2.2);');
 if(kind=='water')f=f.replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
 if(vUp>.5){vec2 p=floor(vW.xz*16.)/16.;float a=cos(p.x*2.1+p.y*.9+uT*1.3)+.6*cos(p.x*4.7-p.y*3.1-uT*1.9),b=cos(p.y*2.4-p.x*.7+uT*1.1)+.6*cos(p.y*5.3+p.x*2.9+uT*1.6);normal=normalize(normal+(viewMatrix*vec4(a,0.,b,0.)).xyz*.13*uFx);}`)
  .replace('#include <tonemapping_fragment>','float fr=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.5);gl_FragColor.rgb=mix(gl_FragColor.rgb,uSky,fr*.6*uFx);gl_FragColor.a=mix(gl_FragColor.a,1.,fr);\n#include <tonemapping_fragment>');
 if(kind=='pane')f=f.replace('#include <tonemapping_fragment>','float fr=pow(1.-abs(dot(normalize(vNormal),normalize(vViewPosition))),2.);float gl=clamp(vL.y*1.35,0.,1.)*uGlow;gl_FragColor.rgb=mix(gl_FragColor.rgb,uSky,.35+.5*fr)+vec3(1.,.5,.16)*gl*1.3;gl_FragColor.a=clamp(.1+.45*fr+gl*.7,0.,.92);\n#include <tonemapping_fragment>');
 s.fragmentShader=f};m.customProgramCacheKey=()=>'b'+kind;return m};
const mats={},depth={},map=c=>{const t=new T.CanvasTexture(c);t.magFilter=t.minFilter=T.NearestFilter;t.generateMipmaps=false;t.encoding=T.sRGBEncoding;return t};
const info=k=>{const b=BLOCKS[k],kind=b[2],sh=b[4]||'c',cut=/glass|leaf|wheat|flower/.test(kind);return{kind,sh,cut,lamp:/^(glow|lamp|rlamp@on|_on|_d1)/.test(k),lum:/^(glow|lamp|rlamp@on)/.test(k)?15:k=='rt'?7:0,solid:sh=='c'&&!cut&&kind!='water',stop:(sh=='c'&&kind!='glass'&&kind!='water')||sh[0]=='e'||sh=='s'}},INFO={};
for(const k in BLOCKS){const q=INFO[k]=info(k),mk=(c,id)=>{if(q.sh=='x')return;const m=map(c),o={map:m,vertexColors:true,alphaTest:q.cut?.5:0,side:q.cut?T.DoubleSide:T.FrontSide};
 if(q.lamp)mats[id]=new T.MeshBasicMaterial({map:m,color:new T.Color(2.2,1.9,1.5)});
 else if(q.kind=='water')mats[id]=patch(new T.MeshPhongMaterial({map:m,vertexColors:true,transparent:true,opacity:.86,shininess:160,specular:0xffffff}),'water');
 else mats[id]=patch(new T.MeshLambertMaterial(o),q.kind=='leaf'?'leaf':q.sh=='p'?'plant':'');
 if(q.cut)depth[id]=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,map:m,alphaTest:.5,side:T.DoubleSide})};
 mk(TEX[k].side,k);if(q.kind=='grass')mk(TEX[k].top,k+'^')}
mats['#pane']=patch(new T.MeshPhongMaterial({color:0xcfeaff,vertexColors:true,transparent:true,depthWrite:false,shininess:220,specular:0xffffff}),'pane');
const halo=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,200,120,.9)');g.addColorStop(.3,'rgba(255,150,60,.32)');g.addColorStop(1,'rgba(255,120,30,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return new T.PointsMaterial({map:new T.CanvasTexture(c),size:13,transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:0,toneMapped:false})})();
// El halo se dibuja un bloque por delante del farol para que este no lo tape
halo.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\ngl_Position=projectionMatrix*(mvPosition+vec4(0.,0.,1.,0.));')};
// ---- Formas que no son cubos enteros
const box=(w,h,d,x,y,z)=>new T.BoxGeometry(w,h,d).translate(x,y,z).toNonIndexed(),join=(...a)=>({p:a.flatMap(g=>[...g.attributes.position.array]),n:a.flatMap(g=>[...g.attributes.normal.array]),u:a.flatMap(g=>[...g.attributes.uv.array])}),low=()=>box(1,.5,1,0,-.25,0);
const SH={en:join(low(),box(1,.5,.5,0,.25,-.25)),es:join(low(),box(1,.5,.5,0,.25,.25)),ee:join(low(),box(.5,.5,1,.25,.25,0)),ew:join(low(),box(.5,.5,1,-.25,.25,0)),ts:join(box(1,1,.19,0,0,.4)),tn:join(box(1,1,.19,0,0,-.4)),tw:join(box(.19,1,1,-.4,0,0)),b:join(box(1,.56,1,0,-.22,0)),k:join(box(1,.08,1,0,-.46,0)),s:join(low()),f:join(box(.3,1,.3,0,0,0)),l:join(box(.4,.5,.4,0,-.2,0)),p:{p:[],n:[],u:[]}};
for(const[a,b,c,d]of[[-.45,-.45,.45,.45],[-.45,.45,.45,-.45]]){const q=[[a,-.5,b,0,0],[c,-.5,d,1,0],[c,.5,d,1,1],[a,.5,b,0,1]];for(const i of[0,1,2,0,2,3]){SH.p.p.push(...q[i].slice(0,3));SH.p.u.push(q[i][3],q[i][4]);SH.p.n.push(0,1,0)}}
const FACES=[[[1,0,0],[0,0,-1],[0,1,0]],[[-1,0,0],[0,0,1],[0,1,0]],[[0,1,0],[1,0,0],[0,0,-1]],[[0,-1,0],[1,0,0],[0,0,1]],[[0,0,1],[1,0,0],[0,1,0]],[[0,0,-1],[-1,0,0],[0,1,0]]],CO=[[-1,-1],[1,-1],[1,1],[-1,1]],AO=[.3,.5,.74,1];
const PARTS={};for(const k in BLOCKS)if(BLOCKS[k][4]=='x'){const o={};for(const[m,b]of BLOCKS[k][5])(o[m]||=[]).push(box(...b));PARTS[k]=Object.entries(o).map(([m,g])=>[m,join(...g)])}
let foc=null,group=null,yaw=.62,pitch=.5,zoom=1,cur=null,last=[];
const fill=(b,lay,solo)=>{last=[b,lay,solo];if(group){scene.remove(group);group.children.forEach(m=>m.geometry.dispose())}group=new T.Group();cur=b;
 const v=b.v.filter(p=>solo?p[1]==lay-1:p[1]<lay),ox=b.X[0]-1,oz=b.Z[0]-1,W=b.X[1]-b.X[0]+3,D=b.Z[1]-b.Z[0]+3,H=b.h+3,N=W*D*H,at=(x,y,z)=>(y+1)*W*D+(z-oz)*W+x-ox;
 const g=new Array(N),sky=new Uint8Array(N),lit=new Uint8Array(N),stop=new Uint8Array(N),STEP=[1,-1,W,-W,W*D,-W*D];for(const p of v){const i=at(p[0],p[1],p[2]);g[i]=p[3];stop[i]=INFO[p[3]].stop?1:0}
 // Luz: baja recta desde el cielo y se reparte perdiendo un nivel por bloque, como en el juego
 const spread=(A,q)=>{for(let h=0;h<q.length;h++){const i=q[h],l=A[i]-1;if(l<1)continue;const x=i%W;for(let s=0;s<6;s++){if(s==0&&x==W-1||s==1&&x==0)continue;const z=(i/W|0)%D;if(s==2&&z==D-1||s==3&&z==0)continue;const j=i+STEP[s];if(j>=0&&j<N&&!stop[j]&&A[j]<l){A[j]=l;q.push(j)}}}};
 const qs=[],ql=[],lamps=[];for(let c=0;c<W*D;c++)for(let y=H-1;y>=0;y--){const i=y*W*D+c;if(stop[i])break;sky[i]=15;qs.push(i)}
 for(const p of v)if(INFO[p[3]].lum){const i=at(p[0],p[1],p[2]),l=INFO[p[3]].lum;lit[i]=l;ql.push(i);if(l>7)lamps.push(p[0],p[1],p[2])}
 for(const i of ql.slice())if(stop[i])for(const s of STEP){const j=i+s;if(j>=0&&j<N&&!stop[j]&&lit[j]<14){lit[j]=14;ql.push(j)}}
 spread(sky,qs);spread(lit,ql);
 const B={},bat=k=>B[k]||={p:[],n:[],u:[],c:[],l:[],i:[]};
 for(const[x,y,z,k]of v){const q=INFO[k],i0=at(x,y,z),dim=lay==b.h||y==lay-1?1:.4;
  if(q.sh!='c'){let a=sky[i0],e=lit[i0];if(stop[i0])for(const d of STEP){const j=i0+d;if(j<0||j>=N)continue;a=Math.max(a,sky[j]);e=Math.max(e,lit[j])}for(const[pk,s]of PARTS[k]||[[k,SH[q.sh]]]){const o=bat(pk),m=o.p.length/3;for(let t=0;t<s.p.length;t+=3){o.p.push(s.p[t]+x,s.p[t+1]+y,s.p[t+2]+z);o.i.push(m+t/3);const h=fx&&q.sh[0]=='e'&&s.p[t+1]<=0&&s.n[t+1]<.5?dim*.72:dim;o.c.push(h,h,h);o.l.push(a/15,e/15)}for(const t of s.n)o.n.push(t);for(const t of s.u)o.u.push(t)}continue}
  let inL=0;if(k=='glass')for(const d of STEP){const j=i0+d;if(j>=0&&j<N)inL=Math.max(inL,lit[j]/15)}
  const wtop=q.kind=='water'&&!(g[i0+W*D]&&INFO[g[i0+W*D]].kind=='water');
  FACES.forEach(([n,u,w],fi)=>{const nx=x+n[0],ny=y+n[1],nz=z+n[2],ni=at(nx,ny,nz),nb=g[ni];if(nb&&(INFO[nb].solid&&!(wtop&&fi==2)||nb==k&&q.kind!='leaf'))return;
   const outs=[bat(q.kind=='grass'&&fi==2?k+'^':k)];if(k=='glass')outs.push(bat('#pane'));const V=CO.map(([a,c])=>{const s=at(nx+u[0]*a,ny+u[1]*a,nz+u[2]*a),t=at(nx+w[0]*c,ny+w[1]*c,nz+w[2]*c),r=at(nx+u[0]*a+w[0]*c,ny+u[1]*a+w[1]*c,nz+u[2]*a+w[2]*c),in3=i=>i>=0&&i<N&&stop[i]&&INFO[g[i]].sh=='c'?1:0,s1=in3(s),s2=in3(t),ao=s1&&s2?0:3-s1-s2-in3(r);let S=0,L=0,c0=0;for(const j of[ni,s,t,r])if(j>=0&&j<N&&!stop[j]){S+=sky[j];L+=lit[j];c0++}if(ni<0||ni>=N){S=8;c0=1}return[ao,c0?S/c0/15:0,c0?L/c0/15:0]});
   for(const o of outs){const pane=outs[1]==o,m=o.p.length/3;CO.forEach(([a,c],j)=>{const Y=y+.5*(n[1]+u[1]*a+w[1]*c);o.p.push(x+.5*(n[0]+u[0]*a+w[0]*c),wtop&&Y>y?Y-.12:Y,z+.5*(n[2]+u[2]*a+w[2]*c));o.n.push(...n);o.u.push((a+1)/2,(c+1)/2);const h=dim*(fx?AO[V[j][0]]:1);o.c.push(h,h,h);o.l.push(V[j][1],pane?inL:V[j][2])});
    o.i.push(...(V[0][0]+V[2][0]>=V[1][0]+V[3][0]?[0,1,2,0,2,3]:[1,2,3,1,3,0]).map(t=>t+m))}})}
 for(const k in B){const o=B[k],e=new T.BufferGeometry();for(const[a,d,s]of[['position',o.p,3],['normal',o.n,3],['uv',o.u,2],['color',o.c,3],['aL',o.l,2]])e.setAttribute(a,new T.Float32BufferAttribute(d,s));e.setIndex(o.i);const m=new T.Mesh(e,mats[k]);m.frustumCulled=false;const t=k=='#pane'||k=='water',lamp=INFO[k]?.lamp;m.castShadow=!t&&!lamp&&k!='glass';m.receiveShadow=!lamp;m.renderOrder=k=='water'?1:k=='#pane'?2:0;if(depth[k])m.customDepthMaterial=depth[k];group.add(m)}
 if(lamps.length){const e=new T.BufferGeometry();e.setAttribute('position',new T.Float32BufferAttribute(lamps,3));const m=new T.Points(e,halo);m.frustumCulled=false;m.renderOrder=3;group.add(m)}
 scene.add(group);light()};
const mid=b=>[b.X,b.Y,b.Z].map(r=>(r[0]+r[1])/2),rad=b=>Math.hypot(b.X[1]-b.X[0]+1,b.h,b.Z[1]-b.Z[0]+1)/2;
const light=()=>{const o=HOURS[hour],c=mid(cur),R=rad(cur)+1,d=new T.Vector3(...o.d).normalize(),k=fx?1:.6;
 sun.color.setHex(o.s).convertSRGBToLinear();sun.intensity=o.si*k;hemi.color.setHex(o.h).convertSRGBToLinear();hemi.groundColor.setHex(o.g).convertSRGBToLinear();hemi.intensity=o.hi*(fx?1:1.7);ren.toneMappingExposure=o.e;
 U.uWarm.value=o.w;U.uGlow.value=fx?{dia:0,tarde:.55,noche:1}[hour]:0;U.uSky.value.setHex(o.r).convertSRGBToLinear();U.uFx.value=fx?1:0;halo.opacity=fx?{dia:0,tarde:.35,noche:.8}[hour]:0;
 sun.target.position.set(...c);sun.position.set(...c).addScaledVector(d,R*2);const s=sun.shadow.camera;s.left=s.bottom=-R;s.right=s.top=R;s.near=.5;s.far=R*4;s.updateProjectionMatrix();sun.castShadow=fx;ren.shadowMap.needsUpdate=true};
// ---- Medidas: numera los bloques a lo ancho, al fondo y a lo alto, por el lado que mira a la cámara
let dims=true,ink='#10243b',edge='#fff',mini=false,drawn='';const dc=document.getElementById('dim'),dx2=dc.getContext('2d');
const rule=()=>{const w=cv.clientWidth,h=cv.clientHeight,r=Math.min(devicePixelRatio||1,2),[b,lay,solo]=last,key=[dims,ink,yaw,pitch,zoom,foc,b.id,lay,solo,b.cut,w,h].join();if(key==drawn)return;drawn=key;
 if(dc.width!=w*r|0||dc.height!=h*r|0){dc.width=w*r;dc.height=h*r}const x=dx2;x.setTransform(r,0,0,r,0,0);x.clearRect(0,0,w,h);if(!dims)return;
 const V=new T.Vector3(),P=(a,c,d)=>{V.set(a,c,d).project(cam);return[(V.x+1)/2*w,(1-V.y)/2*h]},X0=b.X[0],X1=b.X[1],Z0=b.Z[0],Z1=Math.min(b.Z[1],b.cut?b.cut[1]:1e9),y0=(solo?lay-1:0)-.5,H=Math.min(b.h,b.cut?b.cut[0]+1:1e9);
 const zf=Math.cos(yaw)>=0,xf=Math.sin(yaw)>=0,zn=zf?Z1+.5:Z0-.5,xn=xf?X1+.5:X0-.5,zs=zf?Z0-.5:Z1+.5,xs=xf?X0-.5:X1+.5;x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';
 const text=(t,p,big,col)=>{x.font=`${big?700:500} ${big?13:11.5}px Rubik,sans-serif`;x.lineWidth=3.5;x.strokeStyle=edge;x.strokeText(t,...p);x.fillStyle=col||ink;x.fillText(t,...p)};
 // at(i): borde entre bloques; out: hacia dónde queda el número
 const axis=(n,at,out,name,mark)=>{const a=at(0),z=at(n);let o=out;if(!o){const m=at(n/2),q=at(n/2,1),l=Math.hypot(q[0]-m[0],q[1]-m[1])||1;o=[(q[0]-m[0])/l,(q[1]-m[1])/l]}
  const gap=Math.min(...[[0,1],[n-1,n]].map(([i,j])=>{const p=at(i),q=at(j);return Math.hypot(p[0]-q[0],p[1]-q[1])})),need=out?12:n>9?14:11,st=[1,2,5,10,20].find(s=>gap*s>=need)||50;
  x.beginPath();x.moveTo(...a);x.lineTo(...z);for(let i=0;i<=n;i++)if(gap>4||i%5==0||i==n){const p=at(i);x.moveTo(...p);x.lineTo(p[0]+o[0]*5,p[1]+o[1]*5)}x.lineWidth=3.5;x.strokeStyle=edge;x.stroke();x.lineWidth=1.3;x.strokeStyle=ink;x.stroke();
  for(let i=1;i<=n;i++){const end=i==1||i==n||i==mark;if(!end&&(i%st||n-i<st*.7||i-1<st*.7||mark&&Math.abs(i-mark)<st*.7))continue;if(mark&&i!=mark&&Math.abs(i-mark)*gap<need)continue;const p=at(i-.5);text(i,[p[0]+o[0]*15,p[1]+o[1]*15],i==mark,i==mark&&(edge[1]=='f'?'#d8370f':'#ff9a6b'))}
  const m=out?at(n):at(n/2),s=`${name} ${n}`;x.font='700 13px Rubik,sans-serif';const hw=x.measureText(s).width/2,d=27+hw*Math.abs(o[0])+8*Math.abs(o[1]);text(s,out?[Math.max(hw+3,m[0]-4),m[1]-16]:[Math.max(hw+3,Math.min(w-hw-3,m[0]+o[0]*d)),Math.min(h-9,m[1]+o[1]*d)],1)};
 axis(X1-X0+1,(i,q=0)=>P(X0-.5+i,y0,zn+(zf?q:-q)),null,'Ancho');if(Z1==b.Z[1])axis(Z1-Z0+1,(i,q=0)=>P(xn+(xf?q:-q),y0,Z0-.5+i),null,'Fondo');
 if(!solo){const k=P(xs,0,zn)[0]<P(xn,0,zs)[0]?[xs,zn]:[xn,zs];axis(H,i=>P(k[0],i-.5,k[1]),[-1,0],'Alto',lay<b.h?lay:0)}};
const draw=(a=yaw,e=pitch,z=zoom)=>{if(!cur)return;const c=foc||mid(cur),R=rad(cur),f=cam.fov*Math.PI/360,d=R/Math.sin(Math.min(f,Math.atan(Math.tan(f)*cam.aspect)))*(dims&&!foc&&!mini?cv.clientWidth<480?1.25:1.1:1.01)/z;
 cam.position.set(c[0]+d*Math.sin(a)*Math.cos(e),c[1]+d*Math.sin(e),c[2]+d*Math.cos(a)*Math.cos(e));cam.lookAt(...c);ren.render(scene,cam);if(!mini)rule()};
const size=(w,h,r)=>{ren.setPixelRatio(r);ren.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()};
const fit=()=>{const e=cv.parentNode;size(e.clientWidth,e.clientHeight,Math.min(devicePixelRatio||1,2));draw()};
// Miniatura: dibuja de día en el mismo lienzo y devuelve el visor a como estaba, todo antes de que se pinte
const thumb=b=>{mini=true;const k=last,h=hour,f=fx,p=foc;foc=null;hour='dia';fx=true;size(520,390,1);fill(b,b.h);draw(.62,.45,1);const u=cv.toDataURL('image/png');hour=h;fx=f;foc=p;if(k.length)fill(...k);mini=false;fit();return u};
// ---- Movimiento de agua y hojas: solo con el visor a la vista
let seen=true,prev=0;const calm=matchMedia('(prefers-reduced-motion:reduce)');new IntersectionObserver(e=>{seen=e[e.length-1].isIntersecting}).observe(cv);
const tick=t=>{requestAnimationFrame(tick);if(!fx||!seen||document.hidden||calm.matches||t-prev<32)return;U.uT.value+=Math.min(.1,(t-prev)/1000);prev=t;draw()};requestAnimationFrame(tick);
return{fill,draw,fit,thumb,dims(v,i,e){dims=v;ink=i;edge=e;draw()},turn(dx,dy){yaw+=dx;pitch=Math.max(.05,Math.min(1.5,pitch+dy));draw()},look(c){if(c){foc=c[0];zoom=c[1];yaw=c[2];pitch=c[3]}else if(foc){foc=null;zoom=1;yaw=.62;pitch=.5}},zoom(f){if(foc&&zoom*f<1.25)foc=null;zoom=Math.max(.6,Math.min(4,zoom*f));draw()},hour(h){hour=HOURS[h]?h:'dia';if(cur){light();draw()}},fx(v){fx=v;if(cur){fill(...last);draw()}}}}catch(e){console.warn(e);return null}};
