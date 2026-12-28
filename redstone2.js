// Construcciones de redstone. El suelo está en la capa 4: las tres primeras son la instalación enterrada.
{
const more=g=>{MECH(HOUSE.plus(g));Object.assign(g,{
 at(dx,dy,dz,f){const s=g.s,h=g.has;g.s=(x,y,z,b)=>s(x+dx,y+dy,z+dz,b);g.has=(x,y,z)=>h(x+dx,y+dy,z+dz);f();g.s=s;g.has=h},
 land(w,d,b){g.box(0,3,0,w,3,d,b);g.wall(0,0,0,w,2,d,'dirt')},
 merlon(x0,z0,x1,z1,y,b){for(let x=x0;x<=x1;x++)for(let z=z0;z<=z1;z++)if((x==x0||x==x1||z==z0||z==z1)&&(x+z)%2==0)g.s(x,y,z,b)},
 tower(cx,cz,r,y0,y1,b,roof){for(let y=y0;y<=y1;y++)g.disc(cx,cz,r,y,b,1);g.disc(cx,cz,r+1,y1+1,b);for(let i=0;i<=r+1;i++){g.disc(cx,cz,r+1-i,y1+2+2*i,roof);g.disc(cx,cz,r+1-i,y1+3+2*i,roof)}}});return g};
const L=[
['puerta','Puerta automática de pistones','llanura','útil','Se abre sola al pisar las placas y se cierra detrás de ti.',g=>{
 g.land(17,20,'grass');g.box(8,3,14,9,3,20,'gravel');g.box(3,3,3,14,3,13,'stone');
 g.wall(3,4,3,14,8,13,'white','slog');g.box(3,4,11,14,9,13,'sbrick');g.box(2,4,13,2,9,13,'slog');g.box(15,4,13,15,9,13,'slog');
 g.box(8,4,11,9,5,13);g.door2(8,4,12,'quartz','stone','sbrick',[[0,1,'plate'],[1,1,'plate'],[0,-1,'plate'],[1,-1,'plate']]);
 g.box(3,9,3,14,9,13,'spruce');g.hip(2,2,15,14,10,'ds',7,'dark');for(const x of[5,12]){g.box(x,5,3,x,6,3,'glass');g.s(x,4,14,'fence');g.s(x,5,14,'lamp')}for(const z of[6,7]){g.box(3,5,z,3,6,z,'glass');g.box(14,5,z,14,6,z,'glass')}
 g.box(7,4,6,10,4,8,'rug');g.s(4,4,4,'chest@s');g.s(5,4,4,'chest@s');g.s(12,4,4,'craft');g.s(13,4,4,'oven');g.s(8,8,7,'lamp');g.s(4,8,9,'lamp');g.s(13,8,9,'lamp');
 g.at(0,3,0,()=>{g.tree(2,17,4,2,'cherry');g.tree(15,17,4,2,'cherry');g.plant('flower',[5,16],[12,16],[6,18]);g.plant('corn',[4,15],[11,18],[13,15])})},
 [{on:'Pisar las placas',off:'Salir de las placas',act:[[8,4,13],[9,4,13]],cut:[99,12],cam:[[8.5,5,12],2.3,.3,.16]}]],
['biblioteca','Biblioteca con pasadizo secreto','bosque','acogedor','Una estantería se aparta al mover la palanca y descubre una sala oculta.',g=>{
 g.land(23,25,'grass');g.box(11,3,19,12,3,25,'gravel');g.box(3,3,3,20,3,18,'spruce');
 g.wall(3,4,3,20,14,18,'plaster','slog');g.box(3,9,3,20,9,18,'spruce');g.wall(3,9,3,20,9,18,'slog');g.box(4,4,7,19,8,9,'book');g.box(11,4,7,12,5,9);for(const x of[5,17])g.box(x,4,9,x+1,5,9);
 g.door2(11,4,8,'book','spruce','spruce',[[2,2,'lev@f',[[2,1]]],[-1,-2,'lev@f',[[-1,-1]]]]);
 g.box(11,4,18,12,5,18);g.door(11,4,18);g.door(12,4,18);for(const x of[6,16])for(const y of[5,11])g.wz(x,x+1,y,y+1,18,1);g.wz(11,12,11,12,18,1);for(const z of[11,14])for(const y of[5,11]){g.box(3,y,z,3,y+1,z+1,'glass');g.box(20,y,z,20,y+1,z+1,'glass')}
 g.climb(4,16,3,9,'e');g.box(7,4,12,9,4,12,'bslab');g.box(14,4,12,17,4,13,'bslab');g.box(10,4,12,13,4,15,'rug');g.s(13,4,10,'lev@f');g.s(18,4,16,'craft');g.s(19,4,16,'barrel');
 g.bed(5,4,6);g.box(17,4,4,19,4,4,'chest@s');g.box(8,4,4,9,6,4,'barrel');g.s(15,4,4,'oven');for(const[x,y,z]of[[7,8,5],[16,8,5],[8,8,13],[15,8,13],[8,13,8],[15,13,8],[15,14,14]])g.s(x,y,z,'lamp');
 for(const x of[4,7,13,16,19])g.box(x,10,4,x,12,8,'book');g.box(10,10,11,15,10,14,'rugb');g.box(15,10,16,18,10,16,'bslab');for(let x=4;x<=9;x++)g.s(x,10,15,'fence');for(const y of[14])g.box(4,y+1,4,19,y+1,17,'spruce');
 g.roof(3,20,3,18,15,'ts','deep','plaster');g.at(0,3,0,()=>{g.tree(2,22,4,2);g.tree(21,22,5,2);g.plant('tulip',[5,20],[7,21],[16,20],[18,21]);g.plant('corn',[9,20],[14,20],[6,23])});for(const x of[10,13]){g.s(x,4,20,'fence');g.s(x,5,20,'lamp')}},
 [{on:'Abrir el pasadizo',off:'Cerrar el pasadizo',act:[[13,4,10]],cut:[99,8],cam:[[11.5,6.5,8],2.5,.25,.14]}]],
['canon','Puente trampa del cañón','extremo','imponente','El suelo del puente sale de las paredes. La palanca está solo en el lado del refugio.',g=>{
 const W=35,D=42,H=13;for(const[a,b]of[[0,14],[28,D]]){g.box(0,H,a,W,H,b,'grass');for(let y=0;y<H;y++)for(let x=0;x<=W;x++)for(let z=a;z<=b;z++)if(x==0||x==W||z==a||z==b)g.s(x,y,z,y>H-3?'dirt':(x*7+z*3+y*5)%9?'stone':'cobble')}
 g.box(1,0,15,W-1,0,27,'gravel');g.box(0,1,15,W,1,27,'water');for(let x=0;x<=W;x++)for(const[z,s]of[[15,1],[27,-1]]){const t=2+(x*5+z)%4;g.box(x,1,z,x,t,z,'stone');if(x%3)g.s(x,1,z+s,'mossy')}
 for(const x of[14,19])g.box(x,H-1,15,x+2,H-1,27,'sbrick');g.bridge(17,H,15,13,'oak','sbrick','sbrick');
 for(const x of[15,19]){g.box(x,H+1,15,x+1,H+3,27,'sbrick');for(const z of[17,21,25])g.box(x,H+2,z,x+1,H+2,z,'glass')}g.box(14,H+4,14,21,H+4,28,'dark');g.roof(15,20,15,27,H+5,'ds','dark','spruce','z');
 for(const z of[14,28])for(const x of[14,21])if(!g.has(x,H+1,z))g.box(x,H+1,z,x,H+3,z,'slog');for(const x of[14,21])g.box(x,H+2,14,x,H+2,28,'sbrick');for(const z of[18,24])g.s(17,H+3,z,'lamp');
 g.box(17,H,28,18,H,D,'path');g.box(17,H,8,18,H,10,'path');g.s(16,H+1,11,'lev@f');
 g.box(5,H,1,14,H,8,'spruce');g.wall(5,H+1,1,14,H+4,8,'oak','slog');g.roof(5,14,1,8,H+5,'ss','spruce','oak');g.box(5,H+5,2,14,H+5,7,'spruce');g.box(14,H+1,4,14,H+2,5);for(const x of[7,11])g.wz(x,x+1,H+2,H+3,8,1);g.bed(6,H+1,3);g.bed(8,H+1,3);g.s(12,H+1,2,'oven');g.s(13,H+1,2,'craft');g.s(10,H+1,2,'chest@s');g.s(9,H+4,5,'lamp');g.box(15,H,4,18,H,5,'path');g.box(17,H,5,18,H,8,'path');
 g.tower(27,6,4,H+1,H+11,'cobble','ds');g.box(27,H+1,10,27,H+2,10);for(const y of[H+5,H+9])for(const[x,z]of[[27,10],[31,6],[23,6]])g.s(x,y,z,'glass');g.s(27,H+1,6,'barrel');g.s(27,H+2,6,'lamp');
 g.at(0,H,0,()=>{for(const[x,z,h]of[[3,32,7],[8,38,8],[28,34,8],[32,39,6],[24,40,6],[2,11,6],[33,12,7]])g.pine(x,z,h);g.plant('flower',[12,33],[14,37],[22,35],[21,31],[6,35]);g.plant('corn',[11,31],[25,31],[15,40]);g.s(11,1,36,'lampfire');for(const[x,z]of[[9,36],[13,36]])g.s(x,1,z,'slog');for(const x of[16,19]){g.s(x,1,31,'fence');g.s(x,2,31,'lamp')}})},
 [{on:'Sacar el puente',off:'Esconder el puente',act:[[16,14,11]],cut:[14,99],cam:[[17.5,13,20],2.3,.45,.85]}]],
['cana','Megafábrica de caña de azúcar','agua','útil','Los observadores ven crecer la caña, los pistones la cortan y el agua la lleva a los cofres.',g=>{
 const Y=3;g.land(43,37,'grass');g.box(3,Y,5,40,Y,29,'stone');g.box(4,Y-1,7,39,Y-1,26,'sbrick');
 for(const X of[4,24]){for(let m=0;m<3;m++){const Z=7+m*6;for(let x=X;x<X+16;x++){const i=x-X,w=Math.min(i,15-i);
   for(const[z,p,c,o]of[[Z,Z+1,Z+2,'s'],[Z+6,Z+5,Z+4,'n']]){g.box(x,Y+1,z,x,Y+2,z,'sbrick');g.s(x,Y+3,z,'dust');g.s(x,Y+1,p,'sbrick');g.s(x,Y+2,p,'pis@'+o);g.s(x,Y+3,p,'obs@'+o);g.s(x,Y,c,'dirt');g.box(x,Y+1,c,x,Y+3,c,'cane')}
   g.s(x,Y,Z+3,w?'flow@'+w:'src')}g.s(X+7,Y-1,Z+3,'hop@e')}
  for(let z=10;z<=30;z++){g.s(X+8,Y-1,z,'hop@s');g.s(X+8,Y-2,z,'sbrick')}for(const x of[X+7,X+8]){g.box(x,Y,30,x,Y,31)}g.s(X+8,Y-1,31,'chest@s');g.s(X+8,Y-2,31,'sbrick');g.s(X+7,Y-1,31,'sbrick');g.s(X+7,Y-1,30,'sbrick')}
 g.wall(3,Y+1,5,40,Y+7,28,'glass','white');for(let x=3;x<=40;x+=1)for(const z of[5,28]){g.s(x,Y+1,z,'white');if((x-3)%6==0||x==40)g.box(x,Y+1,z,x,Y+7,z,'white')}for(let z=5;z<=28;z++)for(const x of[3,40]){g.s(x,Y+1,z,'white');if((z-5)%6==0)g.box(x,Y+1,z,x,Y+7,z,'white')}
 for(let i=0;i<5;i++)for(let x=3;x<=40;x++)for(const z of[5+i*2.5|0,28-(i*2.5|0)])for(let q=0;q<(i<4?3:2);q++){const zz=z<17?z+q:z-q;if(zz>=5&&zz<=28)g.s(x,Y+8+i,zz,x==3||x==40||(x-3)%6==0||q==0?'white':'glass')}
 g.box(20,Y+1,6,23,Y+7,27);g.box(21,Y+1,28,22,Y+3,28);g.box(21,Y,29,22,Y,37,'gravel');for(const z of[9,15,21,26])g.s(21,Y,z,'glow');
 for(let x=4;x<=39;x++)g.s(x,Y+1,27,x>19&&x<24?null:'qslab');for(const x of[19,24])for(const z of[28])g.box(x,Y+1,z,x,Y+7,z,'white');
 for(const x of[10,13,30,33]){g.s(x,Y+1,31,'fence');g.s(x,Y+2,31,'lamp')}g.at(0,Y,0,()=>{for(const[x,z]of[[3,34],[40,34],[1,3],[42,3]])g.tree(x,z,4,2);g.tree(16,34,4,2,'pinkl');g.tree(27,34,4,2,'pinkl');g.plant('corn',[6,32],[8,35],[36,33],[34,35],[19,31],[24,31]);g.plant('tulip',[7,34],[18,33],[25,33],[37,35])})},
 [{on:'Cosechar',once:1,act:Array.from({length:16},(_,i)=>i).flatMap(i=>[8,12,14,18,20,24].flatMap(z=>[[4+i,6,z],[24+i,6,z]])),cut:[7,99],cam:[[14,5,17],2.2,.6,.6]}]],
['montana','Base secreta en la montaña','extremo','imponente','Una montaña hueca de dos plantas. La puerta de roca se abre con una palanca fuera y placas dentro.',g=>{
 const W=43,D=40,h=(x,z)=>{const q=1-((x-21.5)/21)**2-((z-14)/15)**2;return q>0?Math.round(20*Math.sqrt(q)+Math.sin(x*1.3+z*.7)*.9+Math.sin(x*.5-z*1.1)*.9):0};
 g.land(W,D,'grass');for(let x=0;x<=W;x++)for(let z=0;z<=30;z++){const t=h(x,z);if(t<1)continue;const lo=Math.min(h(x-1,z),h(x+1,z),h(x,z-1),h(x,z+1));for(let y=Math.max(1,Math.min(lo+1,t-1));y<=t;y++)g.s(x,3+y,z,t>17?(y==t?'snow':'stone'):y==t&&lo>=t-1?'grass':(x*3+z*5+y)%7?'stone':'cobble')}
 g.box(9,3,6,34,3,22,'deepb');g.box(10,4,7,33,10,21);g.wall(9,4,6,34,10,22,'sbrick','deepb');g.box(9,11,6,34,11,22,'spruce');
 g.box(13,12,7,30,16,19);g.wall(12,12,6,31,16,20,'strip','dlog');g.box(12,17,6,31,17,20,'dark');
 g.box(15,4,23,28,10,29,'deepb');g.box(20,4,22,23,6,24);g.box(20,3,22,23,3,24,'deepb');g.box(21,4,25,22,5,29);g.box(16,11,24,27,12,29,'stone');g.box(17,13,25,26,13,28,'grass');for(const x of[14,29])g.box(x,4,26,x,8,29,'stone');
 g.door2(21,4,27,'stone','deepb','deepb',[[0,-1,'plate'],[1,-1,'plate'],[2,3,'lev@f',[[2,2],[2,1]]]]);
 g.box(21,3,30,22,3,D,'gravel');for(const x of[19,24]){g.s(x,4,31,'fence');g.s(x,5,31,'lamp')}g.box(24,4,30,25,5,30,'sleaf');
 g.climb(11,8,3,11,'e');g.box(19,4,9,24,4,12,'rug');for(const x of[14,17,26,29])g.box(x,4,14,x,10,14,'dlog');g.box(10,4,20,16,6,21,'barrel');g.box(27,4,20,33,4,20,'chest@s');g.box(27,4,21,33,6,21,'barrel');for(let x=25;x<=32;x++)g.s(x,4,7,x%2?'oven':'craft');
 for(const z of[10,13,16])g.bed(32,4,z);g.box(10,3,12,13,3,17,'farm');g.box(11,3,13,11,3,16,'water');for(let z=12;z<=17;z++)for(let x=10;x<=13;x++)if(g.has(x,3,z)&&!(x==11&&z>12&&z<17))g.s(x,4,z,'wheat');
 for(const x of[12,18,25,31])for(const z of[10,18])g.s(x,10,z,'lamp');for(const x of[18,25])g.s(x,16,13,'lamp');g.box(13,12,18,30,14,19,'book');g.box(20,12,18,23,13,18);g.box(24,12,9,28,12,13,'rugb');g.bed(29,12,9);g.bed(27,12,8);g.box(20,12,14,24,12,15,'bslab');for(let x=11;x<=18;x++)if(x>12)g.s(x,12,9,'fence');
 g.at(0,3,0,()=>{for(const[x,z,k]of[[3,34,8],[8,37,7],[13,33,6],[34,34,8],[39,37,7],[30,38,6],[2,26,6],[41,28,7]])g.pine(x,z,k);g.plant('flower',[17,35],[19,38],[27,34],[25,37]);g.plant('corn',[16,38],[26,32],[11,35],[36,39])});
 for(const[x,z]of[[10,12],[30,9],[17,20],[27,18]])g.at(0,3+h(x,z),0,()=>g.pine(x,z,5))},
 [{on:'Abrir la montaña',off:'Cerrar la montaña',act:[[23,4,30]],cut:[99,27],cam:[[21.5,6,27],3.4,.25,.14]}]],
['fortaleza','Gran fortaleza con foso y portón','agua','imponente','Un portón de seis bloques que sale del suelo y del techo, y un puente que se esconde sobre el foso y solo se saca desde dentro.',g=>{
 const W=59,D=70,Y=3;g.land(W,D,'grass');g.box(3,Y,3,56,Y,59);g.wall(2,1,2,57,Y,60,'sbrick');g.box(3,0,3,56,0,59,'stone');g.box(3,1,3,56,2,59,'water');
 g.box(9,1,9,50,Y,50);g.wall(9,0,9,50,Y,50,'cobble');g.box(10,Y,10,49,Y,49,'grass');
 // Puente cubierto sobre el foso
 g.box(29,Y,51,30,Y,59);g.box(26,Y,51,33,Y,59);g.bridge(29,Y,51,9,'oak','stone','sbrick');for(const x of[27,31]){g.box(x,Y+1,51,x+1,Y+3,59,'sbrick');for(const z of[53,57])g.box(x,Y+2,z,x+1,Y+2,z,'glass')}g.box(26,Y+4,50,33,Y+4,60,'dark');g.roof(27,32,51,59,Y+5,'ds','dark','spruce','z');for(const x of[26,33])g.box(x,Y+2,60,x,Y+3,60,'slog');for(const z of[53,57])g.s(29,Y+3,z,'lamp');
 // Muralla y torres
 for(const[x0,z0,x1,z1]of[[12,12,47,14],[12,38,47,40],[12,12,14,40],[45,12,47,40]]){g.box(x0,Y+1,z0,x1,Y+1,z1,'cobble');g.wall(x0,Y+2,z0,x1,Y+9,z1,'sbrick');g.box(x0,Y+9,z0,x1,Y+9,z1,'sbrick')}
 for(const z of[12,40])for(let x=12;x<=47;x+=2)g.s(x,Y+10,z,'sbrick');for(const x of[12,47])for(let z=12;z<=40;z+=2)g.s(x,Y+10,z,'sbrick');
 for(const x of[13,46])for(const z of[13,39])g.tower(x,z,4,Y+1,Y+14,'sbrick','ts');for(const[x,z]of[[13,43],[46,43],[9,39],[50,39],[9,13],[50,13],[13,9],[46,9]])for(const y of[Y+5,Y+10])g.box(x,y,z,x,y+1,z,'glass');for(const x of[13,46])for(const z of[13,39])g.s(x,Y+16,z,'glow');
 // Casa del portón
 g.box(22,Y+1,36,37,Y+12,42,'sbrick');g.box(23,Y+7,37,36,Y+11,41);g.box(27,Y+1,36,32,Y+2,42);g.gate(27,Y+1,39,6,'iron','stone','sbrick');
 for(const[a,b]of[[41,42],[36,37]])g.box(33,Y+1,a,34,Y+2,b);g.s(34,Y+1,41,'lev@f');g.s(34,Y+1,37,'lev@f');g.s(33,Y+4,42);for(const x of[21,38])g.tower(x,41,3,Y+1,Y+15,'sbrick','ts');g.merlon(22,36,37,42,Y+13,'sbrick');for(const x of[25,29,33])g.box(x,Y+8,42,x+1,Y+9,42,'glass');for(const x of[26,33])g.box(x,Y+5,43,x,Y+10,43,x==26?'red':'red');for(const x of[28,31])g.s(x,Y+4,43,'qslab');
 g.box(24,Y+7,38,26,Y+7,40,'barrel');g.s(30,Y+11,39,'lamp');
 // Patio delantero
 g.box(27,Y,41,32,Y,46,'gravel');g.box(28,Y,47,31,Y,50,'stone');g.box(28,Y,48,28,Y,48,'stone');g.s(28,Y+1,47,'lev@f');for(const x of[11,48])g.box(x,Y+1,43,x,Y+1,48,'sleaf');for(let x=11;x<=48;x++)if(x<25||x>34)g.s(x,Y+1,49,'qpost');
 // Patio de armas
 g.box(27,Y,15,32,Y,35,'gravel');g.box(15,Y,30,44,Y,32,'gravel');
 // Torre del homenaje
 g.box(20,Y,15,39,Y,27,'spruce');g.wall(20,Y+1,15,39,Y+22,27,'sbrick','deepb');for(const y of[6,12,18])g.box(21,Y+y,16,38,Y+y,26,'spruce');g.box(20,Y+23,15,39,Y+23,27,'deepb');g.merlon(19,14,40,28,Y+24,'sbrick');g.wall(19,Y+23,14,40,Y+23,28,'sbrick');
 for(const y of[2,8,14,20]){for(const x of[22,26,32,36])g.box(x,Y+y,27,x+1,Y+y+(y<20?2:0),27,'glass');for(const z of[18,23])for(const x of[20,39])g.box(x,Y+y,z,x,Y+y+(y<20?2:0),z+1,'glass')}
 g.box(29,Y+1,27,30,Y+3,27);g.box(29,Y+3,27,30,Y+3,27,'glass');g.door(29,Y+1,27);g.door(30,Y+1,27);g.climb(22,17,Y,Y+6,'e');g.climb(29,17,Y+6,Y+12,'e');g.climb(22,17,Y+12,Y+18,'e');g.climb(29,17,Y+18,Y+23,'e');
 for(const[x,z]of[[20,15],[39,15],[20,27],[39,27]])g.at(0,0,0,()=>{g.tower(x,z,2,Y+20,Y+27,'deepb','ds');g.s(x,Y+27,z,'glow')});g.box(29,Y+24,21,30,Y+29,22,'slog');g.box(31,Y+27,21,34,Y+29,21,'red');g.s(29,Y+30,21,'gold');
 g.box(26,Y+1,20,33,Y+1,24,'rug');g.box(23,Y+1,22,24,Y+1,25,'bslab');g.box(35,Y+1,22,36,Y+1,25,'bslab');g.box(35,Y+1,16,38,Y+1,16,'oven');for(let x=22;x<=37;x+=3)g.bed(x,Y+7,25);g.box(22,Y+13,24,37,Y+15,26,'book');g.box(26,Y+13,21,32,Y+13,22,'rugb');g.bed(35,Y+19,23);g.bed(36,Y+19,23);g.box(33,Y+19,21,35,Y+19,24,'rug');g.box(24,Y+19,24,26,Y+19,26,'gold');
 for(const y of[5,11,17,22])for(const x of[24,30,36])g.s(x,Y+y,22,'lamp');
 // Vida del patio
 g.wall(17,Y+1,33,20,Y+1,35,'sbrick');g.box(18,Y+1,34,19,Y+1,34,'water');for(const x of[17,20])g.box(x,Y+2,34,x,Y+3,34,'fence');g.box(16,Y+4,33,21,Y+4,35,'dslab');
 for(const[x,c]of[[38,'wred'],[41,'wyel']]){g.box(x,Y+1,34,x+2,Y+1,34,'barrel');g.box(x,Y+2,33,x,Y+3,33,'fence');g.box(x+2,Y+2,33,x+2,Y+3,33,'fence');for(const q of[x,x+2])g.s(q,Y+1,33,'fence');g.box(x,Y+4,32,x+2,Y+4,35,c)}
 for(const z of[18,22,26])g.box(16,Y+1,z,17,Y+2,z,'hay');for(const x of[25,34])for(const z of[29,33]){g.s(x,Y+1,z,'fence');g.s(x,Y+2,z,'lamp')}
 g.box(29,Y,60,30,Y,D,'gravel');g.at(0,Y,0,()=>{for(const[x,z]of[[42,20],[42,26]])g.tree(x,z,4,2);for(const[x,z,k]of[[5,65,8],[12,68,7],[20,65,8],[40,66,8],[48,68,7],[54,64,8]])g.pine(x,z,k);g.plant('flower',[25,64],[34,66],[36,63],[24,68]);g.plant('corn',[27,67],[33,69],[15,63],[44,63]);for(const x of[27,32]){g.s(x,1,63,'fence');g.s(x,2,63,'lamp')}g.tree(17,45,4,2,'cherry');g.tree(42,45,4,2,'cherry')})},
 [{on:'Cerrar el portón',off:'Abrir el portón',act:[[34,4,41]],cut:[99,39],cam:[[29.5,6,39],4,.25,.14]},{on:'Sacar el puente',off:'Esconder el puente',act:[[28,4,47]],cut:[4,99],cam:[[29.5,4,54],3.6,.4,.8]}]]];
L.splice(3,0,['fundicion','Gran fundición con farolas automáticas','llanura','útil','Dieciséis hornos que se llenan y se vacían solos, y farolas que se encienden al anochecer.',g=>{
 const Y=3;g.land(41,33,'grass');g.box(4,Y,4,37,Y,20,'stone');g.wall(4,Y+1,4,37,Y+9,20,'brick','deepb');
 // Cada módulo: cofre, tolva, horno, tolva y cofre; el combustible entra por detrás
 for(let i=0;i<16;i++){const x=5+i*2+(i>7?1:0),z=7;g.s(x,Y+1,z,'hop@s');g.s(x,Y+1,z+1,'chest@s');g.s(x,Y+2,z,'oven@s');g.s(x,Y+3,z,'hop@d');g.s(x,Y+4,z,'chest@s');g.s(x,Y+2,z-1,'hop@s');g.s(x,Y+3,z-1,'chest@s');g.s(x,Y+1,z-1,'sbrick')}
 for(let x=5;x<=36;x++)if(!g.has(x,Y+1,7))g.box(x,x==20||x==21?Y+3:Y+1,7,x,Y+4,7,'deepb');
 for(const x of[12,20,28])g.box(x,Y+1,14,x,Y+9,14,'dlog');g.box(5,Y+9,14,36,Y+9,14,'dlog');for(const x of[8,16,25,33])g.s(x,Y+8,14,'lamp');
 for(let x=6;x<=34;x+=4){g.box(x,Y+3,20,x+1,Y+6,20,'glass');g.box(x,Y+6,4,x+1,Y+7,4,'glass')}for(const z of[9,13,16])for(const x of[4,37])g.box(x,Y+3,z,x,Y+6,z+1,'glass');
 g.box(18,Y+1,20,23,Y+7,20,'sbrick');g.box(19,Y+1,20,22,Y+4,20);g.box(18,Y+5,21,23,Y+5,21,'dslab');
 g.roof(4,37,4,20,Y+10,'br','brick','brick');for(const x of[9,20,31]){g.box(x,Y+8,6,x+1,Y+20,7,'deepb');g.box(x,Y+20,6,x+1,Y+20,7,'lampfire')}
 g.box(6,Y+1,17,9,Y+2,18,'barrel');g.box(12,Y+1,17,13,Y+1,18,'craft');g.box(29,Y+1,17,34,Y+1,18,'bslab');g.box(30,Y+2,17,30,Y+2,17,'lamp');g.box(18,Y+1,10,23,Y+1,12,'rug');
 g.box(19,Y,21,22,Y,33,'gravel');g.box(3,Y,26,38,Y,28,'gravel');
 for(const[x,z]of[[17,23],[24,23],[17,31],[24,31],[4,25],[10,25],[31,25],[37,25],[4,29],[10,29],[31,29],[37,29]]){g.s(x,Y+1,z,'sbrick');g.box(x,Y+2,z,x,Y+3,z,'qpost');g.s(x,Y+4,z,'rlamp');g.s(x,Y+5,z,'sens')}
 g.at(0,Y,0,()=>{for(const[x,z]of[[2,31],[39,31],[14,31],[27,31]])g.tree(x,z,4,2);g.plant('flower',[7,24],[13,23],[28,24],[34,23],[7,31]);g.plant('corn',[8,30],[34,31],[12,24],[29,30])})},
 [{on:'Hacer de noche',off:'Hacer de día',night:1,act:[[17,23],[24,23],[17,31],[24,31],[4,25],[10,25],[31,25],[37,25],[4,29],[10,29],[31,29],[37,29]].map(([x,z])=>[x,8,z]),cam:[[20.5,6,24],1.4,.45,.4]}]]);
BLOCKS.iron=['Bloque de hierro','iron_block','flat',['#d9dbdc']];
BUILDS.push(...L.map(([id,name,bio,mood,note,fn,rs])=>{const b=build([id,name,'Redstone',bio,mood,g=>fn(more(g))]);b.v=RS.sim(b.v).out();b.note=note;b.rs=rs;return b}));
}
