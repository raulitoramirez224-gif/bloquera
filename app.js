{
const $=i=>document.getElementById(i),KEY='bloquera1',nf=n=>n.toLocaleString('es');
let S={id:'victoriana',layers:{},done:{},favs:[]};
try{Object.assign(S,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch{}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
// ---- Texturas 16 × 16
const shade=(h,f)=>'rgb('+[1,3,5].map(i=>Math.max(0,Math.min(255,parseInt(h.substr(i,2),16)*f|0)))+')';
const TEX={};
const ICON={
piston:p=>{p('#77797e',1,1,10,14);p('#b8905a',11,1,2,14);p('#7dbb62',13,2,2,12)},piston0:p=>{p('#77797e',1,1,10,14);p('#b8905a',11,1,4,14)},
rep:p=>{p('#a3a5aa',1,1,14,14);p('#7a1810',3,7,10,2);p('#ff5a30',4,6,3,4);p('#ff5a30',10,6,3,4)},lever:p=>{p('#77797e',4,10,8,5);p('#7a5a35',7,2,2,8)},
obs:p=>{p('#77797e',1,1,14,14);p('#3b3d42',11,3,3,10);p('#ff5a30',2,6,2,4)},hop:p=>{p('#4b4d53',1,1,14,14);p('#26272b',4,4,8,8);p('#8a8d95',12,6,3,4)},
torch:p=>{p('#7a5a35',7,6,2,9);p('#ff5a30',6,3,4,4)},plate:p=>{p('#a3a5aa',2,2,12,12);p('#8b8d92',3,3,10,10)},chest:p=>{p('#a06a2c',1,1,14,14);p('#5f3d17',1,6,14,1);p('#d9dbdc',7,5,2,4)},sens:p=>{p('#a3a5aa',0,0,16,16);p('#3b3d42',2,2,12,12);p('#7f8bb0',4,4,3,3);p('#7f8bb0',9,9,3,3)},
dust:(p,m,c='#a3160c')=>{p(c,6,6,4,4);if(m===''){p(c,3,4,2,2);p(c,11,5,2,2);p(c,4,10,2,2);p(c,10,11,2,2)}else{if(m&1)p(c,7,0,2,7);if(m&2)p(c,9,7,7,2);if(m&4)p(c,7,9,2,7);if(m&8)p(c,0,7,7,2)}},dust1:(p,m)=>ICON.dust(p,m,'#ff2a12')};
const tex=(kind,[a,b],top)=>{const c=document.createElement('canvas');c.width=c.height=16;const x=c.getContext('2d');if(kind=='icon'){const t={s:1,w:2,n:3,u:3,d:1}[b]||0;x.translate(8,8);x.rotate(t*Math.PI/2);x.translate(-8,-8);ICON[a]((col,...q)=>{x.fillStyle=col;x.fillRect(...q)},b);return c}let s=a.charCodeAt(2)*77+a.charCodeAt(4)*13+7;const r=()=>(s=s*16807%2147483647)/2147483647,px=(i,j,col)=>{x.fillStyle=col;x.fillRect(i,j,1,1)};
for(let j=0;j<16;j++)for(let i=0;i<16;i++){const n=.93+r()*.14;let f=n,col=a;
if(kind=='flat')f=.98+r()*.04;
if(kind=='noise')f=.88+r()*.22;
if(kind=='water')f=(j+(i>>2))%5==0?1.25:.96+r()*.06;
if(kind=='planks')f=j%4==3||(i==(j>>2)%2*8+3)?.72:n;
if(kind=='log')f=i%4==0?.7:i%4==2?1.12:n;
if(kind=='cobble')f=(i+(j>>2)*3)%6==0||j%4==0?.7:n+(((i+(j>>2)*3)/6|0)%2)*.12;
if(kind=='brick'&&(j%4==3||(i+(j>>2)%2*4)%8==7)){col=b||a;f=b?1:.75}
if(kind=='leaf'){f=.7+r()*.55;if(r()<.1)continue}
if(kind=='grass'){f=.86+r()*.26;if(!top&&j>3+r()*2)col=b}
if(kind=='glass'){const e=!i||!j||i==15||j==15;if(!e&&!((i+j==11||i+j==12)&&i>2&&j>2))continue;f=e?.86:1.1}
if(kind=='wheat'){if(i%4==3||j<2+(i*7%5))continue;f=j<8?1.1:.85}
if(kind=='flower'){const h=Math.hypot(i-7.5,j-5)<3.2;if(!h&&!(j>7&&(i==7||i==8)))continue;if(!h)col='#3f7f2c'}
px(i,j,shade(col,f))}return c};
for(const k in BLOCKS){const[, ,kind,col]=BLOCKS[k];TEX[k]={side:tex(kind,col),top:tex(kind,col,1)};TEX[k].url=TEX[k].side.toDataURL()}
$('logo').src=TEX.grass.url;$('sg').style.backgroundImage=`url(${TEX.grass.url})`;$('sd').style.backgroundImage=`url(${TEX.cobble.url})`;$('sb').style.backgroundImage=`url(${tex('cobble',['#3a3c41']).toDataURL()})`;
// ---- 3D
const G=makeView($('gl'),TEX);if(!G){$('no3d').hidden=false;document.querySelector('.cam').hidden=document.querySelector('.fx').hidden=true}
const PIC={};
// ---- Guía
let B=BUILDS.find(b=>b.id==location.hash.slice(1))||BUILDS.find(b=>b.id==S.id)||BUILDS[0],lay=1,solo=false,mLay=false,timer=0,sim=null,live=null,on=[],busy=0,cut=null,force='';
const tally=v=>{const c={};v.forEach(p=>{let[k,w]=p[3].split('@');k=ALIAS[k]??k;if(!k||w=='u'||p[3]=='bed@h')return;c[k]=(c[k]||0)+1});return Object.entries(c).sort((a,b)=>b[1]-a[1])};
const stacks=n=>{const s=n/64|0,r=n%64;return s?`${s} × 64${r?' + '+r:''}`:''};
const mats=()=>tally(mLay?B.v.filter(p=>p[1]==lay-1):B.v);
const drawMat=()=>{const d=S.done[B.id]||[];$('mat').innerHTML=mats().map(([k,n])=>`<li><label><input type="checkbox" data-k="${k}" ${d.includes(k)?'checked':''}><img src="${TEX[k].url}" alt=""><span>${BLOCKS[k][0]}</span><span>${nf(n)}<small>${stacks(n)}</small></span></label></li>`).join('')};
// El plano lleva los números de columna y fila en el margen; mg es ese margen y cell el lado de cada casilla
let cell=32,mg=0;const drawPlan=()=>{const c=$('plan'),w=B.X[1]-B.X[0]+1,h=B.Z[1]-B.Z[0]+1,r=Math.min(devicePixelRatio||1,2),W=c.parentNode.clientWidth||400;mg=24*r|0;cell=Math.max(4,Math.floor(Math.min((W*r-mg-9*r)/w,(540*r-mg)/h,64*r)));c.width=w*cell+mg+(cell<18*r?9*r|0:0);c.height=h*cell+mg;c.style.width=c.width/r+'px';const x=c.getContext('2d'),fg=getComputedStyle(document.querySelector('.work')).color;x.imageSmoothingEnabled=false;
x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';x.font=`500 ${11.5*r}px Rubik,sans-serif`;const num=(n,k,f)=>{const s=[1,2,5,10].find(s=>cell*s>=k*r)||20;for(let i=1;i<=n;i++)if(i==1||i==n||i%s==0&&n-i>=s*.7&&i-1>=s*.7)f(i,(i-.5)*cell+mg)};num(w,18,(i,p)=>x.fillText(i,p,mg/2));num(h,14,(i,p)=>x.fillText(i,mg/2,p));x.translate(mg,mg);
for(const now of[0,1]){if(now){x.globalAlpha=.78;x.fillStyle=getComputedStyle(document.querySelector('.work')).backgroundColor;x.fillRect(0,0,w*cell,h*cell);x.globalAlpha=1}for(const p of B.v)if(now?p[1]==lay-1:p[1]<lay-1){const s=BLOCKS[p[3]][4],i=s=='f'||s=='l'?8:0;x.drawImage(TEX[p[3]].top,(p[0]-B.X[0])*cell+i,(p[2]-B.Z[0])*cell+i,cell-2*i,cell-2*i)}}
x.globalAlpha=.28;x.strokeStyle='#000';x.lineWidth=1;x.beginPath();for(let i=0;i<=w;i++){x.moveTo(i*cell-.5,0);x.lineTo(i*cell-.5,h*cell)}for(let i=0;i<=h;i++){x.moveTo(0,i*cell-.5);x.lineTo(w*cell,i*cell-.5)}x.stroke()};
const HINT='Toca una casilla para saber qué bloque lleva. En tenue, lo que ya está debajo. El borde inferior es la fachada.';
// ---- Redstone: el simulador mueve el modelo cuando se ve entero
const model=()=>{if(!B.rs||lay<B.h||solo)return B;if(!live){sim=RS.sim(B.v);const f=sim.run();live=f?.at(-1)||B.v}return{...B,cut,v:cut?live.filter(p=>p[1]<=cut[0]&&p[2]<=cut[1]):live}};
const shown=b=>b.rs?{...b,v:b.live||=RS.sim(b.v).run()?.at(-1)||b.v}:b;
const mech=()=>{const m=$('mech');m.hidden=!B.rs&&!B.mini;const nt=[B.note,B.sub?`Las ${B.sub} primeras capas van bajo tierra.`:''].filter(Boolean).join(' ');$('note').textContent=nt;$('note').hidden=!nt;m.innerHTML=(B.rs||[]).map((r,i)=>`<button class="red" data-m="${i}">${on[i]?r.off:r.on}</button>`).join('')+(cut?'<button data-m="all">Ver entera</button>':'')+(B.mini?`<button data-open="${B.mini}">Solo el mecanismo</button>`:'')};
const reset=()=>{clearTimeout(busy);busy=0;sim=live=cut=null;force='';on=[]};
const frames=(f,end)=>{const next=()=>{const v=f.shift();if(v){live=v;if(G){G.fill(model(),lay,solo);G.draw()}busy=setTimeout(next,240)}else{busy=0;end?.()}};next()};
$('mech').onclick=e=>{const i=e.target.dataset.m;if(i=='all'){cut=null;if(G)G.look();show();return}const r=B.rs?.[i];if(!r||busy)return;stop();cut=r.cut||null;if(solo){solo=false;$('solo').setAttribute('aria-pressed',false)}if(G)G.look(r.cam);if(lay<B.h)go(B.h);else show();model();on[i]=!on[i];sim.input(on[i],r.act);if(r.night){force=on[i]?'noche':'dia';setFx()}
 const f=[sim.out(),...(sim.run()||[])];if(r.once){const a=B;frames(f,()=>{busy=setTimeout(()=>{sim.input(0,r.act);frames([sim.out(),...(sim.run()||[])],()=>{busy=setTimeout(()=>{if(B!=a)return;const c=cut;reset();cut=c;show()},900)})},900)})}else frames(f);mech();document.querySelector(`[data-m="${i}"]`)?.focus()};
const show=()=>{$('range').max=B.h;$('range').value=lay;$('lay').textContent=`Capa ${lay} de ${B.h}`;const n=B.v.filter(p=>p[1]==lay-1).length;$('pt').textContent=`${B.name}, capa ${lay}: ${nf(n)} ${n==1?'bloque':'bloques'}`;$('prev').disabled=lay<2;$('next').textContent=lay<B.h?'Siguiente':'Ir a la capa 1';$('hint').textContent=HINT;if(G){G.fill(model(),lay,solo);G.draw()}mech();drawPlan();drawMat();S.id=B.id;S.layers[B.id]=lay;save()};
const stop=()=>{clearInterval(timer);timer=0;$('play').textContent='Reproducir'};
const go=n=>{lay=Math.max(1,Math.min(B.h,n));show()};
const open=(id,scroll)=>{stop();reset();if(G)G.look();if($('fx').isConnected)setFx();B=BUILDS.find(b=>b.id==id)||BUILDS[0];lay=Math.min(S.layers[B.id]||B.h,B.h);$('name').textContent=B.name;$('meta').textContent=`${B.dif}, ${nf(B.n)} bloques, ${B.size}`;if(G)G.fit();show();if(scroll){try{history.replaceState(null,'','#'+B.id)}catch{}scrollTo(0,0)}};
$('range').oninput=e=>{stop();go(+e.target.value)};$('prev').onclick=()=>{stop();go(lay-1)};$('next').onclick=()=>{stop();go(lay<B.h?lay+1:1)};
$('solo').onclick=e=>{solo=!solo;e.target.setAttribute('aria-pressed',solo);show()};
$('play').onclick=()=>{if(timer)return stop();if(lay>=B.h)go(1);$('play').textContent='Pausar';timer=setInterval(()=>{go(lay+1);if(lay>=B.h)stop()},650)};
const setM=v=>{mLay=v;$('mLay').setAttribute('aria-pressed',v);$('mAll').setAttribute('aria-pressed',!v);drawMat()};$('mAll').onclick=()=>setM(false);$('mLay').onclick=()=>setM(true);
$('mat').onchange=e=>{const k=e.target.dataset.k,d=new Set(S.done[B.id]);e.target.checked?d.add(k):d.delete(k);S.done[B.id]=[...d];save()};
const at=e=>{const c=$('plan'),r=c.getBoundingClientRect(),s=r.width/c.width,x=Math.floor(((e.clientX-r.left)/s-mg)/cell),z=Math.floor(((e.clientY-r.top)/s-mg)/cell),p=B.v.find(p=>p[1]==lay-1&&p[0]-B.X[0]==x&&p[2]-B.Z[0]==z);$('hint').textContent=x>B.X[1]-B.X[0]||z>B.Z[1]-B.Z[0]||x<0||z<0?HINT:`Columna ${x+1}, fila ${z+1}: ${p?BLOCKS[p[3]][0]:'vacío'}`};
$('plan').onpointermove=at;$('plan').onpointerdown=at;
// Lo que se apoya en otro bloque se coloca al final
const LATE=/^(dust|rt|rep|lev|plate|cane|flower|tulip|corn|wheat|door|rug|tatami|lamp$|lamp@|src|flow)/;
const commands=()=>{const out=[],o=B.v,c=(x,y,z)=>`~${x-B.X[0]+2} ~${y-1} ~${z-B.Z[0]+2}`;for(const part of[o.filter(p=>!LATE.test(p[3])),o.filter(p=>LATE.test(p[3]))])for(let i=0,o=part;i<o.length;){let j=i;while(j+1<o.length&&o[j+1][3]==o[i][3]&&o[j+1][1]==o[i][1]&&o[j+1][2]==o[i][2]&&o[j+1][0]==o[j][0]+1)j++;const[a,y,z,k]=o[i],id='minecraft:'+BLOCKS[k][1];out.push(j>i?`fill ${c(a,y,z)} ${c(o[j][0],y,z)} ${id}`:`setblock ${c(a,y,z)} ${id}`);i=j+1}return out.join('\n')};
const copy=async(t,ok)=>{try{await navigator.clipboard.writeText(t);$('cpS').textContent=ok}catch{$('cpS').textContent='El navegador no dejó copiar'}setTimeout(()=>$('cpS').textContent='',3000)};
$('cpM').onclick=()=>copy(`${B.name}${mLay?', capa '+lay:''}\n`+mats().map(([k,n])=>`${n} ${BLOCKS[k][0]}`).join('\n'),'Lista copiada');$('cpC').onclick=()=>copy(commands(),'Comandos copiados');
// ---- Giro y zoom
const cv=$('gl'),pts=new Map();let gap=0;
cv.onpointerdown=e=>{pts.set(e.pointerId,[e.clientX,e.clientY]);gap=0;try{cv.setPointerCapture(e.pointerId)}catch{}};
cv.onpointermove=e=>{const p=pts.get(e.pointerId);if(!p||!G)return;const dx=e.clientX-p[0],dy=e.clientY-p[1];pts.set(e.pointerId,[e.clientX,e.clientY]);if(pts.size==1)G.turn(-dx*.008,dy*.006);else{const[a,b]=[...pts.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(gap)G.zoom(d/gap);gap=d}};
cv.onpointerup=cv.onpointercancel=e=>{pts.delete(e.pointerId);gap=0};
cv.addEventListener('wheel',e=>{if(!e.ctrlKey||!G)return;e.preventDefault();G.zoom(e.deltaY<0?1.1:.9)},{passive:false});
$('zin').onclick=()=>G.zoom(1.25);$('zout').onclick=()=>G.zoom(.8);$('rl').onclick=()=>G.turn(-.5,0);$('rr').onclick=()=>G.turn(.5,0);
// ---- Hora del día y shaders
const night=()=>getComputedStyle(document.documentElement).colorScheme=='dark'||(document.documentElement.dataset.theme!='light'&&matchMedia('(prefers-color-scheme:dark)').matches);
const setFx=()=>{const h=force||S.hour||(night()?'noche':'dia'),on=S.fx!==false;$('inicio').dataset.h=h;document.querySelectorAll('[data-hour]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.hour==h));$('fx').setAttribute('aria-pressed',on);const dm=S.dim!==false;$('dims').setAttribute('aria-pressed',dm);if(G){G.hour(h);G.fx(on);G.dims(dm,getComputedStyle($('inicio')).color,{dia:'#ffffffe0',tarde:'#2b1a45e0',noche:'#0b1838e0'}[h])}};
document.querySelector('.fx').onclick=e=>{const h=e.target.dataset.hour;if(h){S.hour=h;force=''}else if(e.target.id=='fx')S.fx=S.fx===false;else if(e.target.id=='dims')S.dim=S.dim===false;else return;save();setFx()};
matchMedia('(prefers-color-scheme:dark)').addEventListener('change',setFx);const mo=new MutationObserver(setFx);mo.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
// ---- Catálogo
let cat='Todas',onlyFav=false;const cats=['Todas',...new Set(BUILDS.map(b=>b.cat))],norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const words=new Map(BUILDS.map(b=>[b.id,norm([b.name,b.cat,...tally(b.v).map(([k])=>BLOCKS[k][0])].join(' '))]));
const pic=b=>`<span class="pic" data-pic="${b.id}">${PIC[b.id]?`<img src="${PIC[b.id]}" alt="">`:''}</span>`;
// Las miniaturas se generan de una en una para no frenar la carga
const paint=()=>{const b=BUILDS.find(b=>!PIC[b.id]);if(!b||!G)return;PIC[b.id]=G.thumb(shown(b));document.querySelectorAll(`[data-pic="${b.id}"]`).forEach(e=>e.innerHTML=`<img src="${PIC[b.id]}" alt="">`);setTimeout(paint,30)};
const heart='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20 4 12V7l3-3h3l2 2 2-2h3l3 3v5z"/></svg>';
const list=()=>{$('cats').innerHTML=cats.map(c=>`<button data-c="${c}" aria-pressed="${c==cat}">${c}</button>`).join('');const q=norm($('q').value.trim()),d=$('dif').value,s=$('sort').value;let r=BUILDS.filter(b=>(cat=='Todas'||b.cat==cat)&&(!d||b.dif==d)&&(!onlyFav||S.favs.includes(b.id))&&words.get(b.id).includes(q));if(s)r.sort((a,b)=>s=='up'?a.n-b.n:b.n-a.n);
$('count').textContent=`${r.length} de ${BUILDS.length} construcciones`;$('grid').innerHTML=r.map(b=>`<article class="b"><button data-open="${b.id}">${pic(b)}<span class="tx"><b>${b.name}</b><span>${b.cat}, ${b.dif.toLowerCase()}, ${nf(b.n)} bloques</span></span></button><button class="fav" data-fav="${b.id}" aria-label="Favorita: ${b.name}" aria-pressed="${S.favs.includes(b.id)}">${heart}</button></article>`).join('')||'<p>Nada coincide. Prueba con otra palabra o quita algún filtro.</p>'};
$('cats').onclick=e=>{const c=e.target.dataset.c;if(c){cat=c;list();document.querySelector(`[data-c="${c}"]`).focus()}};$('q').oninput=$('dif').onchange=$('sort').onchange=list;
$('fav').onclick=e=>{onlyFav=!onlyFav;e.target.setAttribute('aria-pressed',onlyFav);list()};$('rnd').onclick=()=>{const o=BUILDS.filter(b=>b!=B&&!b.base);open(o[Math.random()*o.length|0].id,1)};
document.addEventListener('click',e=>{const o=e.target.closest('[data-open]'),f=e.target.closest('[data-fav]');if(o)open(o.dataset.open,1);if(f){const i=f.dataset.fav;S.favs=S.favs.includes(i)?S.favs.filter(x=>x!=i):[...S.favs,i];save();list();document.querySelector(`[data-fav="${i}"]`)?.focus()}});
const rcards=(i,l)=>$(i).innerHTML=l.map(b=>`<article class="b"><button data-open="${b.id}">${pic(b)}<span class="tx"><b>${b.name}</b><span>${b.note}</span><span class="sz">${b.dif}, ${nf(b.n)} bloques, ${b.size}</span></span></button></article>`).join('');
rcards('rsb',BUILDS.filter(b=>b.base));rcards('rsg',BUILDS.filter(b=>b.mini).reverse());
// ---- Quiz
const Q=[['bio','¿Dónde está tu base?',[['bosque','En el bosque'],['llanura','En la llanura'],['agua','Junto al agua'],['extremo','Desierto o nieve']]],['mood','¿Qué buscas?',[['acogedor','Un hogar'],['imponente','Algo imponente'],['útil','Algo útil']]],['dif','¿Cuánto trabajo quieres?',[['Fácil','Poco'],['Media','Bastante'],['Difícil','Mucho'],['Experto','Un gran proyecto']]]];
$('qz').innerHTML=Q.map(([k,t,o],i)=>`<fieldset><legend>${t}</legend><div class="row">${o.map(([v,l],j)=>`<label class="chip"><input type="radio" name="${k}" id="z-${i}-${j}" value="${v}" ${j?'':'checked'}><span>${l}</span></label>`).join('')}</div></fieldset>`).join('');
const answer=()=>{const f=new FormData($('qz')),W={bio:5,mood:2.5},R=['Fácil','Media','Difícil','Experto'],far=b=>3-1.5*Math.abs(R.indexOf(b.dif)-R.indexOf(f.get('dif'))),b=BUILDS.filter(b=>!b.base).map(b=>[Q.reduce((s,[k])=>s+(k=='dif'?far(b):b[k]==f.get(k)?W[k]:0),0),b]).sort((a,b)=>b[0]-a[0])[0][1];$('res').innerHTML=`${pic(b)}<div class="tx"><h3>Prueba con: ${b.name}</h3><p>${b.dif}, ${nf(b.n)} bloques, ${b.size}</p><button class="go" data-open="${b.id}">Abrir la guía</button></div>`};
$('qz').onchange=answer;$('qz').onsubmit=e=>e.preventDefault();
const boot=d=>{if(d?.q!=null){$('q').value=d.q;$('dif').value=d.dif;$('sort').value=d.sort;cat=d.cat;onlyFav=d.onlyFav;$('fav').setAttribute('aria-pressed',onlyFav);(d.z||[]).forEach(i=>{if($(i))$(i).checked=true})}open(d?.id||B.id);setFx();list();answer()};
const hot=window.claude?.hot;hot?.snapshot?.(()=>({id:B.id,q:$('q').value,dif:$('dif').value,sort:$('sort').value,cat,onlyFav,z:[...document.querySelectorAll('#qz :checked')].map(e=>e.id)}));
boot(hot?.data);hot?.ready?.(d=>d?.q!=null&&boot(d));
setTimeout(paint,60);
addEventListener('hashchange',()=>{const b=BUILDS.find(b=>b.id==location.hash.slice(1));if(b)open(b.id)});
if(G){const ro=new ResizeObserver(()=>G.fit());ro.observe($('gl').parentNode)}
let pw=0;new ResizeObserver(e=>{const w=e[0].contentRect.width|0;if(w!=pw){pw=w;drawPlan()}}).observe($('plan').parentNode);document.fonts?.ready.then(()=>{drawPlan();setFx()});
}
