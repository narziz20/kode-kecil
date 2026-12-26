const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const page=fs.readFileSync(process.argv[2]||'dist/index.html','utf8');
const scripts=Array.from(page.matchAll(/<script(?: src="([^"]+)")?>([\s\S]*?)<\/script>/g),
  ([,file,body])=>new vm.Script(file?fs.readFileSync('dist/'+file,'utf8'):body,{filename:file||'inline'}));
function start(data=new Map(),readOnly=false){
  // Fresh tab, same device storage. Dialog, form and download calls stay local.
  const elements=new Map(),timers=[];
  const node=()=>({
    innerHTML:'',value:'',textContent:'',dataset:{},open:false,disabled:false,hidden:false,
    classList:{add(){},remove(){},toggle(){}},style:{setProperty(){},removeProperty(){}},
    setAttribute(k,v){this[k]=v;},removeAttribute(k){delete this[k];},
    showModal(){this.open=true;},close(){this.open=false;},focus(){},append(){},replaceChildren(){},
    querySelectorAll:()=>[],insertAdjacentHTML(){},addEventListener(){},scrollIntoView(){}
  });
  const get=selector=>{
    if(!elements.has(selector))elements.set(selector,node());
    return elements.get(selector);
  };
  const document={body:node(),createElement:node,querySelector:get,querySelectorAll:()=>[],addEventListener(){}};
  const localStorage={
    getItem(k){return data.get(k)??null;},
    setItem(k,v){if(readOnly)throw Error('Storage denied');data.set(k,v);}
  };
  const ctx=vm.createContext({document,localStorage,window:{addEventListener(){},scrollTo(){}},
    structuredClone,console,requestAnimationFrame:()=>1,cancelAnimationFrame(){},clearTimeout(){},
    setTimeout(f){timers.push(f);return timers.length;}});
  for(const script of scripts)script.runInContext(ctx);
  const run=code=>vm.runInContext(code,ctx),json=code=>JSON.parse(run('JSON.stringify('+code+')'));
  const act=(a,v='')=>run(`action(${JSON.stringify(a)},${JSON.stringify(String(v))})`);
  const submit=name=>{
    get('#nickname').value=name;
    get('#nickname').oninput();
    get('#playerForm').onsubmit({preventDefault(){}});
  };
  const add=name=>{act('playerList');act('playerNew');submit(name);};
  const pick=i=>{act('playerList');act('playerPick',i);};
  const win=id=>run(`openMission(${id});win();dialog.close()`);
  const stats=()=>json('[Players.name,progress.done,progress.last,Array.from(favorites)]');
  const importFile=async content=>{
    run('parents()');
    await get('#importFile').onchange({target:{files:[{size:200,text:async()=>JSON.stringify(content)}]}});
    return get('#importStatus').textContent;
  };
  return {get,run,json,act,submit,add,pick,win,stats,data,timers,importFile};
}
(async()=>{
  const a=start(), form=a.get('#players');
  assert(form.open);
  assert.match(form.innerHTML,/Siapa namamu/);
  assert.equal((form.innerHTML.match(/data-action="playerAvatar"/g)||[]).length,6);
  assert.doesNotMatch(form.innerHTML,/playerClose|undefined|NaN/);
  let prevented=false;
  form.oncancel({preventDefault(){prevented=true;}});
  assert(prevented);
  for(const invalid of ['  ','<img src=x>','Mimi'.repeat(6),'\u200b']){
    a.submit(invalid);
    assert.equal(a.run('Players.name'),'');
    assert(form.open);
    assert(a.get('#nameHint').textContent);
  }
  await a.act('playerAvatar',3);
  a.submit('  Rara   Dwi  ');
  assert(!form.open);
  assert.deepEqual(a.stats(),['Rara Dwi',[],0,[]]);
  assert.equal(a.get('#playerName').textContent,'Rara Dwi');
  assert.match(a.get('#playerFace').innerHTML,/d3f4cc/);
  assert.match(a.get('#app').innerHTML,/Hai, <bdi>Rara Dwi/);
  a.win(1385);a.win(1385);
  await a.act('favorite','dance');
  assert.equal(a.get('#starCount').textContent,1);
  assert.equal(a.run('next()'),1386);
  assert.equal(a.run('unlocked(1386)'),true);
  assert.equal(a.run('Players.classicLink()'),'classic/index.html#pemain-1');
  const solo=start(a.data);
  assert(!solo.get('#players').open);
  assert.deepEqual(solo.stats(),['Rara Dwi',[1385],1385,['dance']]);
  a.add('Ari');
  assert.deepEqual(a.stats(),['Ari',[],0,[]]);
  assert.equal(a.get('#starCount').textContent,0);
  assert.equal(a.run('unlocked(1386)'),false);
  assert.doesNotMatch(a.get('#app').innerHTML,/Lanjut main/);
  assert.equal(a.run('Players.classicLink()'),'classic/index.html#pemain-2');
  a.win(1435);a.win(1436);await a.act('favorite','cafe');
  a.run('libraryGroup="saved"');
  a.pick(0);
  assert.equal(a.run('libraryGroup'),'all');
  assert.deepEqual(a.stats(),['Rara Dwi',[1385],1385,['dance']]);
  a.add('rARA   DWI ');
  assert.deepEqual(a.stats(),['Rara Dwi',[1385],1385,['dance']]);
  const b=start(a.data);
  assert(b.get('#players').open);
  assert.equal((b.get('#players').innerHTML.match(/data-action="playerPick"/g)||[]).length,2);
  await b.act('playerPick',1);
  assert.deepEqual(b.stats(),['Ari',[1435,1436],1436,['cafe']]);
  assert.equal(b.run('next()'),1437);
  assert.equal(b.get('#starCount').textContent,2);
  a.win(1386);b.win(1437);
  const reload=start(a.data);
  reload.pick(0);assert.deepEqual(reload.stats(),['Rara Dwi',[1385,1386],1386,['dance']]);
  reload.pick(1);assert.deepEqual(reload.stats(),['Ari',[1435,1436,1437],1437,['cafe']]);
  console.log('PASS: nicknames, avatar, duplicate names, separate stars, locks, last mission, favorites, reload and two tabs.');

  solo.win(6);
  assert.deepEqual(solo.stats(),['Rara Dwi',[1385,1386,6],6,['dance']]);
  const legacy=new Map([
    ['kode-kecil-v3',JSON.stringify({last:1584,done:[6,6,26,1584]})],
    ['kode-kecil-favorites',JSON.stringify(['dance','bogus','rocket'])]
  ]);
  const old=start(legacy);
  assert.match(old.get('#players').innerHTML,/3 bintang/);
  await old.act('playerAvatar',4);
  old.submit("A'lia");
  assert.deepEqual(old.stats(),["A'lia",[6,26,1584],1584,['dance','rocket']]);
  assert.match(old.get('#app').innerHTML,/A&#39;lia/);
  old.add('Alya');
  assert.deepEqual(old.stats(),['Alya',[],0,[]]);
  old.pick(0);
  old.run('download=(name,body)=>{globalThis.backup={name,data:JSON.parse(body)}};Players.backup()');
  const backup=old.json('backup.data');
  assert.deepEqual(backup.done,[6,26,1584]);
  assert.equal(backup.player,"A'lia");
  assert(!JSON.stringify(backup).includes('Alya'));
  old.pick(1);
  assert.match(await old.importFile(backup),/Nama pemain berbeda/);
  assert.deepEqual(old.stats(),['Alya',[],0,[]]);
  assert.match(await old.importFile({version:3,done:[1,2,2],last:2}),/2 bintang/);
  assert.match(await old.importFile({version:3,done:[2,3],last:3}),/3 bintang/);
  assert.match(await old.importFile({version:4,player:'ALYA',done:[-1]}),/Belum bisa/);
  assert.deepEqual(old.stats(),['Alya',[1,2,3],2,[]]);
  const moved=start();
  moved.submit("A'lia");
  assert.match(await moved.importFile(backup),/3 bintang/);
  assert.match(moved.get('#playerFace').innerHTML,/fff0ab/);
  assert.deepEqual(moved.stats(),["A'lia",[6,26,1584],1584,['dance','rocket']]);
  let finish;
  old.run('parents()');
  const reading=old.get('#importFile').onchange({target:{files:[{size:30,text:()=>new Promise(resolve=>{finish=resolve;})}]}});
  old.pick(0);
  finish(JSON.stringify({version:3,done:[921]}));
  await reading;
  assert.deepEqual(old.stats(),["A'lia",[6,26,1584],1584,['dance','rocket']]);
  const offline=start(new Map(),true);
  offline.submit('Dila');offline.win(0);offline.add('Joni');offline.win(6);offline.pick(0);
  assert.deepEqual(offline.stats(),['Dila',[0],0,[]]);
  assert.equal(offline.get('#storageWarning').hidden,false);
  assert.equal(offline.data.size,0);
  console.log('PASS: one-time legacy assignment, independent backups, stale import protection and in-memory fallback.');

  const damaged=new Map([['kode-kecil-pemain-v1','{bad']]);
  const safe=start(damaged);
  safe.submit('Dara');safe.win(0);
  assert.equal(damaged.get('kode-kecil-pemain-v1'),'{bad');
  assert.equal(safe.get('#storageWarning').hidden,false);
  const playing=start();
  playing.submit('Mia');
  playing.run('openMission(1535);state.answer=E.solution(m)');
  const pending=playing.act('check');
  assert(playing.run('state.busy'));
  playing.add('Lio');
  while(playing.timers.length)playing.timers.shift()();
  await pending;
  assert.deepEqual(playing.stats(),['Lio',[],0,[]]);
  assert.equal(playing.run('m'),null);
  playing.pick(0);
  assert.deepEqual(playing.stats(),['Mia',[],1535,[]]);
  playing.run('openMission(7)');
  const music=playing.act('listenMusic');
  playing.pick(1);
  while(playing.timers.length)playing.timers.shift()();
  await music;
  assert.deepEqual(playing.stats(),['Lio',[],0,[]]);
  console.log('PASS: player changes cancel queued playback and never award the next child.');
})().catch(e=>{console.error(e);process.exitCode=1;});
