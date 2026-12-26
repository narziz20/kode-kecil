'use strict';

// One line of code can serve many guests. Evaluate the player's rules against
// every order on the counter, so equivalent rules (e.g. swapped AND terms) work.
const CafeGame = (() => {
  const type = {
    id:'cafe', name:'Kafe Si Koki', icon:'🧁', skill:'Jika, selain itu, dan urutan aturan',
    brief:'Lihat pesanan. Lengkapi aturan koki!',
    goal:'Anak membuat aturan yang bisa melayani beberapa pelanggan sekaligus.',
    off:'Jadikan boneka sebagai tamu. Buat satu aturan untuk membagikan makanan pura-pura.',
    reflect:'Kalau satu teman cocok dengan dua aturan, aturan mana yang dijalankan dulu?'
  };
  const steps = [type.brief, '👀 Lihat pesanan di atas kepala', '✋ Seret makanan ke kotak aturan', '▶ Jalankan dan lihat piringnya'];
  const questions = [
    'Apa yang dipakai teman yang pesanannya sama?',
    'Teman mana yang tidak cocok dengan aturan pertama?',
    'Coba ikuti aturan dari atas. Kapan koki berhenti mencari?'
  ];
  const animalNames = ['kucing','beruang','panda','kelinci','rubah','anjing'];
  const traits = ['topi','kacamata','dasi kupu-kupu'];
  const menu = ['bolu','kukis','donat','roti','stroberi','pisang','apel','anggur'];
  const places = ['Pelangi','Bintang','Bunga','Ceri','Bulan','Awan','Madu','Pandan','Mentari','Karamel'];
  const order = (array, n) => array.slice(n % array.length).concat(array.slice(0, n % array.length));
  const has = (guest, feature) => (guest.mask & (1 << feature)) !== 0;
  function branch(guest, answer) {
    const first = has(guest,answer.first), second = answer.second >= 0 && has(guest,answer.second);
    if (answer.op === 'chain') return first ? 0 : second ? 1 : 2;
    const yes = answer.op === 'and' ? first && second : answer.op === 'or' ? first || second : first;
    return yes ? 0 : 1;
  }
  function make(id) {
    if (!Number.isInteger(id) || id<1435 || id>=1485) throw Error('Nomor kafe di luar jalur');
    const k=id-1435, level=Math.floor(k/10), slot=k%10;
    const [a,b,c] = order(slot%2 ? [0,2,1] : [0,1,2], (slot+level)%3);
    const A=1<<a, B=1<<b, C=1<<c;
    // Each case of a two-input condition is shown. The final guest tests an
    // unrelated feature so that a guess based on that accessory can be refuted.
    const masks = level===0 ? [A,0,slot%2?0:A] : level<3 ? [A,B,A|B,0] : [A,B,A|B,0,C];
    const op = level===4 ? 'chain' : level>=2 ? (slot%2 ? 'or' : 'and') : 'single';
    const wanted = {first:a,second:level>=2?b:-1,op};
    const foods = order([0,2,4,1,7,3,6,5],k*3+Math.floor(slot/8));
    const guests = order(masks,slot+level).map((mask,i)=>{
      const animal=(slot+level+i*5)%animalNames.length;
      return {animal,mask,food:foods[branch({mask},wanted)]};
    });
    const choices = order(foods.slice(0,[2,3,3,3,4][level]),(slot+1)%3);
    const features = level===0 ? [a] : level<3 ? [a,b].sort() : [0,1,2];
    const role = ['Kedai','Kios','Kebun','Taman','Pesta'][level];
    const brief = [
      'Lihat pesanan di atas kepala. Taruh makanan untuk teman yang memakai '+traits[a]+'. Lalu pilih makanan untuk teman lainnya.',
      'Ketuk gambar kuning untuk mengganti ciri. Pilih makanan untuk yang cocok dan yang lain.',
      'Kedua ciri harus ada untuk DAN. Untuk ATAU, satu saja sudah cukup. Coba pilih makanan untuk tiap aturan.',
      'Pilih dua ciri. Ketuk DAN atau ATAU untuk menggantinya. Pilih makanan untuk tiap aturan.',
      'Koki membaca dari atas. Ia berhenti di aturan pertama yang cocok. Mana yang perlu didahulukan?'
    ][level];
    return {id,type:type.id,title:type.name,artName:role+' '+places[slot],skill:type.skill,theme:16,
      level,brief,guests,features,choices,wanted};
  }
  function solution(mission) {
    const answer = {...mission.wanted,meals:[]};
    for(const guest of mission.guests) answer.meals[branch(guest,answer)]=guest.food;
    return answer;
  }
  function validProgram(mission, answer) {
    if (!answer || !Array.isArray(answer.meals)) return false;
    const {first,second,op,meals}=answer;
    if (meals.length !== (mission.level===4?3:2)) return false;
    if (!mission.features.includes(first) || (mission.level<2 ? second!==-1 : !mission.features.includes(second) || first===second)) return false;
    if (mission.level===3 ? !['and','or'].includes(op) : op!==mission.wanted.op) return false;
    if ((mission.level===0 || mission.level===2) && first!==mission.wanted.first) return false;
    return Array.from(meals).every(food=>mission.choices.includes(food));
  }
  const validate = (mission,answer) => validProgram(mission,answer) &&
    mission.guests.every(guest=>answer.meals[branch(guest,answer)]===guest.food);
  const describe = mission => mission.guests.length+' teman datang ke kafe. '+mission.brief;
  function init(mission,s) {
    const {level,wanted,features}=mission;
    s.answer={
      first:level===0 || level===2 ? wanted.first : features[0],
      second:level<2 ? -1 : level===2 ? wanted.second : features[1],
      op:level===3?'and':wanted.op,
      meals:Array(level===4?3:2).fill(-1)
    };
    s.cafeSlot=0;
    resetCounter(s);
  }
  function resetCounter(s) {
    s.cafeActive=-1;
    s.cafeServed=0;
  }
  function clue(mission,s) {
    const answer=s.answer;
    const empty=answer.meals.indexOf(-1);
    if(empty===0 && (answer.op==='and'||answer.op==='or')){
      const link=answer.op==='and'?' dan ':' atau ';
      return 'Lihat kotak pertama. Siapa yang memakai '+traits[answer.first]+link+traits[answer.second]+'?';
    }
    if(empty!==-1)return empty===answer.meals.length-1
      ? 'Kotak terakhir masih kosong. Siapa yang tidak cocok dengan aturan di atasnya?'
      : 'Lihat kotak bertanda tanya. Teman mana yang memakai '+traits[empty===0?answer.first:answer.second]+'?';
    const i=mission.guests.findIndex(g=>answer.meals[branch(g,answer)]!==g.food);
    if(i<0)return 'Semua pesanan cocok. Jalankan aturan koki!';
    const guest=mission.guests[i], seat='Teman nomor '+(i+1);
    if(answer.op==='chain' && has(guest,answer.first) && has(guest,answer.second))
      return seat+' cocok dengan dua aturan. Koki berhenti di aturan pertama. Mana yang perlu didahulukan?';
    if(mission.level===3 && answer.op!==mission.wanted.op)
      return seat+' mendapat makanan berbeda. DAN perlu kedua ciri. ATAU cukup satu. Mana yang kamu butuhkan?';
    if(mission.guests.some(g=>branch(g,answer)===branch(guest,answer) && g.food!==guest.food))
      return 'Dua teman dengan pesanan berbeda masuk ke aturan yang sama. Ciri apa yang membedakan mereka?';
    return seat+' mendapat '+menu[answer.meals[branch(guest,answer)]]+'. Lihat pesanannya di atas kepala. Kotak makanan mana yang perlu diubah?';
  }

  const svg=(body,view='0 0 120 120')=>`<svg viewBox="${view}" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
  const oval=(x,y,rx,ry,fill)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}"/>`;
  const mirror=body=>body+`<g transform="translate(120 0) scale(-1 1)">${body}</g>`;
  const cap=`<path d="M25 34Q28 3 58 4Q88 5 91 37Z" fill="#ef5258" stroke="#b13a49" stroke-width="3"/>
    <path d="M36 26Q40 12 54 12" fill="none" stroke="#ff9b96" stroke-linecap="round" stroke-width="5"/>
    <path d="M25 32Q59 28 99 33Q110 40 99 44L23 42Q15 38 25 32" fill="#ff6b55" stroke="#b13a49" stroke-width="3"/>`;
  const specs=`<g stroke="#6444c4" stroke-width="6" stroke-linecap="round">
    ${mirror('<circle cx="38" cy="67" r="18" fill="#b2f5ff" fill-opacity=".21"/><path d="M20 63 11 59"/>')}
    <path d="M56 65Q60 62 64 65" fill="none"/></g>`;
  const tie=`<g stroke="#086e77" stroke-width="3">${mirror('<path d="M59 104 38 94Q31 91 30 101V113Q30 119 37 117L59 110Z" fill="#1bd8b9"/>')}
    <rect x="52" y="98" width="16" height="17" rx="6" fill="#27bdb4"/></g>`;
  const accessories=[cap,specs,tie];
  const symbols=accessories.map((shape,i)=>svg(shape,['10 0 102 50','2 41 116 52','19 87 82 35'][i]));
  const fur=['#ffb44e','#c58355','#fcfbef','#fff5f2','#ed7945','#e7b883'];
  function face(animal) {
    const coat=fur[animal];
    const ear = [
      '<path d="M15 63Q9 34 16 24Q26 23 42 41" fill="#ffb44e"/><path d="M20 46 19 32 34 45" fill="#ef8880"/>',
      oval(26,45,19,18,coat)+oval(26,45,11,10,'#82472e'),
      oval(25,44,18,18,'#33314c'),
      oval(35,30,13,29,coat)+oval(35,29,6,21,'#ffb8bd'),
      '<path d="M17 59 7 17Q35 23 45 44" fill="#ee7745"/><path d="M22 47 16 29 34 41" fill="#572e44"/>',
      '<path d="M27 42Q0 40 5 78Q12 99 28 75" fill="#78452d"/>'
    ][animal];
    const muzzle=animal===4?'<path d="M12 66Q29 55 60 82Q91 55 108 66Q101 101 60 102Q17 100 12 66" fill="#fff8df"/>':
      oval(60,84,26,16,'#ffeed7');
    return mirror(ear)+oval(60,68,47,35,'#a8533326')+oval(60,67,46,34,coat)+muzzle+
      (animal===2?mirror(oval(37,64,14,15,'#554a64')):'')+
      (animal===0?mirror('<path d="M32 80 12 76M31 85 13 88" stroke="#c67b35" stroke-width="3" stroke-linecap="round"/>'):'')+
      mirror(oval(38,67,5.5,7,'#362341')+oval(40,64,2,2,'#fff')+oval(30,78,7,4,'#ff9988'))+
      '<path d="M53 77Q60 73 67 77Q66 83 60 83Q54 82 53 77" fill="#422944"/><path d="M52 84q4 8 8 0 5 8 9 0" stroke="#422944" stroke-width="2.6" stroke-linecap="round" fill="none"/>';
  }
  const chef=svg(`<path d="M23 119Q21 89 60 89Q98 89 97 119" fill="#fff" stroke="#cb9f9c" stroke-width="3"/>
    <g transform="translate(4 3) scale(.93)">${face(0)}</g>
    <g stroke="#a79ab1" stroke-linejoin="round" stroke-width="2.6">
    <path d="M27 41 25 32C5 28 15 0 40 9Q60-7 79 9C103 0 115 27 94 32L93 41Z" fill="#fff"/>
    <path d="M27 34Q60 29 93 34V42Q60 38 27 42Z" fill="#ffdfce"/></g>
    <path d="M40 14l3 10m35-10-3 10M60 11v12" stroke="#e6dce2" stroke-width="4" stroke-linecap="round"/>
    <path d="M36 97 60 109 83 97" fill="none" stroke="#ec565b" stroke-width="11"/>
    <path d="M59 107 68 117" stroke="#c73a50" stroke-width="9" stroke-linecap="round"/>
    <g transform="rotate(-18 22 99)"><path d="M22 80v33" stroke="#925a3d" stroke-width="7" stroke-linecap="round"/>
    ${oval(22,73,11,16,'#bb7950')}${oval(22,72,7,11,'#92573a')}</g>
    ${mirror(oval(24,107,12,10,'#ffb44e'))}`);
  function food(id){return Pictures.item(id%4,id<4?16:8);}
  function customer(guest,i,s) {
    const active=i===s.cafeActive, served=i<s.cafeServed;
    const meal=s.answer.meals[branch(guest,s.answer)];
    const matching=served && meal===guest.food;
    const worn=accessories.map((piece,t)=>has(guest,t)?piece:'').join('');
    const look=traits.filter((_,t)=>has(guest,t)).join(' dan ');
    const label=`Teman ${i+1}, ${animalNames[guest.animal]}${look?' memakai '+look:' tanpa aksesori'}, memesan ${menu[guest.food]}`+
      (served?`. Diberi ${menu[meal]}, ${matching?'cocok':'belum cocok'}.`:'');
    return `<div class="cafe-guest ${active?'cafe-visiting':''} ${served?(matching?'cafe-yum':'cafe-review'):''}" role="img" aria-label="${label}">
      <span class="cafe-order">${food(guest.food)}</span>
      <span class="cafe-friend" style="--cafe-delay:-${i*.57}s">${svg(face(guest.animal)+worn)}</span>
      <span class="cafe-plate" style="--cafe-flight:${-100*(i+1)}%">
        ${served?food(meal)+'<b>'+(matching?'✓':'?')+'</b>':`<i>${i+1}</i>`}
      </span>
    </div>`;
  }
  function board(mission,s) {
    const {level,guests}=mission, {first,second,op,meals}=s.answer;
    const off=s.busy?' disabled':'';
    const line=s.cafeActive<0 ? -1 : branch(guests[s.cafeActive],s.answer);
    const feature=(value,index)=>{
      const content=`<span class="cafe-accessory">${symbols[value]}</span>`;
      if(level===0 || level===2)return `<span role="img" aria-label="${traits[value]}">${content}</span>`;
      return `<button class="cafe-swap" data-action="cafeTrait" data-value="${index}" aria-label="Ganti ciri ${index+1}, sekarang ${traits[value]}"${off}>${content}<small>↻</small></button>`;
    };
    const opName=op==='and'?'DAN':'ATAU';
    const operator=level===3 ?
      `<button class="cafe-swap cafe-op" data-action="cafeOperator" aria-label="Ganti ${opName}"${off}>${opName}<small>↻</small></button>` :
      `<b class="cafe-op">${opName}</b>`;
    const conditions=['Jika '+feature(first,0)+(op==='and'||op==='or'?operator+feature(second,1):'')];
    if(op==='chain')conditions.push('Kalau tidak, '+feature(second,1));
    conditions.push('Selain itu');
    const rules=meals.map((meal,i)=>{
      const label='Makanan di aturan '+(i+1)+', '+(meal<0?'kosong':menu[meal]);
      return `<div class="cafe-rule ${line===i?'cafe-reading':''}">
        <div class="cafe-if">${conditions[i]}</div>
        <span class="cafe-arrow" aria-hidden="true">→</span>
        <button class="cafe-slot drop-zone" data-action="cafeSelect" data-value="${i}"
          data-drop-kind="cafe" aria-pressed="${s.cafeSlot===i}" aria-label="${label}"${off}>
          ${meal<0?'?':food(meal)}
        </button></div>`;
    }).join('');
    const options=mission.choices.map(v=>`<button data-action="cafeMeal" data-value="${v}" class="cafe-option grabbable" data-drag-kind="cafe"
      aria-label="Pilih ${menu[v]}"${off}>${food(v)}<span>${menu[v]}</span></button>`).join('');
    const tip=level===4?'Cocok? Koki berhenti di situ.':level===2?(op==='and'?'DAN perlu dua ciri.':'ATAU cukup satu ciri.'):
      level===0?'Seret makanan ke tanda tanya.':'Ketuk kotak kuning untuk mengganti.';
    return `<section class="cafe-shop" aria-label="Kafe">
      <div class="cafe-counter" style="--cafe-seats:${guests.length+1}" role="group" aria-label="Pesanan teman">
        <div class="cafe-chef">${chef}<b>Koki</b></div>
        ${guests.map((g,i)=>customer(g,i,s)).join('')}
      </div>
      <div class="cafe-editor">
        <div class="cafe-rules" role="group" aria-label="Aturan koki">${rules}<p>${tip}</p></div>
        <div class="cafe-pantry" role="group" aria-label="Pilih makanan">
          <b>Pilih makanan</b><div class="cafe-options">${options}</div>
        </div>
      </div>
    </section>`;
  }
  function serve(value,index) {
    if(m?.type!=='cafe'||state.busy||!m.choices.includes(value)||!Number.isInteger(index)||index<0||index>=state.answer.meals.length)return false;
    state.answer.meals[index]=value;
    const nextEmpty=state.answer.meals.indexOf(-1);
    state.cafeSlot=nextEmpty<0?index:nextEmpty;
    resetCounter(state);
    return true;
  }
  function drop(value,target) {return serve(Number(value),Number(target.dataset.value));}
  function action(a,v) {
    if(m?.type!=='cafe'||state.busy)return false;
    const answer=state.answer, i=Number(v);
    if(a==='cafeSelect') {
      if(!Number.isInteger(i)||i<0||i>=answer.meals.length)return false;
      state.cafeSlot=i;
    } else if(a==='cafeMeal') {
      if(!serve(i,state.cafeSlot))return false;
    } else if(a==='cafeTrait') {
      if(m.level===0||m.level===2||(i!==0 && (i!==1||m.level<3)))return false;
      const key=i?'second':'first', other=i?'first':'second';
      const next=m.features[(m.features.indexOf(answer[key])+1)%m.features.length];
      if(next===answer[other])answer[other]=answer[key];
      answer[key]=next;
    } else if(a==='cafeOperator' && m.level===3){
      answer.op=answer.op==='and'?'or':'and';
    } else return false;
    resetCounter(state);
    renderGame();
    setStatus(a==='cafeSelect'?'Pilih makanan untuk kotak ini.':'Coba ikuti aturanmu untuk tiap teman.', '', false);
    return true;
  }
  async function play(mission,s,tick) {
    resetCounter(s);
    if(!validProgram(mission,s.answer)){
      s.cafeSlot=s.answer.meals.indexOf(-1);
      return;
    }
    for(let i=0;i<mission.guests.length;i++){
      s.cafeActive=i;
      s.cafeServed=i+1;
      GameSFX.play('drop');
      renderGame();
      if(!await tick(620))return;
      const row=branch(mission.guests[i],s.answer);
      if(s.answer.meals[row]!==mission.guests[i].food){
        s.cafeSlot=row;
        break;
      }
    }
    s.cafeActive=-1;
  }
  return {type,make,solution,validate,describe,init,board,action,clue,play,steps,questions,drop,chef};
})();
