'use strict';
// Inner artwork for the 100 × 100 object cards, in the order used by KK.themes.
const ObjectArt = (() => {
  const ink = '#263557', white = '#fff';
  const path = (d,fill,stroke='none',w=3) =>
    `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const line = (d,color=ink,w=3) => path(d,'none',color,w);
  const oval = (x,y,rx,ry,fill,stroke='none',w=3) =>
    `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const dot = (x,y,r,color,stroke,w) => oval(x,y,r,r,color,stroke,w);
  const box = (x,y,width,height,r,fill) =>
    `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="${r}" fill="${fill}"/>`;
  const group = (transform,art) => `<g transform="${transform}">${art}</g>`;
  const mirror = art => art + group('translate(100 0) scale(-1 1)',art);
  const eye = (x,y,r=3.8) => oval(x,y,r,r*1.27,ink)+dot(x-r*.25,y-r*.52,r*.33,white);
  const smile = (x,y,k=1) => group(`translate(${x} ${y}) scale(${k})`,
    eye(-13,0)+eye(13,0)+line('M-5 5Q0 12 5 5')+
    oval(-20,6,5,3,'#ff948e')+oval(20,6,5,3,'#ff948e'));
  const leaf = (d,vein) => path(d,'#52c679','#24955e',2.5)+line(vein,'#259d61',2.4);
  const wheel = (x,y,r) => dot(x,y,r,ink)+dot(x,y,r*.62,'#b6daf8')+dot(x,y,r*.3,'#5a729e');
  const stem = (x,y) => line(`M${x} ${y}q-3 -12 5 -18`,'#895031',6);

  // Polar expedition
  const penguin =
    mirror(oval(32,86,15,7,'#f9a032')+
      path('M26 37Q8 44 6 69Q10 76 25 63Z','#31496d'))+
    path('M18 61C18 43 17 8 49 8C83 8 82 43 82 61Q82 87 50 87Q18 87 18 61','#28395e')+
    path('M50 31C26 7 19 46 27 55C16 88 84 88 73 55C81 46 74 7 50 31','#e0f5ff')+
    oval(50,59,23,19,white)+mirror(dot(36,40,10,white)+eye(36,39)+oval(31,47,5,3,'#ffa0a1'))+
    path('M40 46Q50 39 60 46Q53 58 40 46','#ffae30','#f58b23',2)+
    path('M25 56Q48 66 75 56L72 65Q48 75 28 65Z','#35bbd7')+
    box(57,62,11,18,4,'#188ec3')+line('M60 74H65','#91f1f5');
  function bear(polar) {
    const fur = polar ? '#fbfeff' : '#c5773e', shadow = polar ? '#bedcf2' : '#904827';
    return mirror(dot(22,25,15,fur,shadow)+dot(22,25,8,polar?'#ffd3cc':'#87482e'))+
      path('M50 16C75 16 85 34 89 55C97 98 3 98 11 55Q17 16 50 16Z',fur,shadow,3.8)+
      mirror(eye(32,48,4.5)+oval(24,57,6,3.6,'#ffa09a'))+
      oval(50,64,18,15,polar?'#e2eff8':'#ffe3af')+
      path('M41 57C41 52 59 52 59 57Q57 64 50 64Q43 64 41 57',ink)+
      line('M50 62V67M42 67Q46 73 50 67Q54 73 58 67',ink,2.7)+
      (polar ? path('M22 78Q50 89 78 78L75 89Q50 98 25 89Z','#58b5f7')+
        line('M35 84L34 89M49 86V91M63 84L64 89',white,4) :
        path('M38 27Q46 17 63 24Q48 27 47 34L44 28Z','#df9954'));
  }
  const seal =
    path('M63 55Q66 32 79 34Q86 36 80 51Q93 41 96 50Q96 65 71 70Z','#8bb9d5','#5878a1')+
    path('M10 53C6 25 41 7 58 36Q66 53 80 57Q93 81 49 82Q11 82 10 53Z','#bce0ee','#6487ae')+
    path('M16 59Q25 49 43 58Q56 73 74 68Q59 86 27 75Q20 72 16 59','#e9f8fd')+
    path('M41 68Q57 69 61 80Q45 90 37 75','#90c0dd','#6487ae',2.5)+
    dot(62,51,4,'#88b1cf')+dot(69,57,3,'#88b1cf')+dot(58,57,2.5,'#88b1cf')+
    eye(23,41)+eye(47,39)+oval(35,50,4.5,3,ink)+
    line('M30 55Q34 60 36 54Q39 59 43 54M23 51L7 49M23 55L8 59M47 50L61 47M47 54L60 57',ink,2.2);
  const whale =
    path('M59 61Q75 65 79 43Q67 37 68 25Q81 24 85 35Q88 26 96 25Q98 38 88 45Q90 85 48 87Q6 90 6 58Q6 32 34 32Q61 32 59 61Z','#478ae5','#2862bc')+
    path('M9 65Q41 80 76 69C64 88 15 92 9 65','#d0f4fb')+
    path('M41 59Q66 60 60 74Q42 74 41 59','#306ec9')+
    eye(27,51,4.6)+oval(31,60,6,3.3,'#ff9297')+line('M10 58Q14 64 21 59',ink,2.8)+
    line('M34 26Q33 13 21 16M36 26Q40 10 53 16M35 22V8','#36c1e7',5)+
    dot(19,17,4,'#36c1e7')+dot(54,17,4,'#36c1e7');

  // Fruit stall
  const strawberry =
    path('M50 24C85 13 96 43 75 72Q51 111 25 72C4 43 15 13 50 24Z','#eb414f','#c62b47')+
    path('M49 28Q97 22 67 70Q46 99 23 64Q4 21 49 28','#ff605e')+
    mirror(oval(29,39,2.3,4,'#ffecaf')+oval(27,64,2.3,3.8,'#ffecaf')+oval(41,77,2.2,3.4,'#ffecaf'))+
    oval(50,41,2.2,3.6,'#ffecaf')+smile(50,54)+
    path('M50 20Q37 4 22 10L32 22L16 29Q30 35 39 30L49 39L58 29Q72 34 84 27L66 21L75 10Q60 6 50 20','#54c975','#2c9654')+
    line('M50 21L55 8','#29915c',5);
  const banana =
    path('M12 56Q39 72 61 48Q74 31 71 15L81 14Q104 56 61 81Q29 97 8 64Z','#ffb434','#de9025')+
    path('M12 58Q66 77 74 18L79 17Q89 63 51 77Q26 85 12 58','#ffe458')+
    line('M21 66Q36 75 54 64','#fff8b6',4)+
    path('M69 17L66 8L80 6L83 15Z','#905538')+
    path('M7 59L13 56L17 65L10 69Z','#794635')+
    group('rotate(-34 65 58)',smile(65,58,.64));
  const apple =
    stem(50,32)+leaf('M48 24Q43 6 20 9Q24 28 48 24','M45 22L30 14')+
    path('M50 31C27 15 4 33 12 59Q23 96 46 89Q50 87 54 89Q77 96 88 59C96 33 73 15 50 31Z','#fa484c','#ce2a43')+
    path('M49 35Q73 19 83 41Q78 82 49 84Q10 80 15 45Q25 25 49 35','#ff6361')+
    line('M23 49Q24 40 33 39','#ffd6cd',5)+smile(51,58,1.07);
  const grape = (x,y,c) => dot(x,y,14,c,'#6145b1',2.5)+oval(x-5,y-5,3,2.5,'#d9caff');
  const grapes =
    stem(48,30)+leaf('M51 20Q66 0 86 13Q82 34 51 20','M54 20L77 15')+
    grape(50,79,'#8556d3')+grape(37,63,'#9674ea')+grape(63,63,'#7842c6')+
    grape(25,42,'#a980e9')+grape(74,42,'#ae8aef')+
    grape(38,30,'#a778e8')+grape(61,30,'#9666e2')+
    dot(50,48,19,'#bb94fc','#7352bf')+smile(50,46,.63);

  // Vehicles
  const train =
    dot(18,15,9,'#aec5d8')+dot(31,13,7,'#cfdfeb')+dot(41,10,4,'#adc2d9')+
    box(18,28,14,27,4,'#334974')+box(13,24,24,9,4,'#516595')+
    box(49,18,39,52,6,'#e94156')+box(44,12,48,11,5,'#fc6364')+
    box(56,28,25,24,5,'#a1ebf5')+line('M62 43L71 34','#e9feff',5)+
    box(11,41,44,29,8,'#319ada')+box(49,41,7,26,3,'#5ec7f7')+
    box(7,47,8,14,4,'#ffcb36')+smile(33,53,.62)+
    box(7,64,85,11,5,'#ffb62f')+path('M12 69L3 85H30V69Z','#f05a52')+
    wheel(30,78,13)+wheel(68,74,18)+line('M30 78L68 74','#dae3ef',5);
  const car =
    path('M12 49L24 45Q32 17 47 17H59Q73 17 80 44L89 48Q96 51 94 68Q93 73 87 73H12Q5 73 5 64V56Q6 51 12 49Z','#f64d54','#c83948')+
    path('M29 44Q36 23 47 23H49V44ZM55 23H60Q69 23 74 44H55Z','#a5ecfe')+
    line('M37 39L43 30M60 37L64 32',white,4)+
    box(8,53,12,9,4,'#ffe478')+box(82,53,10,8,4,'#ffcb7e')+
    line('M8 67H91','#d5394a',4)+wheel(25,73,13)+wheel(74,73,13)+smile(50,55,.77);
  const bike =
    mirror(dot(23,62,19,'#def8fe',ink,5)+line('M23 45V79M6 62H40M11 50L35 74M11 74L35 50','#99cbea',2.5))+
    line('M23 62L36 39L48 62H23ZM48 62L66 37L36 39M64 28L77 62','#eb554a',5)+
    line('M48 62L33 28M67 37L60 22H76',ink,4.5)+box(22,24,23,9,4,ink)+
    dot(48,62,7,'#fcac24',white,2)+dot(23,62,4,'#3496db')+dot(77,62,4,'#3496db')+
    line('M48 62L54 72H61',ink,3.5)+line('M70 22H79','#f49333',6);
  const airplane = group('rotate(-20 50 50)',
    path('M45 44L28 11H43L69 44Z','#548df2','#3465c8')+
    path('M13 55L6 30H16L30 44H76Q88 44 96 55Q98 64 84 64H31Q19 64 13 55Z','#fcfdff','#517bb3')+
    path('M8 31H16L25 42H11Z','#ff6457')+
    path('M78 47Q85 47 91 55H75Q72 51 78 47Z','#36b8df')+
    line('M18 55H34','#ec565c',5)+
    [42,53,64].map(x => dot(x,52,3.6,'#339ddb')).join('')+
    path('M44 60L23 86H40L69 60Z','#669ffb','#316ad0')+
    path('M32 76L25 85H39L49 76Z','#ff695d'));

  // Woodland friends
  const fox =
    mirror(path('M12 51Q4 31 10 8Q28 11 41 31Z','#ff9140','#c8542d')+
      path('M16 40L15 18L34 35Z','#693c39'))+
    path('M50 23Q76 23 87 48L95 63L77 70Q61 87 50 87Q39 87 23 70L5 63L13 48Q24 23 50 23Z','#ff8d36','#cf552c')+
    path('M9 61Q26 48 50 71Q74 48 91 61L75 68Q57 85 50 85Q43 85 25 68Z','#ffefcf')+
    mirror(eye(31,47,4.5)+oval(24,56,6,3,'#ff9d90'))+
    path('M41 66Q50 62 59 66Q55 76 50 76Q45 76 41 66',ink)+line('M43 76Q50 83 57 76',ink,2);
  const owl =
    mirror(path('M20 36L12 10L43 25Z','#a25e3c','#743a34')+
      oval(36,85,11,6,'#ed992e'))+
    path('M50 19C13 19 8 44 14 65Q20 86 50 86Q80 86 86 65C92 44 87 19 50 19Z','#ab6141','#763d37')+
    oval(50,62,25,22,'#ffdda1')+mirror(
      path('M17 45Q3 59 13 77Q30 76 33 53Z','#814332')+
      dot(33,43,19,'#fff4dc')+dot(33,43,12,'#f9b445')+eye(33,43,7)+
      line('M36 67Q41 74 46 67','#bc703c',3))+
    line('M45 75Q50 82 55 75','#bc703c',3)+path('M42 54L50 64L58 54L50 49Z','#f59723');
  const squirrel =
    path('M61 80C79 91 98 65 92 34C90 6 58 4 56 23Q54 39 74 37Q75 23 67 26C79 18 86 45 58 52Z','#f39241','#ac5427')+
    path('M66 76Q94 65 85 36Q86 54 66 58Z','#ffd092')+
    oval(41,68,24,22,'#db742f','#a24e30')+oval(41,70,16,17,'#ffe1a6')+
    path('M15 37L17 12Q28 13 33 22Q46 19 49 11L54 33Q63 58 34 58Q5 58 15 37Z','#f99742','#af582e')+
    oval(35,48,18,9,'#ffedc5')+eye(24,36,3.5)+eye(46,36,3.5)+
    oval(35,44,4,3,ink)+line('M31 49Q35 53 39 49',ink,2.5)+
    oval(27,86,12,6,'#b25a29')+oval(56,86,11,6,'#b25a29')+
    path('M14 62Q17 87 31 82Q43 74 37 62Z','#b56c35','#7d4424')+
    line('M19 59L16 52','#784123',4)+box(9,57,30,10,5,'#794529')+
    oval(42,65,9,6,'#ffad62','#a6542c',2);

  // Flower garden
  const blossom = (petals, color, edge, center, ring, radius, width, height) =>
    line('M50 44V91','#318c50',6)+
    mirror(leaf('M49 86Q25 89 19 68Q42 65 49 86','M48 85L30 73'))+
    Array.from({length:petals},(_,i) => group(`rotate(${i*360/petals} 50 38)`,
      oval(50,38-radius,width,height,color,edge,2.2))).join('')+
    dot(50,38,20,center,ring,3)+smile(50,35,.68);
  const sunflower = blossom(13,'#ffde3f','#f5a522','#c88144','#93542c',23,9,13);
  const tulip =
    line('M50 48V90','#26864c',6)+
    leaf('M49 91Q14 85 17 55Q43 59 49 91','M47 88L27 68')+
    leaf('M51 86Q82 83 85 52Q55 54 51 86','M54 83L75 63')+
    path('M19 15Q29 15 37 27Q43 12 50 7Q57 12 63 27Q71 15 81 15L79 43Q78 62 50 62Q22 62 21 43Z','#ff76a7','#d84779')+
    path('M23 23Q53 40 76 24Q66 61 43 59Q23 57 23 23','#ff95b6')+smile(50,41,.87);
  const daisy = blossom(8,'#fff','#85aece','#ffdf42','#f7af2c',22,10.5,13.8);
  const cactus =
    path('M35 76V63Q9 63 9 42V32Q16 21 25 32V42Q25 48 35 48V23C35 1 66 1 66 23V39Q75 39 75 30V21Q83 11 91 21V32Q91 55 66 55V76Z','#64cc77','#288d56')+
    line('M42 25V33M58 26V33M16 35V43M83 25V33','#b1f998',3.5)+smile(50,46,.6)+
    path('M25 71L31 89Q32 94 39 94H61Q68 94 69 89L75 71Z','#f58957','#c05236')+
    box(21,64,58,13,5,'#fead65')+line('M29 70H48','#ffe0b8',3.5)+
    dot(65,13,7,'#ff6294')+dot(73,10,6,'#ff83b3')+dot(73,18,6,'#fa4581')+dot(69,14,4,'#ffdc50');

  // Workshop
  const robot =
    line('M50 32V15',ink,6)+dot(50,12,8,'#ffbf2c','#eb8d20')+dot(48,10,3,white)+
    box(4,42,92,25,8,'#6b50da')+box(12,25,76,59,19,'#5142ad')+
    box(15,27,70,53,18,'#cbd4ff')+box(16,27,68,49,17,white)+
    box(22,36,56,33,13,'#2d315f')+
    mirror(box(34,45,7,12,3.5,'#6ff8ff')+line('M31 59H37','#ff9db0',3))+
    line('M45 55Q50 63 55 55','#73fcff',3.2);
  const gear =
    Array.from({length:8},(_,i) => group(`rotate(${i*45} 50 50)`,box(41,4,18,23,4,'#577fb6'))).join('')+
    dot(50,50,35,'#577fb6')+
    Array.from({length:8},(_,i) => group(`rotate(${i*45} 50 50)`,box(44,7,12,16,3,'#96c3ec'))).join('')+
    dot(50,50,31,'#96c3ec')+dot(50,50,20,'#6382b1')+dot(50,50,14,'#edfaff')+
    line('M25 44Q29 28 45 25','#d3e9ff',4.5);
  const battery =
    box(38,4,24,15,5,'#557090')+box(23,12,54,82,11,'#254e57')+
    box(27,16,46,74,8,'#61cf6d')+box(29,18,42,14,6,'#b7f9c4')+
    line('M44 25H56M50 19V31',white,4)+line('M44 80H56',white,4)+
    path('M55 34L36 57H47L43 72L64 48H52Z','#ffed66','#fff9cb',2.5);
  const bulb =
    mirror(line('M11 18L17 24M5 43H12M10 67L17 61','#fab326',5))+
    box(35,68,30,24,8,'#536f9e')+box(42,85,16,11,5,'#354c77')+
    path('M35 72C35 62 20 58 20 37C20 -3 80 -3 80 37C80 58 65 62 65 72Z','#ffdf44','#f5a422',3.5)+
    path('M39 66Q37 55 29 48Q19 22 46 12Q70 8 75 33Q79 52 59 67Z','#ffec78')+
    line('M31 31Q33 22 43 20','#fffce2',5)+smile(50,42,.85)+
    line('M37 76H63M39 83H61','#a9c8ed',4);
  return [
    [penguin,bear(true),seal,whale],
    [strawberry,banana,apple,grapes],
    [train,car,bike,airplane],
    [fox,bear(false),owl,squirrel],
    [sunflower,tulip,daisy,cactus],
    [robot,gear,battery,bulb]
  ];
})();
