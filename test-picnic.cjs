const fs = require('node:fs'), vm = require('node:vm'), assert = require('node:assert/strict');
const game = vm.runInNewContext(fs.readFileSync('dist/picnic-levels.js','utf8')+';PicnicLevels');
const {make,solution,trace,validate} = game;
const layouts = new Set(), routes = new Set(), tierTiles = [0,0,0,0,0];
const key = JSON.stringify;
for (const i of [-1,0.5,100,'0',NaN]) assert.throws(() => make(i));
for (let i = 0; i < 50; i++) {
  const m = make(i), {size:n,fixed,obstacles,stock,start,stops,goal} = m;
  const answer = solution(m), tier = Math.floor(i/10);
  const map = key([n,start,goal,stops,fixed,stock]);
  assert(!layouts.has(map),'Repeated map at '+i);
  layouts.add(map);
  assert(!routes.has(key(answer)),'Repeated solution at '+i);
  routes.add(key(answer));
  assert.equal(n,[3,4,5,5,6][tier]);
  assert.equal(stops.length,[0,0,1,2,2][tier]);
  const terminals = [start,...stops,goal];
  assert.equal(new Set(terminals).size,terminals.length);
  assert.equal(fixed.length,n*n);
  assert.equal(answer.length,n*n);
  assert.equal(trace(m,fixed).reason,'gap');
  assert(!validate(m,fixed));
  for (const invalid of [null,{},[],Array(n*n),answer.slice(1),answer.concat(0)]) assert(!validate(m,invalid));
  const {route,reason,bad} = trace(m,answer);
  assert.equal(reason,'');
  assert.equal(bad,null);
  assert(validate(m,answer));
  assert.equal(route[0],start);
  assert.equal(route.at(-1),goal);
  for (const t of terminals) {
    assert([1,2,4,8].includes(fixed[t]));
    assert.equal(route.filter(cell => cell === t).length,1);
  }
  // Independently reconstruct the road network from the car's actual steps.
  // This catches row wrapping, teleportation, mismatched exits and stray pieces.
  const driven = Array(n*n).fill(0);
  for (let k = 1; k < route.length; k++) {
    const a = route[k-1], b = route[k], dx = b % n - a % n, dy = Math.floor(b/n) - Math.floor(a/n);
    assert.equal(Math.abs(dx)+Math.abs(dy),1);
    driven[a] |= dx ? dx>0?2:8 : dy>0?4:1;
    driven[b] |= dx ? dx>0?8:2 : dy>0?1:4;
  }
  assert.equal(key(driven),key(answer));
  const used = {straight:0,turn:0,tee:0,cross:0};
  for (let j = 0; j < answer.length; j++) {
    const tile = answer[j];
    if (obstacles[j]) {
      assert.equal(tile,0);
      assert(['rock','tree','flowers','pond'].includes(obstacles[j]));
    }
    if (fixed[j]) assert.equal(tile,fixed[j]);
    if (tile && !fixed[j]) {
      const type = [5,10].includes(tile)?'straight':[3,6,9,12].includes(tile)?'turn':tile===15?'cross':'tee';
      assert.equal(game.kind(tile),type);
      used[type]++;
      tierTiles[tier]++;
    }
    if (tile) {
      const broken = answer.slice();
      broken[j] = 0;
      assert(!validate(m,broken),'Missing piece '+j+' on map '+i);
      broken[j] = (tile << 1 & 15) | (tile >> 3);
      if (broken[j] !== tile) assert(!validate(m,broken),'Rotated piece '+j+' on map '+i);
    }
  }
  assert.equal(key(used),key(stock));
  assert.equal(used.tee + 2*used.cross,stops.length);
  const before = key(m);
  answer[start] = fixed[start] = 0;
  assert.equal(key(make(i)),before);
  assert(validate(make(i),solution(m)));
}
for(let t = 1; t < 5; t++) assert(tierTiles[t] > tierTiles[t-1]);

