const fs=require('node:fs'), vm=require('node:vm'), assert=require('node:assert/strict');
const KK=require('./dist/engine.js');
let frames=[], sounds=[];
const context=vm.createContext({
  KK, renderGame(){if(context.state.rocketFrame)frames.push(context.state.rocketFrame);},
  setStatus(){}, GameSFX:{play(name){sounds.push(name);}}
});
const game=vm.runInContext(fs.readFileSync('dist/rocket.js','utf8')+'; RocketGame',context);
const open=id=>{
  const m=context.m=game.make(id), s=context.state={busy:false};
  game.init(m,s);
  return {m,s};
};
const drop=(v,index)=>game.drop(String(v),{dataset:{value:String(index)}});
const key=x=>JSON.stringify(x);

// Cross-check with an independent, single-lane enumeration. A pair of schedules
// is valid when their first visit times to corresponding stars agree.
function routes(m,r){
  const lane=m.lanes[r], valid=[];
  function visit(x,path,hits){
    const t=path.length;
    if(t===m.ticks){
      if(x===lane.goal&&hits.length===lane.stars.length) valid.push({path,hits});
      return;
    }
    if (x>=lane.goal) return;
    for(const cmd of m.given[r][t]?[m.given[r][t]]:m.moves){
      const next=x+{step:1,jump:2,wait:0}[cmd];
      if(lane.rocks.includes(next))continue;
      const catchStar=next===lane.stars[hits.length];
      visit(next,path.concat(cmd),catchStar?hits.concat(t):hits);
    }
  }
  visit(0,[],[]);
  return valid;
}

(async()=>{
  const seen=new Set(), names=new Set(), perLevel=[0,0,0,0,0];
  let alternatives=0, missedStars=0;
  for(let id=1485;id<1535;id++){
    const {m,s}=open(id);
    assert.equal(m.id,id);
    assert.equal(m.level,Math.floor((id-1485)/10));
    assert.equal(m.type,'rocket');
    perLevel[m.level]++;
    const layout=key([m.ticks,m.lanes]);
    assert(!seen.has(layout),'Repeated lane pair at '+id);
    seen.add(layout);
    names.add(m.artName);
    const initial=key(s.answer);
    const solution=game.solution(m);
    const text=game.board(m,s);
    assert.equal((text.match(/data-action="rocketSlot"/g)||[]).length,m.ticks*2);
    assert.match(text,/data-drag-kind="rocket"/);
    assert.doesNotMatch(text,/undefined|NaN|\p{Emoji_Presentation}|<image |<text /u);
    assert.match(game.describe(m),/roket/);
    assert.match(game.clue(m,s),/kotak/);
    for(const invalid of [null,[],[[],[]],s.answer,[solution[0],solution[1].slice(1)],
      [solution[0],Array(m.ticks).fill('constructor')],Array(2).fill(Array(m.ticks).fill('wait'))]){
      assert.equal(game.validate(m,invalid),false);
    }
    assert(game.validate(m,solution),'Canonical solution failed at '+id);
    const top=routes(m,0), bottom=routes(m,1);
    let joins=0;
    for(const a of top)for(const b of bottom){
      const expected=key(a.hits)===key(b.hits);
      const answer=[a.path,b.path];
      assert.equal(game.validate(m,answer),expected,'Timing error at '+id+' '+key(answer));
      if(expected)joins++;
      else missedStars++;
    }
    assert(joins>0,'Could not solve '+id);
    if(joins>1)alternatives++;
    assert(!drop('jump',-1));
    assert(!drop('step',2*m.ticks));
    assert(!drop('warp',s.rocketCursor));
    if(!m.level)assert(!drop('jump',s.rocketCursor));
    const example=m.given.flat().findIndex(Boolean);
    if(example>=0) assert(!drop('wait',example));
    s.busy=true;
    assert(!drop('step',s.rocketCursor));
    assert(!game.action('rocketSlot',String(s.rocketCursor)));
    s.busy=false;
    assert.equal(key(s.answer),initial);
    const first=s.rocketCursor;
    assert(drop('step',first));
    assert(game.action('rocketUndo'));
    assert.equal(key(s.answer),initial);
    for(const [i,cmd] of solution.flat().entries()){
      if(m.given.flat()[i])continue;
      if(i%2)assert(drop(cmd,i));
      else{
        assert(game.action('rocketSlot',String(i)));
        assert(game.action('rocketMove',cmd));
      }
    }
    assert(game.validate(m,s.answer));
    assert.equal(key(m.given),initial,'Starter cards mutated');
    assert.equal(key(game.make(id)),key(m),'Creation not deterministic');
    s.busy=true;
    frames=[];sounds=[];
    await game.play(m,s,async()=>true);
    assert.equal(frames.length,m.ticks);
    assert.equal(sounds.filter(s=>s==='star').length,m.lanes[0].stars.length);
    assert.equal(key(frames.at(-1).pos),key(m.lanes.map(l=>l.goal)));
    assert(!frames.some(f=>f.why));
    frames=[];
    let calls=0;
    await game.play(m,s,async()=>++calls===1);
    assert.equal(frames.length,1,'Cancelled playback continued');
    game.init(m,s);
    assert.equal(key(s.answer),initial);
    assert.equal(s.rocketHistory.length,0);
  }
  assert.equal(names.size,50);
  assert.deepEqual(perLevel,[10,10,10,10,10]);
  assert(alternatives>0&&missedStars>0);
  const {m,s}=open(1534);
  assert(drop('step',0)&&drop('jump',1)&&drop(0,1));
  assert.deepEqual(Array.from(s.answer[0].slice(0,2)),['jump','step']);
  assert(game.action('rocketUndo'));
  assert.deepEqual(Array.from(s.answer[0].slice(0,2)),['step','jump']);
  s.answer=game.solution(m);
  s.answer[1][0]='step';
  frames=[];
  await game.play(m,s,async()=>true);
  assert.equal(frames.length,1);
  assert.match(game.clue(m,s),/batu/);
  assert.equal(game.validate(m,s.answer),false);
  console.log('PASS: 50 unique synchronized rocket missions in five tiers, alternative solutions, asteroid avoidance, paired stars, tap, drag/swap, undo and playback cancellation.');
})().catch(error=>{console.error(error);process.exitCode=1;});
