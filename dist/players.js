'use strict';

// The selected player belongs to this tab. A second tab may select someone
// else, so a save must never use the last name read from localStorage.
const Players = (() => {
  const key='kode-kecil-pemain-v1';
  const avatars=[
    ['Kucing',6,0,'#ffdfae'],['Paus',1,0,'#caeeff'],['Kelinci',6,2,'#ffdaea'],
    ['Dino',3,0,'#d3f4cc'],['Singa',0,0,'#fff0ab'],['Rubah',10,0,'#e4dcff']
  ];
  const nickname=value=>typeof value==='string'?value.normalize('NFKC').trim().replace(/\s+/gu,' '):'';
  const idOf=value=>nickname(value).toLocaleLowerCase('id-ID');
  const valid=name=>name.length<=20 && /^[\p{L}\p{N}][\p{L}\p{N}\p{M} .’'-]*$/u.test(name);
  const knownFavorites=ids=>library.map(([type])=>type).filter(type=>Array.isArray(ids)&&ids.includes(type));
  const box=()=>$('#players');
  let current=null, selected=0, legacy=null, store={active:'',players:[]};
  let storageOK=true;
  const find=name=>store.players.find(player=>idOf(player.name)===idOf(name));
  function read(){
    if(!storageOK)return;
    try{
      const raw=localStorage.getItem(key);
      if(raw==null)return;
      const data=JSON.parse(raw);
      if(!Array.isArray(data.players))throw Error('Daftar pemain rusak');
      const players=data.players.map(p=>{
        const name=nickname(p.name);
        if(!valid(name))throw Error('Nama tidak valid');
        return {name,avatar:avatars[p.avatar]&&Number.isInteger(p.avatar)?p.avatar:0,
          ...cleanProgress(p),favorites:knownFavorites(p.favorites)};
      });
      store={active:idOf(data.active),players};
    }catch{storageOK=false;}
  }
  function write(){
    if(!storageOK)return;
    try{localStorage.setItem(key,JSON.stringify(store));}
    catch{storageOK=false;}
  }
  function oldSave(){
    let old=null,stars={done:[],last:0},likes=[];
    try{
      old=localStorage.getItem('kode-kecil-v3');
      if(old)stars=cleanProgress(JSON.parse(old));
    }catch{old=null;}
    try{likes=knownFavorites(JSON.parse(localStorage.getItem('kode-kecil-favorites')||'[]'));}catch{}
    return old||likes.length?{...stars,favorites:likes}:null;
  }
  function load(player){
    current=player;
    progress=cleanProgress(player);
    favorites.clear();
    for(const type of player.favorites)favorites.add(type);
    level=E.make(progress.last).level;
    libraryGroup='all';
  }
  function save(){
    if(!current)return;
    read();
    const saved=find(current.name);
    // Keep stars earned in another tab using the same player, too.
    if(saved && saved!==current){
      progress.done=[...new Set([...saved.done,...progress.done])];
      // A save after playing a level shouldn't undo a favorite changed in a different tab.
      for(const [type] of library){
        if(current.favorites.includes(type)!==favorites.has(type))continue;
        if(saved.favorites.includes(type))favorites.add(type);
        else favorites.delete(type);
      }
    }
    const record={...current,...cleanProgress(progress),favorites:[...favorites]};
    if(saved)Object.assign(saved,record);
    else store.players.push(record);
    current=saved||record;
    write();
  }
  function enter(value,avatar=selected){
    const name=nickname(value);
    if(!valid(name))return false;
    read();
    let player=find(name);
    if(!player){
      // Only the very first nickname may claim the old device-wide save.
      const old=!store.players.length&&legacy;
      player={name,avatar:Number.isInteger(avatar)&&avatars[avatar]?avatar:0,
        done:old?.done||[],last:old?.last||0,favorites:old?.favorites||[]};
      store.players.push(player);
    }
    legacy=null;
    const same=current && idOf(current.name)===idOf(player.name);
    store.active=idOf(player.name);
    write();
    if(box().open)box().close();
    if(dialog.open)dialog.close();
    load(player);
    if(same&&m)syncShell();
    else home();
    GameSFX.play('star');
    return true;
  }
  function face(index){
    const [,theme,object,color]=avatars[index];
    return `<span class="player-face" style="--face:${color}" aria-hidden="true">${Pictures.item(object,theme)}</span>`;
  }
  function sync(){
    const button=$('#playerBtn');
    const name=current?.name||'Pemain';
    $('#playerName').textContent=name;
    $('#playerFace').innerHTML=current?face(current.avatar):Art.bimo();
    button.setAttribute('aria-label',`Ganti pemain. ${name}, ${progress.done.length} bintang`);
    button.title='Ganti pemain · '+name;
    $('#storageWarning').hidden=storageOK;
  }
  function sheet(content,closable){
    const el=box();
    el.innerHTML=`${closable?'<button class="player-close" data-action="playerClose" aria-label="Tutup">×</button>':''}${content}`;
    if(!el.open)el.showModal();
    el.scrollTop=0;
    $('#playerTitle')?.focus({preventScroll:true});
  }
  function heading(title,sub){
    return `<div class="player-welcome">
      <div class="player-bimo" aria-hidden="true">${Art.bimo(true)}${Art.star(true)}</div>
      <div><h2 tabindex="-1" id="playerTitle">${title}</h2><p>${sub}</p></div>
    </div>`;
  }
  function create(){
    selected=avatars.findIndex((_,i)=>!store.players.some(p=>p.avatar===i));
    if(selected<0)selected=store.players.length%avatars.length;
    const back=store.players.length>0;
    const claim=!back&&legacy;
    sheet(heading('Siapa namamu?', 'Pakai nama panggilan, ya!')+`
      <form id="playerForm" autocomplete="off" novalidate>
        <label class="visually-hidden" for="nickname">Nama panggilan</label>
        <input id="nickname" type="text" maxlength="20" placeholder="Nama panggilan" autocapitalize="words" spellcheck="false" enterkeyhint="go" aria-describedby="nameHint" required>
        <p id="nameHint" role="status" aria-live="polite"></p>
        <fieldset class="player-avatars"><legend>Pilih temanmu</legend>
          <div>${avatars.map(([label],i)=>`<button type="button" data-action="playerAvatar" data-value="${i}" aria-label="${label}" aria-pressed="${i===selected}">${face(i)}${Art.icon('check')}</button>`).join('')}</div>
        </fieldset>
        ${claim?`<p class="player-legacy">${Art.star()} ${claim.done.length} bintang dan favorit lama akan ikut nama ini.</p>`:''}
        <button class="toy-primary player-start" type="submit">${Art.icon('play')} Ayo main!</button>
        ${back?`<button type="button" data-action="playerList" class="player-back">${Art.icon('back')} Pilih pemain</button>`:''}
      </form>`,!!current);
    const input=$('#nickname'),hint=$('#nameHint');
    input.oninput=()=>{
      const known=find(input.value);
      hint.textContent=known?`Lanjut sebagai ${known.name} dengan ${known.done.length} bintang.`:'';
      input.removeAttribute('aria-invalid');
      $('#playerForm fieldset').hidden=!!known;
    };
    $('#playerForm').onsubmit=e=>{
      e.preventDefault();
      if(enter(input.value))return;
      hint.textContent=nickname(input.value)?'Coba nama pendek dengan huruf atau angka, ya.':'Tulis nama panggilanmu dulu, ya!';
      input.setAttribute('aria-invalid','true');
      input.focus();
    };
  }
  function list(){
    // A result must not open a second dialog on top of the player picker.
    if(state?.busy||state?.dancePreview){
      stop();
      if(m.type==='memory')state.flipped=[];
      if(m.type==='music')state.playing=-1;
      state.active=-1;
      renderGame();
    }
    read();
    if(!store.players.length)return create();
    const rows=store.players.map((p,i)=>({p,i,active:idOf(p.name)===idOf(current?.name||store.active)}))
      .sort((a,b)=>Number(b.active)-Number(a.active));
    sheet(heading('Siapa yang main?', 'Ketuk namamu untuk lanjut.')+`
      <div class="player-list">${rows.map(({p,i,active})=>`<button class="player-row" data-action="playerPick" data-value="${i}" ${active?'aria-current="true"':''}>
        ${face(p.avatar)}<b dir="auto">${escapeHTML(p.name)}</b>
        <span class="player-score">${Art.star()}${p.done.length}<span class="visually-hidden"> bintang</span></span>${Art.icon('chevron')}
      </button>`).join('')}</div>
      <button class="toy-primary player-start" data-action="playerNew"><span aria-hidden="true">+</span> Pemain baru</button>`,!!current);
  }
  function action(a,v){
    switch(a){
      case 'playerList':list();break;
      case 'playerNew':create();break;
      case 'playerClose':if(current)box().close();break;
      case 'playerPick':{
        const p=store.players[+v];
        if(p)enter(p.name,p.avatar);
        break;
      }
      case 'playerAvatar':
        selected=+v;
        box().querySelectorAll('[data-action="playerAvatar"]').forEach((btn,i)=>btn.setAttribute('aria-pressed',String(i===selected)));
        break;
      default:return false;
    }
    return true;
  }
  function start(){
    read();
    if(!store.players.length)legacy=oldSave();
    else if(store.players.length===1)load(store.players[0]);
    box().oncancel=e=>{if(!current)e.preventDefault();};
    home();
    if(!current)list();
  }
  function backup(){
    if(!current)return;
    const data={version:4,player:current.name,avatar:current.avatar,...progress,favorites:[...favorites]};
    download('kode-kecil-'+idOf(current.name).replace(/\s+/g,'-')+'.json',JSON.stringify(data,null,2),'application/json');
  }
  function bindImport(){
    const input=$('#importFile'),status=$('#importStatus'),player=current;
    const validTarget=()=>dialog.open&&player?.name===current?.name&&input===$('#importFile');
    input.onchange=async e=>{
      const file=e.target.files[0];
      if(!file||!player)return;
      input.value='';
      try{
        if(file.size>100000)throw Error('Berkas terlalu besar.');
        const raw=JSON.parse(await file.text());
        if(!validTarget())return;
        if(raw?.version!==3&&raw?.version!==4)throw Error('Pilih cadangan Kode Kecil versi 3 atau 4.');
        if(raw.version===4&&idOf(raw.player)!==idOf(player.name))throw Error('Nama pemain berbeda. Pilih nama yang sesuai dengan cadangan.');
        const restored=cleanProgress(raw);
        if(!progress.done.length){
          progress.last=restored.last;
          if(raw.version===4&&Number.isInteger(raw.avatar)&&avatars[raw.avatar])current.avatar=raw.avatar;
        }
        progress.done=[...new Set([...progress.done,...restored.done])];
        if(raw.version===4)for(const type of knownFavorites(raw.favorites))favorites.add(type);
        save();
        const report=`${progress.done.length} bintang untuk ${player.name}. ${storageOK?'Tersimpan.':'Unduh cadangan sebelum menutup browser.'}`;
        if(!m){
          if(filter)journey(filter);else home();
        }
        status.textContent=report;
        $('#parentStars').textContent=progress.done.length;
      }catch(err){
        if(validTarget())status.textContent='Belum bisa diimpor. '+err.message;
      }
    };
  }
  // The list is append-only. A fragment carries the slot, never the nickname,
  // to the archive even when local HTML files have separate storage areas.
  function classicLink(){
    const index=store.players.findIndex(p=>idOf(p.name)===idOf(current?.name));
    return 'classic/index.html#pemain-'+(index+1);
  }
  return {start,save,sync,action,enter,backup,bindImport,classicLink,get name(){return current?.name||'';}};
})();
