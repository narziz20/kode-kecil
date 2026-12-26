const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const ctx = vm.createContext({});
for (const file of ['engine', 'lessons', 'advanced']) {
  vm.runInContext(fs.readFileSync('dist/' + file + '.js', 'utf8'), ctx);
}
const E = ctx.KK, advanced = vm.runInContext('Advanced', ctx);
const tasks = new Set(), ids = new Set();

// A child should be able to complete these sparse grids by elimination alone.
function solveByElimination(m) {
  const board = [...m.clues];
  while (board.includes(-1)) {
    const before = board.join();
    board.forEach((v, i) => {
      if (v !== -1) return;
      const options = E.range(m.n).filter(k => !board.some((value, j) => value === k &&
        (i % m.n === j % m.n || Math.floor(i / m.n) === Math.floor(j / m.n))));
      if (options.length === 1) board[i] = options[0];
    });
    assert.notEqual(board.join(), before, m.artName + ': deduction stalled');
  }
  assert(E.validate(m, board));
}

for (const type of ['route', 'pattern', 'matrix', 'memory']) {
  assert.equal(advanced.ids(type).length, 10);
  for (const id of advanced.ids(type)) {
    ids.add(id);
    const m = E.make(id), solution = E.solution(m);
    assert.equal(m.level, 5);
    assert.equal(m.type, type);
    assert(E.themes[m.theme] && m.artName && E.describe(m));
    assert(E.validate(m, solution), m.artName);
    assert(!tasks.has(E.challengeKey(m)), m.artName);
    tasks.add(E.challengeKey(m));
    if (type === 'matrix') {
      assert(m.clues.filter(x => x < 0).length >= 11);
      assert.equal(E.solveMatrix(m.clues, m.n).count, 1);
      solveByElimination(m);
    }
    if (type === 'pattern') {
      assert(m.blanks.length >= 5 && m.base.length > 6);
      for (const k of m.blanks) {
        const required = E.cardKey(m.sequence[k]);
        assert(m.choices.some(c => E.cardKey(c) === required));
        const examples = m.sequence.filter((c, j) => !m.blanks.includes(j) &&
          j % m.base.length === k % m.base.length && E.cardKey(c) === required);
        assert.equal(examples.length, 2, 'Each blank needs two matching visible clues');
      }
      assert(!E.validate(m, solution.slice(1)));
    }
    if (type === 'memory') {
      assert(m.pairs >= 10);
      assert.equal(new Set(m.cards.map(E.cardKey)).size, m.pairs);
      for (const card of m.cards) {
        const matches = m.cards.filter(c => c.pair === card.pair);
        assert.equal(matches.length, 2);
        assert(matches.every(c => E.cardKey(c) === E.cardKey(card)));
      }
      assert(!E.validate(m, m.cards.map(() => false)));
    }
    if (type === 'route') {
      assert(m.stars.length >= 3);
      assert(solution.length <= 30 && solution.length > 14, 'Solution needs to fit the editor');
      assert(!E.validate(m, solution.filter(c => c.type !== 'C')));
      const trail = E.travel(m, solution).history.map(s => s.pos.join(','));
      assert(new Set(trail).size < trail.length - m.stars.length, 'At least one fork requires backtracking');
    }
    const key = E.challengeKey(m);
    solution.length = 0;
    assert.equal(E.challengeKey(E.make(id)), key);
    assert(E.validate(E.make(id), E.solution(E.make(id))));
  }
}
assert.equal(ids.size, 40);
assert([...ids].every(id => id >= 1345 && id <= 1384));
assert.equal(advanced.ids('pixel').length, 0);
assert.equal(E.make(999).level, 4);
assert.equal(E.make(1044).type, 'debug');
assert.throws(() => E.make(1385));
console.log('PASS: 40 unique bonus levels, reachable route solutions, deducible grids and patterns, distinct visual memory pairs.');
