'use strict';

// Each digit refers to one lamp, counted from the left. Each group is a switch.
// The four layouts per tier have independent switches. Starting from an all-on
// sky and flipping a chosen subset guarantees exactly one winning combination.
const StarLights = (() => {
  const layouts = [
    ['1 2 3', '1 12 3', '1 12 23', '13 23 123'],
    ['13 23 4 2', '13 34 23 4', '14 34 23 3', '134 12 34 4'],
    ['25 45 23 12 3', '15 25 35 235 4', '345 124 34 12 1', '13 23 234 35 45'],
    ['46 23 45 16 13 235', '34 16 25 15 346 124', '23 12 35 136 345 346', '26 45 134 234 145 136'],
    ['67 15 235 134 467 245 57', '136 67 245 123 167 14 357', '467 245 457 1237 146 135 36', '1256 1347 127 356 1457 136 147']
  ];
  const type = {
    id: 'lights', name: 'Lampu Ajaib', icon: '🌟', skill: 'Logika sakelar dan perubahan keadaan',
    brief: 'Nyalakan semua bintang! Lihat bintang kecil di tombol. Ketuk untuk menyalakan atau memadamkannya.',
    goal: 'Anak memprediksi lampu yang berubah dan mencari kombinasi tombol untuk menyalakan semuanya.',
    off: 'Buat deretan koin. Pilih dua koin untuk dibalik bersama. Bagaimana agar semua gambar menghadap ke atas?',
    reflect: 'Apa yang terjadi jika satu bintang berubah dua kali?'
  };
  KK.types.push(type);

  const count = values => values.filter(Boolean).length;
  function sky(mission, answer) {
    const lit = [...mission.start];
    mission.switches.forEach((group, i) => {
      if (answer[i]) for (const index of group) lit[index] = !lit[index];
    });
    return lit;
  }

  // For each layout, the first three rounds take n-2 switches and the
  // final two rounds take n-1. Permute the goals to vary the positions.
  function make(id) {
    const offset = id - 1245, level = Math.floor(offset / 20), slot = offset % 20;
    const family = slot % 4, round = Math.floor(slot / 4), n = level + 3;
    const switches = layouts[level][family].split(' ').map(g => Array.from(g, d => Number(d) - 1));
    const pairs = KK.range(n).flatMap(i => KK.range(i).map(j => [j, i]));
    const omitted = round < 3 ? pairs[(round + family * 2 + level) % pairs.length] : [(round + family + level) % n];
    const solution = KK.range(n).map(i => !omitted.includes(i));
    const start = sky({switches, start: Array(n).fill(true)}, solution);
    return {id, type: type.id, title: type.name, icon: type.icon, skill: type.skill, brief: type.brief,
      artName: KK.themes[slot].name, theme: slot, level, n, switches, solution, start};
  }
  const base = {make: KK.make, validate: KK.validate, solution: KK.solution, describe: KK.describe};
  KK.make = id => Number.isInteger(id) && id >= 1245 && id < 1345 ? make(id) : base.make(id);
  KK.solution = mission => mission.type === 'lights' ? [...mission.solution] : base.solution(mission);
  KK.validate = (mission, answer) => {
    if (mission.type !== 'lights') return base.validate(mission, answer);
    return Array.isArray(answer) && answer.length === mission.switches.length &&
      mission.switches.every((_, i) => typeof answer[i] === 'boolean') && sky(mission, answer).every(Boolean);
  };
  KK.describe = mission => mission.type === 'lights'
    ? `Nyalakan ${mission.n} bintang dengan ${mission.switches.length} tombol. Setiap tombol membalik keadaan bintang yang ditandai.`
    : base.describe(mission);

  const star = 'M50 5Q54 5 57 11L68 32L91 36Q103 38 95 47L78 64L82 87Q84 98 73 93L50 82L27 93Q16 98 18 87L22 64L5 47Q-3 38 9 36L32 32L43 11Q46 5 50 5Z';
  const sparkle = 'M0 -8Q1 0 7 0Q1 1 0 8Q-1 1 -7 0Q-1 -1 0 -8Z';
  const background = `<svg class="lights-hills" aria-hidden="true" viewBox="0 0 840 100" preserveAspectRatio="none">
    <path d="M0 22Q95 12 216 75Q300 110 414 63T648 52Q769 15 840 31V100H0Z" fill="#7365bc"/>
    <path d="M0 57Q114 14 308 80Q405 105 595 57Q719 24 840 70V100H0Z" fill="#5550a0"/>
    <path d="M0 58Q100 90 219 72T524 85Q675 111 840 46V100H0Z" fill="#393978"/>
  </svg>
  <svg class="lights-moon" viewBox="0 0 84 84" aria-hidden="true">
    <path d="M52 9A34 34 0 1 0 73 52A34 34 0 0 1 52 9Z" fill="#fff4be" stroke="#f4ca77" stroke-width="3" stroke-linejoin="round"/>
    <path d="M21 42q4 5 8 0m6 10q4 4 8 0" stroke="#755065" fill="none" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="21" cy="52" rx="5" ry="3" fill="#f8b5a0"/>
    <path d="${sparkle}" transform="translate(64 23)" fill="#fff4be"/>
  </svg>`;
  function lamp(lit, i, touched) {
    const face = lit
      ? '<ellipse cx="38" cy="51" rx="3.7" ry="5"/><ellipse cx="62" cy="51" rx="3.7" ry="5"/><path d="M44 59Q50 68 56 59" fill="none" stroke="currentColor" stroke-width="3.8" stroke-linecap="round"/>'
      : '<path d="M31 53q6 7 12 0m14 0q6 7 12 0" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/><ellipse cx="50" cy="63" rx="3" ry="3.5"/>';
    return `<div class="lights-lamp ${lit ? 'lit' : 'asleep'} ${touched ? 'changed' : ''}" role="img" aria-label="Bintang ${i+1} ${lit ? 'menyala' : 'padam'}" style="--lamp-index:${i}">
      <svg viewBox="-6 -5 112 114" aria-hidden="true">
        <path d="${star}" transform="translate(0 5)" fill="var(--rim)" stroke="var(--rim)" stroke-width="4"/>
        <path d="${star}" fill="url(#lights-${lit ? 'sun' : 'dusk'})" stroke="var(--edge)" stroke-width="4"/>
        <path d="M15 43L33 40Q37 40 39 36L48 18" fill="none" stroke="var(--edge)" opacity=".78" stroke-width="5" stroke-linecap="round"/>
        <g fill="currentColor">${face}</g>
        <g fill="var(--cheek)"><ellipse cx="30" cy="61" rx="6" ry="3.5"/><ellipse cx="70" cy="61" rx="6" ry="3.5"/></g>
        ${lit ? `<g class="lights-glint" fill="#fffbe5"><path d="${sparkle}" transform="translate(79 14)"/><path d="${sparkle}" transform="translate(9 71) scale(.72)"/></g>` : ''}
      </svg>
      <b>${i+1}</b>
    </div>`;
  }
  function control(group, i) {
    const targets = group.map(k => k+1).join(' ');
    const map = KK.range(m.n).map(k => group.includes(k)
      ? `<svg viewBox="-5 -5 110 110"><path d="${star}" fill="#ffda48" stroke="#975515" stroke-width="6"/></svg>`
      : '<i></i>').join('');
    const label = `Tombol ${i+1}, ubah bintang ${group.map(k => k+1).join(', ')}`;
    return `<button class="lights-switch${state.lastSwitch === i ? ' changed' : ''}" data-action="lightSwitch" data-value="${i}" data-lamps="${targets}" aria-label="${label}" aria-pressed="${state.answer[i]}" ${state.busy ? 'disabled' : ''}>
      <span class="lights-map" aria-hidden="true">${map}</span>
      <span class="lights-slider" aria-hidden="true"><i></i></span>
    </button>`;
  }
  function board() {
    const lit = sky(m, state.answer), amount = count(lit);
    const message = amount === m.n ? 'Semua menyala! Tekan Cek' : `${amount} / ${m.n} menyala`;
    return `<section class="lights-board" style="--lights-n:${m.n};--switch-cols:${m.n <= 4 ? m.n : Math.ceil(m.n/2)}" aria-label="Langit bintang">
      <div class="lights-sky ${amount === m.n ? 'complete' : ''}">
        <svg width="0" height="0" aria-hidden="true" style="position:absolute"><defs>
          <linearGradient id="lights-sun" x2="0" y2="1"><stop stop-color="#fff999"/><stop offset="1" stop-color="#ffbf2d"/></linearGradient>
          <linearGradient id="lights-dusk" x2="0" y2="1"><stop stop-color="#9698dc"/><stop offset="1" stop-color="#686db6"/></linearGradient>
        </defs></svg>
        ${background}
        <span class="lights-count" role="status">${message}</span>
        <div class="lights-row">${lit.map((on,i) => lamp(on, i, m.switches[state.lastSwitch]?.includes(i))).join('')}</div>
      </div>
      <div class="lights-controls" role="group" aria-label="Tombol lampu">${m.switches.map(control).join('')}</div>
      <p class="lights-tip">Bintang kecil di tombol menunjukkan lampu yang berubah.</p>
    </section>`;
  }
  return {board, sky, count};
})();

