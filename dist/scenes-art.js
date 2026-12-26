'use strict';

// Small illustrations used alone or nested in a larger story scene.
const SceneArt = (() => {
  const ink='#283759', cream='#fff5d0', paper='#fffdf8', yellow='#ffcf4b', orange='#ee882f',
    red='#fa625f', berry='#c83e59', blue='#4389d4', navy='#436092', mint='#40cfab', brown='#89452c';
  const stroke = (color,w) => `stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
  const p = (d,color,line='none',w=3) => `<path d="${d}" fill="${color}" ${stroke(line,w)}/>`;
  const s = (d,color,w=3) => p(d,'none',color,w);
  const e = (x,y,rx,ry,color,line='none',w=3) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${color}" ${stroke(line,w)}/>`;
  const c = (x,y,r,color,line,w) => e(x,y,r,r,color,line,w);
  const b = (x,y,w,h,r,color,line='none',size=3) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${color}" ${stroke(line,size)}/>`;
  const g = (transform,body) => `<g transform="${transform}">${body}</g>`;
  const sparkle = (x,y,k,color) => g(`translate(${x} ${y}) scale(${k})`,p('M0-10Q1-1 9 0Q1 2 0 10Q-2 2-9 0Q-2-1 0-10Z',color));
  const happy = (x,y,size=1) => g(`translate(${x} ${y}) scale(${size})`,
    e(-11,0,2.9,4,ink) + e(11,0,2.9,4,ink) + e(-16,5,4,2.4,'#ff8f8f') +
    e(16,5,4,2.4,'#ff8f8f') + s('M-4 5Q0 11 4 5',ink,2.8));
  const moon = p('M59 9A42 42 0 1 0 91 67Q66 72 52 51Q40 31 59 9Z',yellow,orange) +
    s('M17 43Q20 29 33 23',cream,5) + s('M23 53Q27 59 32 53M41 68Q45 73 50 68',ink,3.8) +
    e(23,64,6,3,'#ff9987') + sparkle(77,22,1.55,yellow) + sparkle(63,44,.8,orange);
  const ice = p('M10 27L35 8L89 18L66 39L10 27Z','#dbfaff',blue) +
    p('M66 39L89 18L92 68L69 91Z','#68ceef',blue) + p('M10 27L66 39L69 91L12 80Z','#9beaff',blue) +
    s('M20 65L47 40M32 76L57 53M20 46L28 39',paper,5) + sparkle(80,70,.95,paper);
  const box = p('M7 24L48 7L93 24L51 43Z','#ffdca0','#b86930') +
    p('M7 24L51 43V92L7 73Z','#edac5c','#b26932') + p('M93 24V73L51 92V43Z','#cf8341','#9f572e') +
    p('M22 31L65 13L77 18L35 37V55L22 49Z',cream) +
    s('M62 74L83 64M62 66L76 60','#884a2e',4);
  const tea = e(48,80,42,11,'#c6dfee','#6f9ec0') +
    p('M71 39Q99 32 94 54Q91 67 71 67','none',navy,10) +
    p('M71 39Q99 32 94 54Q91 67 71 67','none',paper,5) +
    p('M8 34Q9 85 43 84Q77 86 79 34Z','#cae8f8',navy) +
    p('M12 37Q14 76 45 76Q63 76 72 51L70 36Z',paper) +
    e(43.5,34,35.5,13,paper,navy) + e(43.5,36,30,8.5,'#ad6631') +
    s('M25 35Q33 31 46 32','#ffd27a',3.5) + happy(43,57,.98);
  const pencil = g('rotate(39 50 50)',
    p('M39 15V83L50 102L61 83V15Z',yellow,'#b46a38') +
    p('M40 82H60L50 101Z','#ffe0b4') + p('M44 93H56L50 103Z',ink) +
    b(39,-1,22,19,5,'#ff9290',berry) + b(38,15,24,11,1,'#c5dcee',navy) +
    s('M45 31V76',cream,4) + s('M56 31V76',orange,4));
  const yum = c(50,50,43,yellow,orange) + s('M21 28Q27 20 38 17',cream,5) +
    s('M24 45Q31 33 39 45M61 45Q68 33 76 45',ink,5.5) +
    p('M26 57Q50 71 74 57Q65 83 45 78Q32 76 26 57Z',ink,ink) +
    p('M46 75Q46 67 56 69Q62 61 75 64Q86 73 73 81Q61 87 46 75Z','#f87687',berry,2) +
    e(19,53,6,4,'#ff9275') + e(81,53,6,4,'#ff9275');
  const letter = b(6,21,88,60,8,paper,navy,4) + p('M8 78L50 44L92 78Z','#d1e9ff',navy) +
    p('M8 26L43 56Q50 63 58 56L92 26','#e3f6ff',navy,4) +
    p('M50 48C36 35 31 56 50 65C69 56 64 35 50 48Z',red,berry,2);
  const teapot = e(22,56,16,20,'none',navy,11) + e(22,56,16,20,'none','#a5d8f3',5) +
    p('M66 53Q76 56 84 34L95 34Q87 70 68 73Z','#a8dbf6',navy) +
    p('M31 34Q1 59 35 85H61Q91 59 65 34Z','#bee5fa',navy,3) +
    p('M34 37Q12 56 35 76Q64 79 72 51L65 37Z',paper) +
    c(48,19,7,red,berry) + p('M25 35Q46 10 71 35Z',red,berry,3) +
    b(29,82,36,6,3,blue,navy) + happy(48,54,1.08);
  const sandwich = p('M6 65L69 35L94 65L68 89Z','#ed9e46','#ae5f2b') +
    p('M7 57L71 29L94 57L67 79Z','#ffa6ab',berry) +
    p('M7 52L71 29L94 52L68 72L49 62L42 68L29 59L22 62Z',yellow,orange) +
    p('M7 44Q3 53 17 50Q21 61 31 55Q36 64 48 60Q58 70 69 66Q78 68 80 56Q91 57 93 44L67 33Z','#7bd25f','#34904a') +
    p('M7 38L69 10L94 36L68 58Z','#ffd992','#b66832') +
    p('M7 32L69 10L94 30L68 50Z',cream,'#d5823a') + e(53,31,4,2,'#e5ae64');
  const tree = p('M43 52H58Q55 83 68 92H31Q45 79 43 52Z','#b87744',brown) +
    p('M26 69C-1 68 0 37 18 33C16 14 32 9 41 12C56 1 74 9 77 27C101 27 100 66 79 66Q68 79 50 68Q37 78 26 69Z','#38b76f','#218151') +
    p('M15 45Q12 32 25 33Q25 12 42 18Q57 4 71 24Q85 24 79 45Q64 56 54 49Q43 61 30 51Q20 56 15 45Z','#7cdb76') +
    c(27,42,6,red) + c(65,29,6,red) + c(71,54,6,red);
  const juice = s('M53 27L60 10L78 6',navy,8) + s('M53 27L60 10L78 6','#80e1e4',4) +
    p('M16 35L28 20H71L83 35V89H16Z',orange,'#b76330') +
    p('M16 35H63V89H16Z',yellow,'#b76330') + p('M16 35L28 20H71L63 35Z','#ffe39b','#b76330') +
    p('M27 56Q41 48 54 56Q58 78 41 79Q24 77 27 56Z',red,berry,2) +
    p('M40 54Q38 44 52 44Q53 52 40 54Z','#279c6e');
  const trash = p('M18 30H82L74 91H26Z','#80c9ea',navy) +
    s('M35 43L39 79M50 43V79M65 43L61 79','#4178a4',6) +
    b(37,8,26,21,6,'none',navy,6) + b(10,19,80,13,5,'#afe3f7',navy,4);
  const tissue = b(13,26,66,54,9,'#cae5f3',navy) + e(46,26,33,16,paper,navy) +
    e(46,26,14,6,'#aa764c',brown,2) + p('M42 43Q68 45 79 31Q76 74 94 86L56 92Q41 76 42 43Z',paper,navy) +
    s('M50 68L56 67M62 66L68 65M74 64L77 63','#9eb8d5',2.5);
  const key = p('M45 43L56 54L39 71L46 78L36 88L29 81L20 90L7 90L8 78Z',yellow,'#bc6d23',4) +
    c(66,33,26,yellow,'#bc6d23',4) + c(69,30,10,cream,'#c8772b',4) +
    s('M47 29Q49 18 63 14M17 80L45 52',cream,4) + sparkle(82,70,.95,orange);
  const brush = p('M35 56Q47 36 81 9Q94 1 93 15Q87 29 48 68Z','#9861d9','#64449f',4) +
    s('M54 43L82 17','#e4c4ff',4) + p('M23 66Q35 44 55 67C58 93 28 94 7 90Q19 86 23 66Z','#eda864',brown,3) +
    p('M9 89Q19 85 23 67Q35 81 44 69Q50 67 54 74Q52 97 9 89Z','#51b8fb',blue) +
    p('M30 54L42 41L62 60L51 73Z','#c2e4ef',navy,4) + s('M40 54L49 63',paper,4);
  const flag = s('M16 90V11',navy,7) + c(16,10,5,yellow,orange,2) +
    b(20,13,72,48,2,paper,ink,3) +
    Array.from({length:12},(_,i)=>b(20+12*(i%3*2+Math.floor(i/3)%2),13+12*Math.floor(i/3),12,12,0,ink)).join('') +
    s('M7 91H26',navy,5);
  const balloon = s('M49 67C33 79 66 80 47 95',navy,3) +
    p('M48 59L42 70H57L52 59Z',red,berry) +
    p('M50 64C39 64 23 47 23 31A27 26 0 0 1 77 31C77 47 61 64 50 64Z',red,berry,3) +
    s('M34 28Q35 18 45 16','#ffd7c5',6) + happy(50,38,.93);
  const plate = c(50,52,30,'#c9ebff',navy,3) + c(50,52,24,paper) +
    c(50,52,17,'#def4fd','#87bcde',2) + s('M4 17V36Q12 46 19 36V17M12 17V82',navy,4.5) +
    s('M12 57V81M90 57V81',blue,8) + p('M93 55H82Q81 18 93 15Z','#c2e4ef',navy,3);
  const bell = c(50,15,9,yellow,orange,4) + c(50,80,13,'#f6a435','#b3612a',4) +
    p('M11 74Q23 64 23 45Q23 20 50 19Q77 20 77 45Q77 64 89 74Z',yellow,'#bf6b29',4) +
    s('M34 45Q34 35 44 31',cream,6) + b(9,70,82,11,5,'#ffb536','#bc6d23',3) +
    s('M8 35L14 39M14 19L19 24M92 35L86 39M86 19L81 24',orange,4) + happy(50,52,1.1);
  const cup = p('M34 24H8Q7 53 34 53M66 24H92Q93 53 66 53','none','#bd6829',10) +
    s('M34 24H8Q7 53 34 53M66 24H92Q93 53 66 53',yellow,5) +
    p('M43 58Q46 77 31 81H69Q54 77 57 58Z',yellow,orange,4) +
    p('M22 15Q20 64 50 65Q80 64 78 15Z',yellow,'#bd6829',4) +
    b(18,9,64,11,5,'#ffe984','#bd6829') +
    p('M50 26L55 36L66 37L58 45L60 55L50 50L40 55L42 45L34 37L45 36Z',cream,orange,2) +
    b(23,81,54,12,4,'#9b6340',brown) + b(38,83,24,6,2,yellow);
  const spoon = g('rotate(34 50 50)',p('M46 43Q28 35 35 15Q50 -8 65 15Q72 35 54 43L57 91Q50 102 43 91Z','#bfe3f0',navy,4) +
    s('M42 27Q40 19 48 15',paper,5) + s('M49 56V87',paper,3));
  const mushroom = p('M35 47Q22 75 31 87Q50 100 69 87Q78 75 65 47Z',cream,'#bb774a',3) +
    p('M7 48C10 25 32 8 50 8C68 8 90 25 93 48Q99 66 50 57Q1 66 7 48Z',red,berry,4) +
    c(29,37,9,paper) + c(55,24,8,paper) + c(75,43,7,paper) + happy(50,73,.95);
  return {
    '🌙':moon, '🧊':ice, '📦':box, '🍵':tea, '✏️':pencil, '😋':yum, '✉️':letter, '🫖':teapot,
    '🥪':sandwich, '🌳':tree, '🧃':juice, '🗑️':trash, '🧻':tissue, '🔑':key, '🖌️':brush,
    '🏁':flag, '🎈':balloon, '🍽️':plate, '🔔':bell, '🏆':cup, '🥄':spoon, '🍄':mushroom
  };
})();
