'use strict';

// Momo reads each block from left to right, then goes back to its first move.
const DanceGame = (() => {
  const type = {
    id:'dance', name:'Pesta Gerak', icon:'🎵', skill:'Urutan dan pengulangan',
    brief:'Ketuk gerakan untuk mengisi kotak. Tekan tambah atau kurang untuk mengatur berapa kali Momo mengulanginya.',
    goal:'Anak memecah tarian menjadi kelompok gerak yang berulang dan menuliskan perintahnya.',
    off:'Buat dua gerakan bersama. Minta anak mengulang keduanya tiga kali, lalu bertukar peran.',
    reflect:'Bagaimana cara membuat tarian panjang dengan sedikit kartu gerak?'
  };
  const steps = ['Tiru gerak Momo. Berapa kali diulang?', '👀 Lihat contoh tarian', '✋ Isi kotak dengan gerakan', '👆 Atur berapa kali dengan + atau −'];
  const questions = [
    'Gerak mana yang muncul lagi?',
    'Coba lakukan satu kelompok gerak. Kapan kelompok itu mulai lagi?',
    'Hitung berapa kali kelompok itu muncul. Apa yang perlu kamu ubah?'
  ];
  const moves = [
    ['Lompat', '#267ad8', '#d9f4ff', 'drop'], ['Tepuk', '#dc7223', '#ffeac3', 'flip'],
    ['Putar', '#7b52ce', '#eee3ff', 'magic'], ['Goyang', '#df4890', '#ffe1ec', 'step']
  ];

  // Each word is a move group followed by its repeat count. Later dances
  // combine different groups and include standalone introductions or endings.
  const routines = [
    ['L2','T2','P2','T3','L3','P3','G2','G3','L4','T4'],
    ['LT2','TL2','PG2','GT2','LP2','TG3','PT3','GL3','TP3','LG4'],
    ['LTL2','TGP2','LLP2','GTP2','PTT2','GLG3','TPL3','LPP3','GTG3','PGL4'],
    ['T1 LG2','PT2 L1','L2 GP2','TL2 G2','P3 GT2','LL2 T3','G1 TP3','LP3 G1','T3 LG3','GT3 P3'],
    ['GT2 LP2','PL2 TG3','LP3 GT2','GL3 PT3','TGP2 LL2','GP2 TLT2','PTL2 TG3','TL3 PPG2','LLG2 PT3','GP3 LTT2']
  ];
  const names = [
    ['Lompat Ceria','Tepuk Tangan','Kincir Mini','Tepuk Ria','Kelinci Kecil','Gasing Mini','Goyang Santai','Daun Menari','Raih Awan','Tepuk Meriah'],
    ['Tos di Udara','Tepuk Terbang','Kincir Angin','Daun Bertepuk','Roket Mini','Tepuk Pinggul','Gasing Tepuk','Lompat Ombak','Tepuk Putar','Ombak Riang'],
    ['Lompat Bintang','Tepuk Pelangi','Roket Putar','Pita Menari','Gasing Ganda','Ombak Kecil','Bintang Jatuh','Kincir Ganda','Daun Berayun','Langit Cerah'],
    ['Salam Pembuka','Salam Penutup','Dua Kelinci','Tepuk Kembar','Tiga Gasing','Sorak Kelinci','Lambaian Momo','Terbang Tinggi','Festival Pita','Karnaval Mini'],
    ['Dua Panggung','Pawai Bintang','Pesta Kelinci','Angin Senja','Kembang Api','Karnaval Momo','Kilau Bulan','Langkah Juara','Tari Aurora','Pesta Pelangi']
  ];
  function solution(mission) {
    return routines[mission.level][mission.id-1385-mission.level*10].split(' ').map(word=>({
      moves:Array.from(word.slice(0,-1),c=>'LTPG'.indexOf(c)), count:Number(word.at(-1))
    }));
  }
  function expand(answer) {
    return answer.flatMap(({moves,count},block)=>Array.from({length:count},(_,turn)=>
      moves.map((move,slot)=>({block,slot,move,turn:turn+1}))).flat());
  }
  function make(id) {
    if(!Number.isInteger(id)||id<1385||id>=1435)throw Error('Nomor tarian di luar jalur');
    const offset=id-1385, level=Math.floor(offset/10), item=offset%10;
    const mission={id,type:type.id,title:type.name,skill:type.skill,brief:type.brief,level,
      artName:names[level][item],theme:13,options:offset<2?2:offset<6?3:4};
    const program=solution(mission);
    mission.sizes=program.map(group=>group.moves.length);
    mission.target=expand(program).map(step=>step.move);
    return mission;
  }
  function validate(mission,answer) {
    if(!Array.isArray(answer)||answer.length!==mission.sizes.length)return false;
    // Validate shape and cap counts before expanding imported or malformed data.
    for(const [i,size] of mission.sizes.entries()){
      const part=answer[i];
      if(!part||!Number.isInteger(part.count)||part.count<1||part.count>4||
         !Array.isArray(part.moves)||part.moves.length!==size)return false;
      for(const move of part.moves)if(!Number.isInteger(move)||move<0||move>=mission.options)return false;
    }
    const dance=expand(answer);
    return dance.length===mission.target.length && dance.every(({move},i)=>move===mission.target[i]);
  }
  function describe(mission) {
    return `${mission.artName}. Tiru ${mission.target.length} gerakan Momo dengan ${mission.sizes.length} kelompok perintah. Atur jumlah ulangan tiap kelompok.`;
  }
  function init(mission,s){
    s.answer=mission.sizes.map(size=>({moves:Array(size).fill(null),count:1}));
    s.danceSlot='0:0';
    s.danceHistory=[];
    s.danceBeat=null;
    s.dancePreview=null;
  }
  function clue(mission,s){
    const empty=s.answer.findIndex(block=>block.moves.includes(null));
    if(empty>=0){
      const slot=s.answer[empty].moves.indexOf(null)+1;
      return `Kotak ${slot}${s.answer.length>1?' di kelompok '+(empty+1):''} masih kosong. Coba lihat gerak Momo lagi.`;
    }
    const dance=expand(s.answer);
    const mismatch=dance.findIndex((step,i)=>i<mission.target.length&&step.move!==mission.target[i]);
    if(mismatch>=0)return `Gerak ke-${mismatch+1} berbeda. Coba bandingkan urutan dan jumlah ulangannya.`;
    if(dance.length!==mission.target.length)return `Tarianmu ${dance.length<mission.target.length?'berhenti terlalu cepat':'masih berlanjut saat Momo sudah selesai'}. Coba hitung lagi ulangannya.`;
    return 'Tarianmu sudah sama. Ayo menari bersama!';
  }

  // A self-contained drawing so the same bunny is usable in the game library.
  const mirror=art=>art+'<g transform="translate(200 0) scale(-1 1)">'+art+'</g>';
  const mascot=`<svg viewBox="0 0 200 200" class="dance-momo" aria-hidden="true" focusable="false">
    <g class="dance-body" stroke-linecap="round" stroke-linejoin="round">
      ${mirror(`<g class="dance-foot">
        <path d="M82 145L76 175" fill="none" stroke="#87559c" stroke-width="22"/>
        <path d="M82 145L76 175" fill="none" stroke="#fffaf0" stroke-width="15"/>
        <path d="M66 165Q48 163 49 180Q49 187 61 187H83Q90 187 88 177L86 167Z" fill="#8a65e0" stroke="#66489b" stroke-width="4"/>
        <path d="M52 180H85" stroke="#ffdf58" stroke-width="6"/>
        <path d="M64 167L68 171M72 167L76 171" stroke="#fff" stroke-width="3"/></g>`)}
      <g class="dance-top">
        <path d="M70 114Q56 136 62 153Q99 169 138 153Q142 127 125 114Z" fill="#fb667a" stroke="#a84d7b" stroke-width="4"/>
        <path d="M65 149Q100 161 135 149" fill="none" stroke="#ffacad" stroke-width="5"/>
        <path d="M100 122L105 131 115 132 108 140 109 149 100 144 91 149 92 140 85 132 95 131Z" fill="#ffef80"/>
        ${mirror(`<g class="dance-arm">
          <path d="M66 129Q53 135 33 116" fill="none" stroke="#87559c" stroke-width="24"/>
          <path d="M66 129Q53 135 33 116" fill="none" stroke="#fffbf5" stroke-width="17"/>
          <path d="M58 120L69 115 77 138 59 142Q52 134 58 120" fill="#fb667a"/>
          <path d="M49 122L42 134" stroke="#56cad7" stroke-width="7"/>
          <circle cx="32" cy="111" r="13" fill="#fffbf5" stroke="#87559c" stroke-width="3"/>
          <ellipse cx="32" cy="112" rx="6" ry="5" fill="#ffc7ce"/></g>`)}
        <g class="dance-head">
          ${mirror(`<g class="dance-ear"><path d="M73 66C27 11 65-25 84 35L92 65" fill="#fff9f5" stroke="#82539c" stroke-width="4"/>
            <path d="M74 52Q56 23 63 19Q70 15 81 51Z" fill="#ff98ac"/></g>`)}
          <path d="M40 83C39 19 161 19 160 83" fill="none" stroke="#624a96" stroke-width="14"/>
          <path d="M40 81C39 17 161 17 160 81" fill="none" stroke="#ffc74b" stroke-width="8"/>
          <path d="M100 45C69 45 48 59 45 85C41 115 65 128 100 128C135 128 159 115 155 85C152 59 131 45 100 45" fill="#fffcf5" stroke="#82539c" stroke-width="4"/>
          ${mirror(`<g>
            <rect x="28" y="73" width="24" height="36" rx="11" fill="#ffbc42" stroke="#73469e" stroke-width="4"/>
            <rect x="33" y="80" width="7" height="18" rx="4" fill="#fff096"/>
            <ellipse cx="67" cy="104" rx="11" ry="6" fill="#ffb5c5"/>
            <g class="dance-eye"><ellipse cx="77" cy="88" rx="7" ry="10" fill="#473061"/><circle cx="79" cy="84" r="2.5" fill="#fff"/></g>
            </g>`)}
          <path d="M94 95Q100 92 106 95Q104 102 100 102Q96 102 94 95Z" fill="#db6477"/>
          <path d="M91 103Q94 109 100 102Q106 109 109 103" stroke="#653667" stroke-width="3.5" fill="none"/>
        </g>
      </g>
    </g>
  </svg>`;
  const symbols=[
    '<path d="M32 44V10M16 26 32 10l16 16" stroke="#267ad8" stroke-width="9"/><path d="M12 39v6m40-6v6M22 55h20" stroke="#4aabea" stroke-width="5"/>',
    '<g stroke="#ca5c20" fill="#ffc264" stroke-width="3.5"><path d="M16 56C5 48 4 28 11 27Q15 26 16 33L19 16Q22 9 26 16L30 38Q31 55 16 56Z"/><path d="M48 56C59 48 60 28 53 27Q49 26 48 33L45 16Q42 9 38 16L34 38Q33 55 48 56Z"/></g><path d="M32 5v8M7 11l4 5m46-5-4 5" stroke="#e57f1c" stroke-width="5"/>',
    '<path d="M52 30a20 20 0 1 0-6 17M53 12v19L36 28" stroke="#8055cc" stroke-width="8"/><path d="M31 22l3 7 7 2-6 5 1 7-6-4-6 4 1-7-6-5 8-2Z" fill="#b784f9"/>',
    '<path d="M8 32H56M19 20 7 32l12 12M45 20l12 12-12 12" stroke="#d53682" stroke-width="8"/><path d="M26 13l5-5 6 5m-11 38 5 5 6-5" stroke="#f38ab8" stroke-width="5"/>'
  ];
  const icon=move=>`<svg viewBox="0 0 64 64" fill="none" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${symbols[move]}</svg>`;
  const color=move=>`--dance-ink:${moves[move][1]};--dance-paper:${moves[move][2]}`;
  const hand=(kind,value,label,content,cls,disabled,extra='')=>`<button class="${cls}" data-action="dance${kind}" data-value="${value}" aria-label="${label}" ${disabled?'disabled':''} ${extra}>${content}</button>`;
  const playMark='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4Q6 1 9 3L21 11Q23 12 21 13L9 21Q6 23 6 20Z" fill="currentColor"/></svg>';
  const undoMark='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4 3 10l6 6M3 10h11q8 0 6 7-1 4-7 3" stroke-width="3" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const sparkles=`<svg class="dance-sparks" viewBox="0 0 260 180" aria-hidden="true">
    <path d="M40 36q0 13 13 13-13 0-13 13 0-13-13-13 13 0 13-13M205 20q0 10 10 10-10 0-10 10 0-10-10-10 10 0 10-10M234 90q0 14 14 14-14 0-14 14 0-14-14-14 14 0 14-14" fill="#ffef95"/>
    <path d="M26 91v20q-13-1-13 6c0 8 18 6 18-6V99l12-2v10q-12 0-12 6c0 9 17 6 17-5V87Z" fill="#ffc2e3"/>
    <path d="M228 42v21c-15 0-16 13-6 13 7 0 11-5 11-10V52l12 4v-8Z" fill="#87eeff"/>
  </svg>`;
  function loopRow(group,index,s){
    const {moves:body,count}=group, active=s.danceBeat;
    const parts=body.map((move,j)=>{
      const key=index+':'+j, filled=move!==null, current=active?.block===index&&active.slot===j;
      const selected=s.danceSlot===key&&!s.busy;
      const attrs=`data-drop-kind="dance" aria-pressed="${selected}" style="${filled?color(move):''}"`;
      return hand('Slot',key,`Kelompok ${index+1}, kotak ${j+1}, ${filled?moves[move][0]:'kosong'}`,
        filled?icon(move):'?', `dance-slot drop-zone${selected?' chosen':''}${current?' playing':''}`,s.busy,attrs);
    });
    return `<div class="dance-loop" role="group" aria-label="Kelompok ${index+1}">
      ${s.answer.length>1?`<b class="dance-index">${index+1}</b>`:''}
      <div class="dance-body-slots">${parts.join('')}</div>
      <div class="dance-counter">
        ${hand('Less',index,`Kurangi ulangan kelompok ${index+1}`,'−','dance-sign',s.busy||count===1)}
        <span aria-label="${count} kali">${active?.block===index?active.turn+'/':''}${count}×</span>
        ${hand('More',index,`Tambah ulangan kelompok ${index+1}`,'+','dance-sign',s.busy||count===4)}
      </div>
    </div>`;
  }
  function board(mission,s){
    const beat=s.danceBeat,preview=s.dancePreview!=null,active=beat?.move;
    const prompt=preview?'Contoh Momo':s.busy?'Gerakmu':'Contoh tarian';
    const target=mission.target.map((move,i)=>hand('Try',i,`Gerak ${i+1}, ${moves[move][0]}`,icon(move),
      'dance-sample'+(beat?.index===i?' playing':''),s.busy,`style="${color(move)}"`)).join('');
    const pick=moves.slice(0,mission.options).map(([name],i)=>
      hand('Move',i,'Pilih '+name,icon(i)+`<span>${name}</span>`,'dance-pick grabbable',s.busy,
        `data-drag-kind="dance" draggable="false" style="${color(i)}"`)).join('');
    const selected=s.danceSlot.split(':').map(Number);
    const canErase=s.answer[selected[0]].moves[selected[1]]!==null;
    const label=active==null?'Momo':moves[active][0];
    return `<section class="dance-board" aria-label="Panggung Momo">
      <div class="dance-show">
        <div class="dance-stage" data-beat="${active??'idle'}" role="img" aria-label="Momo ${active==null?'siap menari':label}">
          ${sparkles}<span class="dance-shadow"></span>${mascot}
          <span class="dance-name">${label}</span>
        </div>
        <div class="dance-target">
          <b>${prompt}</b>
          <div class="dance-beats" style="--beat-count:${mission.target.length}">${target}</div>
          ${hand('Demo','',preview?'Hentikan contoh':'Lihat tarian',preview?'■ Berhenti':playMark+' Lihat tarian','dance-demo',s.busy)}
        </div>
      </div>
      <div class="dance-editor">
        <div class="dance-choices">${pick}</div>
        <div class="dance-plan">
          <div class="dance-legend"><b>Gerakmu</b><b>Berapa kali?</b></div>
          ${s.answer.map((block,i)=>loopRow(block,i,s)).join('')}
        </div>
      </div>
      <div class="dance-edits">
        ${hand('Undo','','Urungkan perubahan terakhir',undoMark+' Urungkan','dance-tool',s.busy||!s.danceHistory.length)}
        ${hand('Erase','','Hapus gerak di kotak terpilih','× Hapus','dance-tool',s.busy||!canErase)}
      </div>
    </section>`;
  }

  function stopPreview(s) {
    s.dancePreview=null;
    s.danceBeat=null;
  }
  function remember(s) {
    stopPreview(s);
    s.danceHistory.push({answer:s.answer.map(group=>({moves:[...group.moves],count:group.count})),slot:s.danceSlot});
    if(s.danceHistory.length>50)s.danceHistory.shift();
  }
  function place(mission,s,move,key) {
    if(!Number.isInteger(move)||move<0||move>=mission.options||!/^\d:\d$/.test(key))return false;
    const [i,j]=key.split(':').map(Number);
    if(s.answer[i]?.moves[j]===undefined)return false;
    remember(s);
    s.answer[i].moves[j]=move;
    const order=s.answer.flatMap((block,index)=>block.moves.map((value,slot)=>({key:index+':'+slot,value})));
    const at=order.findIndex(cell=>cell.key===key);
    s.danceSlot=order.slice(at+1).concat(order.slice(0,at)).find(cell=>cell.value===null)?.key??key;
    s.danceBeat={move};
    return true;
  }
  function drop(value,target){
    if(m.type!==type.id||state.busy||value==='')return false;
    return place(m,state,Number(value),target.dataset.value);
  }
  function perform(s,step,index) {
    s.danceBeat={...step,index};
    GameSFX.play(moves[step.move][3]);
    renderGame();
  }
  async function demo(mission,s) {
    const example={},token=epoch;
    s.dancePreview=example;
    for(const [i,move] of mission.target.entries()){
      perform(s,{move},i);
      await new Promise(resolve=>setTimeout(resolve,560));
      if(token!==epoch||s.dancePreview!==example)return;
    }
    stopPreview(s);
    renderGame();
  }
  function action(a,v) {
    if(m.type!==type.id||!a.startsWith('dance'))return false;
    if(state.busy)return true;
    const index=Number(v);
    if(a==='danceDemo'&&!state.dancePreview){demo(m,state);return true;}
    stopPreview(state);
    switch(a) {
      case 'danceDemo':break;
      case 'danceTry':{
        if(m.target[index]!==undefined)perform(state,{move:m.target[index]},index);
        return true;
      }
      case 'danceSlot':state.danceSlot=v;break;
      case 'danceMove':place(m,state,index,state.danceSlot);break;
      case 'danceMore':case 'danceLess':{
        const group=state.answer[index];
        if(!group)return true;
        const count=group.count+(a==='danceMore'?1:-1);
        if(count<1||count>4)return true;
        remember(state);
        group.count=count;
        break;
      }
      case 'danceUndo':{
        const last=state.danceHistory.pop();
        if(last){state.answer=last.answer;state.danceSlot=last.slot;}
        break;
      }
      case 'danceErase':{
        const [i,j]=state.danceSlot.split(':').map(Number);
        if(state.answer[i].moves[j]===null)return true;
        remember(state);
        state.answer[i].moves[j]=null;
        break;
      }
      default:return false;
    }
    renderGame();
    const filled=state.answer.every(group=>!group.moves.includes(null));
    setStatus(filled?'Gerak terisi. Sudah pas jumlah ulangannya?':'Pilih satu gerak untuk kotak yang menyala.','',false);
    return true;
  }

  async function play(mission,s,tick) {
    stopPreview(s);
    const dance=expand(s.answer);
    const empty=dance.find(step=>step.move===null);
    if(empty){
      s.danceSlot=empty.block+':'+empty.slot;
      return;
    }
    for(const [i,step] of dance.entries()){
      perform(s,step,i);
      if(!await tick(510))return;
      // Pause at the first mismatch so the child can locate the divergent move.
      if(mission.target[i]!==step.move){
        s.danceSlot=step.block+':'+step.slot;
        return;
      }
    }
    s.danceBeat=null;
  }
  return {type,make,solution,validate,describe,init,board,action,clue,play,steps,questions,drop,mascot,stopPreview};
})();
