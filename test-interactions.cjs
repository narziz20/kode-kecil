const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const listeners={};
const el=()=>({open:false,showModal(){this.open=true;},close(){this.open=false;},focus(){},removeAttribute(){},innerHTML:'',textContent:'',disabled:false,dataset:{},classList:{add(){},remove(){},toggle(){}},querySelectorAll:()=>[],insertAdjacentHTML(){},addEventListener(){},setAttribute(){},scrollIntoView(){}});
const elements=new Map();
const document={body:{dataset:{},style:{setProperty(){},removeProperty(){}}},querySelector(s){if(!elements.has(s))elements.set(s,el());return elements.get(s)},querySelectorAll:()=>[],addEventListener(k,f){(listeners[k]??=[]).push(f)}};
const ctx=vm.createContext({document,window:{addEventListener(){},scrollTo(){}},localStorage:{getItem(){},setItem(){}},structuredClone,console,setTimeout,clearTimeout,requestAnimationFrame:()=>1,cancelAnimationFrame(){},Date});
for(const [,file] of fs.readFileSync('dist/index.html','utf8').matchAll(/<script src="([^"]+)">/g))vm.runInContext(fs.readFileSync('dist/'+file,'utf8'),ctx);
const run=s=>vm.runInContext(s,ctx),open=id=>run(`dialog.close();openMission(${id})`);
const drop=(kind,value,type,index)=>run(`applyDrop(${JSON.stringify(kind)},${JSON.stringify(String(value))},{dataset:{dropKind:${JSON.stringify(type)},value:${JSON.stringify(String(index))}${type==='program'&&index!==undefined?',index:'+JSON.stringify(String(index)):''}}})`);
run("Players.enter('Bima')");
// Check the rendered screens, including controls that are empty before the first move.
// Emoji keys in mission data are fine, but the child should see only local artwork.
function checkScreen(id) {
  for(const key of ['#app','#game']){
    const html=elements.get(key).innerHTML;
    const visible=html.replace(/<[^>]*>/gu,'');
    assert.doesNotMatch(visible,/\p{Emoji_Presentation}|\uFE0F|\$\{|undefined|NaN/u,'Unrendered picture on '+id+' '+key);
    assert.doesNotMatch(html,/<image\b|(?:src|href)="https?:/u,'Non-local art on '+id);
  }
}
for(let id=0;id<run('TOTAL_MISSIONS');id++){
  open(id);
  checkScreen(id);
  if(run("['route','music','factory'].includes(m.type)")){
    run('state.program=E.solution(m);renderGame()');
    checkScreen(id);
  }
}
console.log('PASS: all 1,685 game screens and populated code editors use local artwork without unrendered captions.');
open(1);assert(drop('sort',0,'sort',1));assert.equal(run('state.answer[0]'),1);assert(drop('sort',0,'sort',0));assert.equal(run('state.answer[0]'),0);
assert.equal(drop('sort',1,'packing',0),false);assert.equal(run('state.answer[1]'),-1);
// Sorting keeps one visible copy per card and only accepts return to its original slot.
for(const id of [1,201,401,601,801]){
 open(id);drop('sort',0,'sort',0);drop('sort',1,'sort',1);
 const board=run('sortBoard()');assert.equal((board.match(/data-card-index="0"/g)||[]).length,1);assert.match(board,/data-action="returnSort" data-value="0"/);
 assert.equal(drop('sort',0,'sort-slot',1),false);assert.equal(run('state.answer[0]'),0);
 assert(drop('sort',0,'sort',1));assert.equal(run('state.answer[0]'),1);
 assert(drop('sort',0,'sort-slot',0));assert.equal(run('state.answer[0]'),-1);assert.equal(run('state.answer[1]'),1);
 assert.equal(drop('sort',0,'sort-slot',0),false);assert.equal(drop('sort',0,'sort',99),false);
 drop('sort',0,'sort',0);run("action('select','0');action('returnSort','0')");assert.equal(run('state.answer[0]'),-1);
 run("action('reset')");assert.equal(run('state.answer.every(v=>v===-1)'),true);
}
console.log('PASS: sorting card uniqueness, stable origin slots, house-to-house transfer, return by drag/tap, wrong-slot rejection and reset across all five difficulties.');
open(9);drop('packing',0,'packing',0);assert.equal(run('state.answer[0]'),0);run("action('provision','0')");assert.equal(run('state.answer[0]'),-1);
open(2);drop('pattern',0,'pattern',0);assert.equal(run('E.cardKey(state.answer[0])'),run('E.cardKey(m.choices[0])'));assert.equal(run('state.selection'),null);
open(4);const blank=run('m.clues.indexOf(-1)'),fixed=run('m.clues.findIndex(v=>v>=0)');drop('matrix',0,'matrix',blank);assert.equal(run(`state.answer[${blank}]`),0);assert.equal(drop('matrix',1,'matrix',fixed),false);
open(3);const before=run('JSON.stringify(state.answer)');drop('mosaic',0,'mosaic',1);assert.equal(run('state.answer[0]'),JSON.parse(before)[1]);drop('mosaic',0,'mosaic',1);assert.equal(run('JSON.stringify(state.answer)'),before);
for(const id of [5,6,7]){open(id);const cmds=id===5?['color','size']:id===6?['R','D']:['0','1'];drop('command',cmds[0],'program');drop('command',cmds[1],'program',0);assert.equal(run('state.program[0].type'),cmds[1]);drop('reorder',0,'program');assert.equal(run('state.program[1].type'),cmds[1]);assert.equal(run('state.program.length'),2);run('state.busy=true');assert.equal(drop('command',cmds[0],'program'),false);}
open(6);run("state.program=Array.from({length:30},()=>({type:'R'}))");assert.equal(drop('command','D','program'),false);assert.equal(run('state.program.length'),30);
open(607);run("state.program=[{type:'repeat',count:2,body:[{type:'0'}]},{type:'function',body:[{type:'1'}]}]");const group=run('JSON.stringify(state.program[0])');drop('reorder',0,'program');assert.equal(run('JSON.stringify(state.program[1])'),group);
// New pixel path preserves saved IDs and gates every next picture.
assert.equal(run('pathIds("pixel").length'),100);assert.deepEqual(Array.from(run('E.levels.map((_,tier)=>pathIds("pixel").filter(id=>E.make(id).level===tier).length)')),[20,20,20,20,20]);assert.equal(run('unlocked(1045)'),true);assert.equal(run('unlocked(1046)'),false);
for(let id=1045;id<1145;id++){open(id);assert.equal(run('E.validate(m,state.answer)'),false);run("action('pixelColor','1');action('paintPixel','0')");assert.equal(run('state.answer[0]'),1);run("action('pixelUndo')");assert.equal(run('state.answer[0]'),-1);run("action('paintPixel','0');action('pixelColor','-1');action('paintPixel','0')");assert.equal(run('state.answer[0]'),-1);run('hint()');assert.match(elements.get('#status').textContent,/baris/);run("action('reset')");assert.equal(run('state.paintHistory.length'),0);run('state.answer=E.solution(m)');assert.equal(run('E.validate(m,state.answer)'),true);}
open(1045);run('state.answer=E.solution(m);win()');assert.equal(run('unlocked(1046)'),true);assert.equal(run('nextInPath("pixel")'),1046);const pixelStars=run('progress.done.length');run('win()');assert.equal(run('progress.done.length'),pixelStars);
// A cancelled gesture and navigation must never leave a floating card or mutate answers.
run("dragging={source:{classList:{remove(){}}},ghost:{remove(){}},frame:1};cancelDrag()");assert.equal(run('dragging'),null);open(1);run("action('select','0');action('bin','1')");assert.equal(run('state.answer[0]'),1);run("action('reset')");assert.equal(run('state.answer[0]'),-1);
console.log('PASS: 50 mission screens; all drop types; reassignment; invalid targets; fixed clues; command insertion/reordering; nested blocks; busy/length guards; reset; cancellation; tap fallback.');
// Hints must work for every generated activity and never silently fill in answers.
for(let id=0;id<1000;id++){
  open(id);assert.equal(document.body.dataset.world,run('theme().slug'));
  const before=run('JSON.stringify({answer:state.answer,program:state.program})');
  const detail=run('diagnoseAttempt()');assert.equal(typeof detail.text,'string');assert(detail.text.length>0);
  run('showThinking(true);hint();hint();hint()');
  assert.equal(run('state.clueStep'),2);
  assert.equal(run('JSON.stringify({answer:state.answer,program:state.program})'),before,`Hint changed mission ${id}`);
}
open(9);run('state.answer=state.answer.map(()=>0)');assert.match(run('diagnoseAttempt().text'),/kelebihan/);
run('state.answer=state.answer.map(()=>-1)');assert.match(run('diagnoseAttempt().text'),/kurang/);
run("playfulAction('countDots')");assert.equal(run('state.dotCount'),0);
run('state.answer[0]=0');run("playfulAction('countDots')");assert.equal(run('state.dotCount'),1);
run("action('reset')");assert.equal(run('state.dotCount||0'),0);
open(8);run("playfulAction('crossMode');playfulAction('suspect','0')");assert.equal(run('state.crossed.includes(0)'),true);assert.equal(run('state.answer'),null);
run("playfulAction('suspect','0')");assert.equal(run('state.crossed.includes(0)'),false);
run("playfulAction('suspect','0');playfulAction('crossMode');action('suspect','0')");assert.equal(run('state.answer'),0);assert.equal(run('state.crossed.includes(0)'),false);
run('state.answer=m.cards.findIndex(c=>!m.rules.every(r=>E.matches(c,r)))');assert.match(run('diagnoseAttempt().text'),/petunjuk \d/);
open(6);run("state.program=[{type:'L'}]");assert.match(run('diagnoseAttempt().text'),/langkah|bintang|bendera/);
open(4);run('state.answer=state.answer.map(()=>0)');assert.match(run('diagnoseAttempt().text'),/kembar/);
open(7);run("state.program=[{type:'0'}];playfulAction('audition','1')");assert.equal(run('JSON.stringify(state.program)'), '[{"type":"0"}]');
console.log('PASS: contextual hints for 1,000 missions, bounded hint stages, no answer mutation, too much/too little packing, counter reset, reversible detective elimination, rule mismatch, grid duplicates, and independent instrument preview.');
open(609);run('state.answer[0]=0;state.answer[1]=1');run("playfulAction('countDots','0');playfulAction('countDots','1')");assert.equal(run('state.countBag'),1);assert.equal(run('state.dotCount'),1);assert.match(elements.get('#countingDots').textContent,/Tas 2:/);
for(let world=0;world<20;world++){open(world*10+1);assert.equal(document.body.dataset.world,run(`E.themes[${world}].slug`));run('home()');assert.equal(document.body.dataset.world,undefined);}
// Each game has an independent, ordered path; old saved IDs stay intact.
run('progress={done:[],last:6}');
const allIds=Array.from(run('E.types.flatMap(t=>pathIds(t.id))'));
assert.equal(run('E.types.length'),21);
assert.equal(run('TOTAL_MISSIONS'),1685);
assert.deepEqual(allIds.sort((a,b)=>a-b),Array.from({length:1685},(_,i)=>i));
assert.equal(run('cleanProgress({done:[0,1144,1384],last:1384}).last'),1384);
assert.equal(run('cleanProgress({done:[1584,1585,1634],last:1634}).last'),1634);
assert.equal(run('cleanProgress({done:[1635,1684],last:1684}).last'),1684);
assert.throws(()=>run('cleanProgress({done:[1685],last:0})'));
// Someone who completed the old picnic path should resume at level 51.
run("progress=cleanProgress({done:pathIds('picnic').slice(0,50),last:1634})");
assert.equal(run('next()'),1635);
assert.equal(run('unlocked(1635)'),true);
assert.equal(run('unlocked(1636)'),false);
run('progress={done:[],last:6}');
for(const type of run('E.types.map(t=>t.id)')){
 const ids=Array.from(run(`pathIds('${type}')`));assert.equal(run(`unlocked(${ids[0]})`),true);assert.equal(run(`unlocked(${ids[1]})`),false);
 open(ids[0]);run('win()');assert.equal(run(`unlocked(${ids[1]})`),true);assert.match(elements.get('#dialog').innerHTML,new RegExp(`data-value="${ids[1]}"`));const count=run('progress.done.length');run('win()');assert.equal(run('progress.done.length'),count);
 assert(ids.every(id=>run(`E.make(${id}).type`)==type));assert(ids.every((id,i)=>!i||run(`E.make(${id}).level`)>=run(`E.make(${ids[i-1]}).level`)));
}
run('progress={done:[6,206,1000],last:1000}');assert.equal(run('cleanProgress(progress).done.length'),3);assert.equal(run('nextInPath("route")'),16);assert.equal(run('unlocked(26)'),false);
for(let id=1000;id<1045;id++){
 open(id);assert.equal(run('E.validate(m,state.answer)'),false);run('hint()');run('state.answer=E.solution(m)');assert.equal(run('E.validate(m,state.answer)'),true);
}
open(1015);const storyBefore=run('JSON.stringify(state.answer)');assert(drop('story',0,'story',1));assert.notEqual(run('JSON.stringify(state.answer)'),storyBefore);run("action('reset')");assert.equal(run('JSON.stringify(state.answer)'),storyBefore);
console.log('PASS: 21 independent paths, sequential unlocks, same-game continuation, replay deduplication, saved progress migration, 45 new solvable lessons, story drag and reset.');

// Single-question flow: incorrect choices stay put; correct choices advance once.
open(1003);assert.equal(run('state.question||0'),0);run("action('cause','0:'+m.questions[0].choices.findIndex(c=>!c.correct))");assert.equal(run('state.question||0'),0);assert.equal(elements.get('#dialog').open,true);run("playfulAction('tryAgain');action('cause','0:'+m.questions[0].choices.findIndex(c=>c.correct))");assert.equal(run('state.question'),1);assert.equal(elements.get('#check').hidden,true);run("action('cause','1:'+m.questions[1].choices.findIndex(c=>c.correct))");assert(run('progress.done.includes(1003)'));run("action('reset')");assert.equal(run('state.question||0'),0);
console.log('PASS: immediate visual answers, one question at a time, retry preservation, multi-question completion and reset.');
ctx.setTimeout=f=>{f();return 0;};
(async()=>{
  // Reach every new win screen with the same controls used in the game.
  const press=(action,value='')=>run(`action(${JSON.stringify(action)},${JSON.stringify(String(value))})`);
  const snapshot=()=>run('JSON.stringify([state.answer,state.program,state.matched,state.flipped])');
  for (const type of ['dance','cafe','rocket','potion','picnic']) {
    run('dialog.close();progress={done:[],last:0};libraryGroup="code";home()');
    const ids=Array.from(run(`pathIds('${type}')`));
    assert.equal(ids.length,type==='picnic'?100:50);
    assert.match(elements.get('#app').innerHTML,new RegExp(`data-action="journey" data-value="${type}"`));
    await press('journey',type);
    assert.equal((elements.get('#app').innerHTML.match(/data-action="open"/g)||[]).length,ids.length+1);
    assert.doesNotMatch(elements.get('#app').innerHTML,/undefined|NaN/);
    await press('open',ids[0]);
    for(const [i,id] of ids.entries()){
      const mission=run('m'),s=run('state'),solution=run('E.solution(m)');
      assert.equal(mission.id,id);
      assert.equal(run('E.validate(m,state.answer)'),false);
      if(i<ids.length-1)assert.equal(run('unlocked(m.id+1)'),false);
      const empty=snapshot();
      await press('hint');
      assert.equal(snapshot(),empty);
      assert.match(elements.get('#coach').innerHTML,/Bimo punya pertanyaan/);
      await press('check');
      assert.equal(elements.get('#dialog').open,true);
      assert.match(elements.get('#dialog').innerHTML,/Coba lagi/);
      assert.equal(run('state.busy'),false);
      await press('tryAgain');
      assert.equal(snapshot(),empty);
      assert.equal(run('progress.done.length'),i);
      if(type==='dance'){
        for(const [k,part] of solution.entries()){
          for(const [j,v] of part.moves.entries()){
            if(j===0)assert(drop(type,v,type,k+':'+j));
            else await press('danceMove',v);
          }
          for(let n=1;n<part.count;n++)await press('danceMore',k);
        }
      }else if(type==='cafe'){
        if(mission.level===3&&s.answer.op!==solution.op)await press('cafeOperator');
        for(let n=0;n<2&&s.answer.first!==solution.first;n++)await press('cafeTrait',0);
        if(s.answer.second!==solution.second){
          const swap=mission.features[(mission.features.indexOf(s.answer.second)+1)%3]===s.answer.first;
          await press('cafeTrait',1);
          if(swap){await press('cafeTrait',1);await press('cafeTrait',0);}
        }
        for(const [j,v] of solution.meals.entries()){
          if(j===0)assert(drop(type,v,type,j));
          else {await press('cafeSelect',j);await press('cafeMeal',v);}
        }
      }else if(type==='rocket'){
        let drag=true;
        for(const [n,v] of solution.flat().entries()){
          if(mission.given.flat()[n])continue;
          if(drag)assert(drop(type,v,type,n));
          else {await press('rocketSlot',n);await press('rocketMove',v);}
          drag=!drag;
        }
      }else if(type==='picnic'){
        let piece=0;
        const {signals=[],links={}}=mission;
        if(signals.length){
          assert.equal((elements.get('#game').innerHTML.match(/data-action="picnicSignal"/g)||[]).length,signals.length);
        }
        for(const [j,mask] of solution.entries()){
          if(!mask||mission.fixed[j])continue;
          const kind=run(`PicnicLevels.kind(${mask})`);
          const mode=piece++%3;
          if(mode===0)assert(drop(type,kind,type,j));
          if(mode===1){await press('picnicPiece',kind);await press('picnicCell',j);}
          if(mode===2){await press('picnicCell',j);await press('picnicPiece',kind);}
          for(let k=0;k<3&&s.answer[j]!==mask;k++)await press('picnicCell',j);
          assert.equal(s.answer[j],mask,'Road tile '+j+' on mission '+id);
        }
        if(signals.length){
          // A complete route still needs green lights. Preserve every tile on retry.
          const red=snapshot();
          assert.equal(run('PicnicLevels.trace(m,state.answer).reason'),'red');
          await press('check');
          assert.equal(elements.get('#dialog').open,true);
          assert.match(elements.get('#dialog').innerHTML,/lampu|merah/i);
          assert.equal(run('progress.done.length'),i);
          await press('tryAgain');
          assert.equal(snapshot(),red);
          const taps=run('PicnicLevels.switches(m,state.answer)');
          assert(taps.length>0);
          for(const index of taps){
            const expected=Array.from(s.answer);
            for(const j of [index,...(links[index]||[])])expected[j]^=64|128;
            await press('picnicSignal',index);
            assert.deepEqual(Array.from(s.answer),expected,'Signal group on mission '+id);
          }
          assert(signals.every(index=>s.answer[index]&128));
        }
      }else{
        for(const [j,v] of solution.entries()){
          if(!j)assert(drop(type,v,type,j));
          else await press('potionAdd',v);
        }
      }
      assert.equal(run('E.validate(m,state.answer)'),true,'Invalid program at '+id);
      checkScreen(id);
      await press('check');
      assert.equal(run('state.busy'),false);
      assert.equal(run('progress.done.includes(m.id)'),true,'Unfinished mission '+id);
      assert.equal(run('progress.done.length'),i+1);
      if(i<ids.length-1){
        assert.equal(run('next()'),ids[i+1]);
        await press('next',ids[i+1]);
      }else{
        assert.doesNotMatch(elements.get('#dialog').innerHTML,/data-action="next"/);
        assert.equal(run('next()'),ids[0]);
      }
    }
    // Interrupt a solved program during the very first animation frame.
    run('progress={done:[],last:0}');
    open(ids[0]);
    const initial=snapshot();
    run('state.answer=E.solution(m)');
    const playing=press('check');
    assert.equal(run('state.busy'),true);
    await press('reset');
    await playing;
    assert.equal(run('state.busy'),false);
    assert.equal(snapshot(),initial);
    assert.equal(run('progress.done.length'),0);
    assert.equal(elements.get('#dialog').open,false);
    assert.equal(run('cleanProgress({done:[0,1384,1584],last:1584}).last'),1584);
  }
  // Fully filled, incorrect programs must remain editable after the retry dialog.
  for(const [id,edits,pattern] of [
    [1385,[['danceMove',1],['danceMore',0]],/Gerak ke-1 berbeda/],
    [1435,[['cafeMeal',2],['cafeMeal',0]],/Teman nomor 1/],
    [1485,[['rocketMove','wait']],/belum sampai/],
    [1535,[['potionAdd','-0']],/kurang 2 tetes/]
  ]){
    open(id);
    for(const [name,v] of edits)await press(name,v);
    const wrong=snapshot();
    await press('check');
    assert.match(elements.get('#dialog').innerHTML,pattern);
    assert.equal(run('progress.done.includes(m.id)'),false);
    assert.match(elements.get('#game').innerHTML,/aria-pressed="true"/);
    await press('tryAgain');
    assert.equal(snapshot(),wrong);
    await press('reset');
    assert.notEqual(snapshot(),wrong);
  }
  console.log('PASS: 300 coding levels solved using taps and drops, red light retries, resets during playback, and same-game unlocks.');
  // On the introductory park the only straight belongs between the car and basket.
  open(1585);
  const placeRoad=(from,to)=>drop('picnic',from,'picnic',to);
  const spare=run('m.fixed.findIndex((_,j)=>!m.obstacles[j]&&!E.solution(m)[j])');
  const park=snapshot();
  for(const j of [-1,run('m.start'),run('m.goal'),run('Object.keys(m.obstacles)[0]'),99]){
    assert.equal(placeRoad('straight',j),false);
  }
  assert.equal(placeRoad('turn',4),false);
  assert.equal(snapshot(),park);
  assert(placeRoad('straight',4));
  assert.equal(placeRoad('straight',spare),false);
  assert(placeRoad(4,spare));
  assert.equal(run('state.answer[4]'),0);
  assert.equal(run(`state.answer[${spare}]`),10);
  await press('picnicUndo');
  assert.equal(run('E.validate(m,state.answer)'),true);
  await press('picnicErase');
  await press('picnicCell',4);
  assert.equal(snapshot(),park);
  await press('picnicUndo');
  assert.equal(run('state.answer[4]'),10);
  await press('picnicCell',4);
  assert.equal(run('state.answer[4]'),5);
  const sideways=snapshot();
  const drive=press('check');
  assert.equal(run('state.busy'),true);
  assert.equal(placeRoad(4,spare),false);
  await drive;
  assert.equal(elements.get('#dialog').dataset.feedback,'true');
  assert.equal(run('progress.done.includes(m.id)'),false);
  await press('tryAgain');
  assert.equal(snapshot(),sideways);
  await press('picnicCell',4);
  assert.equal(run('E.validate(m,state.answer)'),true);
  await press('reset');
  assert.equal(snapshot(),park);
  // Two already-placed pieces trade positions, retaining their orientations.
  open(1589);
  assert(placeRoad('straight',7));
  assert(placeRoad('turn',8));
  const original=snapshot();
  assert(placeRoad(7,8));
  assert.deepEqual(Array.from(run('state.answer.slice(7)')),[6,10]);
  await press('picnicUndo');
  assert.equal(snapshot(),original);
  console.log('PASS: picnic inventory limits, fixed landmarks, movement, swaps, rotation, erasing, undo and editable retries.');
  // A bridge belongs on water and a tunnel in a mountain. A drag between
  // surfaces must reject both invalid swaps and invalid one-way moves.
  for(const [id,special,defaultMask,rotated] of [[1635,'bridge',26,21],[1645,'tunnel',42,37]]){
    open(id);
    const mission=run('m'), s=run('state'), solution=run('E.solution(m)');
    const site=solution.findIndex(tile=>run(`PicnicLevels.kind(${tile})`)===special);
    const dry=solution.findIndex((tile,j)=>tile&&!mission.fixed[j]&&tile<16);
    assert(site>=0&&dry>=0);
    if(special==='bridge')assert(mission.river[site]);
    else assert(mission.mountains.includes(site));
    const plain=run(`PicnicLevels.kind(${solution[dry]})`);
    const blank=snapshot();
    assert.equal(placeRoad(plain,site),false);
    assert.equal(placeRoad(special,dry),false);
    assert.equal(snapshot(),blank);
    assert(placeRoad(special,site));
    assert.equal(s.answer[site],defaultMask);
    await press('picnicCell',site);
    assert.equal(s.answer[site],rotated);
    assert.equal(placeRoad(site,dry),false);
    assert(placeRoad(plain,dry));
    const paired=snapshot();
    assert.equal(placeRoad(dry,site),false);
    assert.equal(placeRoad(site,dry),false);
    assert.equal(snapshot(),paired);
    await press('picnicUndo');
    await press('picnicUndo');
    assert.equal(s.answer[site],defaultMask);
    await press('picnicErase');
    await press('picnicCell',site);
    assert.equal(snapshot(),blank);
    await press('picnicPiece',special);
    await press('picnicCell',site);
    assert.equal(s.answer[site],defaultMask);
  }
  open(1684);
  const {signals,links}=run('m');
  const linked=signals.find(i=>links[i]?.length);
  assert.notEqual(linked,undefined);
  const beforeLights=snapshot(), beforeTiles=Array.from(run('state.answer'));
  await press('picnicSignal',linked);
  const afterTiles=run('state.answer');
  const changed=beforeTiles.flatMap((v,i)=>afterTiles[i]===v?[]:[i]);
  assert.deepEqual(changed,[linked,...links[linked]].sort((a,b)=>a-b));
  await press('picnicUndo');
  assert.equal(snapshot(),beforeLights);
  await press('picnicSignal',linked);
  await press('reset');
  assert.equal(snapshot(),beforeLights);
  console.log('PASS: bridge and tunnel terrain and rotation, invalid swaps, linked signals, undo and reset.');
  // Follow the actual pointer handlers, including highlighting and releasing
  // over a site's child SVG. A road on grass should never accept a bridge.
  for(const [id,key,mask] of [[1635,'bridge',26],[1645,'tunnel',42]]){
    open(id);
    const site=run(`E.solution(m).findIndex(tile=>PicnicLevels.kind(tile)==='${key}')`);
    const grass=run('m.fixed.findIndex((tile,i)=>!tile&&!m.river[i]&&!m.mountains.includes(i)&&!m.obstacles[i])');
    const cell=i=>{
      const classes=new Set();
      return {classes,dataset:{dropKind:'picnic',value:String(i)},
        classList:{add:c=>classes.add(c),remove:c=>classes.delete(c)}};
    };
    const good=cell(site),dry=cell(grass);
    const before=document.querySelectorAll;
    document.querySelectorAll=q=>q==='[data-drop-kind]'?[good,dry]:[];
    document.body.append=()=>{};
    const source={...el(),dataset:{dragKind:'picnic',value:key},offsetWidth:66,
      getBoundingClientRect:()=>({left:0,top:0}),setPointerCapture(){},
      cloneNode:()=>({...el(),style:{setProperty(){}},remove(){}})};
    const pointer={target:{closest:()=>source},pointerId:1,isPrimary:true,button:0,clientX:20,clientY:10,preventDefault(){}};
    const dispatch=event=>listeners[event].forEach(fn=>fn(pointer));
    for(const target of [dry,good]){
      document.elementFromPoint=()=>({closest:()=>target});
      pointer.clientX=20;
      dispatch('pointerdown');
      pointer.clientX=200;
      dispatch('pointermove');
      assert(good.classes.has('drop-ready'));
      assert(!dry.classes.has('drop-ready'));
      dispatch('pointerup');
      assert.equal(run('state.answer')[grass],0);
      assert.equal(run('state.answer')[site],target===good?mask:0);
      assert.equal(run('dragging'),null);
    }
    document.querySelectorAll=before;
    delete document.elementFromPoint;
    delete document.body.append;
  }
  console.log('PASS: pointer drag, terrain highlighting and release for bridges and tunnels.');
  for(const type of ['flow','lights','route','pattern','matrix','memory']){
    const ids=Array.from(run(`pathIds('${type}')`));
    const bonus=ids[0]<1000;
    assert.equal(ids.length,bonus?110:100);
    if(bonus){
      run(`progress={done:pathIds('${type}').slice(0,99),last:${ids[98]}}`);
      assert.equal(run(`unlocked(${ids[100]})`),false);
      await press('open',ids[99]);run('win()');
      assert.equal(run(`unlocked(${ids[100]})`),true);
      assert.match(elements.get('#dialog').innerHTML,new RegExp(`data-value="${ids[100]}"`));
      await press('next',ids[100]);
    }else{
      run('dialog.close();progress={done:[],last:0}');
      await press('open',ids[0]);
    }
    for(let i=bonus?100:0;i<ids.length;i++){
      const id=ids[i],nextId=ids[i+1],mission=run('m'),solution=run('E.solution(m)');
      assert.equal(mission.id,id);
      if(nextId!==undefined){
        await press('open',nextId);
        assert.equal(run('m.id'),id,'Skip allowed at '+id);
      }
      const before=snapshot();
      await press('hint');
      assert.equal(snapshot(),before,'Hint changed mission '+id);
      if(type==='flow'||type==='lights'){
        const key=type==='flow'?'flowTurn':'lightSwitch';
        assert.equal(elements.get('#status').textContent,run('lessonClue()'));
        assert.match(run('lessonClue()'),type==='flow'?/pipa|air|tangki/i:/bintang/i);
        const target=type==='flow'?mission.tiles.findIndex((v,j)=>v!==solution[j]):0;
        await press(key, -1);
        if(type==='flow')await press(key,mission.start);
        assert.equal(snapshot(),before);
        await press(key,target);
        assert.notEqual(snapshot(),before);
        await press('reset');
        assert.equal(snapshot(),before);
        await press('check');
        assert.equal(elements.get('#dialog').open,true);
        assert.equal(elements.get('#dialog').dataset.feedback,'true');
        await press('tryAgain');
        assert.equal(snapshot(),before);
        for(let j=0;j<solution.length;j++){
          if(type==='lights'){
            if(solution[j])await press(key,j);
          }else{
            for(let n=0;n<3&&run(`state.answer[${j}]`)!==solution[j];n++)await press(key,j);
          }
        }
        assert.equal(run('E.validate(m,state.answer)'),true);
      }else if(type==='route'){
        for(const step of solution)await press('add',step.type);
      }else if(type==='pattern'){
        for(let j=0;j<solution.length;j++){
          const choice=run(`m.choices.findIndex(c=>E.cardKey(c)===E.cardKey(E.solution(m)[${j}]))`);
          assert(drop('pattern',choice,'pattern',j));
        }
      }else if(type==='matrix'){
        mission.clues.forEach((v,j)=>{if(v<0)assert(drop('matrix',solution[j],'matrix',j));});
      }else{
        const pairs=new Map();
        for(const [j,{pair}] of mission.cards.entries()){
          if(pairs.has(pair)){await press('memory',pairs.get(pair));await press('memory',j);}
          else pairs.set(pair,j);
        }
      }
      if(type!=='memory')await press('check');
      assert.equal(run('progress.done.includes(m.id)'),true,'Unfinished mission '+id);
      assert.equal(run('progress.done.length'),i+1);
      if(nextId!==undefined){
        assert.equal(run('next()'),nextId);
        await press('next',nextId);
      }else{
        assert.doesNotMatch(elements.get('#dialog').innerHTML,/data-action="next"/);
        assert.equal(run('next()'),ids[0]);
      }
    }
  }
  console.log('PASS: 1,685 distinct mission IDs, 340 new wins via game controls, contextual hints, retry, reset, gated bonus levels 101–110 and end-of-path replay.');
  open(6);run("state.program=[{type:'L'}]");await run('check()');assert.match(elements.get('#status').textContent,/Belum pas/);assert.equal(run('state.busy'),false);assert.match(elements.get('#dialog').innerHTML,/Coba lagi/);assert.equal(elements.get('#dialog').open,true);
  open(7);run("state.program=[{type:String((+m.target[0]+1)%4)}]");await run('check()');assert.match(elements.get('#status').textContent,/bunyi nomor 1/);assert.equal(run('state.busy'),false);
  open(1);await run('check()');assert.match(elements.get('#status').textContent,/belum punya rumah/);
  run("playfulAction('tryAgain');action('select','0');action('bin','0')");assert.equal(elements.get('#dialog').open,false);assert.equal(elements.get('#coach').innerHTML,'');
  open(0);run('state.testOther=m.cards.findIndex(c=>c.pair!==m.cards[0].pair)');await run('memory(0)');await run('memory(state.testOther)');assert.equal(elements.get('#dialog').open,false);assert.match(elements.get('#status').textContent,/Gambarnya/);assert.equal(run('state.busy'),false);assert.equal(run('state.flipped.length'),0);
  await run('memory(0)');assert.equal(run('state.flipped.length'),1);assert.equal(elements.get('#dialog').open,false);
  run('hint()');assert.equal(elements.get('#dialog').open,false);assert.match(elements.get('#coach').innerHTML,/Bimo punya pertanyaan/);run("playfulAction('tryAgain')");assert.equal(elements.get('#dialog').open,false);
  open(6);await run('check()');assert.equal(elements.get('#dialog').open,true);assert.match(elements.get('#dialog').innerHTML,/masih kosong/);run('hint()');assert.match(elements.get('#dialog').innerHTML,/masih kosong/);
  console.log('PASS: per-bag counting, blocked route and wrong music feedback after playback, unfinished sorting feedback, and clearing stale clues after edits.');
})().catch(e=>{console.error(e);process.exitCode=1;});
