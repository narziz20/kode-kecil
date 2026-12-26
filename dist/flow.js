'use strict';

// Clockwise bit order: north, east, south, west. A pipe can only rotate.
const WaterGarden = (() => {
  const first = 1145, count = 100;
  const ports = [1, 2, 4, 8], opposite = [4, 8, 1, 2];
  const sides = ['atas', 'kanan', 'bawah', 'kiri'];
  const turn = pipe => (pipe << 1 & 15) | (pipe >> 3);
  const isPipe = mask => Boolean(mask & (mask - 1));
  function neighbor(i, side, n) {
    if (side === 1 && i % n === n-1 || side === 3 && i % n === 0) return -1;
    return i + [-n, 1, n, -1][side];
  }
  function connect(board, n, from, to) {
    const side = ports.findIndex((_, d) => neighbor(from, d, n) === to);
    board[from] |= ports[side];
    board[to] |= opposite[side];
  }

  // Trace matching pipe ends, so different working arrangements are also valid.
  function trace(mission, board) {
    const wet = new Map([[mission.start, {depth:0, from:0}]]);
    for (const [i, {depth}] of wet) {
      ports.forEach((port, side) => {
        if (!(board[i] & port)) return;
        const j = neighbor(i, side, mission.n);
        if (!wet.has(j) && board[j] & opposite[side]) {
          wet.set(j, {depth:depth+1, from:opposite[side]});
        }
      });
    }
    return wet;
  }
  function validate(mission, board) {
    if (!Array.isArray(board) || board.length !== mission.tiles.length) return false;
    if (!mission.tiles.every((tile, i) => tile === board[i] || isPipe(tile) &&
        [turn(tile), turn(turn(tile)), turn(turn(turn(tile)))].includes(board[i]))) return false;
    const wet = trace(mission, board);
    return mission.goals.every(i => wet.has(i));
  }

  const names = [
    'Melati', 'Tulip', 'Mawar', 'Anggrek', 'Dahlia', 'Kenanga', 'Teratai',
    'Kamboja', 'Aster', 'Lavender', 'Bakung', 'Lemon', 'Mangga', 'Stroberi',
    'Semangka', 'Matahari', 'Asoka', 'Seroja', 'Lili', 'Kaktus'
  ];
  const game = {
    id:'flow', name:'Aliran Air', icon:'💧', skill:'Jalur dan percabangan',
    brief:'Ketuk pipa untuk memutarnya. Alirkan air dari tangki ke semua tanaman!',
    goal:'Anak menelusuri jalur, merencanakan belokan, dan menguji sambungan pipa.',
    off:'Susun sedotan menjadi jalan air dari gelas ke pot bunga.',
    reflect:'Di mana air berhenti? Apa yang terjadi saat pipanya diputar?'
  };

  // Intro boards have a deliberately short, distinct route. Each digit is
  // the row of a rightward link. Later tiers use the same idea with forks.
  const intro = ['111','122','211','233','100','112','221','012','321','101',
    '232','002','113','031','120','213','301','023','130','303'];
  // Build a connected trunk, append branches in open spaces, then scramble it.
  // Each board uses its own seed so replaying one never changes the next.
  function make(id) {
    const index = id - first, level = Math.floor(index / 20), slot = index % 20;
    const n = [4, 5, 5, 6, 7][level], plants = [1, 1, 2, 2, 3][level];
    let seed = Math.imul(id, 2654435761);
    const random = limit => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return Math.floor(seed / 4294967296 * limit);
    };
    const pick = list => list[random(list.length)];
    const minPipes = [2, 6, 9, 14, 20][level] + Math.floor(slot/7);
    for (let attempt = 0; attempt < 500; attempt++) {
      const solution = Array(n*n).fill(0);
      const start = (level === 0 ? +intro[slot][0] : slot % n) * n;
      let cursor = start;
      function extend(to) {
        connect(solution, n, cursor, to);
        cursor = to;
      }
      for (let col = 1; col < n-1; col++) {
        extend(cursor + 1);
        const row = Math.floor(cursor / n);
        // The start/end row pair is unique within each tier.
        const target = level === 0 ? +intro[slot][col]
          : col === n-2 ? (slot + Math.floor(slot / n) + 1) % n : random(n);
        for (let y = row; y !== target; y += Math.sign(target - row)) {
          extend(cursor + Math.sign(target - row) * n);
        }
      }
      extend(cursor + 1);
      const goals = [cursor];
      const emptyNeighbors = i => ports.map((_, d) => neighbor(i, d, n)).filter(j => solution[j] === 0);
      for (let branch = 1; branch < plants; branch++) {
        const forks = KK.range(n*n).filter(i => isPipe(solution[i]) &&
          ports.filter(p => solution[i] & p).length === 2 && emptyNeighbors(i).length);
        if (!forks.length) break;
        cursor = pick(forks);
        const length = 2 + random(level);
        for (let k = 0; k < length && emptyNeighbors(cursor).length; k++) {
          extend(pick(emptyNeighbors(cursor)));
        }
        goals.push(cursor);
      }
      const pipes = KK.range(n*n).filter(i => isPipe(solution[i]));
      if (goals.length !== plants || level > 0 && (pipes.length < minPipes || pipes.length > minPipes + 3 + level)) continue;

      const tiles = [...solution];
      const changes = Math.min(pipes.length, [1, 4, 6, 10, 15][level] + Math.floor(slot/5));
      for (let k = 0; k < changes; k++) {
        const i = pipes.splice(index === 0 ? 1 : random(pipes.length), 1)[0];
        const rotations = level === 0 ? 3 : turn(turn(tiles[i])) === tiles[i] ? 1 : 1 + random(3);
        for (let j = 0; j < rotations; j++) tiles[i] = turn(tiles[i]);
      }
      const mission = {
        id, type:game.id, title:game.name, skill:game.skill, brief:game.brief,
        level, theme:slot, artName:'Kebun ' + names[slot], icon:game.icon,
        n, start, goals, solution, tiles
      };
      if (!validate(mission, tiles)) return mission;
    }
    throw Error('Jalur air gagal dibuat untuk misi ' + id);
  }

  const base = { make:KK.make, validate:KK.validate, solution:KK.solution, describe:KK.describe };
  KK.types.push(game);
  KK.make = id => Number.isInteger(id) && id >= first && id < first+count ? make(id) : base.make(id);
  KK.validate = (m, a) => m.type === game.id ? validate(m, a) : base.validate(m, a);
  KK.solution = m => m.type === game.id ? [...m.solution] : base.solution(m);
  KK.describe = m => m.type === game.id
    ? `Putar pipa di kebun ${m.n} × ${m.n} hingga air mengalir ke ${m.goals.length} tanaman.`
    : base.describe(m);

  const svg = content => `<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">${content}</svg>`;
  const face = `<g fill="#203654"><circle cx="39" cy="60" r="3.6"/><circle cx="61" cy="60" r="3.6"/>
    <path d="M45 65Q50 71 55 65" stroke="#203654" stroke-width="3" fill="none" stroke-linecap="round"/>
    <g fill="#ff98a2"><ellipse cx="32" cy="66" rx="5" ry="3"/><ellipse cx="68" cy="66" rx="5" ry="3"/></g></g>`;
  const tank = `<g stroke="#286196" stroke-width="4">
    <rect x="17" y="17" width="66" height="71" rx="18" fill="#b3ecfa"/>
    <rect x="28" y="8" width="44" height="13" rx="5" fill="#3386df"/>
    </g><rect x="33" y="11" width="22" height="3" rx="1.5" fill="#a3ecff"/>
    <path d="M21 43Q34 37 50 43T79 43V69Q79 84 64 84H36Q21 84 21 69Z" fill="#1db6f5"/>
    <path d="M21 43Q34 37 50 43T79 43" fill="none" stroke="#fff" stroke-width="3"/>
    <path d="M27 36Q27 27 36 27" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none"/>
    <circle class="flow-bubble" cx="68" cy="38" r="5" fill="#fff"/>${face}`;
  function sprout(wet, color) {
    const flower = `<g class="flow-flower" transform="translate(50 22)">
      ${[0,72,144,216,288].map(r => `<ellipse cy="-10" rx="8" ry="11" fill="${color}" transform="rotate(${r})"/>`).join('')}
      <circle r="8" fill="#ffdc49" stroke="#f7ad36" stroke-width="2"/></g>`;
    return `<path d="M50 54V${wet?20:40}" fill="none" stroke="#318653" stroke-width="6"/>
      <path d="M49 46Q23 48 22 24Q47 21 49 46M51 46Q52 24 79 25Q77 48 51 46" fill="#72d963" stroke="#398c45" stroke-width="3"/>
      ${wet ? flower : ''}
      <path d="M21 50H79L73 81Q72 88 64 88H36Q28 88 27 81Z" fill="#ff995e" stroke="#a34c3b" stroke-width="4"/>
      <rect x="17" y="46" width="66" height="12" rx="6" fill="#ffb67e" stroke="#a34c3b" stroke-width="4"/>
      <g transform="translate(0 9)">${face}</g>`;
  }
  const grass = [
    '<path d="M47 70Q28 48 16 49Q40 45 44 50Q44 36 55 29Q50 50 54 56Q68 43 81 47Q66 53 60 70Z" fill="#8ac98c"/>',
    '<ellipse cx="46" cy="72" rx="32" ry="7" fill="#9fd196"/><path d="M18 59L27 36L54 30L71 44L77 66L58 73L24 70Z" fill="#9fb7b5"/><path d="M18 59L27 36L54 30L69 44L45 52Z" fill="#cfdbcf"/><path d="M58 73L71 44L77 66Z" fill="#829fa1"/>',
    '<g fill="#9ed899"><ellipse cx="60" cy="39" rx="8" ry="5"/><circle cx="32" cy="57" r="5"/><circle cx="70" cy="65" r="3"/></g>'
  ];
  function arm(side, content) {
    return `<g transform="rotate(${side*90} 50 50)">${content}</g>`;
  }
  function pipe(mask, incoming, isTank) {
    const ends = ports.map((p,i) => mask & p ? i : -1).filter(d => d >= 0);
    const source = incoming ? ports.indexOf(incoming) : ends[0];
    const point = ['50 0','100 50','50 100','0 50'];
    const path = isTank ? `M50 50L${point[source]}` :
      ends.length === 1 ? `M${point[source]}L50 50` :
      ends.length === 2 ? `M${point[source]}Q50 50 ${point[ends.find(d => d !== source)]}` :
      ends.map(d => d === source ? `M${point[d]}L50 50` : `M50 50L${point[d]}`).join('');
    const layers = [
      ['#486879',39], ['#acc4d2',32], ['#f6ffff',26], [incoming ? '#1baff0' : '#d7e4ed',20]
    ];
    const bands = ends.map(d => arm(d, '<rect x="28" y="1" width="44" height="10" rx="4" fill="#829ba9" stroke="#486879" stroke-width="3"/><rect x="32" y="3" width="19" height="3" rx="1.5" fill="#e9f4f6"/>')).join('');
    return `<g fill="none" stroke-linejoin="round">
      ${layers.map(([color, width]) => `<path d="${path}" stroke="${color}" stroke-width="${width}"/>`).join('')}
      ${incoming ? `<path class="flow-stream" d="${path}" stroke="#9eefff" stroke-linecap="round" stroke-width="6" stroke-dasharray="8 25"/>` : ''}
      </g>${bands}`;
  }
  function board(mission, s) {
    const {n, start, goals} = mission, wet = trace(mission, s.answer);
    const watered = goals.filter(i => wet.has(i)).length;
    const complete = watered === goals.length;
    const cells = s.answer.map((mask,i) => {
      if (!mask) return `<div class="flow-turf">${svg(grass[(i*7 + Math.floor(i/n) + mission.id)%3])}</div>`;
      const live = wet.has(i), incoming = i === start ? mask : wet.get(i)?.from;
      const position = `Baris ${Math.floor(i/n)+1}, kolom ${i%n+1}`;
      const opening = sides.filter((_,d) => mask & ports[d]).join(', ');
      const show = live && s.arrivals?.has(i);
      const delay = show ? Math.min(500, s.arrivals.get(i)*48) : 0;
      const style = `style="--flow-delay:${delay}ms"`;
      const line = pipe(mask, incoming, i === start);
      if (!isPipe(mask)) {
        const goal = goals.indexOf(i), color = ['#ff6794','#9567f6','#ff8842'][(mission.id+goal)%3];
        const label = i === start ? 'Tangki air' : live ? 'Bunga mekar' : 'Tanaman perlu air';
        return `<div class="flow-end ${show?'flow-bloom':''}" role="img" aria-label="${position}. ${label}. Pipa ke ${opening}." ${style}>
          ${svg(line + (i === start ? tank : sprout(live,color)))}</div>`;
      }
      const classes = ['flow-turn', live?'flow-wet':'', show?'flow-fill':'', i === s.turned?'flow-spin':''];
      if (mission.id === first && s.turned == null && !complete && !live) classes.push('flow-cue');
      return `<button class="${classes.join(' ')}" data-action="flowTurn" data-value="${i}" ${style}
        aria-label="${position}. Putar pipa ke ${opening}. ${live?'Ada air.':'Kering.'}">${svg(line)}</button>`;
    });
    return `<div class="flow-garden">
      <div class="flow-grid" role="group" aria-label="Kebun pipa" style="--flow-n:${n}">${cells.join('')}</div>
      <div class="flow-meter ${complete?'flow-done':''}" role="status">
        ${svg(sprout(true,'#ff7697'))}<strong>${watered} / ${goals.length}</strong>
        <span>${complete?'Mekar! Tekan Cek.':'Tanaman mekar'}</span>
      </div>
    </div>`;
  }
  function clue(mission, s) {
    const wet = trace(mission, s.answer);
    if (mission.goals.every(i => wet.has(i))) return 'Semua tanaman sudah mekar. Tekan Cek!';
    for (const i of wet.keys()) {
      const side = ports.findIndex((p,d) => s.answer[i] & p && !(s.answer[neighbor(i,d,mission.n)] & opposite[d]));
      if (side === -1) continue;
      const j = neighbor(i,side,mission.n);
      if (i === mission.start) return 'Lihat pipa di samping tangki. Ujung mana yang bisa menerima air?';
      if (!s.answer[j]) return 'Ada pipa biru yang mengarah ke luar jalur. Ke mana ujungnya bisa berbelok?';
      return `Air berhenti di baris ${Math.floor(i/mission.n)+1}, kotak ${i%mission.n+1}. Bagaimana agar kedua ujungnya bertemu?`;
    }
    return 'Ikuti air dari tangki. Cabang mana yang belum mencapai tanaman?';
  }

  return {turn, isPipe, trace, board, clue};
})();

function flowInit(s) { s.answer = [...m.tiles]; }
function flowBoard() { return WaterGarden.board(m,state); }
function flowClue() { return WaterGarden.clue(m,state); }
function flowAction(a,v) {
  if (m?.type !== 'flow' || a !== 'flowTurn') return false;
  const i = Number(v);
  if (state.busy || !Number.isInteger(i) || !WaterGarden.isPipe(state.answer[i])) return true;
  const keyboard = document.activeElement?.dataset?.action === a;
  const before = WaterGarden.trace(m,state.answer);
  state.answer[i] = WaterGarden.turn(state.answer[i]);
  state.turned = i;
  const after = WaterGarden.trace(m,state.answer);
  state.arrivals = new Map();
  for (const [cell, {depth}] of after) {
    if (!before.has(cell)) state.arrivals.set(cell, depth - after.get(i).depth);
  }
  renderGame();
  if (keyboard) document.querySelector(`[data-action="flowTurn"][data-value="${i}"]`)?.focus({preventScroll:true});
  if (m.goals.some(goal => state.arrivals.has(goal))) GameSFX.play('star');
  setStatus(flowClue(), '', false);
  return true;
}
