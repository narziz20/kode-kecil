'use strict';
// Additional rounds use the original four games' controls and win conditions.
const Advanced = (() => {
  const baseMake = KK.make;
  const firstId = 1345;
  const types = ['route', 'pattern', 'matrix', 'memory'];
  const ids = type => {
    const group = types.indexOf(type);
    return group < 0 ? [] : KK.range(10).map(i => firstId + group * 10 + i);
  };

  // B starts here, E is the battery, * is a star, # is a rock.
  // Branches make Bimo retrace part of the route. Each solution fits 30 cards.
  const trails = [
    [10, 'Cabang Hutan',   'B##.../*...##/.#.#../.#.*.#/.#.#.*/.#E#.#', 'DCRRDDRCRDRCLULLDD'],
    [7,  'Lorong Es',      '....../####.#/#*##../.....#/##.#*./*..E#B', 'ULCULLLUCDRDDLLCRRR'],
    [3,  'Jejak Dino',     '.####E/...#*./.#..#./*.###./.##..*/B...#.', 'UUCDDRRRURRCUUULCRU'],
    [0,  'Sarang Singa',   '.#...B/...#.#/#.#*.*/..##.#/##*#.E/#....#', 'LDDRCLLCRDDDLLUCDRRUR'],
    [1,  'Gua Karang',     '#...#./.*##../#...#B/..#*../E#*.#./###*#.', 'DLLCDLCRDCUUULLUCDDLD'],
    [14, 'Tangga Awan',    '.#.##*/....../##.##E/**B..#/#.####/..*...', 'LCLCRDDRCLUURUURRRUCDD'],
    [12, 'Bengkel Bimo',   '#*#.B./.*..#./.#.#../*#.##./#...E#/..#*##', 'LDLLCLDDCUURUCDRDDDRDCUR'],
    [19, 'Pantai Rahasia', '....../B##.#./...##./.#..##/**#.**/*##E##', 'DDDCRCLDCUUURRDRDRCRCLLD'],
    [15, 'Istana Naga',    '..#..E/.#..##/..B#.#/##**.*/*..#.#/#*##..', 'DCRCRRCLLLDLLCRDCURUUURURR'],
    [5,  'Lima Bintang',   '*##.#./.#..../.B.##./*#.#*#/##..*./*..#E#', 'LUUCDDDCURRDDDLLCRRURRCUCDD']
  ];
  function route(i) {
    const [theme, artName, map, steps] = trails[i];
    const cells = [...map.replaceAll('/', '')];
    const point = k => [k % 6, Math.floor(k / 6)];
    const positions = symbol => KK.range(cells.length).filter(k => cells[k] === symbol).map(point);
    const stars = positions('*');
    return {
      theme, artName, n: 6, start: positions('B')[0], goal: positions('E')[0],
      walls: positions('#').map(p => p.join(',')), stars,
      solution: [...steps].map(type => ({type})),
      brief: `Ambil ${stars.length} bintang di jalan bercabang. Kembali ke persimpangan jika perlu, lalu cari baterai.`
    };
  }

  // A hex digit covers all 16 picture/frame combinations (4 pictures × 4 colors).
  function card(digit) {
    const key = parseInt(digit, 16);
    return {o: key % 4, c: Math.floor(key / 4), big: false, badge: false};
  }
  // Three repeats. Each missing position has two visible counterparts so the
  // child can deduce even the gaps in the very first group.
  const trains = [
    [8,  'Parade Buah',    '051a150', [8, 10, 14, 16, 19]],
    [4,  'Rombongan Sapi', '012f210', [7, 9, 12, 15, 20]],
    [17, 'Pesta Bola',     '048c159', [10, 11, 14, 16, 20]],
    [16, 'Ekspres Kukis',  '06b816b', [4, 8, 10, 13, 14, 16]],
    [2,  'Tarian Lebah',   'a3e5609b', [2, 8, 11, 13, 17, 22]],
    [9,  'Rel Berliku',    '01ab23cd', [5, 9, 11, 14, 16, 20]],
    [12, 'Kereta Robot',   '0f1e2d3c', [2, 6, 9, 13, 16, 19, 23]],
    [14, 'Warna Pelangi',  '069c1b4e', [4, 7, 8, 11, 17, 21, 22]],
    [13, 'Irama Kereta',   '1b4e6c93', [2, 5, 9, 11, 14, 16, 20, 23]],
    [18, 'Gerbong Ajaib',  '05af49e3', [1, 4, 6, 8, 11, 13, 18, 23]]
  ];
  function pattern(i) {
    const [theme, artName, unit, gaps] = trains[i];
    const base = [...unit].map(card), sequence = [...unit.repeat(3)].map(card);
    const choices = [...new Set(unit)].sort().map(card);
    return {
      theme, artName, base, choices, sequence, blanks: [...gaps],
      solution: gaps.map(k => sequence[k]),
      brief: `Isi ${gaps.length} gerbong yang hilang. Gambar dan warnanya berulang setiap ${base.length} gerbong.`
    };
  }

  // Each board has only four or five clues but is solvable without guessing.
  const plots = [
    [11, 'Kebun Tulip',    '..2.1...3....0.3'],
    [6,  'Kota Kelinci',   '2..30.....0..1..'],
    [8,  'Pasar Apel',     '2.....20.3..1...'],
    [0,  'Teman Zebra',    '.3....2.1...2..1'],
    [3,  'Telur Dino',     '3..2.0..0.....3.'],
    [7,  'Pesta Penguin',  '..1.....1.0....2'],
    [2,  'Kebun Kepik',    '.10.....2....0..'],
    [1,  'Taman Gurita',   '..0.32..2.......'],
    [15, 'Kampung Peri',   '....1......3..32'],
    [5,  'Taman Bintang',  '...3......2.2.0.']
  ];
  function matrix(i) {
    const [theme, artName, grid] = plots[i];
    const clues = [...grid].map(c => c === '.' ? -1 : Number(c));
    return {
      theme, artName, n: 4, clues, solution: KK.solveMatrix(clues, 4, 1).answer,
      brief: 'Lihat ke samping dan ke bawah sekaligus. Kotak mana yang hanya punya satu pilihan?'
    };
  }

  const decks = [
    [6,  'Teman Berbulu',  '5e32cd67d9a5c23679ea'],
    [9,  'Garasi Kembar',  '3c15834602a460c1528a'],
    [16, 'Kue Kejutan',    'e1d60b3cb85e86d50c13'],
    [10, 'Jejak Rubah',    '2b096de72fbed56790f5'],
    [4,  'Kandang Ramai',  '892d15e0b682705ed7b39631'],
    [19, 'Harta Pantai',   '10d57c3624dc63e25818e047'],
    [18, 'Krayon Kembar',  '786d20f0e83f3b9ce672cd9b'],
    [13, 'Konser Mini',    '36dca727e6fefad551c32818'],
    [17, 'Arena Kembar',   'e3bc1a1f9078a4fe48b07c39'],
    [12, 'Rahasia Bimo',   'fa6b6d529cac1090fb533d21']
  ];
  function memory(i) {
    const [theme, artName, deck] = decks[i];
    const cards = [...deck].map(c => ({...card(c), pair: parseInt(c, 16)}));
    const pairs = cards.length / 2;
    return {
      theme, artName, cards, pairs, solution: cards.map(() => true),
      brief: `Cari ${pairs} pasang kartu. Ingat gambar dan warna bingkainya.`
    };
  }

  KK.make = id => {
    const index = id - firstId;
    if (!Number.isInteger(id) || index < 0 || index >= types.length * 10) return baseMake(id);
    const type = types[Math.floor(index / 10)];
    const {name, skill} = KK.types.find(t => t.id === type);
    const make = {route, pattern, matrix, memory}[type];
    return {id, type, level: 5, title: name, skill, ...make(index % 10)};
  };
  return {ids};
})();
