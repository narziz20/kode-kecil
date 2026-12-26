'use strict';

// Theatre, weather, fairy tales, kitchen, sports, art and beach, in theme order.
// The outer SVG supplies viewBox="0 0 100 100". All geometry is local to a card.
const GoodieArt = (() => {
  const ink = '#25375c', cream = '#fff7dd', white = '#fff';
  const coral = '#ff666a', berry = '#d74960', peach = '#ffab73', gold = '#ffbd3e';
  const sky = '#72d8ff', blue = '#358cdf', teal = '#18b9bc', violet = '#8665dc';
  const line = (stroke, width) => `stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"`;
  const p = (d, fill, stroke = 'none', w = 2.5) => `<path d="${d}" fill="${fill}" ${line(stroke,w)}/>`;
  const s = (d, color, w = 3) => p(d, 'none', color, w);
  const e = (x,y,rx,ry,fill,stroke='none',w=2.5) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" ${line(stroke,w)}/>`;
  const c = (x,y,r,fill,stroke,w) => e(x,y,r,r,fill,stroke,w);
  const b = (x,y,w,h,r,fill,stroke='none',weight=2.5) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${line(stroke,weight)}/>`;
  const group = (transform, content) => `<g transform="${transform}">${content}</g>`;
  const each = (n, fn) => Array.from({length:n}, (_,i) => fn(i)).join('');
  const rotate = (n, shape) => each(n, i => group(`rotate(${i*360/n} 50 50)`, shape));
  const smile = (x,y,size=1,blush='#ff8c8d') => group(`translate(${x} ${y}) scale(${size})`,
    e(-11,0,2.7,3.7,ink) + e(11,0,2.7,3.7,ink) +
    e(-16,5,4,2.4,blush) + e(16,5,4,2.4,blush) + s('M-4 5Q0 11 4 5',ink,2.6));
  const twinkle = (x,y,size,fill=gold) => group(`translate(${x} ${y}) scale(${size})`,
    p('M0-10Q1-1 9 0Q1 2 0 10Q-2 2-9 0Q-2-1 0-10Z',fill));

  const drum = p('M12 39V77C12 96 88 96 88 77V39Z',coral,berry) +
    p('M13 69Q50 84 87 69V78C83 95 18 95 13 78Z',berry) +
    s('M13 48L25 80L38 52L50 84L62 52L75 80L87 48',cream,4) +
    s('M12 77C12 95 88 95 88 77','#ce6b29',9) + s('M12 75C12 93 88 93 88 75',gold,7) +
    e(50,41,40,15,'#c56a35') + e(50,37,40,15,gold,'#db7b2e') + e(50,36,34,10,cream) +
    s('M13 8L41 34M84 8L60 32','#b76635',6) + s('M13 7L41 32M84 7L60 30','#ffd077',4) +
    c(41,34,6,'#a4562e') + c(60,32,6,'#a4562e') + c(40,32,5,peach) + c(59,30,5,peach);
  const guitar = group('translate(3 3) scale(.94) rotate(37 50 50)',
    p('M39 2H61V15L56 21V53H44V21L39 15Z','#ac633e','#884126') +
    s('M36 6H40M60 6H64M36 13H40M60 13H64',ink,4) +
    p('M45 41C30 36 28 49 31 57Q34 63 27 68C7 86 34 102 50 100C72 101 92 83 73 68Q66 63 69 57C72 49 68 36 55 41Z',coral,berry,3) +
    p('M33 71C23 75 24 85 34 89', 'none','#ffb493',5) + b(44,15,12,41,2,ink) +
    s('M44 23H56M44 31H56M44 39H56',cream,1.6) + c(50,62,11,ink,gold,4) +
    b(38,78,24,6,3,'#90414b') + s('M48 10V81M52 10V81',cream,1.3));
  const horn = group('rotate(-18 50 50)',
    s('M10 42H53C77 42 77 72 59 72H33C15 72 15 52 33 52H68','#b7632c',12) +
    s('M10 41H53C77 41 77 71 59 71H33C15 71 15 51 33 51H68',gold,8) +
    each(3,i=>b(30+i*10,29,5,31,2,'#d17a24')+b(27+i*10,26,11,6,3,'#ffda5a','#ca7527',1.7)) +
    b(6,32,9,19,4,'#ffdd68','#be6a30') +
    p('M60 40Q72 39 80 19L85 18V72L80 71Q73 52 60 52Z',gold,'#c76b23') +
    s('M69 41L78 34','#fff4a5',4) + e(84,45,8,28,'#e37a27','#ffda5f',5)) +
    s('M80 9L85 5M88 19L94 17','#ee8a26',4);
  const piano = group('rotate(-8 50 50)',
    b(7,19,86,66,10,ink) + b(8,17,84,60,9,'#45517d',ink,3) +
    b(15,24,25,5,2.5,'#939fcf') + c(67,27,3,coral) + c(76,27,3,gold) + c(85,27,3,sky) +
    each(7,i=>b(11.5+11*i,36,10,39,2,'#d3dbec')+b(11.5+11*i,36,10,35,2,white)) +
    [0,1,3,4,5].map(i=>b(18+11*i,34,8,23,2,ink)).join(''));

  const sun = rotate(10,b(46,3,8,15,4,gold)) +
    c(50,51,28,gold,'#ff9a35',3) + c(50,48,27,'#ffdf55') +
    s('M32 41Q35 34 42 32',cream,4.5) + smile(50,50,1.2);
  const rain = p('M23 65C-1 64 2 32 23 32C29 4 71 5 76 33C98 29 104 65 78 65Z','#99caed','#6293ce',3) +
    p('M22 57C6 57 5 35 26 35C34 9 65 12 73 37C93 31 94 57 77 57Z','#d6efff') +
    s('M32 32Q38 22 49 23',white,5) + smile(50,42,.98) +
    each(3,i=>group(`translate(${25+i*24} ${i===1?74:69}) rotate(16)`,p('M0 0Q-13 19 0 19Q13 19 0 0Z',sky,blue,2)+s('M-2 10L-3 13',white,2)));
  const cloud = (x,y) => group(`translate(${x} ${y})`,
    p('M-11 11C-23 11-23-6-11-5Q-2-22 9-6C22-7 23 11 11 11Z',white,'#a6cdea',2.5) +
    smile(0,-1,.59));
  const rainbow = [coral,'#ff9a44','#ffda47','#43d4aa','#4eb2ed',violet].map((color,i)=>{
    const r=40-5*i;
    return s(`M${50-r} 65A${r} ${r} 0 0 1 ${50+r} 65`,color,6);
  }).join('') + cloud(22,68)+cloud(78,68)+twinkle(13,25,.8)+twinkle(84,16,1.05);
  const snow = rotate(6,s('M50 50V7M39 16L50 27L61 16M40 32L50 42L60 32',blue,8)) +
    rotate(6,s('M50 50V7M39 16L50 27L61 16M40 32L50 42L60 32','#a5f2ff',4)) +
    c(50,50,16,'#d7f7ff',blue,3) + smile(50,48,.67);

  const unicorn = p('M46 24C70 7 93 27 86 45C99 57 94 75 82 77C87 87 73 96 62 89L43 71Z','#c594ff','#8654c4') +
    p('M59 27Q91 25 81 50C93 57 83 77 66 72L52 52Z',sky) +
    p('M33 36L19 6Q19 3 22 5L49 28Z','#ffdb58','#d68e37') + s('M27 23L34 18M31 31L41 24','#e89433',2) +
    p('M22 51Q20 29 46 27Q49 12 67 11Q70 30 60 37Q69 53 77 83Q59 99 39 82L39 70Q14 86 8 67Q5 58 22 51Z',white,'#ab86c9',3) +
    p('M52 27Q56 19 62 18L59 28Z','#ff9abb') +
    p('M21 54C2 55 6 81 30 73Q44 65 21 54Z','#ffc4d7') +
    c(16,61,2.7,'#ac6493') + s('M17 69Q20 71 25 68',ink,2.2) +
    e(36,45,4.5,6,ink) + c(37,43,1.5,white) + e(43,55,6,3.3,'#ffb2b3') +
    p('M20 40C19 22 44 16 54 31Q41 27 35 36Q27 42 20 40Z','#fb84b5','#d55e9a',2) + twinkle(82,14,1);
  const dragon = p('M56 66Q84 79 91 48Q99 93 55 90Z','#3fbd88','#228468') +
    p('M54 62Q58 32 88 24Q82 34 91 46Q78 42 81 56Q71 50 66 68Z',teal,'#238877') +
    s('M61 61L81 33M69 51L81 47','#227e69',2.2) +
    p('M24 33L19 10Q33 15 37 30M45 28Q60 16 55 7Q68 17 58 38',gold,'#d78434') +
    p('M15 43C12 16 62 13 64 38Q66 51 57 55C80 90 49 98 34 87Q25 79 34 65C-1 69 0 45 15 43Z','#61d79d','#238365',3) +
    e(46,75,11,15,'#ffe68c') + s('M38 72H54M37 79H55','#edb552',2) +
    e(24,53,17,10,'#a1edb4') + c(15,50,2.1,'#238365') + c(22,49,2.1,'#238365') +
    e(39,39,4.3,5.2,ink) + c(40,37,1.6,white) + e(49,47,6,3.2,'#ff9d90') +
    s('M20 57Q28 61 34 54',ink,2.5) + p('M24 58L28 64L31 57Z',white) +
    e(29,87,9,5,'#5dd697','#238365') + e(59,88,9,5,'#5dd697','#238365');
  const fairy = p('M44 64C-8 15 1 76 26 67C9 88 40 84 44 64ZM56 64C108 15 99 76 74 67C91 88 60 84 56 64Z','#a4edff','#57b4df',2.5) +
    s('M24 56L38 64M76 56L62 64',white,3) +
    s('M40 67L30 90M59 68L68 90M46 51L22 44M57 52L78 40','#efaa7d',7) +
    s('M28 90L33 90M67 90H72',violet,8) +
    p('M42 47L28 73Q38 83 50 76Q62 83 72 73L57 47Z','#c293f6','#8a5ad1') +
    c(50,14,11,gold,'#d68b2b') + c(50,33,22,gold,'#d68b2b') + e(50,36,19,17,'#ffd8aa') +
    p('M30 31Q49 31 55 20Q64 30 70 30Q61 5 36 18Z',gold) + smile(50,35,.82) +
    s('M76 46L84 20','#9944ad',4) + p('M85 7L88 14L96 16L89 21L90 29L83 24L76 27L78 19L73 13L81 14Z','#ffda50','#da8d29',2) +
    twinkle(17,24,1) + twinkle(13,39,.55,coral);
  const castle = s('M50 28V6',ink,3) + p('M51 5L70 10L51 16Z',coral,berry,1.8) +
    b(31,37,38,52,3,'#ffacc4','#c56496') + p('M27 39L50 15L73 39Z',violet,'#654bb2',3) +
    each(2,i=>group(`translate(${i*58} 0)`, b(10,49,22,41,3,'#ffc084','#d78050') +
      p('M5 50L21 24L37 50Z',coral,berry) + b(17,56,8,14,4,'#56418a'))) +
    b(41,65,18,26,9,'#734777',cream,3) + b(41,78,18,13,1,'#734777') +
    s('M50 70V90','#ae729a',2) + smile(50,49,.75) + s('M7 91H93','#7f5f99',5);

  const cupcake = p('M13 52H87L76 88Q50 96 24 88Z','#72dbd9','#188f99',3) +
    s('M26 57L32 84M74 57L68 84M50 58V87','#35b5bc',5) +
    p('M23 61C3 66 2 41 21 40Q19 27 34 26Q30 14 51 15Q71 14 70 29Q84 30 81 41C98 43 98 66 77 61Q67 69 54 61Q39 70 23 61Z','#ffadca','#cf6086',3) +
    s('M24 39Q32 42 42 37M38 26Q49 30 56 26M72 43L80 41','#ffdee4',4) +
    s('M53 15Q50 9 59 5','#4f9c63',3) + c(49,16,9,coral,berry) + c(46,13,2.5,white) +
    smile(50,46,.98,'#f06486') + s('M17 48L19 52M66 33L70 34',cream,3.6);
  const cookie = p('M84 27Q78 39 93 43C97 71 76 94 48 94C21 96 4 74 7 48C9 25 25 6 54 7Q53 21 66 19Q67 32 84 27Z','#f5ae4b','#ae6236',3) +
    p('M12 47C15 22 35 11 50 11Q49 25 64 23Q65 35 80 33Q77 41 89 46C92 70 71 85 49 85C25 85 11 66 12 47Z','#ffcd74') +
    [[32,24,5],[21,45,6],[69,40,4],[78,60,5],[31,72,6],[56,77,5],[46,32,3.5],[37,84,2],[61,67,2],[33,38,2],[18,62,2]].map(([x,y,r])=>c(x,y,r,'#99502b')).join('') +
    c(76,13,4,'#f1a23f') + c(90,23,3,'#f1a23f')+smile(48,50,1.13);
  const donut = `<g fill-rule="evenodd">` +
    p('M7 53A43 40 0 1 0 93 53A43 40 0 1 0 7 53M36 51A14 13 0 1 0 64 51A14 13 0 1 0 36 51','#e49a43','#b96735',3) +
    p('M8 48C10-3 89-8 92 50Q90 67 79 60Q72 58 71 70Q68 82 58 75Q48 67 42 76C26 86 30 58 19 63Q6 69 8 48ZM35 49A15 14 0 1 0 65 49A15 14 0 1 0 35 49','#ff8fb2','#d85c87',3) +
    s('M19 38Q24 25 39 21','#ffc9df',5) + s('M22 51L28 54M54 22L57 27M73 47L79 44M45 68L51 66',cream,4.5) +
    s('M30 35L35 37M64 63L65 57M71 28L76 32',teal,4.5) +
    s('M18 45L22 43M42 28L46 24M35 62L32 67M82 38V35',gold,4.5) + '</g>';
  const bread = group('rotate(-10 50 50)',
    p('M18 50C-5 38 7 11 35 11Q50 6 67 11C93 11 105 38 82 50V79Q82 89 72 89H28Q18 89 18 79Z','#ed9c43','#ac592b',3) +
    p('M26 47C6 38 18 18 37 19Q50 14 64 19C85 18 93 39 74 47V76Q74 81 68 81H32Q26 81 26 76Z',cream) +
    s('M24 34Q26 27 38 26',white,5) + smile(50,51,1.12) +
    e(49,70,4,2.7,'#ffdda1') + c(62,34,3,'#ffdda1'));

  const football = c(50,50,43,'#dcdef0',ink,3) + e(48,46,40,38,white) +
    p('M50 32L68 45L61 65H39L32 45ZM33 11Q50 3 67 11L62 20H38ZM9 32L21 34L25 51L12 62L7 51ZM91 32L79 34L75 51L88 62L93 51ZM19 80L29 70L46 76L45 92Q30 90 19 80ZM81 80L71 70L54 76L55 92Q70 90 81 80Z',ink) +
    s('M50 18V39M17 38L40 48M83 38L60 48M30 76L42 61M70 76L58 61',ink,3) +
    s('M34 15L42 13','#576586',3);
  const basketball = c(50,50,43,'#e4622b',ink,3.5) + c(47,46,39,'#ff8a3e') +
    group('rotate(-26 50 50)',s('M50 8V92M8 50H92M19 22Q55 50 19 78M81 22Q45 50 81 78',ink,4)) +
    s('M19 37Q22 27 31 22','#ffbf75',4);
  const tennis = group('rotate(38 50 50)',
    c(50,50,43,'#84bf34','#60912a',3) + c(46,48,39,'#cbea48') +
    s('M19 21C51 26 51 74 19 79M81 21C49 26 49 74 81 79',white,6) +
    s('M29 29Q33 20 45 18','#f3ffb3',4));
  const paddle = group('rotate(37 50 50)',
    b(42,50,16,54,5,'#eeae59','#965336',3) +
    s('M50 65V96','#ffd489',4) +
    p('M17 37C17-7 83-7 83 37Q83 58 62 67H38Q17 58 17 37Z',ink,ink,4) +
    p('M17 33C17-7 83-7 83 33Q83 52 62 60H38Q17 52 17 33Z',coral,ink,3) +
    s('M27 27Q29 17 41 13','#ffb1a5',5) + smile(50,34,.88,'#ffa493')) +
    c(78,77,13,'#dae2f2','#58719a',3) + c(76,75,10.5,white);

  const palette = `<g fill-rule="evenodd">` +
    p('M88 56C105 17 56-3 26 17C-7 39 4 87 43 91Q71 95 63 76Q55 56 73 60Q83 63 88 56ZM26 62A8 8 0 1 0 42 62A8 8 0 1 0 26 62','#ffcf87','#b36940',3) +
    [[21,44,teal],[34,26,coral],[56,22,'#ffad20'],[75,37,violet],[49,78,blue]].map(([x,y,color])=>c(x,y,8,color)+e(x-2,y-2.5,3,1.8,white)).join('')+
    '</g>' + group('translate(-3 0) rotate(37 72 65)',
      p('M68 56Q65 27 72 22Q79 27 76 56L74 75H70Z','#3268bc',ink,2) + b(66,63,12,12,2,'#c7e4ff',ink,2) +
      p('M66 76Q64 85 74 96Q74 91 79 87Q84 78 77 76Z',violet,ink,2));
  const crayon = (x,y,color,outline) => group(`translate(${x} ${y})`,
    p('M0 15L8 0L16 15V67H0Z',color,outline,3) + b(-1,18,18,42,2,color,outline,2.5) +
    s('M0 24H16M0 54H16',cream,4) + s('M5 30V45',white,2.5));
  const crayons = group('rotate(-19 50 50)',crayon(16,19,gold,'#b86a30') + crayon(42,10,coral,berry) + crayon(68,18,sky,'#3377c4'));
  const scissors = group('translate(3 3) scale(.94) rotate(12 50 50)',
    p('M42 62L19 10Q17 3 26 8Q37 14 56 50L65 66Z','#c1d3e9','#52769b',3) +
    p('M59 63L80 10Q83 3 74 8Q63 14 44 50L35 66Z','#e2f6ff','#52769b',3) +
    s('M50 49L65 26',white,3) + c(50,50,6,ink,'#8bb2d8',3) +
    s('M43 60L36 67M57 60L64 67',berry,9) +
    e(29,76,14,15,'none',berry,10) + e(71,76,14,15,'none',berry,10) +
    e(29,74,14,15,'none',coral,7) + e(71,74,14,15,'none',coral,7));
  const piece = 'M15 24H37Q41 24 38 18C31 0 64 0 57 18Q54 24 59 24H76V41Q76 45 82 42C101 34 101 68 82 60Q76 57 76 62V80Q76 86 70 86H57Q53 86 56 80C64 61 30 61 38 80Q41 86 36 86H19Q13 86 13 80V64Q13 59 19 62C37 70 37 36 19 44Q13 47 13 42V30Q13 26 15 24Z';
  const puzzle = group('translate(-3 0)',group('translate(0 5)',p(piece,'#199c96','#187c81',3)) +
    p(piece,'#5de0bd','#198c85',3) + s('M20 35V31H35','#bfffe9',4) + smile(51,48,.99));

  const shell = p('M34 78Q18 86 28 92Q36 94 50 88Q64 94 72 92Q82 86 66 78L50 72Z','#f8938c','#c45d68') +
    p('M49 86C38 86 5 60 5 41Q4 25 19 26Q22 13 36 16Q50 2 64 16Q78 13 81 26Q96 25 95 41C95 60 62 86 49 86Z','#ffb298','#c9656b',3) +
    s('M21 28Q25 55 43 75M37 19L47 68M63 19L53 68M79 28Q75 55 57 75','#f78083',4) +
    s('M12 39Q11 32 16 32M44 17Q50 12 56 17',cream,3.5) +
    e(50,55,21,15,'#ffbfac') + smile(50,51,.98);
  const umbrella = group('rotate(16 50 50)',
    s('M50 10V90','#a95f39',6) + s('M49 10V89','#ffca77',3) +
    p('M6 51Q10 21 50 16Q90 21 94 51Q82 40 72 53Q62 43 50 53Q38 43 28 53Q18 40 6 51Z',coral,berry,3) +
    p('M28 51Q31 24 50 17Q43 28 50 51Q39 43 28 51ZM72 51Q69 24 50 17Q82 23 93 49Q83 40 72 51Z',cream) +
    c(50,12,4,gold,'#c66d28',2)) +
    p('M9 91Q35 73 82 91Z','#ffdc83','#db9634',2) + c(22,83,5,'#f2b748');
  const kite = s('M55 66Q36 84 68 81Q84 82 73 95',ink,3) +
    p('M35 11L80 22L55 68L10 46Z',sky,ink,4) +
    p('M35 11L44 37L10 46Z',gold) + p('M35 11L80 22L44 37Z',coral) +
    p('M44 37L80 22L55 68Z',violet) + s('M35 11L55 68M10 46L80 22',white,2.5) +
    p('M36 68L49 75L58 69L55 84L49 78L34 81Z',coral,berry,2) +
    p('M64 76L75 82L86 77L86 92L76 87L67 92Z',gold,'#dc842f',2);
  const surfer = p('M3 84Q11 77 24 77C44 74 48 55 76 55Q89 54 96 63Q85 59 81 71L91 76Q98 87 92 92H9Z',sky,blue,3) +
    p('M7 84Q28 69 43 82Q50 90 68 79Q79 73 95 83L86 92H9Z',teal) +
    p('M9 86Q43 70 84 73Q83 84 44 88Q25 90 9 86Z',gold,'#b26430',2.5) +
    s('M43 58L31 67L36 79M53 59L65 66L60 75','#ad613e',9) +
    s('M43 58L31 67L36 79M53 59L65 66L60 75','#ffb677',6) +
    s('M46 41L28 48L12 40M53 41L67 34L79 36','#ffb677',7) +
    p('M40 36L57 36L62 54L37 56Z',coral,berry) + p('M37 54H62L63 63H36Z',ink) +
    c(46,24,16,'#ffc189','#945134') +
    p('M29 27Q19 9 39 9Q49 0 66 11L58 13L66 21Q52 23 44 16Q38 23 29 27Z','#6b3c3a') +
    smile(47,26,.69) + s('M76 51Q83 49 91 53M14 70L10 64M21 66L22 61',blue,3.5);

  return [
    [drum, guitar, horn, piano], [sun, rain, rainbow, snow],
    [unicorn, dragon, fairy, castle], [cupcake, cookie, donut, bread],
    [football, basketball, tennis, paddle], [palette, crayons, scissors, puzzle],
    [shell, umbrella, kite, surfer]
  ];
})();
