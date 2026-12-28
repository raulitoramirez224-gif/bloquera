// Casas avanzadas. Los bloques con orientación usan "base@variante"; la lista de materiales los suma por su base.
{
const DIR={n:'north',s:'south',e:'east',w:'west'};
Object.assign(BLOCKS,{
quartz:['Bloque de cuarzo','quartz_block','flat',['#ece6dd']],plaster:['Terracota blanca','white_terracotta','noise',['#d8b8a5']],calc:['Calcita','calcite','noise',['#e3e4df']],prism:['Prismarina oscura','dark_prismarine','brick',['#33594c','#294a3f']],
deep:['Tejas de pizarra profunda','deepslate_tiles','brick',['#3c3d42','#28292d']],strip:['Tronco de roble oscuro sin corteza','stripped_dark_oak_log','log',['#5f4629']],dlog:['Tronco de roble oscuro','dark_oak_log','log',['#3a2a18']],
black:['Hormigón negro','black_concrete','flat',['#191b20']],gravel:['Grava','gravel','cobble',['#8b8583']],moss:['Bloque de musgo','moss_block','noise',['#5d7a2e']],bamboo:['Tablones de bambú','bamboo_planks','planks',['#cdb04f']],
book:['Librería','bookshelf','brick',['#8d5a35','#c9a35c']],craft:['Mesa de trabajo','crafting_table','cobble',['#a9713f']],oven:['Horno','furnace','cobble',['#6f7176']],barrel:['Barril','barrel','planks',['#84603a']],
bslab:['Losa de abeto','spruce_slab','planks',['#7d5833'],'s'],qslab:['Losa de cuarzo','quartz_slab','flat',['#ece6dd'],'s'],pslab:['Losa de prismarina oscura','dark_prismarine_slab','brick',['#33594c','#294a3f'],'s'],tslab:['Losa de tejas de pizarra','deepslate_tile_slab','brick',['#3c3d42','#28292d'],'s'],
rug:['Alfombra roja','red_carpet','noise',['#a82a2a'],'k'],rugb:['Alfombra azul','blue_carpet','noise',['#35479f'],'k'],tatami:['Alfombra amarilla','yellow_carpet','noise',['#e3c55b'],'k'],
qpost:['Muro de ladrillos de piedra','stone_brick_wall','flat',['#8d9096'],'f'],dfence:['Valla de roble oscuro','dark_oak_fence','planks',['#4b3019'],'f'],
tulip:['Tulipán rosa','pink_tulip','flower',['#ee9cc2'],'p'],corn:['Aciano','cornflower','flower',['#4a6fe0'],'p']});
const stair=(k,n,id,kind,col)=>{BLOCKS[k]=[n,id,kind,col,'en'];for(const d in DIR)BLOCKS[k+'@'+d]=[n,`${id}[facing=${DIR[d]}]`,kind,col,'e'+d]};
stair('ps','Escaleras de prismarina oscura','dark_prismarine_stairs','brick',['#33594c','#294a3f']);stair('ds','Escaleras de roble oscuro','dark_oak_stairs','planks',['#4b3019']);stair('ss','Escaleras de abeto','spruce_stairs','planks',['#7d5833']);
stair('ts','Escaleras de tejas de pizarra','deepslate_tile_stairs','brick',['#3c3d42','#28292d']);stair('os','Escaleras de roble','oak_stairs','planks',['#b8905a']);stair('ks','Escaleras de ladrillos de piedra','stone_brick_stairs','brick',['#8d9096','#63666c']);
BLOCKS.door=['Puerta de abeto','spruce_door[facing=north]','planks',['#6b4726'],'ts'];BLOCKS['door@l']=['Puerta de abeto','spruce_door[facing=north,half=lower]','planks',['#6b4726'],'ts'];BLOCKS['door@u']=['Puerta de abeto','spruce_door[facing=north,half=upper]','planks',['#6b4726'],'ts'];
BLOCKS.bed=['Cama roja','red_bed','flat',['#b02c2c'],'b'];BLOCKS['bed@f']=['Cama roja','red_bed[facing=north,part=foot]','flat',['#b02c2c'],'b'];BLOCKS['bed@h']=['Cama roja','red_bed[facing=north,part=head]','flat',['#e9e4dc'],'b'];
BLOCKS.shut=['Trampilla de roble oscuro','dark_oak_trapdoor','planks',['#4b3019'],'tn'];BLOCKS['shut@s']=['Trampilla de roble oscuro','dark_oak_trapdoor[facing=south,open=true]','planks',['#4b3019'],'tn'];BLOCKS['shut@e']=['Trampilla de roble oscuro','dark_oak_trapdoor[facing=east,open=true]','planks',['#4b3019'],'tw'];

const plus=g=>Object.assign(g,{
 // Tejado a dos aguas con escaleras. ax: dirección de la cumbrera. over: no pisa lo que ya tapa otro tejado.
 roof(x0,x1,z0,z1,y,st,ridge,end,ax='x',over,o=1){const put=(x,yy,z,b)=>{if(over)for(let k=yy;k<yy+12;k++)if(g.has(x,k,z))return;g.s(x,yy,z,b)};
  const[u0,u1,v0,v1]=ax=='x'?[x0,x1,z0,z1]:[z0,z1,x0,x1],P=(u,yy,v,b)=>ax=='x'?put(u,yy,v,b):put(v,yy,u,b),[lo,hi]=ax=='x'?['@s','@n']:['@e','@w'];
  for(let i=0,a=v0-1,b=v1+1;a<=b;i++,a++,b--){for(const u of[u0,u1])for(let v=a+1;v<b;v++)if(!(ax=='x'?g.has(u,y+i,v):g.has(v,y+i,u)))P(u,y+i,v,end);
   for(let u=u0-o;u<=u1+o;u++)if(a==b)P(u,y+i,a,ridge);else{P(u,y+i,a,st+lo);P(u,y+i,b,st+hi)}}},
 hip(x0,z0,x1,z1,y,st,n,cap){for(let i=0;i<n&&x0<=x1&&z0<=z1;i++,x0++,x1--,z0++,z1--,y++){for(let x=x0;x<=x1;x++){g.s(x,y,z0,st+'@s');g.s(x,y,z1,st+'@n')}for(let z=z0+1;z<z1;z++){g.s(x0,y,z,st+'@e');g.s(x1,y,z,st+'@w')}}if(cap&&x0<=x1&&z0<=z1)g.box(x0,y,z0,x1,y,z1,cap)},
 climb(x,z,yf,yu,d,st='os'){const[dx,dz]={n:[0,-1],s:[0,1],e:[1,0],w:[-1,0]}[d];for(let i=0;i<yu-yf;i++){const X=x+dx*i,Z=z+dz*i,Y=yf+1+i;g.box(X,Y+1,Z,X,Math.min(Y+3,yu+1),Z);g.s(X,Y,Z,st+'@'+d)}},
 door(x,y,z){g.s(x,y,z,'door@l');g.s(x,y+1,z,'door@u')},bed(x,y,z){g.s(x,y,z,'bed@f');g.s(x,y,z-1,'bed@h')},
 // Ventanas en la fachada (+z) y en el lateral (+x), con contraventanas
 wz(x0,x1,y0,y1,z,sh){g.box(x0,y0,z,x1,y1,z,'glass');if(sh)for(let y=y0;y<=y1;y++){g.s(x0-1,y,z+1,'shut@s');g.s(x1+1,y,z+1,'shut@s')}},
 wx(z0,z1,y0,y1,x,sh){g.box(x,y0,z0,x,y1,z1,'glass');if(sh)for(let y=y0;y<=y1;y++){g.s(x+1,y,z0-1,'shut@e');g.s(x+1,y,z1+1,'shut@e')}},
 tree(x,z,h,r,leaf='leaf',lg='log'){g.box(x,1,z,x,h,z,lg);g.blob(x,h+1,z,r,leaf)},plant(k,...p){for(const[x,z]of p)if(!g.has(x,1,z))g.s(x,1,z,k)}});

globalThis.HOUSE={plus,stair};
const H=[
['victoriana','Mansión victoriana','bosque','imponente',g=>{
 g.box(0,0,0,28,0,25,'grass');g.box(12,0,20,13,0,25,'gravel');
 g.box(5,1,6,20,1,15,'sbrick');g.wall(5,2,6,20,10,15,'birch','quartz');g.box(6,1,7,19,1,14,'oak');g.box(6,6,7,19,6,14,'oak');g.wall(5,6,6,20,6,15,'quartz');g.box(6,11,7,19,11,14,'oak');
 for(const y of[3,8]){for(const x of[7,16])g.wz(x,x+1,y,y+1,15,1);for(const z of[9])g.wx(z,z+2,y,y+1,20,1);for(const x of[7,11,15])g.box(x,y,6,x+1,y+1,6,'glass');g.box(5,y,9,5,y+1,11,'glass')}g.wz(12,13,8,9,15,1);
 g.roof(5,20,6,15,11,'ps','prism','birch');
 g.box(9,7,16,15,10,16,'birch');g.box(9,7,16,9,10,16,'quartz');g.box(15,7,16,15,10,16,'quartz');g.box(9,6,16,15,6,16,'quartz');g.wz(11,13,8,9,16);g.box(10,7,15,14,10,15);g.box(10,6,15,14,6,15,'oak');
 g.roof(9,15,10,16,11,'ps','prism','birch','z',1);g.s(12,12,16,'glass');g.s(12,13,16,'glass');
 g.box(5,1,16,17,1,19,'spruce');for(const x of[5,9,15])g.box(x,2,19,x,4,19,'quartz');for(let x=5;x<=17;x++)for(let z=16;z<=19;z++)if(!g.has(x,5,z))g.s(x,5,z,z==19?'pslab':'prism');
 for(let x=6;x<=16;x++)if(!(x>10&&x<15)&&x!=9&&x!=15)g.s(x,2,19,'fence');for(const x of[11,12,13,14])g.s(x,1,20,'ks@n');
 g.box(12,2,15,13,3,15);g.door(12,2,15);g.door(13,2,15);g.s(10,4,17,'lamp');g.s(15,4,17,'lamp');
 g.disc(21,16,3,1,'sbrick');for(let y=2;y<=14;y++){g.disc(21,16,2,y);g.disc(21,16,3,y,y==6||y==11?'quartz':'birch',1);if(y!=6&&y!=11&&y!=2&&y!=14&&y!=5&&y!=10&&y!=7){for(const[x,z]of[[21,19],[24,16],[20,19],[22,19],[24,15],[24,17]])g.s(x,y,z,'glass')}}
 g.disc(21,16,2,6,'oak');g.disc(21,16,2,11,'oak');[4,4,3,3,2,2,1,1,0].forEach((r,i)=>g.disc(21,16,r,15+i,'prism'));g.box(21,24,16,21,25,16,'gold');
 g.box(18,2,15,19,3,15);g.box(18,7,15,19,8,15);
 g.box(7,2,7,8,19,7,'brick');g.s(7,2,8,'oven');g.box(6,2,14,6,4,14,'book');g.box(9,2,7,11,4,7,'book');g.box(10,2,10,13,2,12,'rug');g.s(15,2,8,'craft');g.s(16,2,8,'barrel');g.climb(14,13,1,6,'e');g.bed(8,7,10);g.bed(10,7,10);g.box(8,7,12,10,7,13,'rugb');g.box(16,7,7,18,9,7,'book');g.s(13,7,8,'lamp');g.s(12,2,8,'lamp');g.s(21,7,16,'lamp');g.s(21,12,16,'glow');
 for(let x=1;x<=27;x++)if(x<11||x>14)g.s(x,1,24,'dfence');for(let z=1;z<24;z++){g.s(27,1,z,'dfence');g.s(1,1,z,'dfence')}for(const x of[11,14]){g.box(x,1,24,x,2,24,'sbrick');g.s(x,3,24,'lamp')}
 for(let x=5;x<=17;x++)if((x<10||x>15)&&x!=17)g.s(x,1,20,'leaf');g.plant('tulip',[4,22],[6,22],[8,22],[17,22],[19,22]);g.plant('corn',[5,22],[7,22],[18,22],[24,21]);g.tree(3,10,5,2);g.tree(24,4,6,3)}],
['villa','Villa de los tres niveles','llanura','imponente',g=>{
 g.box(0,0,0,31,0,26,'grass');g.box(3,0,3,24,0,16,'calc');g.box(0,0,12,3,0,14,'gravel');
 g.wall(4,1,4,23,4,13,'white');g.box(5,1,13,14,4,13,'glass');for(const x of[8,11])g.box(x,1,13,x,4,13,'black');g.box(23,1,6,23,3,11,'glass');g.box(4,1,8,4,4,9,'strip');g.door(13,1,13);
 g.box(3,5,3,25,5,15,'white');g.wall(3,5,3,25,5,15,'black');
 g.box(10,5,6,29,5,17,'white');g.wall(10,6,6,29,9,17,'white');g.box(12,6,17,27,9,17,'glass');for(const x of[16,20,24])g.box(x,6,17,x,9,17,'black');g.box(29,6,9,29,9,15,'glass');g.box(29,6,12,29,9,12,'black');g.box(10,6,8,10,9,15,'strip');
 g.box(9,10,5,30,10,18,'white');g.wall(9,10,5,30,10,18,'black');g.box(11,5,18,28,5,19,'white');for(let x=11;x<=28;x++)g.s(x,6,19,'qpost');for(const z of[18]){g.s(11,6,z,'qpost');g.s(28,6,z,'qpost')}
 g.box(28,1,16,28,4,16,'black');g.box(28,1,7,28,4,7,'black');
 g.wall(13,11,7,21,13,13,'strip');g.box(14,11,13,20,13,13,'glass');g.box(21,11,9,21,13,11,'glass');g.box(12,14,6,22,14,14,'black');for(let x=10;x<=29;x++)g.s(x,11,18,'qpost');for(let z=14;z<18;z++)g.s(29,11,z,'qpost');g.door(18,11,13);
 for(const x of[24,26])g.box(x,11,8,x,11,12,'leaf');g.box(25,11,8,25,11,12,'bslab');
 g.box(3,0,18,18,0,25,'quartz');g.box(4,0,19,17,0,24,'water');g.box(19,0,18,26,0,25,'birch');for(const z of[20,23]){g.box(21,1,z,22,1,z,'qslab');g.s(23,1,z,'os@e')}
 g.box(24,0,4,30,0,15,'gravel');
 for(let i=0;i<4;i++)g.box(5+2*i,5+0,1,5+2*i,5,2,'black');
 g.box(6,1,5,11,1,5,'barrel');g.s(7,1,5,'oven');g.s(9,1,5,'craft');g.box(6,1,9,9,1,11,'rugb');g.box(6,1,8,9,1,8,'os@n');g.box(12,1,5,14,3,5,'book');g.climb(17,9,0,5,'e');g.box(16,1,6,16,4,6,'black');g.bed(25,6,10);g.bed(26,6,10);g.box(24,6,12,27,6,14,'rug');g.box(12,6,7,16,8,7,'book');g.box(12,6,12,14,6,14,'rugb');g.climb(17,14,5,10,'w');g.s(15,11,8,'craft');g.box(17,11,8,20,12,8,'book');
 for(const[x,y,z]of[[14,9,10],[22,9,12],[10,4,9],[20,4,11],[26,4,11],[16,13,10]])g.s(x,y,z,'lamp');
 for(let x=1;x<=30;x+=1)g.s(x,1,1,'leaf');g.tree(29,22,6,2);g.tree(1,20,5,1);g.plant('flower',[28,24],[30,19],[1,24],[1,17])}],
['casona','Casona medieval con establo','llanura','acogedor',g=>{
 g.box(0,0,0,30,0,25,'grass');g.box(9,0,17,10,0,25,'path');g.box(10,0,20,26,0,21,'path');
 g.box(4,0,5,15,0,15,'spruce');g.wall(4,1,5,15,4,15,'cobble','sbrick');g.box(3,5,4,16,5,16,'dark');
 const tim=(x0,z0,x1,z1,y0,y1)=>{g.wall(x0,y0,z0,x1,y1,z1,'plaster','dlog');for(let x=x0;x<=x1;x++)for(let z=z0;z<=z1;z++)if(x==x0||x==x1||z==z0||z==z1){g.s(x,y1,z,'strip');if((x-x0)%4==0&&(z==z0||z==z1)||(z-z0)%4==0&&(x==x0||x==x1))g.box(x,y0,z,x,y1,z,'dlog')}};
 tim(3,4,16,16,6,10);g.box(4,10,5,15,10,15,'spruce');
 for(const x of[5,9,13])g.wz(x,x,7,8,16,1);for(const z of[5,9,13]){g.wx(z,z+1,7,8,16);g.box(3,7,z,3,8,z+1,'glass')}for(const x of[5,13])g.wz(x,x+1,2,3,15);g.wx(8,10,2,3,15);
 g.roof(3,16,4,16,10,'ds','dark','plaster','z');for(const z of[4,16]){g.box(9,11,z,10,15,z,'dlog');g.box(9,13,z,10,14,z,'glass')}
 g.box(17,0,7,26,0,14,'cobble');g.wall(17,1,7,26,4,14,'cobble','dlog');g.roof(17,26,7,14,5,'ds','dark','spruce','x',1);
 for(const x of[18,22])g.box(x,1,14,x+2,3,14);g.box(21,1,14,21,4,14,'dlog');for(const x of[18,19,20,22,23,24])g.s(x,1,14,'fence');g.box(18,1,8,19,2,9,'hay');g.s(25,1,8,'hay');g.box(21,1,8,21,2,12,'fence');g.s(21,3,10,'lamp');g.wx(10,11,2,3,26);
 g.box(9,1,15,10,2,15);g.door(9,1,15);g.door(10,1,15);for(const x of[7,12]){g.box(x,1,17,x,3,17,'dlog');}g.box(6,4,16,13,4,18,'dslab');g.s(9,3,17,'lamp');
 g.box(2,0,8,2,17,10,'cobble');g.box(3,1,8,3,16,10,'cobble');g.box(2,18,9,2,18,9,'brick');g.box(4,1,9,4,2,9,'oven');
 g.box(6,1,8,10,1,11,'rug');g.box(12,1,8,12,1,10,'bslab');g.box(5,1,6,8,3,6,'book');g.box(13,1,6,14,2,6,'barrel');g.s(12,1,6,'craft');g.climb(13,12,0,5,'n');g.bed(6,6,8);g.bed(8,6,8);g.box(5,6,10,9,6,12,'rugb');g.box(5,6,5,5,8,5,'book');g.s(10,6,6,'lamp');g.s(10,9,12,'lamp');g.box(10,6,14,11,7,14,'barrel');
 g.disc(23,19,1,0,'cobble');for(let x=22;x<=24;x++)for(let z=18;z<=20;z++)g.s(x,1,z,x==23&&z==19?'water':'cobble');for(const x of[22,24])g.box(x,2,19,x,3,19,'fence');g.box(22,4,18,24,4,20,'dslab');
 g.box(14,0,22,20,0,24,'farm');g.box(17,0,22,17,0,24,'water');for(let x=14;x<=20;x++)for(let z=22;z<=24;z++)if(x!=17)g.s(x,1,z,'wheat');
 g.tree(27,4,6,3);g.pine(1,20,7);g.pine(28,18,6);g.plant('flower',[5,17],[14,18],[6,19],[12,18]);g.plant('corn',[4,18],[7,20],[13,19],[26,23]);g.s(8,1,24,'fence');g.s(8,2,24,'lamp');g.s(11,1,24,'fence');g.s(11,2,24,'lamp')}],
['japonesa','Casa japonesa con jardín','bosque','acogedor',g=>{
 g.box(0,0,0,30,0,26,'grass');g.box(4,0,17,27,0,25,'moss');
 g.box(3,1,3,22,1,16,'spruce');g.box(3,1,3,22,1,3,'stone');for(const x of[3,8,13,18,22])for(const z of[3,16])g.s(x,1,z,'stone');
 g.wall(5,2,5,20,5,14,'calc','dlog');for(const x of[9,12,16])g.box(x,2,14,x,5,14,'dlog');for(const z of[8,11])g.box(20,2,z,20,5,z,'dlog');
 for(let x=6;x<=19;x++)if(!g.has(x,2,14)||![9,12,16].includes(x)){g.s(x,3,14,'glass');g.s(x,4,14,'glass')}for(const z of[6,7,9,10,12,13]){g.s(20,3,z,'glass');g.s(20,4,z,'glass')}g.box(10,2,14,11,4,14);g.box(5,3,8,5,4,11,'glass');
 for(const x of[3,8,13,18,22])g.box(x,2,16,x,4,16,'strip');for(const z of[3,7,12])g.box(22,2,z,22,4,z,'strip');for(const x of[3])for(const z of[3,9])g.box(x,2,z,x,4,z,'strip');
 g.box(3,5,3,22,5,16,'dark');g.hip(2,2,23,17,5,'ts',4,'deep');
 g.wall(7,9,7,18,13,12,'calc','dlog');g.box(8,9,8,17,9,11,'spruce');for(const x of[9,12,15])g.wz(x,x+1,10,10,12);g.wx(9,10,10,10,18);g.box(8,9,12,17,9,12,'strip');
 g.hip(5,5,20,14,12,'ts',3);g.roof(8,17,8,11,15,'ts','deep','calc');for(const x of[7,18])g.s(x,18,9,'gold');
 for(const x of[2,23])for(const z of[2,17])g.s(x,6,z,'tslab');
 g.box(10,0,17,11,0,26,'gravel');g.s(10,1,17,'ks@n');g.s(11,1,17,'ks@n');
 g.box(6,2,6,8,2,9,'tatami');g.box(13,2,7,18,2,12,'tatami');g.box(15,2,9,16,2,10,'bslab');g.box(6,2,12,6,4,13,'book');g.box(10,2,6,11,2,6,'barrel');g.s(12,2,6,'oven');g.s(9,2,6,'craft');g.bed(18,2,7);g.box(17,2,6,17,2,6,'barrel');g.climb(7,8,1,9,'e');g.bed(16,10,10);g.box(8,10,10,8,11,11,'book');g.box(10,10,9,12,10,11,'rug');g.s(8,2,12,'lamp');g.s(14,10,9,'lamp');for(const x of[5,15,20])g.s(x,4,16,'lamp');
 for(let x=14;x<=25;x++)for(let z=18;z<=25;z++)if(Math.hypot((x-20)/5.4,(z-21.5)/3.4)<=1)g.s(x,0,z,'water');
 for(let x=19;x<=21;x++)for(let z=18;z<=25;z++)if(x!=21)g.s(x,1,z,z==18?'ks@s':z==25?'ks@n':'bslab');for(const z of[19,21,23]){g.s(18,1,z,'dfence')}
 for(const[x,z]of[[13,19],[25,18],[13,24]]){g.s(x,1,z,'qpost');g.s(x,2,z,'lamp')}
 for(const x of[8,13])g.box(x,1,26,x,5,26,'red');g.box(7,6,26,14,6,26,'red');g.box(8,4,26,13,4,26,'red');g.box(6,7,26,15,7,26,'dslab');
 g.tree(5,21,5,3,'cherry','dlog');g.tree(27,12,6,3,'cherry','dlog');for(let z=2;z<=24;z++)if(z%2)g.box(30,1,z,30,3+z%3,z,'bamboo');g.plant('tulip',[9,20],[8,23],[14,17],[26,21],[3,24]);g.box(1,1,1,1,1,24,'leaf')}],
['chalet','Chalet alpino','extremo','acogedor',g=>{
 g.box(0,0,0,27,0,25,'snow');g.box(11,0,17,13,0,25,'gravel');
 g.box(4,0,4,20,0,15,'spruce');g.wall(4,1,4,20,4,15,'cobble','sbrick');g.box(4,5,4,20,5,15,'spruce');g.box(3,5,16,21,5,18,'spruce');
 g.wall(4,6,4,20,9,15,'spruce','dlog');g.box(5,10,5,19,10,14,'spruce');
 g.box(8,6,15,16,9,15,'glass');for(const x of[8,12,16])g.box(x,6,15,x,9,15,'dlog');g.door(10,6,15);for(const x of[6,18])g.wz(x,x,7,8,15,0);for(const z of[6,10]){g.wx(z,z+2,7,8,20,1);g.wx(z,z+2,2,3,20);g.box(4,7,z,4,8,z+2,'glass')}
 g.roof(4,20,4,15,9,'ss','spruce','oak','z',0,2);g.box(9,11,15,15,14,15,'glass');for(let y=11;y<=16;y++)for(const z of[4,15])g.s(12,y,z,'dlog');for(const[x,y]of[[9,14],[15,14],[9,13],[15,13]])g.s(x,y,15,'oak');
 g.box(3,6,18,21,6,18,'fence');for(const z of[16,17]){g.s(3,6,z,'fence');g.s(21,6,z,'fence')}for(const x of[3,8,16,21])g.box(x,1,18,x,4,18,'dlog');for(const x of[6,18]){g.s(x,6,17,'leaf')}
 g.box(17,1,6,18,21,7,'cobble');g.box(17,1,8,18,1,8,'oven');
 g.box(11,1,15,12,2,15);g.door(11,1,15);g.door(12,1,15);g.wz(6,7,2,3,15);g.wz(16,17,2,3,15);g.s(9,4,17,'lamp');g.s(15,4,17,'lamp');
 g.box(13,1,9,17,1,11,'rug');g.box(12,1,9,12,1,11,'os@w');g.box(5,1,5,8,3,5,'book');g.box(5,1,12,5,2,14,'barrel');g.s(6,1,14,'craft');g.climb(6,7,0,5,'s');g.bed(9,6,7);g.bed(11,6,7);g.box(8,6,9,12,6,12,'rugb');g.box(14,6,5,16,8,5,'book');g.s(13,6,6,'lamp');g.s(12,9,10,'lamp');g.s(14,4,10,'lamp');
 g.box(23,1,6,24,2,11,'slog');g.box(23,3,7,24,3,10,'slog');g.box(22,4,5,25,4,12,'bslab');for(const z of[5,12])for(const x of[22,25])g.box(x,1,z,x,3,z,'fence');
 g.pine(1,3,8);g.pine(2,21,7);g.pine(24,16,9);g.pine(18,22,6);g.pine(25,2,6);g.box(6,1,21,7,1,22,'snow');g.s(9,1,22,'fence');g.s(9,2,22,'lamp');g.s(15,1,22,'fence');g.s(15,2,22,'lamp')}],
['lago','Casa del lago sobre pilotes','agua','acogedor',g=>{
 for(let x=0;x<=29;x++)for(let z=0;z<=27;z++)g.s(x,0,z,z<5+Math.round(1.5*Math.sin(x/4))?'grass':z<7+Math.round(1.5*Math.sin(x/4))?'sand':'water');
 for(const x of[6,11,17,22])for(const z of[7,12,18])g.box(x,0,z,x,2,z,'slog');
 g.box(4,3,5,24,3,20,'spruce');g.wall(4,3,5,24,3,20,'dark');
 g.wall(6,4,7,18,7,15,'calc','slog');g.box(6,4,7,18,4,7,'dark');g.box(9,4,15,15,7,15,'glass');g.box(12,4,15,12,7,15,'slog');g.door(10,4,15);g.wz(7,7,5,6,15);g.wz(17,17,5,6,15);g.box(6,5,9,6,6,12,'glass');for(const x of[8,12,15])g.box(x,5,7,x+1,6,7,'glass');
 g.box(5,8,6,19,8,16,'spruce');g.roof(6,18,7,15,8,'ts','deep','calc');g.box(6,8,7,18,8,15,'spruce');g.box(18,10,10,18,11,12,'glass');g.box(6,10,10,6,11,12,'glass');
 g.box(18,4,9,23,7,14,'calc');g.box(19,4,10,22,7,13);g.wall(18,4,9,23,7,14,'calc','slog');g.box(18,4,11,18,6,12);g.wz(20,21,5,6,14);g.wx(11,12,5,6,23);g.roof(19,23,9,14,8,'ts','deep','calc','x',1);g.box(19,7,10,22,7,13,'spruce');
 g.box(10,9,15,14,11,15,'calc');g.box(11,9,15,13,10,15,'glass');g.box(11,9,14,13,10,14);g.roof(10,14,11,15,11,'ts','deep','calc','z',1);
 for(let x=4;x<=24;x++)if(x<11||x>13)g.s(x,4,20,'fence');for(let z=5;z<20;z++){g.s(24,4,z,'fence');g.s(4,4,z,'fence')}
 for(const x of[4,10,14,24]){g.box(x,4,20,x,5,20,'slog');g.s(x,6,20,'lamp')}
 for(let i=0;i<2;i++)g.box(11,3-1-i,21+i,13,2-i,21+i,'ss@n');g.box(11,1,23,13,1,27,'bslab');for(const x of[10,14])for(const z of[23,27])g.box(x,0,z,x,2,z,'slog');g.s(10,3,27,'lamp');g.s(14,3,27,'lamp');
 g.box(17,1,23,20,1,24,'dslab');g.s(16,1,23,'ds@w');g.s(16,1,24,'ds@w');g.s(21,1,23,'ds@e');g.s(21,1,24,'ds@e');
 g.box(11,3,0,13,3,4,'spruce');for(let i=0;i<3;i++){g.box(11,1,i,13,3,i);if(i)g.box(11,1,i,13,i,i,'cobble');g.box(11,1+i,i,13,1+i,i,'ks@s')}g.box(11,4,7,12,5,7);
 g.box(16,4,8,17,13,8,'brick');g.s(16,4,9,'oven');g.box(8,4,11,11,4,13,'rugb');g.box(7,4,8,7,6,8,'book');g.box(7,4,14,7,4,14,'barrel');g.s(14,4,8,'craft');g.box(13,4,12,14,4,12,'bslab');g.climb(8,10,3,8,'e');g.bed(21,4,11);g.box(20,4,12,21,4,13,'rug');g.box(19,4,10,19,6,10,'book');g.s(15,7,12,'lamp');g.s(22,4,10,'lamp');g.bed(15,9,11);g.s(20,4,17,'os@s');g.s(21,4,17,'os@s');g.s(7,4,18,'leaf');g.s(22,4,18,'leaf');
 g.tree(3,2,6,2);g.pine(26,2,8);g.pine(20,1,6);g.plant('corn',[6,2],[8,1],[16,2]);g.plant('flower',[7,3],[23,3])}]];
BUILDS.unshift(...H.map(([id,name,bio,mood,fn])=>build([id,name,'Casas avanzadas',bio,mood,g=>fn(plus(g))])));
}
