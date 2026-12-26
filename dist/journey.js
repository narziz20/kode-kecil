'use strict';
const TOTAL_MISSIONS = Coding.total;
const library = [
  // Game, category, sky, distant hills, foreground
  ['dance','code','#e1d5ff','#c2afff','#a98af4'],
  ['cafe','code','#ffebb5','#ffd499','#f5a576'],
  ['rocket','code','#494393','#7874d0','#6257be'],
  ['potion','code','#b9f5ed','#94dcdb','#75bfcd'],
  ['flow','logic','#c5f5eb','#a1e6c6','#71d4ad'],
  ['lights','logic','#6763ce','#9481e6','#5247ae'],
  ['route','code','#c2e8ff','#a7ccff','#8daaf3'],
  ['pixel','create','#ffdae9','#ffbed8','#f799be'],
  ['memory','logic','#e3dbff','#cfbaff','#bba0ef'],
  ['pattern','code','#ffedb5','#ffda8b','#ffbf70'],
  ['sort','logic','#cef1ff','#a0e4eb','#76cbbc'],
  ['mosaic','create','#ffddcc','#ffc2b7','#ffaba1'],
  ['factory','code','#f0dbff','#d9baff','#bb94ed'],
  ['matrix','logic','#e0f8bf','#c2e99a','#9bd884'],
  ['music','create','#ffe5cf','#ffc8a8','#ffb787'],
  ['detective','logic','#c4edff','#b4daff','#8dbbf8'],
  ['packing','logic','#fff0bd','#ffdb8d','#ffbc6a'],
  ['cause','logic','#cceaff','#abd3ff','#92b4f4'],
  ['sequence','code','#c9f3ee','#a7deef','#82cadd'],
  ['debug','code','#ffe0ec','#ffc5db','#f8a0c3']
];
const groups = [
  ['all','grid','Semua'],['logic','puzzle','Logika'],['code','code','Koding'],
  ['create','paint','Kreasi'],['saved','heart','Favorit']
];
let libraryGroup='all';
const favoritesKey='kode-kecil-favorites';
const favorites = new Set();
try {
  const ids=JSON.parse(localStorage.getItem(favoritesKey)||'[]');
  if(Array.isArray(ids)) for(const [type] of library) if(ids.includes(type)) favorites.add(type);
} catch { /* Favorites still work in memory when storage is unavailable. */ }

