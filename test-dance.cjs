const fs=require('node:fs'), vm=require('node:vm'), assert=require('node:assert/strict');
const frames=[], timers=[];
const ctx=vm.createContext({
  KK:require('./dist/engine.js'),epoch:0,
  GameSFX:{play(){}},setStatus(){},
  setTimeout(fn){timers.push(fn);},
  renderGame(){frames.push(ctx.state.danceBeat);}
});
vm.runInContext(fs.readFileSync('dist/dance.js','utf8'),ctx);
const game=vm.runInContext('DanceGame',ctx);
const act=(a,v='')=>game.action('dance'+a,String(v));
const targets=new Set();
async function test() {
  assert.match(game.mascot,/^<svg\b/);
  assert.doesNotMatch(game.mascot,/<text|<image|undefined|NaN|\p{Emoji_Presentation}/u);
  for(let id=1385;id<1435;id++){
    const m=ctx.m=game.make(id),s=ctx.state={busy:false};
    game.init(m,s);
    const solved=game.solution(m);
    assert.equal(m.type,'dance');
    assert.equal(m.level,Math.floor((id-1385)/10));
    assert(!targets.has(m.target.join('')),'Repeated dance at '+id);
    targets.add(m.target.join(''));
    assert.deepEqual(game.make(id),m);
    assert(game.describe(m).includes(m.artName));
    assert(game.validate(m,solved));
    assert(!game.validate(m,s.answer));
    assert(!game.validate(m,null));
    assert(!game.validate(m,[...solved,solved[0]]));
    for(const count of [0,1.5,-1,9,Infinity,'2']){
      const invalid=game.solution(m);
      invalid[0].count=count;
      assert(!game.validate(m,invalid));
    }
    const blank=game.board(m,s);
    assert.equal((blank.match(/data-action="danceMove"/g)||[]).length,m.options);
    assert.equal((blank.match(/data-action="danceSlot"/g)||[]).length,m.sizes.reduce((x,y)=>x+y));
    assert.equal((blank.match(/data-action="danceTry"/g)||[]).length,m.target.length);
    assert.doesNotMatch(blank,/undefined|NaN|\p{Emoji_Presentation}|\$\{/u);
    assert.match(game.clue(m,s),/kosong/);
    assert(!game.drop('9',{dataset:{value:'0:0'}}));
    assert(!game.drop('1',{dataset:{value:'0:9'}}));
    assert(game.drop('1',{dataset:{value:'0:0'}}));
    assert.equal(s.answer[0].moves[0],1);
    act('Undo');
    assert.equal(s.answer[0].moves[0],null);
    // No answer change from following one sample or previewing an entire dance.
    act('Try',0);
    assert.equal(s.danceBeat.move,m.target[0]);
    act('Demo');
    for(const move of m.target){
      assert.equal(s.danceBeat.move,move);
      timers.shift()();
      await Promise.resolve();
    }
    assert.equal(s.dancePreview,null);
    assert.equal(s.answer[0].moves[0],null);
    act('Demo');
    act('Demo');
    timers.shift()();
    await Promise.resolve();
    assert.equal(s.dancePreview,null);
    assert(!timers.length);
    solved.forEach((part,i)=>{
      for(const move of part.moves)act('Move',move);
      for(let n=1;n<part.count;n++)act('More',i);
    });
    assert.deepEqual(s.answer,solved);
    assert(game.validate(m,s.answer));
    assert.match(game.clue(m,s),/sudah sama/);
    act('Slot','0:0');
    act('Erase');
    assert.equal(s.answer[0].moves[0],null);
    assert(!game.validate(m,s.answer));
    act('Undo');
    assert.deepEqual(s.answer,solved);
    act(solved[0].count===1?'More':'Less',0);
    assert(!game.validate(m,s.answer));
    assert(!game.clue(m,s).includes('sudah sama'));
    act('Undo');
    assert.deepEqual(s.answer,solved);
    s.busy=true;
    assert(!game.drop('0',{dataset:{value:'0:0'}}));
    act('Move',0);
    assert.deepEqual(s.answer,solved);
    frames.length=0;
    await game.play(m,s,async()=>true);
    assert.deepEqual(frames.map(b=>b.move),Array.from(m.target));
    assert.equal(s.danceBeat,null);
    frames.length=0;
    await game.play(m,s,async()=>false);
    assert.equal(frames.length,1);
    assert.deepEqual(s.answer,solved);
    assert.deepEqual(game.make(id),m);
  }
  console.log('PASS: 50 distinct Pesta Gerak dances, grouped loops, count limits, drag, tap, erase, undo, example playback, cancellation and step-by-step validation.');
}
test().catch(e=>{console.error(e);process.exitCode=1;});