function lightsInit(s) {
  s.answer = m.switches.map(() => false);
  s.lastSwitch = null;
}
function lightsBoard() { return StarLights.board(); }
function lightsAction(a, v) {
  if (m?.type !== 'lights' || a !== 'lightSwitch') return false;
  const i = Number(v);
  if (state.busy || !Number.isInteger(i) || !m.switches[i]) return true;
  const keyboard = document.activeElement?.matches('.lights-switch:focus-visible');
  state.answer[i] = !state.answer[i];
  state.lastSwitch = i;
  renderGame();
  if (keyboard) document.querySelector(`.lights-switch[data-value="${i}"]`)?.focus({preventScroll:true});
  const count = StarLights.count(StarLights.sky(m, state.answer));
  if (count === m.n) GameSFX.play('star');
  setStatus(count === m.n ? 'Semua menyala! Ketuk Cek.' : `${count} dari ${m.n} bintang menyala.`, count === m.n ? 'good' : '', false);
  return true;
}
function lightsClue() {
  const lit = StarLights.sky(m, state.answer);
  const dark = lit.indexOf(false);
  if (dark < 0) return 'Semua bintang menyala. Saatnya ketuk Cek!';
  const connected = m.switches.filter(group => group.includes(dark)).length;
  return `Bintang nomor ${dark+1} masih tidur. Ada ${connected} tombol yang bisa membangunkannya.`;
}
