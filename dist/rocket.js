'use strict';

// Two timelines, one clock. Each column executes both commands at once.
const RocketGame = (() => {
  const type = {
    id:'rocket', name:'Roket Kembar', icon:'🚀', skill:'Perintah paralel dan waktu',
    brief:'Isi dua baris perintah. Kedua roket harus tiba bersama!',
    goal:'Anak menyusun dua urutan perintah yang berjalan bersamaan dan mengatur kapan harus menunggu.',
    off:'Dua pemain melangkah setiap kali mendengar tepukan. Buat garis akhir berbeda jarak dan ajak mereka tiba bersama.',
    reflect:'Bagaimana roket yang lebih dekat bisa tiba bersama temannya?'
  };
  const steps = ['Antar dua roket agar tiba bersama!', '👀 Hitung langkah ke tiap planet',
    '👆 Isi kotak kuning dengan perintah', '▶ Jalankan kedua baris bersama'];
  const questions = ['Hitung petak ke tiap planet. Sama jauh atau berbeda?', 'Kalau satu roket menunggu, apa yang dilakukan temannya?',
    'Coba tunjuk dua kotak yang sejajar. Di mana kedua roket setelah langkah itu?'];
  const moves = {1:'step',2:'jump','-':'wait'};
  const distance = {step:1,jump:2,wait:0};
  const labels = {step:'Maju 1',jump:'Lompat 2',wait:'Tunggu'};
  const rows = ['atas','bawah'];
  // 1 = fly one space, 2 = jump over a rock, - = wait, | = catch a star
  // together after this beat. The patterns supply one witness, not the grading key.
  const plans = [
    ['11 11','11 -1','-1 11','111 111','-11 111','111 1-1','--1 111','111 --1','1111 -111','1-11 1111'],
    ['211 111','111 211','121 111','111 121','112 211','211 112','-21 112','121 -21','1112 1-11','1-11 1211'],
    ['2111 1121','11-2 1211','1-21 1112','1112 -121','1121 12-1','2211 -111','1122 2-11','-1121 12112','11-21 21121','12121 11-12'],
    ['1|211 2|1-1','2|111 1|121','11|21 -1|12','-2|11 11|21','21|-1 12|11',
      '12|11 11|-2','11|2-1 -2|111','-11|21 121|11','112|11 2-1|12','1-1|12 211|-2'],
    ['1|21|11 2|-1|12','2|-1|21 1|12|-1','11|2|-1 -2|1|21','21|1|12 11|2|-1',
      '-1|21|12 12|-2|11','12|-1|21 -1|22|-1','2|1-2|11 1|211|-2','21|11|-2 -2|12|21','-2|12|12 11|-2|21','12|-2|21 -2|21|12']
  ];
  const names = ['Orbit','Komet','Meteor','Bintang','Galaksi'];
  const places = ['Madu','Mint','Pelangi','Kristal','Senja','Embun','Permen','Jeli','Mutiara','Cahaya'];
  function solution(m) {
    return plans[m.level][m.id-1485-m.level*10].split(' ').map(line =>
      [...line.replaceAll('|','')].map(key => moves[key]));
  }
  function route(line) {
    let goal = 0;
    const rocks = [], stars = [];
    for (const symbol of line) {
      if (symbol === '|') stars.push(goal);
      else {
        if (symbol === '2') rocks.push(goal+1);
        goal += distance[moves[symbol]];
      }
    }
    return {goal,rocks,stars};
  }
  function make(id) {
    if(!Number.isInteger(id)||id<1485||id>=1535)throw Error('Nomor roket di luar jalur');
    const index = id-1485, level = Math.floor(index/10), slot = index%10;
    const lanes = plans[level][slot].split(' ').map(route);
    const mission = {id, level, type:type.id, title:type.name, skill:type.skill, theme:5,
      artName:names[level]+' '+places[slot], lanes, brief:type.brief};
    const answer = solution(mission);
    mission.ticks = answer[0].length;
    mission.moves = level ? ['step','jump','wait'] : ['step','wait'];
    if (level) mission.brief += ' Ada batu? Lompat dua petak untuk melewatinya.';
    if (level>=3) mission.brief += ' Ambil setiap pasang bintang bersamaan.';
    // A guided first launch, then progressively remove the example commands.
    const blanks = [Math.min(1+slot,mission.ticks*2), Math.min(slot+3,mission.ticks*2), mission.ticks*2-1,
      mission.ticks*2-1, mission.ticks*2][level];
    const order = KK.range(2*mission.ticks).sort((a,b) => {
      const rank = i => (mission.ticks-1-i%mission.ticks)*2 + ((Math.floor(i/mission.ticks)+slot+1)%2);
      return rank(a)-rank(b);
    });
    const empty = new Set(order.slice(0,blanks));
    mission.given = answer.map((line,r)=>line.map((cmd,t)=>empty.has(r*mission.ticks+t)?null:cmd));
    return mission;
  }
  function describe(m) {
    return `Dua roket terbang bersama selama ${m.ticks} langkah. Planet atas berjarak ${m.lanes[0].goal} petak, planet bawah ${m.lanes[1].goal} petak.`+
      (m.level?' Lompati batu.':'')+(m.level>=3?` Ambil ${m.lanes[0].stars.length} pasang bintang bersamaan.`:'');
  }
  function legal(m,answer) {
    if (!Array.isArray(answer) || answer.length!==2) return false;
    return m.given.every((line,r)=>Array.isArray(answer[r]) && answer[r].length===m.ticks &&
      line.every((fixed,t)=>m.moves.includes(answer[r][t]) && (!fixed||fixed===answer[r][t])));
  }
  // Evaluating and playing use the same trace, including the first missed rendezvous.
  function flight(m,answer) {
    let pos = [0,0];
    const frames = [];
    for (let t=0;t<m.ticks;t++) {
      const from = pos;
      pos = from.map((x,r)=>x+distance[answer[r][t]]);
      let why = '', bad = -1;
      const caught = [];
      for (let r=0;r<2;r++) {
        const {rocks,stars,goal} = m.lanes[r];
        const where = `Langkah ${t+1}. Roket ${rows[r]}`;
        if (pos[r]>goal) why = where+' melewati planet. Perlu langkah lebih pendek?';
        else if (rocks.includes(pos[r])) why = where+' menabrak batu. Apa yang bisa melompatinya?';
        else if (stars.some(x=>from[r]<x&&pos[r]>x)) why = where+' melewati bintang. Bagaimana agar bisa mampir?';
        else if (pos[r]===goal && t<m.ticks-1) why = where+' tiba terlalu cepat. Kapan ia bisa menunggu?';
        else if (t===m.ticks-1 && pos[r]!==goal) why = where+' belum sampai. Hitung petak yang tersisa.';
        if (why) {bad=r;break;}
        caught.push(pos[r]>from[r] && stars.includes(pos[r]));
      }
      if (!why && caught[0]!==caught[1]) {
        bad=caught.indexOf(true);
        why=`Langkah ${t+1}. Roket ${rows[bad]} mengambil bintang sendirian. Bagaimana supaya bersama?`;
      }
      frames.push({t,from,pos,why,bad,star:!why&&caught[0]});
      if (why) break;
    }
    return frames;
  }
  function validate(m,answer) {
    return legal(m,answer) && !flight(m,answer).at(-1).why;
  }
  function nextBlank(answer, after=-1) {
    const flat=answer.flat();
    for (let i=1;i<=flat.length;i++) {
      const k=(after+i)%flat.length;
      if (!flat[k]) return k;
    }
    return -1;
  }
  function init(m,s) {
    s.answer=m.given.map(line=>line.slice());
    s.rocketCursor=nextBlank(s.answer);
    s.rocketFrame=null;
    s.rocketHistory=[];
  }
  function clue(m,s) {
    const index=nextBlank(s.answer);
    if (index!==-1) return `Baris ${rows[Math.floor(index/m.ticks)]}, kotak ${index%m.ticks+1} masih kosong. ${m.level?'Ada batu di depan roket?':'Seberapa jauh planetnya?'}`;
    return flight(m,s.answer).at(-1).why || 'Dua baris sudah siap. Luncurkan roketnya, yuk!';
  }

  // SVG fragments use the same silhouette in the sky, program and game menu.
  function ship(r) {
    const nose=r?'#27d3de':'#ff657b', rim=r?'#1481bf':'#ca3a69';
    return `<g stroke="#22275e" stroke-linejoin="round" stroke-width="3">
      <path class="rk-fire" d="M36 30Q14 29 2 42Q13 54 36 54Z" fill="#ff8838"/>
      <path d="M36 36Q23 34 13 42Q23 49 36 48Z" fill="#ffec62" stroke="none"/>
      <path d="M28 29Q23 17 30 5Q53 6 63 24V60Q53 78 30 79Q23 67 28 55Z" fill="${nose}"/>
      <rect x="24" y="27" width="15" height="30" rx="6" fill="#93a1cc"/>
      <path d="M33 22Q78 6 110 37Q115 42 110 47Q78 78 33 62Z" fill="#fffdf5"/>
      <path d="M35 54Q74 67 110 42Q103 58 81 63Q57 70 35 61" fill="#d2ddfa" stroke="none"/>
      <path d="M83 20Q102 27 112 39Q115 42 112 45Q102 57 83 64Q95 42 83 20Z" fill="${nose}"/>
      <path d="M87 56L109 44Q100 54 85 60" fill="${rim}" stroke="none"/>
      <rect x="37" y="23" width="46" height="38" rx="18" fill="#263173" stroke="${nose}" stroke-width="4"/>
      <g fill="#fff" stroke="none"><ellipse cx="51" cy="40" rx="3.2" ry="5"/><ellipse cx="70" cy="40" rx="3.2" ry="5"/>
        <path d="M56 47q4 6 9 0" stroke="#fff" stroke-width="2.8" stroke-linecap="round" fill="none"/></g>
      <path d="M45 30q6-5 14-4" stroke="#53619f" stroke-linecap="round" fill="none"/>
      <path d="M34 10q9 1 14 6" stroke="white" opacity=".65" stroke-width="4" stroke-linecap="round"/>
      ${r?'<path d="m99 36 5 6-5 6-5-6Z" fill="white" stroke="none"/>':'<circle cx="99" cy="42" r="5" fill="white" stroke="none"/>'}
      </g>`;
  }
  const svg = (content,view='0 0 100 100')=>`<svg viewBox="${view}" aria-hidden="true" focusable="false">${content}</svg>`;
  const rocket = r=>svg(ship(r),'0 0 116 84');
  const rock = svg(`<path d="M8 40 27 12 62 8 88 29 94 65 70 91 36 93 9 76Z" fill="#c5aec9" stroke="#302756" stroke-width="5" stroke-linejoin="round"/>
   <path d="M14 42 30 17 60 12 68 19 39 27Z" fill="#f2dbe3"/><path d="M13 69 40 77 69 69 87 40 91 64 69 88 37 90Z" fill="#927caa"/>
   <g fill="#806f98"><ellipse cx="35" cy="47" rx="12" ry="10"/><circle cx="63" cy="36" r="8"/><ellipse cx="53" cy="64" rx="7" ry="5"/></g>`);
  const star = svg(`<path d="M50 4 65 32 96 37 73 59 79 91 50 76 21 91 27 59 4 37 35 32Z" fill="#ffdc3d" stroke="#fff7a1" stroke-width="6" stroke-linejoin="round"/><path d="M39 43 48 38 52 23" stroke="#fffde3" stroke-width="7" stroke-linecap="round" fill="none"/>`);
  function planet(r) {
    const rim=r?'#75f2f4':'#ffabb8', dark=r?'#2094ca':'#e04883';
    return svg(`<g transform="rotate(-18 50 50)">
      <ellipse cx="50" cy="50" rx="47" ry="13" fill="none" stroke="${rim}" stroke-width="6"/>
      <circle cx="50" cy="50" r="36" fill="${dark}" stroke="${rim}" stroke-width="4"/>
      <path d="M15 42Q40 33 80 29A36 36 0 0 0 15 42M18 66Q44 52 86 53Q83 65 70 73Q45 69 25 77Z" fill="${rim}" opacity=".7"/>
      <path d="M3 50A47 13 0 0 0 97 50" fill="none" stroke="#fff2ca" stroke-width="6" stroke-linecap="round"/>
      <path d="M31 32Q38 23 53 23" fill="none" stroke="white" stroke-width="5" stroke-linecap="round"/></g>`);
  }
  const commands={
    step:'M15 50H85M55 21 85 50 55 79',
    jump:'M12 73C12 13 77 9 86 64M65 57 86 74 94 45',
    wait:'M33 21V79M67 21V79'
  };
  const symbol = cmd=>svg(`<path d="${commands[cmd]}" fill="none" stroke="currentColor" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>`+
    (cmd==='jump'?'<circle cx="44" cy="73" r="12" fill="currentColor"/>':''));
  const lock=svg('<rect x="20" y="43" width="60" height="46" rx="11" fill="currentColor"/><path d="M32 51V29a18 18 0 0 1 36 0v22" stroke="currentColor" stroke-width="11" fill="none"/>');
  const sky=svg(`<g fill="#fff" opacity=".66">${Array.from({length:48},(_,i)=>
    `<circle cx="${(i*179+15)%823}" cy="${(i*i*157+19)%236}" r="${i%3===0?1.8:1}"/>`).join('')}</g>
    <path d="M18 180Q300 5 560 19T837 111" fill="none" stroke="#c7bcff" stroke-width="32" opacity=".06"/>
    <path d="M34 216Q160 164 297 201T609 213 838 222V245H34Z" fill="#de9aff" opacity=".14"/>
    <g fill="none" stroke-linecap="round"><path d="M670 37 741 14M139 154 209 131" stroke="#aeacff" stroke-width="3" opacity=".45"/>
      <path d="M728 18 741 14M196 135 209 131" stroke="#faf9ff" stroke-width="4"/></g>`,'0 0 830 236');

  function lane(m,s,r) {
    const {goal,rocks,stars}=m.lanes[r], f=s.rocketFrame;
    const pos=f?Math.min(goal,f.pos[r]):0, from=f?f.from[r]:0;
    const cmd=f?s.answer[r][f.t]:'', fail=f?.bad===r;
    const places=KK.range(goal+1).map(i=>{
      const kind=i===goal?'planet':rocks.includes(i)?'rock':stars.includes(i)?'star':'dot';
      const drawn=kind==='rock'?rock:kind==='star'?star:kind==='planet'?planet(r):'';
      return `<span class="rk-place rk-${kind} ${i<=pos&&!fail?'passed':''}">${drawn}</span>`;
    }).join('');
    const caption=`Roket ${rows[r]} di petak ${pos}. Planet di petak ${goal}.`+
      (rocks.length?` Batu di petak ${rocks.join(', ')}.`:'')+(stars.length?` Bintang di petak ${stars.join(', ')}.`:'');
    return `<div class="rk-lane rk-row-${r}" role="img" aria-label="${caption}">
      <div class="rk-track" style="--rk-goal:${goal};--rk-pos:${pos}"></div>${places}
      <div class="rk-ship ${fail?'rk-bump':''}" style="--rk-pos:${pos};--rk-dx:${(from-pos)*100}%">
        <div class="rk-flight ${s.busy&&f?'rk-fly rk-fly-'+cmd:'rk-idle'}">${rocket(r)}</div>
      </div>
    </div>`;
  }
  function slot(m,s,r,t) {
    const id=r*m.ticks+t, cmd=s.answer[r][t], fixed=!!m.given[r][t];
    const frame=s.rocketFrame;
    const cursor=!s.busy&&s.rocketCursor===id;
    const active=frame?.t===t && s.busy;
    const fail=frame?.t===t && frame.bad===r;
    const drag=cmd&&!fixed?'data-drag-kind="rocket"':'';
    const desc=`Roket ${rows[r]}, langkah ${t+1}, ${cmd?labels[cmd]:'kosong'}${fixed?', contoh tetap':''}`;
    return `<button class="rk-slot rk-${cmd||'blank'} ${cursor?'rk-cursor':''} ${active?'rk-active':''} ${fail?'rk-error':''} ${cmd&&!fixed?'grabbable':''} ${fixed?'rk-locked':'drop-zone'}"
      aria-label="${desc}" aria-pressed="${cursor}" data-action="rocketSlot" data-value="${id}" ${drag}
      ${fixed?'':'data-drop-kind="rocket"'} ${fixed||s.busy?'disabled':''}>
      ${cmd?symbol(cmd):t+1}${fixed?`<span class="rk-lock">${lock}</span>`:''}
    </button>`;
  }
  function board(m,s) {
    const cols=Math.max(...m.lanes.map(l=>l.goal))+1;
    const palette=m.moves.map(cmd=>`<button class="rk-move rk-${cmd} grabbable" data-action="rocketMove" data-drag-kind="rocket" data-value="${cmd}" ${s.busy?'disabled':''}>${symbol(cmd)}${labels[cmd]}</button>`).join('');
    const programs=s.answer.map((line,r)=>`<div class="rk-line rk-row-${r}" role="group" aria-label="Perintah roket ${rows[r]}">
      <span class="rk-badge">${rocket(r)}</span>${line.map((_,t)=>slot(m,s,r,t)).join('')}</div>`).join('');
    const tick=s.rocketFrame?.t;
    const note=s.busy && tick!=null ? `Langkah ${tick+1} / ${m.ticks}` :
      nextBlank(s.answer)===-1?'Ketuk kotak untuk mengganti kartu.':
      m.level>=3?'Ambil bintang bersamaan. Lompati batu!':m.level?'Lompati batu. Tiba bersama!':'Pilih perintah untuk kotak kuning.';
    return `<section class="rk-game" style="--rk-cols:${cols};--rk-ticks:${m.ticks}" aria-label="Peluncuran roket">
      <div class="rk-sky"><div class="rk-backdrop">${sky}</div>${lane(m,s,0)}${lane(m,s,1)}</div>
      <div class="rk-editor"><div class="rk-timelines">${programs}</div>
        <div class="rk-note" aria-live="polite">${note}</div>
        <div class="rk-options">${palette}
          <button class="rk-undo" data-action="rocketUndo" aria-label="Urungkan perintah terakhir" title="Urungkan" ${!s.rocketHistory.length||s.busy?'disabled':''}>
            ${svg('<path d="M35 18 13 40 35 61M16 40H63C96 40 96 82 63 82H43" fill="none" stroke="currentColor" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>')}
          </button>
        </div>
      </div>
    </section>`;
  }

  function editable(m,index) {
    return Number.isInteger(index) && index>=0 && index<2*m.ticks && !m.given[Math.floor(index/m.ticks)][index%m.ticks];
  }
  function drop(value,target) {
    const raw=target?.dataset?.value;
    if (!m||m.type!=='rocket'||state.busy||!/^\d+$/.test(raw)) return false;
    const to=Number(raw);
    if (!editable(m,to)) return false;
    const r=Math.floor(to/m.ticks), t=to%m.ticks;
    const next=state.answer.map(line=>line.slice());
    if (m.moves.includes(value)) next[r][t]=value;
    else {
      const from=Number(value);
      if (!/^\d+$/.test(value)||!editable(m,from)||from===to) return false;
      const a=Math.floor(from/m.ticks), b=from%m.ticks;
      if (!next[a][b]) return false;
      [next[a][b],next[r][t]]=[next[r][t],next[a][b]];
    }
    state.rocketHistory.push({answer:state.answer,cursor:to});
    if (state.rocketHistory.length>30) state.rocketHistory.shift();
    state.answer=next;
    state.rocketCursor=nextBlank(next,to);
    state.rocketFrame=null;
    return true;
  }
  function action(a,v) {
    if (!m||m.type!=='rocket'||state.busy) return false;
    if (a==='rocketSlot' && editable(m,+v)) {
      state.rocketCursor=+v;
      state.rocketFrame=null;
    } else if (a==='rocketMove') {
      if (!drop(v,{dataset:{value:String(state.rocketCursor)}})) return false;
      GameSFX.play('drop');
    } else if (a==='rocketUndo'&&state.rocketHistory.length) {
      const last=state.rocketHistory.pop();
      state.answer=last.answer;
      state.rocketCursor=last.cursor;
      state.rocketFrame=null;
      GameSFX.play('remove');
    } else return false;
    renderGame();
    setStatus(nextBlank(state.answer)===-1?'Siap meluncur!':clue(m,state),'',false);
    return true;
  }
  async function play(m,s,tick) {
    if (!legal(m,s.answer)) {
      s.rocketCursor=nextBlank(s.answer);
      return;
    }
    s.rocketFrame=null;
    renderGame();
    if (!await tick(180)) return;
    for (const frame of flight(m,s.answer)) {
      s.rocketFrame=frame;
      if(frame.why){
        // A fixed example may reveal a mistake from an earlier column.
        const row=frame.bad;
        let index=frame.t;
        while(index>=0&&m.given[row][index])index--;
        s.rocketCursor=index>=0?row*m.ticks+index:-1;
      }
      renderGame();
      GameSFX.play('step');
      if (!await tick(460)) return;
      if (frame.star) GameSFX.play('star');
      if (!await tick(frame.star?250:90)) return;
    }
  }
  return {type,make,solution,validate,describe,init,board,action,clue,play,steps,questions,drop,ship};
})();
