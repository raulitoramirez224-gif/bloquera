// Redstone: piezas, simulador y mecanismos. Las claves llevan su orientación y estado: "rep@e1" es un repetidor hacia el este, encendido.
{
const V={e:[1,0,0],w:[-1,0,0],s:[0,0,1],n:[0,0,-1],u:[0,1,0],d:[0,-1,0]},OP={e:'w',w:'e',n:'s',s:'n',u:'d',d:'u'},MC={e:'east',w:'west',n:'north',s:'south',u:'up',d:'down'},TXT={e:'hacia la derecha',w:'hacia la izquierda',n:'hacia el fondo',s:'hacia la fachada',u:'hacia arriba',d:'hacia abajo'};
// Cajas pensadas mirando al este, giradas a cada dirección: [ancho, alto, fondo, x, y, z]
const turn=([w,h,d,x,y,z],o)=>o=='e'?[w,h,d,x,y,z]:o=='w'?[w,h,d,-x,y,z]:o=='s'?[d,h,w,z,y,x]:o=='n'?[d,h,w,z,y,-x]:o=='u'?[h,w,d,y,x,z]:[h,w,d,y,-x,z];
const T=(k,kind,col)=>{BLOCKS['_'+k]=['',k,kind,col]},def=(k,n,id,parts,icon,dir)=>{BLOCKS[k]=[n,id,'icon',[icon,dir||''],'x',parts]};
T('base','cobble',['#77797e']);T('wood','planks',['#b8905a']);T('slime','noise',['#7dbb62']);T('rod','flat',['#9a7a4c']);T('d1','flat',['#ff2a12']);T('d0','flat',['#6a120b']);T('slab','flat',['#a3a5aa']);T('stick','flat',['#7a5a35']);T('on','flat',['#ff5a30']);T('off','flat',['#5c1a12']);T('eye','flat',['#3b3d42']);T('iron','flat',['#4b4d53']);T('chest','planks',['#a06a2c']);
Object.assign(BLOCKS,{rlamp:['Lámpara de redstone','redstone_lamp','cobble',['#6b4327']],'rlamp@on':['Lámpara de redstone encendida','redstone_lamp','cobble',['#ffcf7a']],
cane:['Caña de azúcar','sugar_cane','wheat',['#8fc25a'],'p'],src:['Cubo de agua','water','water',['#3b7be0']],flow:['Agua que corre sola','water','water',['#3b7be0']]});
for(let i=1;i<8;i++)BLOCKS['flow@'+i]=['Agua que corre sola',`water[level=${i}]`,'water',['#3b7be0']];
const base=(k,n,id,icon)=>{BLOCKS[k]=[n,id,'icon',[icon,''],'x',[]]};
base('stp','Pistón pegajoso','sticky_piston','piston');base('pis','Pistón','piston','piston0');base('rep','Repetidor','repeater','rep');base('lev','Palanca','lever','lever');base('obs','Observador','observer','obs');base('hop','Tolva','hopper','hop');base('dust','Polvo de redstone','redstone_wire','dust');base('chest','Cofre','chest','chest');
for(const o in V){const t=a=>a.map(([k,b])=>['_'+k,turn(b,o)]);
 def('stp@'+o,'Pistón pegajoso '+TXT[o],`sticky_piston[facing=${MC[o]}]`,t([['base',[.75,1,1,-.125,0,0]],['wood',[.2,1,1,.35,0,0]],['slime',[.05,.8,.8,.475,0,0]]]),'piston',o);
 def('stx@'+o,'Pistón extendido '+TXT[o],`sticky_piston[facing=${MC[o]}]`,t([['base',[.75,1,1,-.125,0,0]],['rod',[.25,.25,.25,.375,0,0]]]),'piston',o);
 def('hd@'+o,'Cabeza del pistón',`sticky_piston[facing=${MC[o]}]`,t([['rod',[.75,.25,.25,-.125,0,0]],['wood',[.2,1,1,.35,0,0]],['slime',[.05,.8,.8,.475,0,0]]]),'piston',o);
 def('pis@'+o,'Pistón '+TXT[o],`piston[facing=${MC[o]}]`,t([['base',[.75,1,1,-.125,0,0]],['wood',[.25,1,1,.375,0,0]]]),'piston0',o);
 def('pix@'+o,'Pistón extendido '+TXT[o],`piston[facing=${MC[o]}]`,t([['base',[.75,1,1,-.125,0,0]],['rod',[.25,.25,.25,.375,0,0]]]),'piston0',o);
 if(o!='u'&&o!='d'){for(const s of['','1'])def('rep@'+o+s,'Repetidor '+TXT[o],`repeater[facing=${MC[OP[o]]}]`,[['_slab',[1,.13,1,0,-.435,0]],...t([[s?'on':'off',[.14,.3,.14,.28,-.25,0]],[s?'on':'off',[.14,.3,.14,-.05,-.25,0]]])],'rep',o);
  for(const s of['','1'])def('lev@'+o+s,'Palanca '+TXT[o],`lever[face=wall,facing=${MC[o]}]`,t([['base',[.18,.5,.38,-.41,0,0]],['stick',[.4,.13,.13,-.15,s?-.15:.15,0]]]),'lever',o)}
 for(const s of['','1'])def('obs@'+o+s,'Observador que mira '+TXT[o],`observer[facing=${MC[o]}]`,t([['base',[.9,1,1,.05,0,0]],['eye',[.05,.6,.7,.48,0,0]],[s?'on':'off',[.1,.3,.3,-.45,0,0]]]),'obs',o);
 if(o!='u')def('hop@'+o,'Tolva '+TXT[o],`hopper[facing=${MC[o]}]`,[['_iron',[1,.4,1,0,.3,0]],['_iron',[.5,.35,.5,0,-.05,0]],...t([['iron',[.4,.25,.25,o=='d'?.3:.3,o=='d'?0:-.2,0]]])],'hop',o)}
for(const s of['','1'])def('lev@f'+s,'Palanca en el suelo','lever[face=floor,facing=north]',[['_base',[.4,.18,.5,0,-.41,0]],['_stick',[.13,.45,.13,0,-.12,s?-.14:.14]]],'lever');
def('rt','Antorcha de redstone','redstone_torch',[['_stick',[.13,.45,.13,0,-.27,0]],['_on',[.17,.17,.17,0,.03,0]]],'torch');def('rt@off','Antorcha de redstone apagada','redstone_torch',[['_stick',[.13,.45,.13,0,-.27,0]],['_off',[.17,.17,.17,0,.03,0]]],'torch');
for(const s of['','@1'])def('plate'+s,'Placa de presión de piedra','stone_pressure_plate',[['_slab',[.86,s?.04:.09,.86,0,-.46,0]]],'plate');
for(const s of['','@1'])def('sens'+s,'Sensor de luz solar invertido','daylight_detector[inverted=true]',[['_slab',[1,.3,1,0,-.35,0]],['_'+(s?'d1':'eye'),[.8,.06,.8,0,-.18,0]]],'sens');
BLOCKS['oven@s']=['Horno','furnace[facing=south]','cobble',['#6f7176']];
def('chest@s','Cofre','chest[facing=south]',[['_chest',[.88,.86,.88,0,-.07,0]],['_iron',[.14,.2,.06,0,.05,.46]]],'chest');
const ARM={e:[.38,.05,.18,.31,-.47,0]};
for(let m=0;m<16;m++)for(const s of[0,1]){const k='_d'+s,p=[[k,[.26,.06,.26,0,-.47,0]]];'nesw'.split('').forEach((o,i)=>{if(m>>i&1)p.push([k,turn(ARM.e,o)])});def('dust@'+m.toString(16)+s,s?'Polvo de redstone encendido':'Polvo de redstone','redstone_wire[east=side,north=side,south=side,west=side]',p,s?'dust1':'dust',m)}
// Lo que no se cuenta en la lista de materiales y lo que se cuenta como otra pieza
globalThis.ALIAS={stx:'stp',pix:'pis',hd:'',flow:''};

// ---- Simulador (reglas de Java: señal fuerte y débil, conexiones del polvo, cuasiconectividad de los pistones)
const K=(x,y,z)=>x+','+y+','+z,H=['n','e','s','w'],NON=/glass|leaf|water|wheat|flower|icon/;
const conducts=k=>{if(!k)return false;const b=BLOCKS[k];return(b[4]||'c')=='c'&&!NON.test(b[2])&&!/^(glow|farm)/.test(k)};
const sim=voxels=>{const M=new Map(voxels.map(v=>[K(v[0],v[1],v[2]),v[3]])),act=[],lv=new Map();
 const at=(p,o)=>K(p[0]+V[o][0],p[1]+V[o][1],p[2]+V[o][2]),mv=(p,o)=>[p[0]+V[o][0],p[1]+V[o][1],p[2]+V[o][2]],get=p=>M.get(K(...p));
 for(const v of voxels)if(/^(dust|rt|rep|stp|stx|pis|pix|rlamp|lev|plate|obs|sens)/.test(v[3]))act.push([v[0],v[1],v[2]]);const dust=act.filter(p=>/^dust/.test(get(p)));
 const sides=p=>{const c={};let n=0;for(const o of H){const q=mv(p,o),k=get(q)||'';let y=/^(dust|rt|lev|plate)/.test(k)||/^rep/.test(k)&&(k[4]==o||k[4]==OP[o])||/^obs/.test(k)&&k[4]==o;
   if(!y&&conducts(k)&&!conducts(M.get(at(p,'u'))))y=/^dust/.test(M.get(at(q,'u'))||'');if(!y&&!conducts(k))y=/^dust/.test(M.get(at(q,'d'))||'');if(!y&&k&&BLOCKS[k][2]=='glass'&&!conducts(M.get(at(p,'u'))))y=/^dust/.test(M.get(at(q,'u'))||'');if(y){c[o]=1;n++}}
  if(!n)return{n:1,e:1,s:1,w:1};if(n==1)for(const o of H)if(c[o]&&n==1){c[OP[o]]=1;n=2}return c};
 let shape=new Map();
 // Señal que la pieza en q manda en la dirección o. strong: la que atraviesa un bloque
 const emit=(q,o,strong,noDust)=>{const k=get(q);if(!k)return 0;
  if(k=='rt')return strong?(o=='u'?15:0):o=='d'?0:15;
  if(/^lev/.test(k)&&k.endsWith('1'))return strong?(o==(k[4]=='f'?'d':OP[k[4]])?15:0):15;
  if(k=='sens@1')return strong?0:15;if(k=='plate@1')return strong?(o=='d'?15:0):15;if(/^rep.*1$/.test(k))return k[4]==o?15:0;if(/^obs.*1$/.test(k))return OP[k[4]]==o?15:0;
  if(/^dust/.test(k)&&!noDust){const l=lv.get(K(...q))||0;return o=='d'?l:o!='u'&&shape.get(K(...q))[o]?l:0}return 0};
 const block=(q,nd)=>{let m=0;for(const o in V)m=Math.max(m,emit(mv(q,o),OP[o],true,nd));return m};
 const from=(q,o,nd)=>conducts(get(q))?block(q,nd):emit(q,o,false,nd);
 const recv=(p,nd,skip)=>{let m=0;for(const o in V)if(o!=skip)m=Math.max(m,from(mv(p,o),OP[o],nd));return m};
 const wires=()=>{shape=new Map(dust.map(p=>[K(...p),sides(p)]));lv.clear();for(const p of dust)lv.set(K(...p),recv(p,true));for(let i=0,ch=true;ch&&i<20;i++){ch=false;for(const p of dust){let m=lv.get(K(...p));for(const o of H){const q=mv(p,o),k=get(q);m=Math.max(m,(lv.get(K(...q))||0)-1);if(conducts(k)&&!conducts(M.get(at(p,'u'))))m=Math.max(m,(lv.get(at(q,'u'))||0)-1);else if(!conducts(k))m=Math.max(m,(lv.get(at(q,'d'))||0)-1)}if(m>lv.get(K(...p))){lv.set(K(...p),m);ch=true}}}};
 const fires=p=>{const f=get(p)[4];if(recv(p,false,f))return true;const a=mv(p,'u');for(const o in V)if(o!='d'&&from(mv(a,o),OP[o],false))return true;return false};
 const out=()=>[...M].map(([p,k])=>{const c=p.split(',').map(Number);if(/^dust/.test(k)){const s=shape.get(p);k='dust@'+H.reduce((m,o,i)=>m|(s[o]?1<<i:0),0).toString(16)+(lv.get(p)?1:0)}return[...c,k]}).sort((a,b)=>a[1]-b[1]||a[2]-b[2]||a[0]-b[0]);
 const step=()=>{wires();const todo=[];for(const p of act){const k=get(p);if(!k)continue;
   if(/^rt/.test(k)){const q=mv(p,'d'),n=from(q,'u',false)?'rt@off':'rt';if(n!=k)todo.push(()=>M.set(K(...p),n))}
   else if(/^rep/.test(k)){const o=k[4],n='rep@'+o+(from(mv(p,OP[o]),o,false)?'1':'');if(n!=k)todo.push(()=>M.set(K(...p),n))}
   else if(/^rlamp/.test(k)){const n=recv(p,false)?'rlamp@on':'rlamp';if(n!=k)todo.push(()=>M.set(K(...p),n))}
   else if(/^(stp|pis)/.test(k)&&fires(p))todo.push(()=>{const o=k[4],a=mv(p,o),b=mv(a,o),w=get(a);if(w&&!/^(cane|dust|rt|rep|plate)/.test(w)){if(get(b))return;M.set(K(...b),w)}else if(w=='cane')for(let q=mv(a,'u');get(q)=='cane';q=mv(q,'u'))M.delete(K(...q));M.set(K(...p),(k[0]=='s'?'stx@':'pix@')+o);M.set(K(...a),'hd@'+o)});
   else if(/^(stx|pix)/.test(k)&&!fires(p))todo.push(()=>{const o=k[4],a=mv(p,o),b=mv(a,o),w=get(b);M.set(K(...p),(k[0]=='s'?'stp@':'pis@')+o);M.delete(K(...a));if(k[0]=='s'&&w&&!/^(st[px]@|pi[sx]@|hd@|obs|cane|water|flow|src)/.test(w)){M.set(K(...a),w);M.delete(K(...b))}})}
  todo.forEach(f=>f());wires();return todo.length};
 return{get,M,lv,out:()=>{wires();return out()},input(on,cells){for(const p of cells||act){const k=get(p)||'',y=/^plate/.test(k)?'plate'+(on?'@1':''):/^sens/.test(k)?'sens'+(on?'@1':''):/^lev/.test(k)?k.slice(0,5)+(on?'1':''):cells&&/^obs/.test(k)?k.slice(0,5)+(on?'1':''):0;if(y)M.set(K(...p),y)}},run(max=30){const f=[];for(let i=0;i<max;i++){if(!step())return f;f.push(out())}return null}}};
globalThis.RS={sim};

// ---- Mecanismos. x,y,z es la primera casilla del hueco de paso
globalThis.MECH=g=>Object.assign(g,{
 // Hueco de 2 × 2. Dos pistones por lado, cerrados por una antorcha hasta que llega señal por el suelo
 door2(x,y,z,b,fl,wall,ins){const S=(a,c,d,k)=>g.s(x+a,y+c,z+d,k);for(let a=-3;a<=4;a++){S(a,-3,0,wall);S(a,-1,0,fl)}for(let a=-2;a<=3;a++)S(a,-2,0,'dust');for(const c of[0,1]){S(0,c,0);S(1,c,0)}
  for(const[p,o,k,q]of[[-2,'e',-1,-3],[3,'w',2,4]]){for(const c of[0,1]){S(p,c,0,'stp@'+o);S(k,c,0,b)}S(q,-2,0,wall);S(q,-1,0,'rt');S(q,0,0,wall);S(q,1,0,'dust')}
  for(const[a,d,k,path]of ins){S(a,0,d,k);S(a,-1,d,fl);for(const[i,j]of[[a,d],...(path||[])]){S(i,-3,j,wall);S(i,-2,j,'dust');S(i,-1,j,fl)}}},
 // Portón de w de ancho y 2 de alto: medio sale del suelo y medio baja del techo
 gate(x,y,z,w,b,fl,wall){const S=(a,c,d,k)=>g.s(x+a,y+c,z+d,k);
  for(let a=0;a<w;a++){for(const c of[0,1])for(const d of[0,1,2])S(a,c,d);S(a,-1,0,b);S(a,-2,0,'stp@u');S(a,-3,0,wall);S(a,2,0,b);S(a,3,0,'stp@d')}
  for(let a=0;a<w;a++)for(const c of[-2,3]){S(a,c,1,'rep@n');S(a,c,2,'dust');for(const d of[1,2]){S(a,c-1,d,wall);S(a,c+1,d,c<0?fl:wall)}}
  S(-1,-3,2,wall);S(-1,-2,2,'dust');S(-1,-1,2,fl);S(-2,-2,2,wall);S(-2,-1,2,'rt');S(-2,0,2,wall);S(-2,1,2,'rt');S(-2,2,2,wall);S(-2,3,2,'dust');S(-1,2,2,wall);S(-1,3,2,'dust');S(w,3,2,'rlamp');
  for(let a=w;a<=w+1;a++){S(a,-3,2,wall);S(a,-2,2,'dust');S(a,-1,2,fl)}for(let d=-2;d<2;d++){S(w+1,-3,d,wall);S(w+1,-2,d,'dust');S(w+1,-1,d,fl)}S(w+1,0,2,'lev@f');S(w+1,0,-2,'lev@f')},
 // Puente de 2 de ancho y l de largo (hasta 15): el tablero sale de los lados
 bridge(x,y,z,l,b,fl,wall){const S=(a,c,d,k)=>g.s(x+a,y+c,z+d,k);for(let d=0;d<l;d++){for(const[p,o,k,q]of[[-2,'e',-1,-3],[3,'w',2,4]]){S(p,0,d,'stp@'+o);S(k,0,d,b);S(q,0,d,wall);S(q,1,d,'dust')}S(0,0,d);S(1,0,d)}
  for(const q of[-3,4]){S(q,0,-1,wall);S(q,1,-1,'rep@s');S(q,0,-2,wall);S(q,1,-2,'dust');S(q,-1,-3,wall);S(q,0,-3,'dust');S(q,1,-3);S(q,-2,-4,wall);S(q,-1,-4,'dust');S(q,0,-4);S(q,1,-4)}
  for(let a=-2;a<=3;a++){S(a,-2,-4,wall);S(a,-1,-4,'dust');S(a,0,-4,fl)}S(-1,1,-4,'lev@f')}});
}
