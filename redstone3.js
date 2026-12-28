// Redstone básico: solo el mecanismo, sin edificio, para montarlo donde haga falta.
{
const lv='lev@f',L=[
['mluz','Lámpara con palanca','La palanca da señal al polvo y el polvo enciende la lámpara.',g=>{g.box(0,0,0,6,0,2,'stone');g.s(1,1,1,lv);g.box(2,1,1,4,1,1,'dust');g.s(5,1,1,'rlamp')},[{on:'Encender',off:'Apagar',act:[[1,1,1]]}]],
['mcable','Cable largo con repetidor','El polvo solo llega a 15 bloques. Detrás, sin repetidor, la lámpara no se enciende; delante, con repetidor, sí.',g=>{g.box(0,0,0,19,0,4,'stone');for(const z of[1,3]){g.s(0,1,z,lv);g.box(1,1,z,17,1,z,'dust');g.s(18,1,z,'rlamp')}g.s(14,1,3,'rep@e')},[{on:'Dar señal',off:'Quitar señal',act:[[0,1,1],[0,1,3]]}]],
['mnot','Inversor con antorcha','Hace lo contrario que la palanca: la lámpara está encendida hasta que la activas.',g=>{g.box(0,0,0,5,0,2,'stone');g.s(0,1,1,lv);g.box(1,1,1,2,1,1,'dust');g.box(3,1,1,4,1,1,'sbrick');g.s(3,2,1,'rt');g.s(4,2,1,'rlamp')},[{on:'Activar la palanca',off:'Quitar la palanca',act:[[0,1,1]]}]],
['mand','Cerradura de dos palancas','La lámpara solo se enciende con las dos palancas activadas. Cambia la lámpara por una puerta y tendrás una cerradura.',g=>{g.box(0,0,0,6,0,4,'stone');for(const z of[0,4]){g.s(0,1,z,lv);g.s(1,1,z,'dust');g.s(2,1,z,'sbrick');g.s(2,2,z,'rt')}g.box(2,1,1,2,1,3,'sbrick');g.box(2,2,1,2,2,3,'dust');g.s(3,1,2,'sbrick');g.s(3,2,2,'dust');g.box(4,1,2,5,2,2,'sbrick');g.s(4,3,2,'rt');g.s(5,3,2,'rlamp')},[{on:'Activar la palanca 1',off:'Quitar la palanca 1',act:[[0,1,4]]},{on:'Activar la palanca 2',off:'Quitar la palanca 2',act:[[0,1,0]]}]],
['mfarola','Farola automática','Se enciende sola de noche. Al colocar el sensor, haz clic derecho sobre él para invertirlo.',g=>{g.s(1,0,1,'stone');g.s(1,1,1,'sbrick');g.box(1,2,1,1,3,1,'qpost');g.s(1,4,1,'rlamp');g.s(1,5,1,'sens')},[{on:'Hacer de noche',off:'Hacer de día',night:1,act:[[1,5,1]]}]],
['mpuerta','Puerta de pistones 2 × 2','Se abre al pisar las placas. Tapa los pistones con el muro que quieras.',g=>{g.box(2,2,2,9,2,4,'stone');g.door2(5,3,3,'quartz','stone','sbrick',[[0,1,'plate'],[1,1,'plate'],[0,-1,'plate'],[1,-1,'plate']])},[{on:'Pisar las placas',off:'Salir de las placas',act:[[5,3,4],[6,3,4]]}],2],
['mpuente','Puente al aire libre','El suelo sale de los dos lados al mover la palanca. Sin techo ni paredes, solo con barandilla. Puede medir hasta 15 bloques de largo. Ponlo sobre un río, un foso o un barranco.',g=>{
 const x=3,l=9,z=4,e=z+l;g.box(0,2,0,7,2,z-1,'stone');g.box(0,2,e,7,2,e,'stone');g.bridge(x,2,z,l,'oak','stone','sbrick');
 for(const a of[-1,2])g.box(x+a,3,z-1,x+a,3,e,'fence');for(const a of[-3,-2,3,4])g.s(x+a,3,e,'fence');for(const a of[-2,3])g.s(x+a,3,z-1,'fence')},[{on:'Sacar el puente',off:'Esconder el puente',act:[[2,3,0]]}],2],
['mporton','Portón que sale del suelo y del techo','Cuatro bloques de ancho, con palanca por los dos lados.',g=>{g.box(1,2,1,8,2,5,'stone');g.gate(3,3,3,4,'iron','stone','sbrick')},[{on:'Cerrar el portón',off:'Abrir el portón',act:[[8,3,5]]}],2],
['mmuelle','Muelle con pasarela y farolas','Las farolas se encienden de noche y una palanca en la orilla saca la pasarela que lleva al embarcadero. Los postes van dentro del agua.',g=>{
 
 g.box(4,2,5,11,2,8,'spruce');g.box(5,2,14,10,2,22,'spruce');g.box(1,2,18,14,2,22,'spruce');for(const[x,z]of[[4,8],[11,8],[5,14],[10,14],[1,18],[14,18],[1,22],[14,22],[6,22],[9,22]])g.box(x,0,z,x,1,z,'slog');
 g.bridge(7,2,9,5,'oak','spruce','spruce');for(const x of[6,9])g.box(x,3,8,x,3,14,'fence');for(const x of[5,10])g.s(x,3,14,'fence');
 for(const[x,z]of[[5,17],[10,17],[1,18],[14,18],[1,22],[14,22]]){g.box(x,3,z,x,4,z,'fence');g.s(x,5,z,'rlamp');g.s(x,6,z,'sens')}
 for(let z=19;z<22;z++){g.s(1,3,z,'fence');g.s(14,3,z,'fence')}g.box(7,1,23,8,1,23,'bslab');g.box(12,3,19,13,3,19,'barrel');g.s(13,4,19,'barrel');g.s(2,3,19,'chest@s')},
 [{on:'Sacar la pasarela',off:'Esconder la pasarela',act:[[6,3,5]]},{on:'Hacer de noche',off:'Hacer de día',night:1,act:[[5,17],[10,17],[1,18],[14,18],[1,22],[14,22]].map(([x,z])=>[x,6,z])}]],
['mmuelle2','Muelle sencillo con pasarela','Una palanca saca la pasarela o la esconde para que nadie entre al muelle. Los postes van dentro del agua; alárgalos hasta el fondo.',g=>{
 g.box(4,2,5,11,2,8,'spruce');g.box(6,2,13,9,2,19,'spruce');for(const[x,z]of[[4,8],[11,8],[6,13],[9,13],[6,19],[9,19]])g.box(x,0,z,x,1,z,'slog');
 g.bridge(7,2,9,4,'oak','spruce','spruce');for(const x of[6,9]){g.box(x,3,8,x,3,13,'fence');g.s(x,3,19,'fence');g.s(x,4,19,'lamp')}},
 [{on:'Sacar la pasarela',off:'Esconder la pasarela',act:[[6,3,5]]}]],
['mhorno','Horno automático','Arriba, lo que quieres fundir; detrás, el carbón; delante y abajo sale el resultado. Repítelo al lado tantas veces como quieras.',g=>{g.box(0,0,0,2,0,3,'stone');g.s(1,1,1,'hop@s');g.s(1,1,2,'chest@s');g.s(1,2,1,'oven@s');g.s(1,3,1,'hop@d');g.s(1,4,1,'chest@s');g.s(1,1,0,'sbrick');g.s(1,2,0,'hop@s');g.s(1,3,0,'chest@s')},null],
['mcana','Granja de caña automática','Ocho cañas en fila. El observador ve crecer la caña, el pistón la corta y el agua la lleva al cofre.',g=>{g.box(0,0,0,9,0,5,'stone');g.box(0,1,0,9,1,5,'stone');for(let i=0;i<8;i++){const x=1+i;g.box(x,2,0,x,3,0,'sbrick');g.s(x,4,0,'dust');g.s(x,2,1,'sbrick');g.s(x,3,1,'pis@s');g.s(x,4,1,'obs@s');g.s(x,1,2,'dirt');g.box(x,2,2,x,4,2,'cane');g.s(x,1,3,i?'flow@'+i:'src')}g.s(8,0,3,'hop@s');g.s(8,0,4,'hop@s');g.box(8,0,5,8,1,5);g.s(8,0,5,'chest@s')},[{on:'Cosechar',once:1,act:[1,2,3,4,5,6,7,8].map(x=>[x,4,1])}]]];
const N={puerta:'mpuerta',biblioteca:'mpuerta',montana:'mpuerta',canon:'mpuente',fortaleza:'mporton',fundicion:'mhorno',cana:'mcana'};
for(const b of BUILDS)if(N[b.id])b.mini=N[b.id];
BUILDS.push(...L.map(([id,name,note,fn,rs,gy])=>{const b=build([id,name,'Redstone básico','llanura','útil',g=>fn(MECH(g))],null);b.v=RS.sim(b.v).out();b.sub=gy||0;b.note=note;b.rs=rs;b.base=1;return b}));
}
