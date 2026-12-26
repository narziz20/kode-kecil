'use strict';
// Shared vector illustrations. No network or emoji font needed for the library.
const Art = (() => {
  const svg = (view, body, cls='') => `<svg viewBox="${view}" class="${cls}" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
  const shapes = {
    home:'M3 10 12 3l9 7v9a2 2 0 0 1-2 2h-5v-7h-4v7H5a2 2 0 0 1-2-2Z',
    audio:'M3 9h4l5-5v16l-5-5H3ZM16 9q3 3 0 6m3-10q7 7 0 14',
    mute:'M3 9h4l5-5v16l-5-5H3ZM16 9l6 6m0-6-6 6',
    adult:'M3 20v-2a5 5 0 0 1 5-5h2a5 5 0 0 1 5 5v2M9 10a3.5 3.5 0 1 1 0-7 3.5 3.5 0 1 1 0 7ZM16 4a3.5 3.5 0 0 1 0 6.5M18 14a5 5 0 0 1 3 5v1',
    heart:'M12 21 3.8 13C-3 5 7-1 12 6c5-7 15-1 8.2 7Z',
    code:'m7 6-6 6 6 6m10-12 6 6-6 6M14 3l-4 18',
    puzzle:'M4 3h6a2.6 2.6 0 1 0 5 0h6v6a2.7 2.7 0 1 0 0 5v7h-7a2.6 2.6 0 1 0-5 0H3v-7a2.6 2.6 0 1 0 0-5V4Z',
    grid:'M3 3h7v7H3ZM14 3h7v7h-7ZM3 14h7v7H3ZM14 14h7v7h-7Z',
    paint:'M20 3Q17 2 7 13l4 4C21 7 22 4 20 3ZM7 13q-4 0-4 5 0 2-1 3 9 0 9-4Z',
    back:'M20 12H4m7-7-7 7 7 7', chevron:'m9 5 7 7-7 7', down:'m5 9 7 7 7-7',
    play:'M6 4Q6 2 8 3L21 11Q23 12 21 13L8 21Q6 22 6 20Z',
    check:'m4 12 5 5L20 6',reset:'M4 10a8.5 8.5 0 1 1 .8 7M4 4v6h6',
    hint:'M9 17v-1c0-3-4-3-4-8a7 7 0 0 1 14 0c0 5-4 5-4 8v1ZM10 21h4',
    lock:'M5 10h14v11H5ZM8 10V7a4 4 0 0 1 8 0v3M12 15v2'
  };
  function icon(name) {
    const dice = '<rect x="3" y="3" width="18" height="18" rx="4"/><path stroke-width="3.2" d="M8 8h0m8 0h0m-4 4h0m-4 4h0m8 0h0"/>';
    return svg('0 0 24 24',`<g fill="${name==='play'?'currentColor':'none'}" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${name==='dice'?dice:`<path d="${shapes[name]}"/>`}</g>`,'toy-icon');
  }
  const starPath='M50 5Q55 5 59 14L69 32L91 35Q102 37 94 47L78 63L82 85Q84 98 72 92L50 81L28 92Q16 98 18 85L22 63L6 47Q-2 37 9 35L31 32L41 14Q45 5 50 5';
  const smile = (x,y,k=1,color='#352c58') => `<g transform="translate(${x} ${y}) scale(${k})" fill="${color}">
    <g class="toy-eyes"><ellipse cx="-14" cy="-3" rx="3.6" ry="5.6"/><ellipse cx="14" cy="-3" rx="3.6" ry="5.6"/></g>
    <path d="M-5 2q5 8 10 0" stroke="${color}" stroke-width="3" stroke-linecap="round" fill="none"/>
    <g fill="#ff8b89"><ellipse cx="-21" cy="4" rx="5" ry="3"/><ellipse cx="21" cy="4" rx="5" ry="3"/></g></g>`;
  function star(face=false) {
    return svg('-1 0 102 104',`<path d="${starPath}" fill="#f7a71d" transform="translate(0 5)" stroke="#f7a71d" stroke-width="5"/><path d="${starPath}" fill="#ffdb40" stroke="#ffb521" stroke-width="4"/><path d="M15 42 34 39Q37 39 39 35L48 17" stroke="#fff6aa" stroke-width="5" stroke-linecap="round" fill="none"/>${face?smile(50,54,.92):''}`,'toy-star');
  }
  const spark = (x,y,size,color='#fff') => `<path transform="translate(${x} ${y}) scale(${size})" d="M0-10Q1-1 9 0Q1 1 0 10Q-1 1-9 0Q-1-1 0-10" fill="${color}"/>`;
  const head = `<path d="M97 43 91 18" stroke="#514498" stroke-width="8" stroke-linecap="round"/>
    <circle cx="90" cy="15" r="12" fill="#ec8a1a"/><circle cx="90" cy="13" r="11" fill="#ffd441"/><circle cx="87" cy="9" r="4" fill="#fff6b9"/>
    <rect x="13" y="66" width="174" height="50" rx="18" fill="#47318e"/><rect x="13" y="64" width="174" height="44" rx="16" fill="#8263fc"/>
    <path d="M20 80v11m160-11v11" stroke="#c4b5ff" stroke-width="5" stroke-linecap="round"/>
    <rect x="29" y="36" width="142" height="102" rx="44" fill="#413480"/>
    <rect x="29" y="32" width="142" height="101" rx="43" fill="#ccd6fa" stroke="#473688" stroke-width="4"/>
    <rect x="32" y="34" width="136" height="91" rx="40" fill="#fff"/>
    <rect x="43" y="49" width="114" height="68" rx="31" fill="#c1cbf5"/>
    <rect x="44" y="52" width="112" height="62" rx="29" fill="#252653"/>
    <path d="M54 76q4-15 21-16h28" fill="none" stroke="#424875" stroke-width="5" stroke-linecap="round"/>
    <g class="toy-eyes" fill="#69f6ff"><rect x="66" y="70" width="13" height="23" rx="7"/><rect x="121" y="70" width="13" height="23" rx="7"/></g>
    <path d="M92 90q8 12 16 0" stroke="#78f4ff" stroke-width="5" stroke-linecap="round" fill="none"/>
    <path d="M61 97h10m58 0h10" stroke="#ff8fac" stroke-width="6" stroke-linecap="round"/>`;
  function bimo(full=false) {
    const body=`<g stroke="#49378e" stroke-width="4">
      <g fill="#6a51de"><rect x="59" y="185" width="34" height="30" rx="15" transform="rotate(12 76 200)"/><rect x="109" y="185" width="34" height="30" rx="15" transform="rotate(-18 126 200)"/></g>
      <path d="M63 142Q29 134 30 169Q34 193 59 167" fill="#fff"/>
      <g class="bimo-wave"><path d="M139 145Q168 160 189 132" fill="none" stroke-width="22"/><path d="M139 145Q168 160 189 132" fill="none" stroke="#9475fa" stroke-width="14"/><path d="M177 134Q164 121 174 115Q180 112 186 121L190 104Q196 89 204 101L206 112Q218 111 213 127Q200 151 177 134Z" fill="white"/></g>
      <rect x="52" y="116" width="96" height="78" rx="32" fill="#d2dafa"/><rect x="55" y="115" width="90" height="70" rx="30" fill="#fff" stroke="none"/>
      <rect x="76" y="143" width="48" height="31" rx="14" fill="#7355ec" stroke="none"/><path d="m93 153-7 6 7 5m14-11 7 6-7 5" stroke="#fff" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    </g>`;
    return svg(full?'0 0 222 224':'8 -1 184 145',`${full?body:''}<g class="bimo-head">${head}</g>`,'toy-bimo');
  }
  const cloud = (x,y,k=1) => `<path transform="translate(${x} ${y}) scale(${k})" fill="white" d="M0 35Q-7 13 19 13C27-12 66-9 69 16Q94 9 97 35Z"/>`;
  function panorama(){
    return `<div class="park-sky" aria-hidden="true">${svg('0 0 1180 240',`
      <g fill="none" stroke-width="15" opacity=".88">${['#ff99b0','#ffd077','#fff9b5','#9aedd4','#adacfa'].map((c,i)=>`<circle cx="1050" cy="223" r="${184-15*i}" stroke="${c}"/>`).join('')}</g>
      <g opacity=".9">${cloud(951,132,.9)}${cloud(1094,100,1.25)}${cloud(742,36,.65)}${cloud(518,159,.8)}${cloud(-56,130)}</g>
      <path fill="#c1b1fc" d="M0 174Q150 264 390 202T700 178Q830 90 970 181Q1040 202 1180 115V240H0Z"/>
      <path fill="#ac9af1" d="M0 179Q240 270 450 205T785 206Q1020 137 1180 190V240H0Z"/>
      <path fill="#91e0c0" d="M500 240Q710 130 920 216Q1070 145 1180 142V240Z"/>
      <path fill="#62c8b0" d="M572 240Q700 187 823 229Q1051 188 1180 232V240Z"/>
      <path fill="#4fbaa7" d="M0 206Q26 175 48 217Q79 196 91 223Q128 217 131 240H0ZM1025 240Q1033 210 1060 215Q1063 179 1098 198Q1131 144 1160 181Q1172 161 1180 157V240Z"/>
      <g fill="none" stroke-linecap="round" stroke="#408d99" stroke-width="5"><path d="M1100 241q-3-32-14-42M1104 241q0-33 21-46m-16 29 19-8M50 240q0-21-10-25m12 24 13-16"/></g>
      ${[ [1086,197,1],[1125,192,.7],[1013,226,.8],[660,222,.8],[55,215,.7] ].map(([x,y,k])=>`<g transform="translate(${x} ${y}) scale(${k})" fill="white">${[0,72,144,216,288].map(a=>`<circle cy="-7" r="6" transform="rotate(${a})"/>`).join('')}<circle r="5" fill="#ffc22e"/></g>`).join('')}
      <path d="M460 156C535 126 614 205 635 116C655 45 543 82 595 127C629 157 692 107 702 81" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="6 9" stroke-linecap="round"/>
      <g class="park-plane"><path d="M658 66 743 33 719 96 700 77 684 88 684 72Z" fill="#fff"/><path d="M684 72 743 33 700 77 684 88Z" fill="#8e83ec"/><path d="M684 88 693 71 700 77Z" fill="#6653ce"/></g>
      ${spark(528,46,1.2)}${spark(783,121,1.5,'#fff6a2')}${spark(998,32,1.2)}${spark(1147,62,1.5,'#fff6a2')}${spark(33,44,1.2)}`,'park-land') }</div>
      <div class="park-mascots"><span class="park-star">${star(true)}</span><button data-action="wave" class="park-bimo" aria-label="Tos dengan Bimo">${bimo(true)}</button><span class="park-speech" role="status"></span></div>`;
  }
  // Each toy is drawn on the same 180 × 120 stage. Scenery stays still on hover.
  const box=(x,y,w,h,r,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
  const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const lens = `<path d="m102 71 38 35" stroke="#483274" stroke-width="19" stroke-linecap="round"/><path d="m110 79 30 27" stroke="#fd8656" stroke-width="14" stroke-linecap="round"/>
    ${dot(78,49,43,'#46357d')}${dot(78,48,37,'#89ddff')}${dot(78,48,31,'#d0f7ff')}<path d="M55 45q4-15 17-19" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none"/>`;
  const paw = `<g fill="#fd9362"><path d="M55 58Q76 20 97 58Q105 77 77 70Q48 78 55 58Z"/>${[[-21,0],[-8,-9],[8,-9],[21,0]].map(([x,y])=>dot(76+x,40+y,6,'#fd9362')).join('')}</g>`;
  const house=(x,y,k,roof,wall)=>`<g transform="translate(${x} ${y}) scale(${k})">
    ${box(58,5,12,32,3,roof)}${box(6,34,68,56,8,wall)}<path d="M6 46 40 14 74 46V55L40 26 6 55Z" fill="#712952" opacity=".15"/>
    <path d="M1 40 36 5Q40 2 44 5L79 40" stroke="${roof}" stroke-width="13" fill="none" stroke-linejoin="round" stroke-linecap="round"/>
    ${box(15,54,22,36,10,roof)}${box(15,75,22,15,0,roof)}${dot(30,73,2.6,'white')}${box(44,51,21,20,5,'white')}${box(47,54,15,14,3,'#86d4fa')}<path d="M54 52v17m-9-8h18" stroke="white" stroke-width="2.5"/></g>`;
  const cardKitty=(x,y,angle,back,front)=>`<g transform="translate(${x} ${y}) rotate(${angle})">${box(-34,-42,68,89,12,back)}${box(-34,-45,68,86,12,'white')}${box(-29,-40,58,76,9,front)}
    <path d="M-23-6-21-24Q-20-26-16-24L-8-17Q0-19 8-17L18-24Q22-26 22-21L23-5Q31 21 0 21Q-31 21-23-6" fill="#f9a744"/>
    <path d="m-17-17 7 5-8 3m35-8-7 5 8 3" fill="#fa7780"/>${smile(0,4,.68)}</g>`;
  const sprout=`<path d="M91 90Q91 48 98 38" stroke="#258252" fill="none" stroke-width="8"/><path d="M91 71Q44 79 38 32Q88 27 91 71" fill="#58c750"/><path d="M92 53Q88 4 149 7Q141 56 92 53" fill="#88de4b"/><path d="m63 50 25 19m8-18 27-25" stroke="#259554" stroke-width="5" stroke-linecap="round"/>`;
  const pictures = {
    memory:cardKitty(60,61,-13,'#8264cb','#d3beff')+cardKitty(119,61,10,'#8166cb','#d3beff'),
    sort:house(16,28,.87,'#ee6887','#fff9ed')+house(73,10,1.12,'#5265e4','#ffdd74'),
    pattern:`${box(22,65,133,27,7,'#432f75')}${box(31,46,83,40,8,'#f65a45')}${box(98,20,49,62,5,'#ffb038')}${box(91,14,64,13,6,'#e44c49')}${box(108,34,28,23,5,'#d0f5ff')}${box(46,25,21,23,3,'#5d54b8')}${box(40,22,33,9,3,'#5344a2')}${box(33,65,65,11,5,'#ffcf37')}${[51,88,127].map(x=>dot(x,90,17,'#38345f')+dot(x,90,8,'#9983f3')+dot(x,90,4,'white')).join('')}${dot(44,11,7,'white')}${dot(28,6,5,'white')}`,
    mosaic:`<g transform="rotate(-12 90 60)"><path d="M38 22h24a12 12 0 1 1 18 0h15v30a12 12 0 1 1 0 17v29H38V70a12 12 0 1 0 0-18Z" fill="#7a55d8"/><path d="M100 22h48v31a12 12 0 1 0 0 18v27h-48V75a16 16 0 1 0 0-28Z" fill="#ff8454"/><path d="M47 31h16m47 0h28" stroke="white" opacity=".46" stroke-width="6" stroke-linecap="round"/></g>`,
    matrix:`${sprout}${box(48,68,85,42,15,'#eb7046')}${box(43,64,95,17,8,'#ffa566')}${smile(90,94,.94)}`,
    factory:`<g transform="rotate(40 90 60)">${box(81,29,19,92,7,'#5134a7')}${box(84,32,8,83,4,'#8868eb')}${box(81,90,19,12,3,'#ffab3f')}<g transform="translate(53 -6) scale(.74)"><path d="${starPath}" fill="#ffda32" stroke="#f99a22" stroke-width="6"/></g></g>${spark(40,42,1.65,'#fe7089')}${spark(62,18,1,'#fff')}${spark(126,85,1.8,'#8f61eb')}`,
    route:`<path d="M9 94h29q10 0 10-12V46q0-10 10-10h71" stroke="white" stroke-width="5" fill="none" stroke-dasharray="6 10" stroke-linecap="round"/><g transform="translate(38 2) rotate(-8 60 58) scale(.51)">${bimo(true).replace('<svg ','<svg width="222" height="224" ')}</g>`,
    music:`<g transform="rotate(-7 90 60)">${box(38,47,102,57,15,'#ed4f73')}<path d="m43 50 20 45 24-46 25 47 23-47" stroke="#ffda61" stroke-width="7" fill="none" stroke-linejoin="round"/>${box(34,89,110,15,7,'#7052c4')}<ellipse cx="89" cy="46" rx="53" ry="16" fill="#fff2cd" stroke="#7150be" stroke-width="7"/><path d="M74 43 43 1m62 46 39-32" stroke="#b26939" stroke-width="7" stroke-linecap="round"/>${dot(74,43,9,'#f89b32')}${dot(105,47,9,'#f89b32')}</g>`,
    detective:lens+paw,
    packing:`${box(65,5,50,31,14,'#9b4151')}${box(76,13,28,18,8,'#ffc574')}${box(35,53,110,52,13,'#dd4850')}${box(44,16,92,96,31,'#f3544b')}${box(49,16,82,87,30,'#ff7a5d')}${box(73,32,34,16,5,'#ffdd8a')}${box(55,59,70,42,12,'#bd3655')}${box(55,56,70,40,12,'#ffbd42')}${smile(90,78,.9)}`,
    cause:`<g stroke="#ffad27" stroke-width="8" stroke-linecap="round">${Array.from({length:10},(_,i)=>`<path d="M68 4v10" transform="rotate(${36*i} 68 54)"/>`).join('')}</g>${dot(68,54,34,'#ffbe26')}${smile(68,54,1.1)}<path d="M75 97a17 17 0 1 1 4-34 32 32 0 0 1 63 1q34 0 26 24q-3 10-20 10Z" fill="#fff"/>${smile(117,76,.85)}`,
    sequence:`<path d="M14 32Q52 18 90 42Q122 21 166 32V107Q126 96 90 113Q49 96 14 107Z" fill="#7455ce"/><path d="M21 20Q54 9 90 31Q126 9 159 20V96Q125 85 90 103Q56 85 21 96Z" fill="#fffcf1"/><path d="M90 31v72" stroke="#d5c8ec" stroke-width="5"/>${[41,54,67,80].map(y=>box(105,y,40,5,2,'#bbb3df')).join('')}${dot(43,44,10,'#ffbe45')}<path d="m29 80 16-21 11 11 13-26 12 36Z" fill="#65c9ac"/>`,
    debug:`<g transform="rotate(12 90 60)"><path d="M44 93 108 33" stroke="#574594" stroke-width="26" stroke-linecap="round"/><path d="M44 89 108 29" stroke="#9c97ed" stroke-width="23" stroke-linecap="round"/>${dot(45,89,6,'#dfdeff')}<path d="M119 8Q81 3 85 38L107 56Q143 59 142 21L123 37 103 24Z" fill="#9c97ed"/></g>${box(32,16,34,34,10,'#fb6c66')}${smile(49,34,.56)}`,
    pixel:`<g transform="translate(24 11)">${['.RR.RR.','RRRRRRR','RPRRRRR','.RRRRR.','..RRR..','...R...'].map((row,y)=>[...row].map((c,x)=>c==='.'?'':box(13+x*15,y*16,15,16,2,c==='P'?'#ffb3ba':'#ed4779')).join('')).join('')}</g><g transform="rotate(28 139 65)">${box(131,15,17,60,5,'#6640c0')}${box(131,59,17,17,2,'#decff6')}<path d="M131 76h17q12 29-22 34Q135 101 131 76" fill="#7e4365"/></g>`,
    flow:`<path d="M27 15V45Q27 60 42 60H78Q90 60 90 73V96" stroke="#296cb6" stroke-width="30" fill="none"/><path d="M24 15V45Q24 57 42 57H78Q87 57 87 73V96" stroke="#63cef7" stroke-width="17" fill="none"/>${box(5,8,44,16,5,'#458ee3')}${box(68,83,44,16,5,'#458ee3')}${box(48,40,14,40,5,'#458ee3')}<path d="M132 13C128 31 103 50 103 67a30 30 0 1 0 60 0C163 49 140 31 132 13Z" fill="#199aec" stroke="white" stroke-width="4"/>${smile(133,71,.93)}<path d="M116 59 125 46" stroke="white" stroke-width="6" stroke-linecap="round"/>`,
    lights:`<g transform="rotate(9 90 60) translate(36 2) scale(1.06)"><path d="${starPath}" transform="translate(0 6)" fill="#ec8c32"/><path d="${starPath}" fill="#ffd842" stroke="#ffb523" stroke-width="4"/><path d="M16 42 35 38 45 20" fill="none" stroke="#fff8a5" stroke-width="6" stroke-linecap="round"/>${smile(50,55,1)}</g>${spark(31,27,1.3)}${spark(152,84,1.4)}${spark(140,16,.8)}`
  };
  function codingToy(type) {
    const place=(drawing,x,y,w,h)=>drawing.replace('<svg ',`<svg x="${x}" y="${y}" width="${w}" height="${h}" `);
    const glints='<path fill="#ffe068" stroke="#ea993b" stroke-width="1.6" d="M31 21q1 11 11 12-10 1-11 12-1-11-11-12 10-1 11-12m111 49q1 8 8 9-7 1-8 9-1-8-8-9 7-1 8-9"/>';
    switch(type){
      case 'picnic': return PicnicArt.toy();
      case 'dance': return place(DanceGame.mascot,32,0,116,116)+
        '<path d="M33 65V45l14-4v16M135 45V27l9 4" stroke="#7645b5" fill="none" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/><g fill="#7645b5"><ellipse cx="29" cy="65" rx="6" ry="5"/><ellipse cx="43" cy="57" rx="6" ry="5"/><ellipse cx="131" cy="45" rx="6" ry="5"/></g>';
      case 'cafe': return glints+place(CafeGame.chef,29,1,113,113)+
        `<g transform="translate(106 69) scale(.49)">${Pictures.rows[16][0]}</g>`;
      case 'rocket': return glints+`<g transform="translate(61 12) rotate(-18 48 37) scale(.83)">${RocketGame.ship(0)}</g>
        <g transform="translate(13 60) rotate(-18 37 26) scale(.64)">${RocketGame.ship(1)}</g>`;
      case 'potion': return glints+`<g transform="rotate(-9 65 70)">${place(PotionGame.vial(0,4,true),29,16,68,98)}</g>
        <g transform="rotate(10 116 70)">${place(PotionGame.vial(1,5,true),85,5,66,105)}</g>`;
      default:return '';
    }
  }
  function toy(type, fragment=false) {
    const drawing=pictures[type]||codingToy(type);
    if(fragment) return `<g transform="translate(-25 0) scale(.83333)">${drawing}</g>`;
    return svg('0 0 180 120',`<ellipse cx="90" cy="111" rx="55" ry="6" fill="#423266" opacity=".12"/><g class="toy-body">${drawing}</g>`,'toy-drawing');
  }
  return {icon,star,bimo,panorama,toy};
})();
