const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const ctx = vm.createContext({document: {}, GameSFX: {play() {}}, renderGame() {}, setStatus() {}});
for (const file of ['engine', 'lights']) {
  vm.runInContext(fs.readFileSync(`dist/${file}.js`, 'utf8'), ctx);
}

const E = ctx.KK;
const challenges = new Set();
for (let id = 1245; id < 1345; id++) {
  const m = ctx.m = E.make(id);
  const state = ctx.state = {};
  ctx.lightsInit(state);
  assert.equal(m.level, Math.floor((id-1245)/20));
  assert.equal(m.n, 3+m.level);
  assert(!E.validate(m, state.answer));
  assert(!E.validate(m, []));
  assert(!E.validate(m, Array(m.n)));
  assert(!E.validate(m, Array(m.n).fill('false')));
  assert.match(ctx.lightsClue(), /masih tidur/);
  const board = ctx.lightsBoard();
  assert.equal((board.match(/data-action="lightSwitch"/g)||[]).length, m.n);
  assert.equal((board.match(/role="img"/g)||[]).length, m.n);
  for (const group of m.switches) {
    assert(group.length && group.every(i => Number.isInteger(i) && i >= 0 && i < m.n));
    assert(board.includes(`data-lamps="${group.map(i => i+1).join(' ')}"`));
  }
  const key = JSON.stringify([m.start, [...m.switches].sort()]);
  assert(!challenges.has(key), `Repeated lamp puzzle at ${id}`);
  challenges.add(key);

  // Exhaustively check every reachable state, including non-winning routes.
  let wins = 0;
  for (let mask = 0; mask < 2**m.n; mask++) {
    const pressed = Array.from({length: m.n}, (_,i) => Boolean(mask & (1 << i)));
    const solved = m.start.every((on,i) => {
      const changes = m.switches.filter((group,k) => pressed[k] && group.includes(i)).length;
      return changes%2 ? !on : on;
    });
    assert.equal(E.validate(m, pressed), solved);
    if (solved) {
      wins++;
      assert(pressed.filter(Boolean).length >= m.level+1);
      assert.deepEqual(pressed, Array.from(E.solution(m)));
    }
  }
  assert.equal(wins, 1);
  ctx.lightsAction('lightSwitch', '0');
  ctx.lightsAction('lightSwitch', '0');
  assert(!state.answer.some(Boolean));
  E.solution(m).forEach((on,i) => { if (on) ctx.lightsAction('lightSwitch', String(i)); });
  assert(E.validate(m, state.answer));
  assert.match(ctx.lightsBoard(), /Semua menyala/);
  assert.match(ctx.lightsClue(), /Semua bintang menyala/);
  assert.deepEqual(E.make(id), m);
}
assert(E.validate(E.make(9), E.solution(E.make(9))));
console.log('PASS: 100 distinct switch puzzles, one solution per puzzle, increasing minimum presses, matching previews and reversible controls.');
