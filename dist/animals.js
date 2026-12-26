'use strict';
// Original 100-unit illustrations in theme/object order. Fragments can be
// repeated on the same board without sharing IDs, masks or external resources.
const AnimalArt = (() => {
  const ink = '#233756', cream = '#fff5d9', white = '#fff', blush = '#ff8291';
  const path = (d, fill, stroke = 'none', width = 3) =>
    `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const line = (d, stroke = ink, w = 3) => path(d, 'none', stroke, w);
  const oval = (x, y, a, b, fill, stroke = 'none', width = 3) =>
    `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
  const dot = (x, y, r, c, s, w) => oval(x,y,r,r,c,s,w);
  const both = svg => svg + `<g transform="translate(100 0) scale(-1 1)">${svg}</g>`;
  const eye = (x,y,r=4) => oval(x,y,r,r*1.16,ink) + dot(x-r*.26,y-r*.38,r*.33,white);
  const cheek = (x,y,r=5,c=blush) => oval(x,y,r,r*.58,c);
  const smile = (x,y,w=6) => line(`M${x-w} ${y}q${w} ${w*1.1} ${w*2} 0`,ink,2.8);
  const face = (y,d=13) => both(eye(50-d,y)+cheek(46-d,y+7)) + smile(50,y+5);
  const muzzle = (y, c=ink) => path(`M44 ${y}q6 -3 12 0q0 5 -6 6q-6 -1 -6 -6`,c)
    +line(`M50 ${y+5}q-6 7 -11 1M50 ${y+5}q6 7 11 1`,ink,2.4);
  const fluff = (x,y,r,amount,size,c) => Array.from({length:amount},(_,i)=>{
    const angle = i * 2 * Math.PI / amount;
    return dot(Math.round(x + Math.cos(angle)*r),Math.round(y + Math.sin(angle)*r),size,c);
  }).join('') + dot(x,y,r,c);
  const ears = (d, y, r, color, inside) => both(dot(50-d,y,r,color) + dot(50-d,y,r*.61,inside));
  const feline = (fur,inside) => both(path('M18 46Q9 8 21 13Q37 18 43 32Z',fur)
    +path('M22 36L20 21Q26 22 35 32Z',inside)) + oval(50,56,39,34,fur);
  const sparkle = (x,y,r,c) => path(`M${x} ${y-r}q1 ${r-1} ${r} ${r}q-${r-1} 1 -${r} ${r}q-1 -${r-1} -${r} -${r}q${r-1} -1 ${r} -${r}`,c);

  const lion = fluff(50,53,32,12,14,'#b94d25') + fluff(50,49,32,12,14,'#ed7331')
    + ears(26,28,12,'#ffcb4e','#b85430') + oval(50,52,33,31,'#ffcb4e')
    + path('M36 18Q48 13 54 22Q63 19 64 23Q55 24 51 34L47 28L40 32Z','#e16a26')
    + both(oval(41,64,12,11,cream)+eye(36,49)+cheek(30,57))
    + muzzle(57,'#763421');
  const elephant = both(path('M43 30C8 -3 -6 28 9 65Q21 87 40 68Z','#6e99cd')
    + path('M33 33Q6 11 13 48Q16 70 35 64Z','#c3b4e5'))
    + oval(50,46,29,32,'#96bee7')
    + both(path('M35 61Q29 76 22 74Q24 84 40 72Z',cream))
    + path('M42 61L42 80C42 99 77 98 80 81Q81 75 73 75L68 81Q59 85 59 75L59 61','#96bee7')
    + line('M42 69L51 69M43 76L51 76M46 83L53 82','#648ab9',2.6)
    + both(eye(37,48)+cheek(32,57)) + line('M35 27Q41 21 49 21','#c5def6',4);
  const giraffe = path('M38 56L35 88Q48 99 67 88L62 56','#f1a337')
    + path('M41 64L41 90Q47 94 56 92L55 63','#ffd563')
    + dot(42,83,5,'#bd612a')+dot(59,77,4,'#bd612a')
    + both(line('M39 33L36 12','#ec9c2c',7)+dot(35,11,6,'#8f4e2d')
      +path('M30 32Q4 12 6 27Q9 44 28 41Z','#ffbf48')+line('M14 29L25 35','#c96a30',5))
    + oval(50,43,27,27,'#ffc94f')
    + both(path('M25 33Q36 23 36 34Q34 40 23 40Z','#bd612a')+eye(38,44))
    + dot(51,26,6,'#c86a33') + oval(50,59,26,15,'#ffe8af')
    + both(oval(42,56,2.7,3.3,'#9d542d')+cheek(32,61,4)) + smile(50,62);
  const zebra = both(path('M24 39C-7 4 17 1 38 29Z',ink)+path('M23 30L16 17Q21 16 31 29Z','#f3a4ad'))
    +path('M31 29Q31 13 29 7L43 13L45 4L56 12L68 8L68 28Z',ink)
    +oval(50,53,31,35,white,ink)
    +both(path('M22 39L39 33L27 30M20 47L32 51L20 55M33 23L43 36L41 19',ink)
      +eye(38,46)+cheek(32,54,4))
    +path('M45 18L50 39L56 18Z',ink)+oval(50,70,31,19,'#455570')
    +both(oval(39,65,3,4,ink))+line('M42 75Q50 83 58 75',white,3);

  const whale = path('M56 58Q80 64 80 46Q64 44 64 30Q80 28 84 37Q87 24 97 24Q98 40 89 45C89 72 72 87 43 87Q5 87 5 58Z','#337ace')
    +oval(38,57,33,29,'#4dacf3')+path('M7 68Q30 82 69 72C60 91 18 95 7 68Z','#c1efff')
    +path('M47 64Q57 70 71 62Q69 79 52 77Z','#367cd5')
    +eye(27,53,5)+cheek(19,62)+smile(39,60)
    +line('M35 24Q32 13 22 16M41 22Q43 9 53 10','#2dc8e6',5)+dot(61,13,3.5,'#2dc8e6')+dot(20,7,3,'#2dc8e6');
  const octopus = both(line('M35 52C36 74 18 89 11 68M42 64Q43 88 29 85','#c14285',14)
    +line('M35 48C36 70 18 85 11 64M42 60Q43 84 29 81','#fa74ae',14))
    +oval(50,41,35,34,'#fc75ad')+line('M27 28Q31 20 41 17','#ffb9d9',6)
    +face(43,15)+both(dot(15,70,2.3,'#ffd5e6')+dot(22,71,2.3,'#ffd5e6'));
  const fish = path('M62 46Q83 51 92 30C99 35 97 68 92 73Q80 58 64 60Z','#ff8951')
    +path('M22 36Q39 5 64 14L54 36M30 70Q49 90 58 84L52 67','#f4763d')
    +oval(41,51,36,27,'#ffb62c')
    +path('M37 24Q28 49 37 78Q46 79 50 77Q42 49 50 25Z',cream)
    +path('M58 27Q52 51 59 74Q67 70 70 66Q65 50 69 34Z','#fff7da')
    +path('M40 52Q58 43 60 57Q55 68 40 56Z','#f37936')
    +eye(21,44,5)+cheek(25,55,4)+line('M7 57Q13 62 17 56',ink,2.5)+dot(12,22,5,'#62d8ec')+dot(20,12,3,'#62d8ec');
  const crab = both(line('M26 60L14 63L8 73M30 67L20 76L19 84M36 70L32 84','#d84937',6)
    +line('M30 56Q13 52 15 33','#f76f45',8)
    +path('M13 16L16 28L29 19C37 45 3 50 3 31Q4 21 13 16Z','#f85f42')
    +line('M35 46V34','#e95336',8)+dot(35,33,10,white,'#e95336',3.5)+eye(36,32,4))
    +oval(50,59,34,19,'#f44e36')+oval(50,55,34,18,'#ff7352')
    +both(cheek(31,57,6,'#ffad99'))+smile(50,55,8);

  const butterfly = both(
    path('M49 55C25 61 8 42 6 23C3 2 32 8 45 36Z','#814dc8')
    +path('M46 51Q9 41 13 19Q27 14 42 38Z','#b583f2')
    +path('M48 48C19 42 4 79 22 86Q44 92 49 57Z','#ec589d')
    +oval(29,67,11,12,'#ffade2')+dot(24,31,8,'#ffda57')+dot(31,67,5,'#ffefab')
    +line('M49 33Q48 20 39 14',ink,3)+dot(38,13,3.4,ink))
    +oval(50,59,8,24,'#494271')+dot(50,39,15,'#61508e')
    +both(oval(44,37,2,3,white)+oval(40,42,2.4,1.6,blush))+line('M47 43Q50 46 53 43',white,1.8);
  const bee = oval(60,29,13,20,'#c5f5fc','#56bcda')+oval(76,34,14,16,'#d5f8fe','#56bcda')
    +path('M80 47L98 59L80 68Z',ink)+oval(57,58,33,25,'#ffca3b')
    +path('M58 33Q75 57 58 83L68 82Q85 56 69 35Z',ink)
    +path('M80 40Q92 57 80 76C93 69 95 50 80 40Z',ink)
    +line('M27 39L15 24M38 39L43 20',ink,3.3)+dot(14,23,4,ink)+dot(43,20,4,ink)
    +dot(32,56,26,'#ffda52')+eye(21,52)+eye(42,52)+cheek(16,59,4)+cheek(47,59,4)+smile(31,60);
  const ladybug = both(line('M31 27L23 13M23 43L11 40M20 57H7M23 70L13 77',ink,5)+dot(22,12,4.2,ink))
    +oval(50,55,37,37,ink)+both(path('M48 42Q18 20 14 55Q13 86 39 90L48 69Z','#f95150')
      +dot(28,52,6,ink)+dot(37,66,5,ink)+dot(26,76,4,ink))
    +oval(50,30,23,17,ink)+both(dot(40,28,5,white)+eye(41,28,2.6)+cheek(34,35,3.2))+line('M46 36Q50 40 54 36',white,2.1);
  const caterpillar = line('M17 67L14 77M34 65V77M52 60L54 76M74 54L77 71','#4b8347',6)
    +dot(18,60,14,'#49b577')+dot(37,55,17,'#85ce56')+dot(55,59,17,'#4abc7b')
    +line('M64 27L59 14M78 27L86 13','#41644c',3.4)+dot(59,13,4,'#f57645')+dot(86,12,4,'#f57645')
    +dot(71,43,24,'#a5dc4c')+eye(63,40)+eye(81,40)+cheek(58,47,4)+cheek(86,47,4)+smile(72,48)
    +dot(14,57,4,'#c6ed84')+dot(31,50,5,'#e6fa83')+dot(49,56,5,'#c6ed84');

  const bronto = path('M4 48Q14 60 24 51Q33 43 48 46L52 25Q54 7 73 9Q94 11 95 29Q93 43 72 40L69 71Q70 84 66 90H53L51 79H38L36 90H24L21 72Q6 65 4 48Z','#3eb997')
    +path('M67 36Q60 43 60 64L51 78H63Q70 76 70 69L72 40Z','#96e9b3')
    +dot(32,57,5,'#258e81')+dot(45,53,4,'#258e81')+dot(43,65,3,'#258e81')
    +eye(72,23,4.6)+cheek(68,31)+line('M81 32Q88 36 93 29',ink,2.4)
    +line('M28 87H32M57 87H62','#a8f0bd',3);
  const trex = path('M6 48Q20 65 36 46L43 22Q48 7 70 10Q94 11 95 36L69 38L87 48Q85 55 67 53L61 72L71 85Q77 92 58 91L46 76H39L34 85Q44 92 20 91L23 74Q5 68 6 48Z','#75c64a')
    +path('M43 23L33 21L39 32L28 34L35 45L23 46L29 53L42 44Z','#419d52')
    +path('M66 51Q44 57 45 76L61 72Z','#c8e981')
    +path('M69 38L74 44L78 38L83 43L87 37Z',white)
    +line('M56 57L63 65L71 62','#379459',6)
    +eye(62,25,5)+cheek(55,34)+dot(86,28,2.6,'#428745')+dot(40,52,4,'#3e9957');
  const egg = path('M50 6C28 6 13 48 15 66C18 101 82 101 85 66C87 48 72 6 50 6Z','#ffe4b6','#d89656')
    +path('M46 12Q20 22 20 64Q20 74 29 79Q17 47 46 12Z','#fff3d8')
    +dot(48,28,9,'#ffbb60')+dot(69,39,5,'#ef9962')+dot(30,49,6,'#f8b154')
    +path('M16 58L35 65L44 56L56 67L66 53L84 61C85 102 14 101 16 58Z','#fff9e9','#d89656',3)
    +dot(40,77,6,'#76c8b2')+dot(62,81,4,'#76c8b2');
  const volcano = path('M5 85L30 50L37 32H63L70 50L95 85Q50 97 5 85Z','#93635d')
    +path('M50 39L31 87L8 85L32 48L37 33Z','#b98267')
    +path('M27 58L38 31H62L73 57L62 52L56 74L46 44L38 62L35 53Z','#fc562e')
    +path('M39 33L38 21L47 27L51 7L57 24L65 18L60 33Z','#ff7c34')
    +path('M45 33L51 21L56 34L56 48L50 39L45 44Z','#ffce35')
    +dot(31,13,5,'#fa7d39')+dot(69,9,4,'#fb5b30')+dot(77,23,3.5,'#ffbb32')
    +path('M4 86L17 79L21 82L28 76L39 87L72 87L80 77L96 85Q50 101 4 86Z','#49ae69');

  const cow = both(path('M24 31Q16 22 25 6Q26 17 41 23Z','#fbb744')
    +path('M30 34Q15 19 3 31Q10 56 30 44Z',ink)+line('M12 34L23 39','#ffabb2',5))
    +oval(50,53,34,38,white,'#51647e')
    +path('M19 42Q20 25 39 18Q58 35 41 44Q34 53 19 42Z','#415371')
    +oval(36,44,6,7,white)+both(eye(36,45)+cheek(28,53))
    +oval(50,70,34,20,'#f896aa')+both(oval(36,65,4,5,'#a45265'))+smile(50,74,8);
  const pig = both(path('M17 46Q-3 4 20 12Q38 17 39 28Z','#f47e99')+path('M19 37L13 20L32 29Z','#c94c78'))
    +oval(50,55,40,35,'#e96b8c')+oval(50,52,40,35,'#ff9eb4')
    +both(eye(32,44,4.6)+cheek(23,56,6,'#f36b94'))
    +oval(50,60,19,12,'#eb5f86')+both(oval(43,59,3,5,'#a83d69'))+smile(50,76,6)
    +line('M29 31Q37 24 44 24','#ffc3d0',5);
  const chicken = path('M34 32C13 20 30 6 41 17Q50 -5 59 16C73 3 87 26 63 33Z','#ee4c45')
    +path('M40 73Q27 99 50 93Q75 100 60 73Z','#e53a31')
    +oval(50,53,38,32,white,'#dbad6f')+both(eye(34,46,5)+cheek(26,55))
    +path('M35 60Q50 45 65 60L50 73Z','#ffb21f')+path('M35 60H65L50 73Z','#f27d2a');
  const sheep = fluff(50,51,33,12,13,'#dab77d')+fluff(50,48,32,12,12,'#fff6de')
    +both(path('M30 36Q9 32 5 51Q19 64 32 48Z','#655671')+line('M14 49L24 43','#fa9e9f',5))
    +oval(50,54,27,29,'#796581')
    +both(oval(38,51,5.5,6.5,'#ffefdf')+eye(38,51,3.8)+cheek(33,59,4.3))
    +oval(50,67,14,10,'#e7bbaa')+muzzle(62)
    +dot(35,31,11,'#fff6de')+dot(66,30,12,'#fff6de')+dot(50,26,15,'#fff6de');

  const rocket = `<g transform="rotate(30 50 50)">`
    +path('M34 68Q30 79 50 97Q70 78 66 68Z','#ff8036')
    +path('M42 69Q40 78 50 88Q59 78 57 69Z','#ffe351')
    +both(path('M37 43Q18 51 19 80L40 67Z','#ed4d5a'))
    +path('M31 66Q20 30 50 4Q80 30 69 66Z','#ecf7ff','#4975ac')
    +path('M49 5Q31 22 31 33Q41 29 49 29Q58 29 69 33Q65 19 49 5Z','#fb5250')
    +dot(50,45,13,'#366baa')+dot(50,45,9,'#59d7ee')+dot(47,42,3,white)
    +path('M32 64H68L65 72H35Z','#4376bb')+'</g>'
    +sparkle(25,17,9,'#ffbf24')+sparkle(83,66,10,'#ffbf24');
  const planet = `<g transform="rotate(-24 50 50)">`
    +oval(50,52,47,13,'none','#ea914c',5)+dot(50,50,34,'#9c71df')
    +path('M20 34Q43 24 81 35L84 43Q49 32 17 44Z','#bf9bf2')
    +path('M24 71Q43 78 76 71Q52 97 24 71Z','#754bc2')
    +line('M4 50C-2 71 102 71 96 50','#ffd55a',8)+line('M8 55Q31 68 79 60','#ffe891',3)
    +face(47,13)+'</g>'+sparkle(15,18,8,'#ffbb2f')+sparkle(85,81,8,'#ffbb2f');
  const saucer = path('M32 60L20 89Q50 98 80 89L68 60Z','#ffdf68')
    +path('M40 61L34 91Q50 96 65 91L58 61Z','#fff0a6')
    +path('M20 51C20 1 80 1 80 51Z','#8ae5fa','#418ac4')
    +line('M29 34Q32 23 42 21','#d3ffff',5)
    +line('M50 33V24',ink,3)+dot(50,24,4,'#3eab73')+oval(50,43,18,14,'#95dd6a')
    +both(eye(42,40,3))+smile(50,43,4)
    +oval(50,60,42,14,'#5646b6')+oval(50,55,47,13,'#9574ef')
    +both(dot(17,55,4.3,'#ffe45e')+dot(32,59,4.3,'#ffe45e'))+dot(50,60,4.3,'#ffe45e');
  const star = path('M45 10Q50 1 55 10L67 33L91 37Q100 39 93 46L75 63L79 87Q80 96 72 92L50 81L28 92Q20 96 21 87L25 63L7 46Q0 39 9 37L33 33Z','#f19721')
    +path('M45 9Q50 1 55 9L67 32L91 36Q99 38 93 44L73 59L78 83Q79 91 71 87L50 75L29 87Q21 91 22 83L27 59L7 44Q1 38 9 36L33 32Z','#ffcf37')
    +line('M42 28L49 15','#fff29a',5)+face(50,13);

  const cat = feline('#fa983a','#ffbec0')+path('M41 24L46 36L50 27L54 36L59 24Z','#bf5e28')
    +oval(50,68,24,16,cream)+both(eye(34,50,5)+cheek(26,60,5)
      +line('M20 61L5 57M20 67L6 69',ink,2.7))+muzzle(60,'#a94e4d');
  const puppy = oval(50,55,35,35,'#ecb46d')
    +both(path('M32 20C14 11 4 42 5 56C6 71 22 72 24 55Z','#99502f'))
    +path('M35 25Q50 12 66 25L57 30Q47 35 46 55L36 56Q44 40 35 25Z',cream)
    +both(eye(36,48,5)+cheek(29,57))+oval(50,66,22,16,cream)
    +path('M43 69C41 89 59 89 57 69Z','#f67987')+muzzle(59);
  const rabbit = both(path('M21 44Q4 3 23 3Q37 4 43 41Z',white,'#aa93bc')
    +path('M26 37Q14 12 23 10Q30 10 36 37Z','#ffa9c2'))
    +oval(50,62,37,31,white,'#aa93bc')+both(eye(35,56,5)+cheek(27,66,6,'#ffb1c5'))
    +path('M45 72V81H55V72Z',white,'#817397',2.4)+line('M50 74V80','#817397',2)
    +muzzle(65,'#ec7893');
  const hamster = ears(28,29,15,'#cc7944','#ffb2aa')+oval(50,55,39,35,'#df995b')
    +path('M42 21Q50 19 58 21L55 46Q50 52 45 46Z',cream)
    +both(oval(30,66,23,21,cream)+eye(32,47,5)+cheek(23,58,6,'#ffaa99'))
    +oval(50,72,23,18,cream)+muzzle(54,'#ad5651')
    +path('M40 83L46 70Q50 66 54 70L60 83Q59 92 50 95Q41 92 40 83Z','#945334')
    +line('M50 74V90','#e9bf85',3)
    +both(oval(36,79,8,6,'#ffc2aa'));

  return [
    [lion, elephant, giraffe, zebra],
    [whale, octopus, fish, crab],
    [butterfly, bee, ladybug, caterpillar],
    [bronto, trex, egg, volcano],
    [cow, pig, chicken, sheep],
    [rocket, planet, saucer, star],
    [cat, puppy, rabbit, hamster]
  ];
})();