// Only grade connections, not whether the witness was copied. The second
// route is shorter than the supplied example and leaves pieces in the tray.
for (const [index,other] of [
  [16,[0,0,0,0,6,12,0,0,1,3,10,8,0,0,0,0]],
  [17,[0,4,0,0,0,5,0,0,0,5,0,0,0,3,8,0]]
]) {
  const m = make(index);
  assert.notEqual(key(other),key(solution(m)));
  assert(validate(m,other));
}
const intro = make(0), road = solution(intro);
assert.equal(trace(intro,intro.fixed).bad,4);
for (const invalid of ['10',-1,1,15,16,3.5,'constructor',null,undefined]) {
  const test = road.slice();
  test[4] = invalid;
  assert(!validate(intro,test));
}
road[4] = 5;
assert.equal(trace(intro,road).reason,'turn');
road[4] = 6;
assert.equal(trace(intro,road).reason,'stock');
const misdirected = make(4), turn = solution(misdirected);
turn[8] = 12;
assert.equal(trace(misdirected,turn).reason,'blocked');
assert.equal(key(trace(misdirected,turn).route),key([6,7,8]));
const extra = solution(intro);
const free = intro.fixed.findIndex((_,i) => !intro.obstacles[i] && !extra[i]);
extra[free] = 5;
assert.equal(trace({...intro,stock:{...intro.stock,straight:2}},extra).reason,'stray');
console.log('PASS: 50 distinct picnic parks, exact road geometry, supply stops, increasing difficulty, alternative routes and invalid builds.');

// Exercise the moving car as well as the path finder. Record the Web Animation
// calls to check that a leg goes from the previous stop to the next one.
(async()=>{
  let moving=true;
  const trips=[];
  const car={animate(frames,options){trips.push({frames,options});}};
  const context=vm.createContext({
    document:{querySelector(selector){assert.equal(selector,'.picnic-auto');return car;}},
    GameMotion:{enabled:()=>moving},GameSFX:{play(){}},renderGame(){}
  });
  for(const file of ['picnic-levels','picnic-art','picnic']){
    vm.runInContext(fs.readFileSync('dist/'+file+'.js','utf8'),context);
  }
  const picnic=vm.runInContext('PicnicGame',context);
  for(let i=0;i<100;i++){
    const m=picnic.make(1585+i), s={busy:true};
    picnic.init(m,s);
    s.answer=picnic.solution(m);
    const {route}=trace(m,s.answer);
    const stops=Array.from(route).filter(x=>m.stops.includes(x)||x===m.goal);
    trips.length=0;
    await picnic.play(m,s,async()=>true);
    assert.equal(trips.length,stops.length);
    const frames=trips.flatMap(trip=>trip.frames);
    assert.equal(frames.some(f=>f.opacity===0),m.mountains.length>0,'Car goes through a tunnel on '+(i+1));
    assert.equal(frames.some(f=>f.transform.includes('scale(1.13)')),!!m.stock.bridge,'Bridge crossing on '+(i+1));
    assert.deepEqual(Array.from(s.visited),stops);
    assert.equal(s.car,m.goal);
    const location=i=>'translate('+100*(i%m.size)+'%,'+100*Math.floor(i/m.size)+'%)';
    for(const [k,{frames,options}] of trips.entries()){
      assert(options.duration>0);
      assert(frames[0].transform.startsWith(location(k?stops[k-1]:m.start)));
      assert(frames.at(-1).transform.startsWith(location(stops[k])));
      assert.equal(frames[0].offset,0);
      assert.equal(frames.at(-1).offset,1);
      for(const [j,frame] of frames.entries()){
        assert.doesNotMatch(frame.transform,/undefined|NaN|Infinity/);
        if(j)assert(frame.offset>frames[j-1].offset);
      }
    }
  }
  // Level 71 puts a signal on the very first turn. Stop before entering it.
  const signalMap=picnic.make(1655), waiting={busy:true};
  picnic.init(signalMap,waiting);
  waiting.answer=picnic.solution(signalMap).map((v,j)=>signalMap.fixed[j]||v);
  const brakeFrames=[];
  await picnic.play(signalMap,waiting,async()=>{if(waiting.braking)brakeFrames.push(waiting.car);return true;});
  assert(brakeFrames.length>0);
  assert(brakeFrames.every(j=>j===signalMap.signals[0]));
  assert.equal(waiting.fault,signalMap.signals[0]);
  assert.equal(waiting.car,signalMap.start);
  assert.equal(waiting.visited.length,0);
  const m=picnic.make(1684), s={busy:true};
  picnic.init(m,s);
  s.answer=picnic.solution(m);
  let ticks=0;
  await picnic.play(m,s,async()=>++ticks<2);
  assert.equal(s.car,m.start);
  assert.equal(s.visited.length,0);
  moving=false;
  trips.length=0;
  await picnic.play(m,s,async()=>true);
  assert.equal(trips.length,0);
  assert.equal(s.car,m.goal);
  console.log('PASS: car keyframes and pickup order on all 100 routes, interrupted drives and reduced motion.');
})().catch(error=>{console.error(error);process.exitCode=1;});
