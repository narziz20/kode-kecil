'use strict';
// Themes, instruction cards and puzzle scenes use the same 100-unit drawings.
const Pictures = (() => {
  const rows = [...AnimalArt, ...ObjectArt, ...GoodieArt];
  const byIcon = new Map();
  KK.themes.forEach(({objects},i)=>objects.forEach(({icon},j)=>byIcon.set(icon,rows[i][j])));
  for(const group of [ActionArt, SupplyArt, SceneArt]) {
    for(const [key,drawing] of Object.entries(group))byIcon.set(key,drawing);
  }
  const group=(content,x=0,y=0,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})">${content}</g>`;
  const specs=(glass,frame)=>`<g stroke="${frame}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"><path d="M7 39h32v12a16 16 0 0 1-32 0Zm54 0h32v12a16 16 0 0 1-32 0Z" fill="${glass}"/><path d="M39 47Q50 37 61 47M7 41l-3-6m89 6 3-6" fill="none"/></g><path d="m16 53 8-7m46 7 8-7" stroke="#fff" opacity=".52" stroke-width="4" stroke-linecap="round"/>`;
  const umbrella=`<path d="M50 13v65Q49 96 34 90q-7-4-6-10" stroke="#534683" stroke-width="6" stroke-linecap="round" fill="none"/>
    <path d="M3 55C6 3 94 3 97 55Q86 47 74 55Q62 47 50 55Q38 47 26 55Q15 47 3 55" fill="#ef5977"/>
    <path d="M26 55Q25 24 50 16Q75 22 74 55Q62 47 50 55Q38 47 26 55" fill="#ff9db1"/>`;
  const extras={
    '👀': [27,73].map(x=>`<ellipse cx="${x}" cy="50" rx="21" ry="32" fill="white" stroke="#47397d" stroke-width="4"/><ellipse cx="${x-4}" cy="54" rx="13" ry="21" fill="#352d65"/><circle cx="${x}" cy="44" r="6" fill="white"/>`).join(''),
    '👆':'<path d="M42 48V15c0-14 17-14 17 0v18q10-5 16 5 13-2 13 14v12q0 18-15 28H41L13 59Q5 40 24 47l18 12Z" fill="#ffce81" stroke="#b56643" stroke-width="5" stroke-linejoin="round"/><path d="M58 35v12m16-8v11" stroke="#b56643" stroke-width="5" stroke-linecap="round"/>',
    '🔎':'<path d="M60 61 89 90" stroke="#7151cc" stroke-width="18" stroke-linecap="round"/><circle cx="40" cy="40" r="31" fill="#97eaff" stroke="#323d84" stroke-width="11"/><path d="M23 36Q25 25 37 22" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>',
    '🪄':'<path d="m12 89 50-50" stroke="#5543a6" stroke-width="19" stroke-linecap="round"/><path d="m12 87 48-48" stroke="#fff" stroke-width="10" stroke-linecap="round"/><path d="m66 3 9 20 22 4-16 15 4 22-20-10-19 10 3-22-15-15 22-4Z" fill="#ffdc48" stroke="#ed9425" stroke-width="4" stroke-linejoin="round"/><path d="M16 5q2 13 14 14-12 2-14 15Q15 21 2 19 15 18 16 5M79 72q2 9 11 11-10 1-11 11-1-10-11-11 10-1 11-11" fill="#ffed69"/>',
    '✨':'<path d="M36 5Q38 49 73 52Q39 56 36 99Q33 57 0 52Q33 48 36 5M78 0Q79 21 98 23Q79 25 78 46Q76 25 58 23Q76 20 78 0M82 62Q84 77 98 79Q84 80 82 96Q80 80 67 79Q80 77 82 62" fill="#ffca31"/>',
    '🔴':'<circle cx="50" cy="50" r="42" fill="#ff6565" stroke="#cc3741" stroke-width="7"/>',
    '🟡':'<circle cx="50" cy="50" r="42" fill="#ffd533" stroke="#dd941f" stroke-width="7"/>',
    '☂️':umbrella,'🕶️':specs('#334569','#25234e'),'👓':specs('#c2f3ff','#5650aa'),
    '🧢':'<path d="M12 61V46Q16 15 51 20Q80 26 78 62" fill="#437ce8"/><path d="M15 58Q35 51 79 56L96 70Q96 80 71 76Z" fill="#214da5"/><path d="M16 58Q7 38 27 27T62 23Q43 30 49 60Z" fill="#6cb2ff"/><circle cx="46" cy="21" r="5" fill="#295cba"/><path d="m28 32 4 7 8 1-6 6 1 7-7-4-7 4 1-7-6-6 8-1Z" fill="#ffec67"/>',
    '🌙 🛏️':group(byIcon.get('🌙'),50,-2,.48)+group(byIcon.get('🛏️'),0,20,.83),
    '🧊 ☀️':group(byIcon.get('☀️'),38,0,.61)+group(byIcon.get('🧊'),3,32,.66),
    '📄 🌬️':'<path d="M8 53h46M5 40h27q20 0 14-14-6-12-14-2m-17 42h14q13 0 11 11-3 10-12 4" fill="none" stroke="#60b2de" stroke-width="5" stroke-linecap="round"/><g transform="rotate(18 70 54)"><rect x="51" y="19" width="38" height="65" rx="5" fill="white" stroke="#7675bd" stroke-width="4"/><path d="M60 36h19M60 46h19M60 56h13" stroke="#a7bfed" stroke-width="4" stroke-linecap="round"/></g>',
    '📖':'<path fill="#6656c9" d="M3 19Q27 9 50 24Q70 9 97 19V85Q74 76 50 90Q27 76 3 85Z"/><path fill="#fff6ce" d="M8 12Q27 6 50 19Q72 6 92 12V77Q72 69 50 83Q27 69 8 77Z"/><path d="M50 19v63M16 30l24 4m-24 8 24 4m-24 8 24 4m20-24 24-4m-24 16 24-4m-24 16 24-4" stroke="#d29854" stroke-linecap="round" stroke-width="4"/>',
    '🏠':'<rect x="15" y="42" width="70" height="51" rx="6" fill="#ffc752"/><path d="M7 49 50 10 93 49" fill="#ffc752" stroke="#ea5962" stroke-width="12" stroke-linejoin="round" stroke-linecap="round"/><rect x="27" y="56" width="20" height="37" rx="4" fill="#a86446"/><rect x="55" y="52" width="20" height="18" rx="2" fill="#82dcff" stroke="white" stroke-width="4"/><circle cx="41" cy="76" r="2" fill="#fff"/>',
    '🎒':Art.toy('packing', true),
    '✦':'<path d="M50 1Q53 47 98 50Q53 53 50 99Q47 53 2 50Q47 47 50 1" fill="#fff3ac"/>',
    '♪':'<path d="M56 70V9Q80 10 89 40Q80 29 63 28V72" fill="#6f48ac"/><ellipse cx="40" cy="74" rx="23" ry="16" fill="#6f48ac"/>',
    '🌤️':Art.toy('cause', true),
    '🏖️':group(umbrella,0,0,.9)+'<path d="M2 94Q50 68 98 94" fill="#efbc51"/>',
    '🐾':'<g fill="#6c4c39"><ellipse cx="50" cy="66" rx="31" ry="23"/><circle cx="15" cy="42" r="10"/><circle cx="36" cy="20" r="11"/><circle cx="64" cy="20" r="11"/><circle cx="85" cy="42" r="10"/></g>'
  };
  for(const [key,art] of Object.entries(extras))byIcon.set(key,art);
  function wrap(content,cls='object-art'){
    return `<svg aria-hidden="true" focusable="false" class="${cls}" viewBox="0 0 100 100">${content}</svg>`;
  }
  function item(index,themeIndex=m.theme){return wrap(rows[themeIndex][index]);}
  function scene(icon,x,y,size,cls='') {
    const art=byIcon.get(icon);
    return art?`<g class="${cls}">${group(art,x-size/2,y-size*.92,size/100)}</g>`:'';
  }
  function illustration(icon){return byIcon.has(icon)?wrap(byIcon.get(icon),'lesson-illustration'):'';}
  // Only plain captions go through this helper. Labels, speech and drag data stay text.
  const symbols={'▶':Art.icon('play'),'🔊':Art.icon('audio'),'👂':Art.icon('audio'),
    '✅':Art.icon('check'),'🔒':Art.icon('lock'),'⭐':Art.star(),'🌟':Art.star(true),
    '🔧':Art.toy('debug'),'🤖':Art.bimo(),'🧱':Art.icon('code'),'💡':Art.icon('hint')};
  const alias={'🏡':'🏠','🌿':'🌱','☝️':'👆','🖐️':'✋','🎵':'♪','🎼':'♪','🎶':'♪','🔍':'🔎','🤔':'💡'};
  function inline(key){
    key=alias[key]||key;
    const art=symbols[key]||illustration(key);
    return art?`<span class="inline-art" aria-hidden="true">${art}</span>`:'';
  }
  function caption(text){
    return escapeHTML(text).replace(/\p{Extended_Pictographic}\uFE0F?(?:\u200D\p{Extended_Pictographic}\uFE0F?)*/gu,key=>inline(key)||key);
  }
  return {item,scene,illustration,group,rows,inline,caption};
})();
