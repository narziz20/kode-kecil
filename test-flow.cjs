const fs = require('node:fs'), vm = require('node:vm'), assert = require('node:assert/strict');
const ctx = vm.createContext({
  document:{}, renderGame(){}, setStatus(){}, GameSFX:{play(){}}
});
for (const file of ['engine','flow']) vm.runInContext(fs.readFileSync('dist/'+file+'.js','utf8'),ctx);
const E = ctx.KK, starts = new Set(), routes = new Set(), changes = [0,0,0,0,0];
for (let id=1145; id<1245; id++) {
  const m = ctx.m = E.make(id), answer = E.solution(m);
  const level = Math.floor((id-1145)/20);
  assert.equal(m.level,level);
  assert.equal(m.goals.length,[1,1,2,2,3][level]);
  assert.equal(answer.length,m.n*m.n);
  assert(!E.validate(m,m.tiles));
  assert(E.validate(m,answer));
  assert(!E.validate(m,[]));
  const forged = [...answer]; forged[m.start] = 15;
  assert(!E.validate(m,forged),'Tank outlet stays fixed');
  starts.add(m.tiles.join(','));
  routes.add(answer.join(','));
  ctx.state = {};
  ctx.flowInit(ctx.state);
  assert.equal(ctx.flowAction('flowTurn',m.start),true);
  assert.deepEqual(ctx.state.answer, m.tiles);
  assert.match(ctx.flowBoard(), /data-action="flowTurn"/);
  for (let i=0; i<answer.length; i++) {
    if (m.tiles[i] === answer[i]) continue;
    changes[level]++;
    for (let k=0; k<3 && ctx.state.answer[i] !== answer[i]; k++) ctx.flowAction('flowTurn',i);
    assert.equal(ctx.state.answer[i],answer[i],`Unreachable rotation at ${id}, ${i}`);
  }
  assert(E.validate(m,ctx.state.answer));
  assert.match(ctx.flowClue(), /mekar/);
  assert.match(ctx.flowBoard(), /flow-done/);
  assert.deepEqual(E.make(id),m);
}
assert.equal(starts.size,100);
assert.equal(routes.size,100);
assert(changes.every((v,i) => !i || changes[i-1]<v));
console.log('PASS: 100 unique Aliran Air boards and routes, increasing rotations, working taps, fixed endpoints and water reaching every plant.');
