const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const ctx=vm.createContext({Art:{icon:()=>''},renderGame(){},GameSFX:{play(){}},setStatus(){}});
vm.runInContext(fs.readFileSync('dist/potion.js','utf8'),ctx);
const game=vm.runInContext('PotionGame',ctx);
function open(id){
  ctx.m=game.make(id);
  ctx.state={busy:false};
  game.init(ctx.m,ctx.state);
  return [ctx.m,ctx.state];
}
const put=(value,index)=>game.drop(value,{dataset:{value:String(index)}});
const press=(a,v)=>game.action('potion'+a,v==null?undefined:String(v));
(async()=>{
  const seen=new Set();
  for(let id=1535;id<1585;id++){
    const [m,s]=open(id),before=JSON.stringify(m);
    assert.equal(m.level,Math.floor((id-1535)/10));
    assert.equal(m.start.length,m.target.length);
    const key=[m.start,m.target].join(':');
    assert(!seen.has(key),'Repeated recipe '+id);
    seen.add(key);
    assert(!game.validate(m,s.answer));
    assert.match(game.clue(m,s),/botol/i);
    assert.equal(put('bad',0),false);
    assert.equal(put(m.allowed[0],m.slots),false);
    assert.equal(put('0',0),false);
    const solution=game.solution(m);
    assert.equal(solution.length,m.slots,'A shorter solution exists for '+id);
    assert(game.validate(m,solution));
    for(const invalid of [null,'',[],solution.slice(1),[...solution,'+0'],solution.map(()=>'+9')]){
      assert(!game.validate(m,invalid));
    }
    for(const [i,cmd] of solution.entries()){
      if(i%2)assert(put(cmd,i));
      else press('Add',cmd);
    }
    assert.deepEqual(s.answer,solution);
    assert.match(game.board(m,s),/Urungkan/);
    s.busy=true;
    assert(!put(m.allowed[0],0));
    const frames=[];
    await game.play(m,s,async()=>{frames.push(s.vialValues);return true;});
    assert.equal(frames.length,m.slots);
    assert(frames.every(row=>row.every(v=>v>=0&&v<=6)));
    assert.deepEqual(s.vialValues,m.target);
    assert.equal(s.vialError,-1);
    s.busy=false;
    press('Undo');
    assert.equal(s.answer.at(-1),null);
    assert.deepEqual(s.vialValues,m.start);
    assert.equal(s.vialStep,0);
    assert.equal(before,JSON.stringify(m));
  }
  assert.equal(seen.size,50);
  assert.throws(()=>game.make(1534));
  assert.throws(()=>game.make(1585));

  // Both orders compute the same result on two independent bottles.
  let [m,s]=open(1545);
  assert(game.validate(m,['+1','+0']));
  assert(game.validate(m,['+0','+1']));
  assert(put('+1',0));assert(put('+0',1));assert(put('1',0));
  assert.equal(s.answer.join(),'+0,+1');
  press('Undo');
  assert.equal(s.answer.join(),'+1,+0');
  let ticks=0;
  await game.play(m,s,async()=>{ticks++;return false;});
  assert.equal(ticks,1);
  assert.equal(s.vialStep,1);

  // Stop at an empty or overflowing bottle. Rewind when a card changes.
  for(const [id,cmd,re] of [[1543,'-0',/kosong/],[1539,'+0',/penuh/]]){
    [m,s]=open(id);
    for(let i=0;i<m.slots;i++)press('Add',cmd);
    assert(!game.validate(m,s.answer));
    assert.match(game.clue(m,s),re);
    await game.play(m,s,async()=>true);
    assert.equal(s.vialError,1);
    assert.equal(s.vialStep,1);
    assert.equal(s.vialSlot,1);
    press('Select',0);
    assert.equal(s.vialError,-1);
    assert.deepEqual(s.vialValues,m.start);
  }
  console.log('PASS: 50 distinct potion puzzles, shortest solutions, alternative programs, drag, undo, cancellation and capacity limits.');
})().catch(e=>{console.error(e);process.exitCode=1;});