function pathIds(type) {
  if(Coding.get(type))return Coding.ids(type);
  if(type==='pixel')return [...PixelArt.ids];
  if(type==='flow'||type==='lights')return E.range(100).map(i=>(type==='flow'?1145:1245)+i);
  const i=E.types.findIndex(t=>t.id===type);
  if(i<0)return [];
  if(i>=10)return E.range(15).map(n=>1000+(i-10)*15+n);
  return E.range(100).map(n=>Math.floor(n/20)*200+n%20*10+i).concat(Advanced.ids(type));
}
function nextInPath(type){const ids=pathIds(type);return ids.find(id=>!progress.done.includes(id))??ids[0];}
function unlocked(id){
  const ids=pathIds(E.make(id).type),i=ids.indexOf(id);
  return i>=0&&(progress.done.includes(id)||ids.slice(0,i).every(n=>progress.done.includes(n)));
}
function sceneStyle([type,group,sky,hills,land]) {
  return `--sky:${sky};--hills:${hills};--land:${land}`;
}
function toyScene(type) {
  const sky=type==='lights'||type==='rocket'?'<circle cx="34" cy="25" r="13" fill="#fff8c8"/><circle cx="40" cy="20" r="12" fill="var(--sky)"/>':
    '<path d="M-10 51q5-16 21-14Q24 10 44 35q17-1 22 16Zm245 19q3-15 19-15 21-35 46 0v15Z" fill="white" opacity=".65"/>';
  return `<span class="toy-scene" aria-hidden="true">
    <svg class="toy-hills" viewBox="0 0 300 150" preserveAspectRatio="none">${sky}
      <path d="M0 104Q35 77 108 112T220 106Q265 84 300 95V150H0" fill="var(--hills)"/>
      <path d="M0 133Q55 105 125 123T235 128Q266 110 300 114V150H0" fill="var(--land)"/>
      <path d="M20 140l8-4m10-12 8-3m201 18 7-3m12-9 10-3" stroke="#fff" opacity=".45" stroke-width="4" stroke-linecap="round"/>
      <path fill="white" d="M61 62q0 9 8 9-8 0-8 9 0-9-8-9 8 0 8-9m155-35q0 8 7 8-7 0-7 8 0-8-7-8 7 0 7-8m15 51q0 11 9 11-9 0-9 11 0-11-9-11 9 0 9-11"/>
    </svg>${Art.toy(type)}</span>`;
}
function journey(type) {
  stop();
  const game=E.types.find(t=>t.id===type);
  if(!game)return home();
  filter=type;m=null;state=null;applyWorldTheme();
  const ids=pathIds(type),target=nextInPath(type),complete=new Set(progress.done);
  const done=ids.filter(id=>complete.has(id)).length;
  const stages=E.levels.map(l=>l.short).concat('Tantangan Jagoan');
  const levels=stages.map(()=>[]), cleared=stages.map(()=>0);
  const current=E.make(target).level;
  ids.forEach((id,i)=>{
    const x=E.make(id),finished=complete.has(id),ready=id===target;
    if(finished)cleared[x.level]++;
    const label=x.artName||x.story||E.themes[x.theme].name;
    levels[x.level].push(`<button class="stage-tile ${finished?'won':ready?'ready':''}" data-action="open" data-value="${id}"
      ${finished||ready?'':'disabled'} aria-label="Level ${i+1}, ${label}, ${finished?'selesai':ready?'siap dimainkan':'terkunci'}">
      <b>${i+1}</b>${finished?Art.star():Art.icon(ready?'play':'lock')}<small>${label}</small></button>`);
  });
  app.innerHTML=`<div class="play-library">
    <button class="library-back" data-action="home">${Art.icon('back')} Pilih permainan</button>
    <section class="stage-hero" style="${sceneStyle(library.find(item=>item[0]===type))}">
      ${toyScene(type)}
      <div><h1>${game.name}</h1><p>${shortGoal(type)}</p></div>
      <button class="toy-primary" data-action="open" data-value="${target}">${Art.icon('play')}${done===ids.length?'Main lagi':done?'Lanjut level '+(ids.indexOf(target)+1):'Mulai level 1'}</button>
    </section>
    <div class="stage-title"><h2>Pilih level</h2><span>${Art.star()} ${done} / ${ids.length}</span></div>
    ${levels.map((nodes,i)=>nodes.length?`<details class="stage-group" ${i===current?'open':''}>
      <summary><b>${i+1}</b> ${stages[i]} <small>${cleared[i]} / ${nodes.length}</small>${Art.icon('down')}</summary>
      <div class="stage-grid">${nodes.join('')}</div></details>`:'').join('')}</div>`;
  window.scrollTo(0,0);
}
function shortGoal(type) {return playGuides[type][0];}
function syncShell(){
  const count=$('#starCount');
  if(count) count.textContent=progress.done.length;
}
function setupShell(){
  $('#brand').innerHTML=Art.bimo()+'<span>Kode <em>Kecil</em></span>';
  $('#scoreStar').innerHTML=Art.star();
  $('#mapBtn').innerHTML=Art.icon('home');
  $('#parentsBtn').innerHTML=Art.icon('adult')+'<span>Pendamping</span>';
  updateSound();
}
function visibleGames() {
  return library.filter(([id,group])=>libraryGroup==='all'||libraryGroup===group||libraryGroup==='saved'&&favorites.has(id));
}
function gameCards(){
  const games=visibleGames();
  if(!games.length)return `<div class="empty-shelf">${Art.icon('heart')}<h3>Belum ada favorit</h3><p>Ketuk hati di permainan yang kamu suka.</p><button class="toy-primary" data-action="group" data-value="all">Lihat semua</button></div>`;
  return games.map(item=>{
    const type=item[0],game=E.types.find(t=>t.id===type);
    const ids=pathIds(type),done=ids.filter(id=>progress.done.includes(id)).length;
    return `<article class="toy-card" style="${sceneStyle(item)}">
      <button class="toy-open" data-action="journey" data-value="${type}" aria-label="${game.name}, ${done} dari ${ids.length} bintang">
        ${toyScene(type)}
        ${Coding.get(type)?'<span class="toy-new">Baru!</span>':''}
        <span class="toy-caption"><strong>${game.name}</strong>
        <span class="toy-score">${Art.star()} ${done} / ${ids.length}</span><span class="toy-play">${Art.icon('play')}</span></span>
      </button>
      <button class="toy-heart" aria-label="Favoritkan ${game.name}" aria-pressed="${favorites.has(type)}" data-action="favorite" data-value="${type}">${Art.icon('heart')}</button>
    </article>`;
  }).join('');
}
function gameMenu(){
  stop();applyWorldTheme();m=null;state=null;filter=null;syncShell();
  const played=progress.done.length>0, lastGame=E.make(progress.last).type;
  const canResume=played&&pathIds(lastGame).some(id=>!progress.done.includes(id));
  app.innerHTML=`<section class="play-library">
    <div class="park-banner">${Art.panorama()}
      <div class="park-intro"><h1>Yuk, main bareng!</h1>
        <p>${canResume?E.types.find(t=>t.id===lastGame).name+' · Level '+(pathIds(lastGame).indexOf(next())+1):'Pilih permainan dan kumpulkan bintang!'}</p>
        <button class="toy-primary" data-action="${canResume?'resume':'random'}">${Art.icon(canResume?'play':'dice')}${canResume?'Lanjut main':'Main acak'}</button>
      </div>
    </div>
    <div class="shelf-bar"><h2>Pilih permainan</h2><div class="shelf-tabs" role="group" aria-label="Jenis permainan">
      ${groups.map(([id,icon,label])=>`<button data-action="group" data-value="${id}" aria-pressed="${libraryGroup===id}">${Art.icon(icon)}${label}</button>`).join('')}
    </div></div>
    <div id="toyShelf" class="toy-shelf">${gameCards()}</div>
    </section>`;
  window.scrollTo(0,0);
}
function libraryAction(a,v){
  if(a==='wave'){
    const buddy=$('.park-bimo'), bubble=$('.park-speech');
    const words=['Tos!','Hai, teman!','Hebat!','Bip bip!'];
    const n=Number(buddy.dataset.waves||0);
    bubble.textContent=words[n%words.length];buddy.dataset.waves=n+1;
    buddy.classList.remove('waving');void buddy.offsetWidth;buddy.classList.add('waving');
    GameSFX.play('star');speak(bubble.textContent);
  }else if(a==='random'){
    const games=visibleGames(),pool=games.length?games:library;
    openMission(nextInPath(pool[Math.floor(Math.random()*pool.length)][0]));
  }else if(a==='group'){
    libraryGroup=v;
    document.querySelectorAll('.shelf-tabs button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.value===v)));
    $('#toyShelf').innerHTML=gameCards();
  }else if(a==='favorite'){
    if(favorites.has(v))favorites.delete(v);else favorites.add(v);
    try{localStorage.setItem(favoritesKey,JSON.stringify([...favorites]));}catch{}
    if(libraryGroup==='saved')$('#toyShelf').innerHTML=gameCards();
    else document.querySelector(`[data-action="favorite"][data-value="${v}"]`).setAttribute('aria-pressed',String(favorites.has(v)));
    if(favorites.has(v))GameSFX.play('star');
  }else return false;
  return true;
}
