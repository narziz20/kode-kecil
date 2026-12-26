'use strict';
// Small pictures of everyday actions and objects. All use a 100 × 100 viewBox.
const ActionArt = (() => {
  const ink='#243d63', skin='#ffbc79', shadow='#e48b4a', blue='#4293ed', sky='#7ad7fa', white='#fff', coral='#fa5360';
  const p=(d,fill,stroke='none',w=3)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-linecap="round" stroke-linejoin="round" stroke-width="${w}"/>`;
  const line=(d,c=ink,w=3)=>p(d,'none',c,w);
  const circle=(x,y,r,fill,stroke='none',w=3)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const rect=(x,y,width,height,rx,fill)=>`<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="${rx}" fill="${fill}"/>`;
  const both=s=>s+`<g transform="translate(100 0) scale(-1 1)">${s}</g>`;
  const group=(transform,body)=>`<g transform="${transform}">${body}</g>`;
  const bubble=(x,y,r)=>circle(x,y,r,'#c1efff','#58bfed',2.5)+circle(x-r*.3,y-r*.3,r*.25,white);
  const head=(x,y)=>group(`translate(${x} ${y})`,circle(0,0,14,skin)+p('M-12 8Q-22 -14 -3 -16Q15 -17 16 -6Q8 -2 0 -6L-8 4Q-15 0 -12 8Z','#694330')+circle(7,0,2.1,ink)+line('M6 7Q9 9 12 5','#9f5032',1.7));
  const walking=head(51,20)+line('M45 52L43 69L28 87','#354f8d',11)
    +line('M48 53L58 72L67 88',ink,11)+line('M28 89L35 90M67 90L76 90','#fe7040',9)
    +line('M49 39L66 56L75 49',skin,8)
    +p('M39 30Q50 26 58 35L59 60H35Z','#3abc93')
    +line('M42 38L30 48L25 61',skin,8)+line('M42 38L35 44','#258f82',11);
  const running=line('M9 30H31M5 42H20M18 17H37',sky,4)
    +line('M45 55L30 72L12 63','#4671bc',12)+line('M13 62L9 70',coral,9)
    +line('M44 55L67 63L75 88',ink,13)+line('M75 89L86 89',coral,9)
    +line('M55 32L73 46L87 32',skin,8)
    +p('M53 24Q40 29 32 53L52 62L68 36Z','#f67231')
    +line('M53 33L35 34L25 48',skin,8)+line('M53 33L43 34','#ff9944',11)+head(68,20);
  const cyclist=both(circle(22,74,17,'none',ink,5)+circle(22,74,4,'#ef9744'))
    +line('M22 74L37 51H70L49 75H22L37 51L34 44M70 51L78 74M70 51L68 42H73','#ee4d5b',4)
    +line('M26 44H41',ink,4)+line('M36 45L51 56L45 72','#314c82',9)
    +line('M43 73H52','#f79132',6)
    +line('M34 40L50 24','#309de7',15)
    +line('M49 27L59 41H70',skin,7)+head(61,23)
    +p('M44 20Q44 5 59 5Q72 3 78 16L48 24Z','#ffb12f')+line('M53 12L56 16M62 9L65 14','#d76527',3);
  const hand=p('M32 83Q21 71 10 50C6 41 16 38 22 44L29 52L24 21C23 11 34 10 36 19L40 42L39 12C39 2 51 3 51 12L52 40L55 15C56 5 68 7 67 17L64 42L70 25C73 16 83 19 81 29L77 59Q76 74 66 83L66 91H32Z',skin,shadow,2.5)
    +line('M30 52Q49 53 48 70M41 47Q52 43 63 49',shadow,3);
  const stop=p('M34 5H66L95 34V66L66 95H34L5 66V34Z','#e73746','#af3542',3)
    +p('M36 11H64L89 36V64L64 89H36L11 64V36Z','none',white,3)
    +group('translate(22 17) scale(.66)',hand);
  const gloves=both(group('rotate(-14 26 49)',p('M11 69Q4 60 10 28C12 12 33 11 36 28L36 41L41 33Q50 27 48 42L46 53L37 69Z','#00877e')
    +p('M14 64Q8 56 13 28C15 17 31 16 33 29L33 46L44 36Q49 35 46 45L34 64Z','#21c8aa')
    +line('M18 34Q17 23 24 23','#8af0d7',3.5)+rect(9,64,31,15,5,'#334ba0')
    +line('M17 69V75M25 69V75M32 69V75',sky,3)));
  const sock=p('M34 16H64V54L84 67Q99 78 83 90Q74 96 62 89L35 73Q27 68 30 58Z',blue,'#2b69b9')
    +p('M31 53Q52 55 45 77L35 71Q26 66 31 53M83 66Q66 70 67 91Q86 98 91 81Q93 73 83 66','#fbc839')
    +rect(29,8,40,18,5,'#2d66c6')+line('M35 34H62M34 42H62',white,4);
  const scarf=p('M50 37Q60 48 78 49L85 83L63 88L51 50Z','#b6344c')
    +line('M66 85L68 92M74 84L76 90M82 82L84 89','#df4356',4)
    +p('M25 20Q49 7 76 21Q92 26 84 46Q71 62 46 57L40 87L14 83L23 51Q2 30 25 20Z','#fa5464')
    +p('M26 24Q51 11 77 25Q52 43 26 24Z','#972e47')
    +line('M23 44Q58 51 80 37','#ffd168',6)
    +line('M21 64L40 68M20 75L38 79M58 63L77 57','#ffe2aa',5)
    +line('M17 84L15 91M26 85L24 92M35 87L34 94','#ef5261',4);
  const shower=line('M10 84V29C10 8 44 4 49 24','#627999',10)
    +line('M8 65V29Q8 16 21 13','#a3bdcf',3)
    +p('M31 37Q34 13 53 19Q70 25 69 44Z','#80aac0')
    +line('M29 36L72 45','#4d688a',9)
    +line('M32 48L29 55M43 51L41 60M56 54L55 63M69 57L71 66M26 66L22 77M39 72L37 84M55 75V89M73 77L76 90',blue,5);
  const bed=rect(5,20,12,66,5,'#945737')+rect(83,43,12,43,5,'#945737')
    +rect(13,43,73,27,7,white)+rect(15,34,31,19,9,'#d4edff')
    +pathBlanket()+rect(7,66,85,11,4,'#c4804c');
  function pathBlanket(){
    return p('M41 42Q74 37 83 46V66H34Z','#5b8eea')+line('M49 45L45 63','#9cc7fb',7);
  }
  const door=rect(15,5,70,90,5,'#8d4429')+rect(22,12,56,83,2,'#d7824a')
    +rect(29,19,42,32,3,'#a75932')+rect(32,22,36,25,3,'#f8ad62')
    +rect(29,60,42,27,3,'#b56134')+rect(32,64,36,19,3,'#e79651')
    +circle(65,55,7,'#854326')+circle(64,54,5,'#fbd04d')+line('M11 95H89','#835039',5);
  const bath=both(line('M24 75L20 89',ink,7))+line('M14 57V26Q18 14 29 24V29','#526889',7)
    +bubble(72,25,7)+bubble(52,17,4)+bubble(43,43,13)+bubble(62,38,11)+bubble(78,44,9)
    +p('M9 53H91L86 69Q82 84 68 84H32Q17 84 14 69Z','#58bdeb')
    +rect(4,46,92,13,6,'#9de7fc')+line('M20 65Q22 74 32 76','#c6f3ff',4);
  const drink=line('M50 40L53 16L73 8','#4567c2',7)
    +p('M21 32H79L71 87Q69 94 50 94Q31 94 29 87Z',coral)
    +p('M24 49L78 38L76 49L25 61ZM27 72L74 60L72 72L29 83Z','#ffd28b')
    +rect(15,25,70,12,5,'#429fd6')+rect(20,21,60,8,4,'#8be0ff');
  const foot=p('M23 11L51 9L52 44Q56 57 76 62C92 64 94 79 84 84Q76 90 56 87Q42 80 31 84C15 90 9 78 14 65L23 44Z',skin,shadow)
    +line('M38 52Q32 58 37 63M73 67Q66 68 65 77M82 71Q77 73 77 79',shadow,3.4)
    +line('M30 18V38','#ffdfb0',5);
  const shoe=p('M10 33Q10 25 20 30Q36 43 41 29Q43 22 51 26L67 49Q84 52 91 61Q97 76 85 80H15Q6 80 6 69Z',blue,'#2d5eb0')
    +p('M6 66L93 66Q96 81 85 81H14Q5 81 6 66Z',white,'#495786')
    +p('M65 51Q70 53 76 53Q95 56 92 66H66Z','#caecff')
    +line('M42 38L51 33M48 46L57 41M54 54L63 49',white,4.5)
    +pathStripe();
  function pathStripe(){return p('M12 45L26 52L46 50L32 61L11 55Z','#ffe277');}
  const brush=group('rotate(35 50 50)',rect(40,12,8,46,4,'#1aa2be')+rect(36,47,16,51,8,'#26cbae')
    +line('M44 58V85','#168f9b',6)+rect(40,8,24,24,5,'#7fdaf7')+line('M48 16H61M48 24H61',white,5)
    +rect(38,7,9,27,4,'#14b09c')+p('M63 10Q78 2 72 17Q65 26 74 30Q65 34 63 29Z','#3581dc'));
  const shirt=p('M36 13Q50 22 64 13L80 20L95 41L77 53L72 45V89H28V45L23 53L5 41L20 20Z',blue,'#3356a0')
    +p('M35 13Q50 20 65 13Q61 31 50 31Q39 31 35 13Z','#caedfc')
    +line('M12 37L25 45M88 37L75 45M32 81H68','#8de1fb',5)
    +p('M54 41H68V53L61 58L54 53Z','#ffda53');
  const school=rect(9,42,82,46,3,'#ffb645')+rect(4,36,92,10,4,'#d94448')
    +rect(31,33,38,58,2,'#ffdf82')+p('M20 37L50 11L80 37Z',coral,'#c23548')
    +rect(40,63,20,27,2,'#465e92')+both(rect(15,54,10,10,2,'#397bcc')+rect(15,70,10,10,2,'#397bcc'))
    +circle(50,43,12,white,'#be5136')+line('M50 36V43L55 46',ink,2.5)+line('M6 91H94','#8c593a',6);
  const palms=both(group('translate(3 21) scale(.52 .72)',hand))
    +line('M50 7V17M32 12L37 20M68 12L63 20','#ffb52c',5);
  const soap=group('rotate(-17 50 60)',rect(12,40,76,46,17,'#c54e8c')+rect(12,33,76,43,16,'#fb8abe')
    +rect(24,42,52,23,12,'#ffc0dd')+line('M34 49H56',white,4))
    +bubble(24,28,10)+bubble(51,15,7)+bubble(84,55,9)+bubble(76,70,5);
  const clock=both(line('M30 79L23 92',ink,6)+group('rotate(-38 24 22)',rect(6,9,35,21,11,coral)+rect(4,23,39,7,3,'#bd3c51')))
    +circle(50,53,38,coral)+circle(50,53,30,white,'#ce3b55')
    +line('M50 28V32M50 74V78M25 53H29M71 53H75','#6b8ea7',4)
    +line('M50 37V53L62 60',ink,5)+circle(50,53,5,'#ffaf33');
  const clap=group('translate(36 3) rotate(-22 23 50) scale(.6 .84)',hand)
    +group('translate(9 21) rotate(-22 28 39) scale(.6 .84)',hand)
    +line('M10 27L20 31M17 11L26 21M43 5V12M71 9L65 17M87 19L79 24','#ffad19',5);
  return {'🧤':gloves,'🏃':running,'🚴':cyclist,'🛑':stop,'🧦':sock,'🧣':scarf,'✋':hand,
    '🚿':shower,'🚶':walking,'🛏️':bed,'🚪':door,'🛁':bath,'🥤':drink,'🦶':foot,'👟':shoe,
    '🪥':brush,'👕':shirt,'🏫':school,'👐':palms,'🧼':soap,'⏰':clock,'👏':clap};
})();
