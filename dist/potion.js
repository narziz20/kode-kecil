'use strict';

// Each vial is a variable holding 0–6 drops. The program updates it one line
// at a time. Alternate programs are valid if they work within the same budget.
const PotionGame = (() => {
  const type = {
    id:'potion', name:'Lab Ramuan', icon:'💧', skill:'Variabel dan perubahan nilai',
    brief:'Susun perintah untuk mengubah isi botol. Samakan jumlah tetes dengan contoh.',
    goal:'Anak mengikuti perubahan nilai yang disimpan di tiap botol saat perintah dijalankan.',
    off:'Gunakan tiga gelas dan beberapa kancing. Tambah, kurangi, pindahkan, atau tukar isinya.',
    reflect:'Jika dua perintah bertukar tempat, apakah hasilnya selalu sama?'
  };
  const steps = ['Samakan isi botol dengan contoh!', '👀 Hitung tetes di tiap botol',
    '✋ Susun perintah di kotak', '▶ Jalankan dan lihat perubahannya'];
  const questions = ['Botol mana yang isinya masih berbeda?', 'Berapa tetes yang berubah setelah satu perintah?',
    'Coba ikuti kodemu satu kotak demi satu kotak. Kapan isinya mulai berbeda dari yang kamu mau?'];
  const sets = [
    ['+0','-0'], ['+0','-0','+1','-1'], ['>01','>10','+0','-1'],
    ['x0','=01','+0','-1'], ['>01','>12','=02','x0','+1']
  ];
  // Start, goal, and the number of slots. The solver finds a shortest witness.
  const recipes = [
    '1:2:1 2:1:1 3:4:1 4:3:1 5:3:2 3:5:2 4:6:2 3:1:2 1:4:3 4:1:3',
    '13:24:2 25:14:2 22:31:2 32:23:2 14:22:3 42:21:3 21:42:3 53:41:3 24:36:3 33:25:3',
    '13:22:1 22:13:1 15:34:2 25:33:2 24:42:2 14:43:3 23:51:3 32:24:3 33:16:4 35:56:4',
    '12:41:2 13:32:2 15:53:3 22:34:3 23:36:3 42:63:4 11:23:4 41:33:4 14:45:4 21:62:4',
    '133:622:3 134:423:3 143:551:3 311:134:4 312:136:4 344:465:4 114:522:5 115:234:5 122:313:5 432:355:6'
  ].flatMap(group=>group.split(' '));
  const names = ['Madu','Melati','Jeruk','Mint','Apel','Leci','Kiwi','Pandan','Persik','Mangga'];
  const bottles = [
    {name:'hati', color:'#fa5787', edge:'#be285c', paper:'#fff0f4', ink:'#8c2652',
      path:'M50 88Q-2 51 10 27C18 7 39 11 50 27C62 10 82 7 90 27Q105 54 50 88Z'},
    {name:'bulan', color:'#5389ff', edge:'#3655c6', paper:'#e7f4ff', ink:'#274791',
      path:'M65 7A43 43 0 1 0 94 65Q37 77 65 7Z'},
    {name:'bintang', color:'#ffb52c', edge:'#cb7916', paper:'#fff1d2', ink:'#88571b',
      path:'M50 4 65 32 96 38 74 60 79 93 50 77 21 93 26 60 4 38 35 32Z'}
  ];
  function make(id){
    const i=id-1535,level=Math.floor(i/10);
    if (!Number.isInteger(id)||!recipes[i]) throw Error('Nomor ramuan di luar jalur');
    const [from,to,count]=recipes[i].split(':');
    const lesson = ['Tambah atau kurangi satu tetes.','Perhatikan tanda hati dan bulan.',
      'Panah memindahkan satu tetes dari satu botol ke botol lain.',
      'Kali dua membuat isinya jadi dua kali lipat. Dua panah menukar isi botol.',
      'Ada tiga botol. Perhatikan arah panah dan urutan perintah.'][level];
    return {id, type:type.id, title:type.name, skill:type.skill, theme:15, level,
      artName:['Embun','Sirup','Sari','Air','Eliksir'][level]+' '+names[i%10],
      brief:type.brief+' '+lesson,start:[...from].map(Number),target:[...to].map(Number),
      slots:+count, allowed:[...sets[level]]};
  }
  function step(values,command){
    const [op,a,b]=command, next=[...values];
    if(op==='+')next[a]++;
    if(op==='-')next[a]--;
    if(op==='x')next[a]*=2;
    if(op==='>'){next[a]--;next[b]++;}
    if(op==='=')[next[a],next[b]]=[next[b],next[a]];
    return next;
  }
  function trace(m,answer){
    const frames=[m.start];
    for(const cmd of answer){
      if(!m.allowed.includes(cmd))break;
      const next=step(frames.at(-1),cmd);
      const bad=next.findIndex(v=>v<0||v>6);
      if(bad!==-1)return {frames,bad,over:next[bad]>6};
      frames.push(next);
    }
    return {frames,bad:-1};
  }
  const equal=(a,b)=>a.every((v,i)=>v===b[i]);
  function validate(m,answer){
    if(!Array.isArray(answer)||answer.length!==m.slots)return false;
    const {frames}=trace(m,answer);
    return frames.length===m.slots+1 && equal(frames.at(-1),m.target);
  }
  function solution(m){
    const queue=[[m.start,[]]], visited=new Set([m.start.join()]);
    for(const [values,commands] of queue){
      if(equal(values,m.target))return commands;
      if(commands.length>=m.slots)continue;
      for(const cmd of m.allowed){
        const next=step(values,cmd), key=next.join();
        if(visited.has(key)||next.some(v=>v<0||v>6))continue;
        visited.add(key);queue.push([next,[...commands,cmd]]);
      }
    }
    throw Error('Tidak ada urutan ramuan untuk '+m.id);
  }
  const describe=m=>`Ubah isi botol dari ${m.start.join(', ')} menjadi ${m.target.join(', ')} dalam ${m.slots} langkah. Satu botol muat enam tetes.`;
  function init(m,s){
    s.answer=Array(m.slots).fill(null);s.vialSlot=0;s.vialHistory=[];
    s.vialStep=0;s.vialValues=[...m.start];s.vialError=-1;
  }
  function clue(m,s){
    const empty=s.answer.indexOf(null);
    if(empty!==-1){
      const i=m.start.findIndex((v,j)=>v!==m.target[j]);
      return `Kotak ${empty+1} masih kosong. Lihat botol ${bottles[i].name}. Isinya perlu bertambah atau berkurang?`;
    }
    const {frames,bad,over}=trace(m,s.answer);
    if(bad!==-1)return `Langkah ${frames.length} membuat botol ${bottles[bad].name} ${over?'terlalu penuh. Botolnya muat 6 tetes.':'kehabisan isi. Kalau kosong, bisakah kita mengambil satu tetes lagi?'}`;
    const now=frames.at(-1), i=now.findIndex((v,j)=>v!==m.target[j]);
    if(i===-1)return 'Isinya sudah sama. Jalankan untuk melihat hasilnya!';
    const delta=m.target[i]-now[i];
    const note=`Setelah ${frames.length-1} langkah, botol`;
    return note+` ${bottles[i].name} ${delta>0?'kurang':'kelebihan'} ${Math.abs(delta)} tetes. Apa yang bisa kamu ubah?`;
  }
  const svg=(content,view='0 0 100 100')=>`<svg viewBox="${view}" aria-hidden="true" focusable="false">${content}</svg>`;
  const sign=i=>svg(`<path d="${bottles[i].path}" fill="${bottles[i].color}" stroke="${bottles[i].edge}" stroke-linejoin="round" stroke-width="6"/>`);
  const glint=(x,y,k)=>`<path d="M0-10Q1-1 9 0Q1 1 0 10Q-1 1-9 0Q-1-1 0-10" transform="translate(${x} ${y}) scale(${k})" fill="#fff8a1"/>`;
  function vial(i,value,match=false){
    const {color,edge,paper,path}=bottles[i];
    const bubbles = Array.from({length:value},(_,k)=>`<rect x="16" y="${114-k*12}" width="68" height="11" rx="5" fill="${color}"/>
      <ellipse cx="${28+(k*17)%41}" cy="${119-k*12}" rx="3.6" ry="2.6" fill="#fff" opacity=".65"/>`).join('');
    return svg(`<ellipse cx="50" cy="137" rx="42" ry="6" fill="#482967" opacity=".2"/>
      <rect x="31" y="5" width="38" height="28" rx="6" fill="#c47845" stroke="#83415b" stroke-width="3"/>
      <path d="M36 12h18" stroke="#ffce8f" stroke-linecap="round" stroke-width="5"/>
      <path d="M29 25H71V39Q90 44 90 65V116Q90 133 74 133H26Q10 133 10 116V65Q10 44 29 39Z" fill="${paper}" stroke="#4c397e" stroke-width="4"/>
      <rect x="23" y="20" width="54" height="12" rx="6" fill="white" stroke="#4c397e" stroke-width="4"/>
      ${Array.from({length:6},(_,k)=>`<rect x="16" y="${114-k*12}" width="68" height="11" rx="5" fill="#513781" opacity=".08"/>`).join('')}
      ${bubbles}
      <path d="M21 70v18m0 10v6" stroke="white" stroke-width="6" stroke-linecap="round" opacity=".65"/>
      <g transform="translate(37 33) scale(.26)"><path fill="${color}" stroke="${edge}" d="${path}" stroke-width="7" stroke-linejoin="round"/></g>
      <g fill="#37285c">${match?'<path d="M29 85q5-8 10 0m22 0q5-8 10 0" stroke="#37285c" fill="none" stroke-width="4" stroke-linecap="round"/>':'<ellipse cx="34" cy="83" rx="4.4" ry="6"/><ellipse cx="66" cy="83" rx="4.4" ry="6"/>'}
      <path d="M44 88q6 9 12 0" fill="none" stroke="#37285c" stroke-width="3.6" stroke-linecap="round"/>
      <ellipse cx="27" cy="91" rx="5" ry="3" fill="#ff8296"/><ellipse cx="73" cy="91" rx="5" ry="3" fill="#ff8296"/></g>
      ${match?glint(9,40,1)+glint(89,26,.85):''}`,'0 0 100 144');
  }
  const labels={'+':'Tambah','-':'Kurangi','x':'Gandakan','>':'Pindah','=':'Tukar'};
  function command(c){
    const [op,a,b]=c;
    const label=labels[op];
    const symbol={'+':'+1','-':'−1','x':'×2','>':'→','=':'⇄'}[op];
    const visual=`<span class="vial-op">${sign(a)}<strong>${symbol}</strong>${b?sign(b):''}</span>`;
    const voice=op==='>'?`Pindahkan satu tetes dari ${bottles[a].name} ke ${bottles[b].name}`:
      op==='='?`Tukar isi botol ${bottles[a].name} dan ${bottles[b].name}`:
      `${label} ${op==='x'?'isi':'satu tetes di'} botol ${bottles[a].name}`;
    return {label,visual,voice};
  }
  function shelf(values,m,s,target){
    return values.map((value,i)=>{
      const {color,ink,name}=bottles[i], match=!target&&value===m.target[i];
      const moving=!target&&s.busy&&s.vialStep&&s.answer[s.vialStep-1]?.includes(String(i));
      return `<div class="vial-bottle ${moving?'vial-splash':''} ${match?'vial-match':''}" style="--vial-tone:${color};--vial-ink:${ink}"
        role="img" aria-label="Botol ${name}, ${value} tetes${match?', sudah pas':''}">${vial(i,value,match)}
        <b>${sign(i)}${value}${match?Art.icon('check'):''}</b></div>`;
    }).join('');
  }
  function board(m,s){
    const played=s.vialStep>0;
    const note=s.vialError!==-1?'Cek langkah '+(s.vialError+1):played?'Langkah '+s.vialStep:
      m.level===2?'Panah memindahkan 1 tetes':m.level>=3?'⇄ Tukar isi · ×2 Gandakan':'Ketuk atau seret perintah';
    const slots=s.answer.map((cmd,i)=>{
      const filled=cmd&&command(cmd);
      return `<button type="button" class="vial-slot ${s.busy&&s.vialStep===i+1?'vial-running':''} ${!s.busy&&i===s.vialSlot?'vial-current':''} ${i===s.vialError?'vial-wrong':''}"
        data-action="potionSelect" data-value="${i}" data-drop-kind="potion" ${cmd?'data-drag-kind="potion"':''}
        aria-label="Langkah ${i+1}, ${filled?filled.voice:'kosong'}" aria-pressed="${i===s.vialSlot}" ${s.busy?'disabled':''}>
        ${filled?filled.visual:`<b>${i+1}</b>`}</button>`;
    }).join('');
    const buttons=m.allowed.map(cmd=>{
      const {visual,voice,label}=command(cmd);
      return `<button class="vial-choice" data-action="potionAdd" data-drag-kind="potion" data-value="${cmd}" aria-label="${voice}" ${s.busy?'disabled':''}>${visual}<small>${label}</small></button>`;
    }).join('');
    return `<section class="vial-lab" style="--vial-n:${m.start.length}">
      <div class="vial-shelves">
        <div class="vial-tray"><h2>${played?'Hasilmu':'Botolmu'}</h2><div class="vial-row">${shelf(s.vialValues,m,s,false)}</div></div>
        <div class="vial-arrow">${Art.icon('back')}</div>
        <div class="vial-tray vial-goal"><h2>Contoh</h2><div class="vial-row">${shelf(m.target,m,s,true)}</div></div>
      </div>
      <div class="vial-editor">
        <div class="vial-head"><h3>Perintahmu</h3><span role="status">${note}</span>
          <button class="vial-undo" data-action="potionUndo" aria-label="Urungkan" ${!s.vialHistory.length||s.busy?'disabled':''}>${Art.icon('reset')}</button>
        </div>
        <div class="vial-tape" style="--steps:${m.slots}" role="group" aria-label="Urutan perintah">${slots}</div>
        <div class="vial-choices" role="group" aria-label="Pilih perintah">${buttons}</div>
      </div></section>`;
  }
  function rewind(m,s){
    s.vialStep=0;s.vialValues=[...m.start];s.vialError=-1;
  }
  function drop(value,target){
    if(m.type!=='potion'||state.busy)return false;
    const key=target.dataset.value;
    if(!/^\d+$/.test(key)||+key>=m.slots)return false;
    const i=+key, before=state.answer, next=[...before];
    if(m.allowed.includes(value))next[i]=value;
    else if(/^\d+$/.test(value)&&+value<m.slots&&before[+value]){
      [next[i],next[+value]]=[before[+value],before[i]];
    } else return false;
    if(equal(next,before))return false;
    state.vialHistory.push({answer:before,slot:i});
    if(state.vialHistory.length>40)state.vialHistory.shift();
    state.answer=next;
    state.vialSlot=next.indexOf(null)===-1?i:next.indexOf(null);
    rewind(m,state);
    return true;
  }
  function action(a,v){
    if(m?.type!=='potion'||state.busy)return;
    if(a==='potionSelect'&&/^\d+$/.test(v)&&+v<m.slots){
      state.vialSlot=+v;rewind(m,state);
    }else if(a==='potionAdd'){
      if(!drop(v,{dataset:{value:String(state.vialSlot)}}))return;
      GameSFX.play('drop');
    }else if(a==='potionUndo'&&state.vialHistory.length){
      const last=state.vialHistory.pop();
      state.answer=last.answer;state.vialSlot=last.slot;
      rewind(m,state);GameSFX.play('remove');
    }else return;
    renderGame();
    setStatus(state.answer.includes(null)?`Pilih perintah untuk kotak ${state.vialSlot+1}.`:'Perintah siap. Tekan Jalankan!','',false);
  }
  async function play(m,s,tick){
    rewind(m,s);
    const {frames,bad}=trace(m,s.answer);
    if(s.answer.includes(null)){
      s.vialSlot=s.answer.indexOf(null);
      return;
    }
    for(let i=1;i<frames.length;i++){
      s.vialValues=frames[i];s.vialStep=i;
      renderGame();
      GameSFX.play('magic');
      if(!await tick(630))return;
    }
    if(bad!==-1)s.vialError=frames.length-1;
    const mistake=s.vialError!==-1?s.vialError:s.vialStep-1;
    if(mistake>=0)s.vialSlot=mistake;
  }
  return {type,make,solution,validate,describe,init,board,action,clue,play,steps,questions,drop,vial};
})();
