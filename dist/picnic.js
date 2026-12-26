'use strict';

const PicnicGame = (() => {
  const type = {
    id:'picnic', name:'Jalan Piknik', icon:'🚗', skill:'Merancang jalur dan menguji sambungan',
    brief:'Buat jalan dari mobil ke keranjang piknik.',
    goal:'Anak merencanakan rute, mencoba menjalankan mobil, lalu memperbaiki sambungan jalan.',
    off:'Gambar jalan di potongan kertas. Susun agar mobil mainan bisa berbelok dan mampir mengambil bekal.',
    reflect:'Kalau satu tikungan diputar, ke mana mobil akan pergi?'
  };
  const steps = ['Buat jalan ke tempat piknik!', '✋ Seret jalan ke kotak kosong',
    '👆 Ketuk jalan untuk memutar', '▶ Jalankan mobilnya!'];
  const questions = ['Ikuti jalan dari mobil dengan jarimu. Di mana jalannya putus?',
    'Ujung jalan mana yang perlu bertemu? Coba putar satu potong.',
    'Ada jalan yang mengarah ke tepi atau ke pohon? Coba pindahkan satu potong.'];
  const chapters = ['Jalan Pertama','Belok Yuk','Bawa Apel','Bekal Lengkap','Keliling Taman',
    'Seberangi Sungai','Tembus Gunung','Lampu Kota','Lintas Alam','Lampu Berantai'];
  const zones = ['Taman','Kebun','Bukit','Danau','Lembah','Sungai','Gunung','Kota','Pulau','Negeri'];
  const names = ['Pelangi','Mentari','Melati','Ceri','Kelinci','Cemara','Kupu-kupu','Bambu','Anggrek','Bintang'];
  const pieces = {straight:[10,'Lurus'],turn:[6,'Tikungan'],tee:[14,'Pertigaan'],cross:[15,'Perempatan'],
    bridge:[26,'Jembatan'],tunnel:[42,'Terowongan']};
  const directions = ['atas','kanan','bawah','kiri'];
  const scenery = {tree:'Pohon',pond:'Kolam',rock:'Batu',flowers:'Bunga',goal:'Tempat piknik',apple:'Apel',drink:'Minuman'};
  const {kind,solution,validate,trace,canPlace} = PicnicLevels;
  const linked=m=>m.signals?.some(i=>m.links[i]?.length);
  const green=tile=>Boolean(tile&128);
  function guide(m) {
    if(m.picnicIndex<50)return steps;
    const rules=[];
    if(m.stock.bridge)rules.push('✋ Seret jembatan ke sungai');
    if(m.stock.tunnel)rules.push('✋ Seret terowongan ke gunung');
    if(m.signals.length)rules.push('👆 Ketuk lampu sampai semua hijau');
    if(linked(m))rules.push('👀 Nomor di sebelahnya ikut berubah');
    return [chapters[m.level],...rules,'👆 Ketuk jalan untuk memutar','▶ Jalankan mobilnya!'];
  }

  function make(id) {
    if (!Number.isInteger(id)) throw RangeError('Nomor piknik tidak valid');
    const i=id-1585, level=Math.floor(i/10), map=PicnicLevels.make(i);
    const task=['',' Mampir ambil apel dulu.',' Mampir ambil apel dan minuman dulu.'][map.stops.length];
    const rules=[];
    if(map.stock.bridge)rules.push('Pakai jembatan untuk menyeberangi sungai.');
    if(map.stock.tunnel)rules.push('Pasang terowongan di gunung.');
    if(map.signals?.length)rules.push('Ketuk lampu sampai semuanya hijau.');
    if(linked(map))rules.push('Nomor di sebelahnya ikut berubah, lho!');
    return {signals:[],mountains:[],river:{},links:{},...map,id,level,type:type.id,theme:9,title:type.name,skill:type.skill,
      artName:zones[level]+' '+names[i%10],
      brief:[type.brief+task,...rules,rules.length?'Ketuk potongan untuk memutar.':'Seret jalan ke tanda tambah. Ketuk jalan untuk memutarnya.','Lalu tekan Jalankan!'].join(' ')};
  }
  const describe=m=>`${m.artName}, peta ${m.size} kali ${m.size}. ${m.brief} Pastikan semua ujung jalan tersambung.${m.fixed.some(kind)?' Jalan bergembok tidak bisa dipindah.':''}`;
  const heading=port=>[2,4,8,1].indexOf(port)*90;
  function rewind(m,s) {
    s.selection=null;
    s.tile=null;
    s.fault=null;
    s.notice='';
    s.car=m.start;
    s.braking=false;
    s.angle=heading(m.fixed[m.start]);
    s.visited=[];
  }
  function init(m,s) {
    s.answer=m.fixed.slice();
    s.roadHistory=[];
    rewind(m,s);
  }
  function clue(m,s) {
    const {reason,bad}=trace(m,s.answer);
    switch (reason) {
      case 'red': return linked(m)?'Mobil berhenti di lampu merah. Lampu nomor berapa yang ikut berubah saat kamu mengetuknya?':
        'Mobil berhenti di lampu merah. Warna apa yang berarti boleh jalan?';
      case 'bridge': return s.answer[bad]?'Jembatannya belum menyambung. Apakah kedua ujungnya sudah menghadap daratan?':
        'Ada sungai di tengah jalan. Apa yang bisa membawa mobil ke seberang?';
      case 'tunnel': return s.answer[bad]?'Mulut terowongannya menghadap ke mana? Coba cocokkan dengan ujung jalan.':
        'Ada gunung di jalur mobil. Potongan mana yang punya pintu masuk dan keluar?';
      case 'terrain': return 'Coba cocokkan potonganmu dengan tempatnya. Ada air atau gunung di sana?';
      case 'gap': return 'Ada celah di jalan. Potongan mana yang bisa menyambungnya?';
      case 'turn': return 'Dua ujung jalan belum bertemu. Bagaimana kalau kamu putar satu potong?';
      case 'blocked': return 'Jalan ini buntu. Ke arah mana mobil bisa belok?';
      case 'stray': return m.fixed[bad]?'Ada jalan bergembok yang belum tersambung. Bagaimana mobil bisa ke sana?':
        'Ada potongan yang terpisah. Perlu disambung atau dihapus, ya?';
      case 'stop': return `Mobil belum bisa mengambil ${bad===m.stops[0]?'apel':'minuman'}. Di mana jalan bisa bercabang?`;
      case 'goal': return 'Keranjangnya masih terpisah. Coba ikuti jalan dari arah keranjang.';
      case '': return 'Semua tersambung. Ayo jalankan mobilnya!';
      default: return 'Coba lihat lagi potongan jalanmu. Adakah yang perlu dipindah?';
    }
  }
  function question(m,s,n) {
    if(m.picnicIndex<50)return;
    const {reason}=trace(m,s.answer);
    const prompts={
      bridge:['Di mana kedua tepi sungai paling dekat dengan jalanmu?', 'Coba ikuti jalan dari seberang sungai.', 'Apakah jembatanmu melintasi air atau justru mengikuti aliran air?'],
      tunnel:['Cari ujung jalan yang menghadap gunung.', 'Apakah mobil bisa keluar dari sisi satunya?', 'Coba putar terowongan. Ke mana pintunya menghadap sekarang?'],
      red:linked(m)?['Coba ketuk lampu di ujung deretan. Apa yang berubah?', 'Lampu mana yang berubah bersama nomor 2?', 'Kalau kamu ketuk dua kali, apakah warnanya kembali seperti semula?']:
        ['Cari lampu dengan tanda garis putih.', 'Apa yang terjadi kalau lampu itu kamu ketuk?', 'Apakah semua lampu sudah bertanda centang?']
    };
    return prompts[reason]?.[Math.min(n,2)];
  }
  function hintTarget(m,s) {
    const {bad}=trace(m,s.answer);
    return bad===null?'#check':`.picnic-cell[data-value="${bad}"]`;
  }
  function inventory(m,s) {
    const left={...m.stock};
    s.answer.forEach((tile,i)=>{if(tile&&!m.fixed[i])left[kind(tile)]--;});
    return left;
  }
  const editable=(m,i)=>canPlace(m,i,0);
  // Taps, drag highlights and drops must agree about both sides of a swap.
  function accepts(value,key) {
    if(m?.type!=='picnic'||state.busy||!/^\d+$/.test(key))return false;
    const i=+key,from=+value;
    if(Object.hasOwn(pieces,value))return canPlace(m,i,pieces[value][0]);
    return /^\d+$/.test(value)&&from!==i&&!!state.answer[from]&&
      canPlace(m,i,state.answer[from])&&canPlace(m,from,state.answer[i]);
  }
  function replace(next) {
    if(next.every((v,i)=>v===state.answer[i]))return false;
    state.roadHistory.push(state.answer);
    if(state.roadHistory.length>80)state.roadHistory.shift();
    state.answer=next;
    rewind(m,state);
    return true;
  }
  function put(value,i) {
    if(!accepts(value,i))return false;
    const next=state.answer.slice();
    if(Object.hasOwn(pieces,value)) {
      if(!inventory(m,state)[value])return false;
      next[i]=pieces[value][0];
    } else {
      [next[i],next[+value]]=[next[+value],next[i]];
    }
    return replace(next);
  }
  function drop(value,target) {
    const key=target.dataset.value;
    return m?.type==='picnic'&&!state.busy&&/^\d+$/.test(key)&&put(value,+key);
  }
  function action(a,v) {
    if(m?.type!=='picnic'||state.busy)return;
    const s=state;
    let message='',animate=null,changedLights=[];
    if(a==='picnicUndo'&&s.roadHistory.length) {
      s.answer=s.roadHistory.pop();
      rewind(m,s);
      message='Satu langkah dibatalkan.';
    } else if((a==='picnicSignal'||a==='picnicLamp')&&/^\d+$/.test(v)&&m.signals.includes(+v)) {
      changedLights=[+v,...m.links[+v]];
      replace(PicnicLevels.toggle(m,s.answer,+v));
      const ready=m.signals.every(i=>green(s.answer[i]));
      GameSFX.play(ready?'star':'flip');
      const numbers=changedLights.map(i=>m.signals.indexOf(i)+1).sort();
      message=ready?'Semua lampu hijau!':linked(m)?'Lampu '+numbers.join(', ')+' berubah.':
        green(s.answer[+v])?'Lampu hijau. Mobil boleh lewat!':'Lampu merah. Mobil berhenti.';
      s.notice=message;
    } else if(a==='picnicErase') {
      const toggle=s.selection!=='erase';
      rewind(m,s);
      if(toggle)s.selection='erase';
    } else if(a==='picnicPiece'&&Object.hasOwn(pieces,v)&&inventory(m,s)[v]>0) {
      if(s.tile!==null) {
        if(put(v,s.tile))GameSFX.play('drop');
        else s.notice=placementTip(m,s.tile,v);
      } else {
        const toggle=s.selection!==v;
        rewind(m,s);
        if(toggle)s.selection=v;
      }
    } else if(a==='picnicCell'&&/^\d+$/.test(v)&&editable(m,+v)) {
      const i=+v,road=s.answer[i];
      if(s.selection==='erase') {
        if(!road)return;
        const next=s.answer.slice();
        next[i]=0;
        replace(next);
        GameSFX.play('remove');
        message='Jalan kembali ke pilihan.';
      } else if(s.selection) {
        if(put(s.selection,i))GameSFX.play('drop');
        else {
          s.notice=placementTip(m,i,s.selection);
          if(road===pieces[s.selection][0])s.selection=null;
        }
      } else if(road) {
        if(road===15)return setStatus('Perempatan punya empat arah. Seret untuk memindahkannya.','',false);
        const next=s.answer.slice();
        next[i]=(road&~15)|(road<<1&15)|((road&15)>>3);
        replace(next);
        animate=i;
        message='Jalan diputar ke '+ends(next[i])+'.';
      } else {
        const toggle=s.tile!==i;
        rewind(m,s);
        if(toggle)s.tile=i;
      }
    } else return;
    renderGame();
    if(animate!==null&&GameMotion.enabled()) {
      document.querySelector(`.picnic-cell[data-value="${animate}"] .picnic-road`)?.animate?.(
        [{transform:'rotate(-90deg)'},{transform:'rotate(0)'}],{duration:230,easing:'cubic-bezier(.25,.9,.35,1.25)'});
    }
    if(changedLights.length&&GameMotion.enabled()) {
      for(const i of changedLights) {
        document.querySelector(`.picnic-signal[data-value="${i}"] .picnic-light`)?.animate?.(
          [{scale:1},{scale:1.25},{scale:1}],{duration:340,delay:i===+v?0:95});
      }
    }
    setStatus(message||tip(m,s),'',false);
  }
  const ends=mask=>directions.filter((_,i)=>mask&(1<<i)).join(', ');
  function placementTip(m,i,piece) {
    if(canPlace(m,i,pieces[piece][0]))return 'Sudah terpasang. Ketuk untuk memutar.';
    if(m.river[i])return 'Sungai perlu jembatan';
    if(m.mountains.includes(i))return 'Gunung perlu terowongan';
    return piece==='bridge'?'Taruh jembatan di sungai':'Taruh terowongan di gunung';
  }
  function tip(m,s) {
    if(s.braking)return 'Merah, berhenti dulu!';
    if(s.busy)return 'Brum, brum!';
    if(s.notice)return s.notice;
    if(s.selection==='erase')return 'Ketuk jalan yang mau dihapus';
    if(s.selection==='bridge')return 'Ketuk sungai yang mau diseberangi';
    if(s.selection==='tunnel')return 'Ketuk gunung yang mau ditembus';
    if(s.selection)return 'Ketuk tempatnya di peta';
    if(s.tile!==null&&m.river[s.tile])return 'Pilih jembatan';
    if(m.mountains.includes(s.tile))return 'Pilih terowongan';
    if(s.tile!==null)return 'Pilih bentuk jalannya';
    if(s.fault!==null)return 'Cek kotak yang ditandai';
    if(!s.roadHistory.length&&m.level===5)return 'Seret jembatan ke sungai';
    if(!s.roadHistory.length&&m.level===6)return 'Seret terowongan ke gunung';
    if(!s.roadHistory.length&&m.signals.length)return 'Ketuk lampu sampai hijau';
    if(!s.roadHistory.length)return 'Seret jalan ke tanda +';
    if(validate(m,s.answer))return 'Coba tekan Jalankan!';
    return 'Ketuk jalan untuk memutar';
  }
  const sign=shape=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="2.5" aria-hidden="true"><path d="${shape}"/></svg>`;
  const undo=sign('M8 5 3 10l5 5M3 10h11a6 6 0 0 1 0 12h-3');
  const eraser=sign('M3 13 14 2l8 8-10 10H8l-5-5ZM8 8l8 8M9 20h12');
  const plus=sign('M12 5v14M5 12h14');
  function landmark(m,i) {
    if(i===m.start)return 'car';
    if(i===m.goal)return 'goal';
    if(i===m.stops[0])return 'apple';
    if(i===m.stops[1])return 'drink';
    return m.obstacles[i];
  }
  function roadArt(tile) {
    if(kind(tile)==='bridge')return PicnicArt.bridge(tile);
    if(kind(tile)==='tunnel')return PicnicArt.tunnel(tile);
    return PicnicArt.road(tile&15);
  }
  function light(m,s,i,onMap) {
    const on=green(s.answer[i]),number=m.signals.indexOf(i)+1;
    const others=m.links[i].map(j=>m.signals.indexOf(j)+1);
    const effect=others.length?', juga mengubah lampu '+others.join(' dan '):'';
    const label='Lampu '+number+(on?' hijau':' merah')+effect;
    const face=`<span class="picnic-light">${PicnicArt.light(on)}</span>`;
    if(onMap)return `<span class="picnic-beacon">${face}<b>${number}</b></span>`;
    return `<button type="button" class="picnic-switch" data-action="picnicLamp" data-value="${i}"
      aria-label="${label}" aria-pressed="${on}" ${s.busy?'disabled':''}>${face}${number}</button>`;
  }
  function cell(m,s,i) {
    const tile=s.answer[i], item=landmark(m,i), canEdit=editable(m,i);
    const water=m.river[i], hill=m.mountains.includes(i), signal=m.signals.includes(i);
    const label=item==='car'?'Mobil':scenery[item];
    const shape=kind(tile), locked=!!m.fixed[i]&&!!shape;
    const name=signal?'Lampu '+(m.signals.indexOf(i)+1)+(green(tile)?' hijau':' merah'):
      label||(shape?pieces[shape][1]:water?'Sungai':hill?'Gunung':'Kotak kosong');
    const aria=`Baris ${Math.floor(i/m.size)+1}, kolom ${i%m.size+1}. ${name}${tile?', jalan ke '+ends(tile):''}${locked?', terkunci':''}`;
    const selected=!s.busy&&s.selection&&pieces[s.selection]&&canPlace(m,i,pieces[s.selection][0]);
    const terrain=water?' picnic-river':hill?' picnic-mountain':'';
    const cls=`picnic-cell${terrain}${signal?' picnic-signal':''}${selected?' picnic-eligible':''}${tile?' picnic-paved':''}${s.fault===i?' picnic-fault':''}${s.visited.includes(i)?' picnic-taken':''}`;
    const common=`class="${cls}" data-value="${i}" aria-label="${aria}"`;
    const road=tile?`<span class="picnic-road">${roadArt(tile)}</span>`:'';
    if(signal) {
      return `<button type="button" ${common} data-action="picnicSignal" data-ports="${tile&15}"
        aria-pressed="${green(tile)}" ${s.busy?'disabled':''}>${road}${light(m,s,i,true)}</button>`;
    }
    if(!canEdit) {
      const picture=item&&item!=='car'?`<span class="picnic-land picnic-${item}">${PicnicArt.scene(item)}</span>`:'';
      return `<div ${common} role="img" tabindex="-1">${road}${picture}${locked?'<span class="picnic-lock">'+Art.icon('lock')+'</span>':''}</div>`;
    }
    const ground=water?PicnicArt.river(water):hill&&!tile?PicnicArt.mountain():'';
    return `<button type="button" ${common} data-action="picnicCell" data-drop-kind="picnic" ${tile?'data-drag-kind="picnic"':''}
      aria-pressed="${s.tile===i}" ${s.busy?'disabled':''}>${ground?'<span class="picnic-landform">'+ground+'</span>':''}${road||'<span class="picnic-slot">'+plus+'</span>'}</button>`;
  }
  function signals(m,s) {
    if(!m.signals.length)return '';
    const paired=linked(m);
    const text=paired?'Nomor di sebelahnya ikut berubah':'Semua lampu harus hijau';
    return `<div class="picnic-switchboard${paired?' picnic-linked':''}" role="group" aria-label="Lampu lalu lintas">
      <div>${m.signals.map(i=>light(m,s,i,false)).join('')}</div><span>${text}</span></div>`;
  }
  function palette(m,s) {
    const left=inventory(m,s);
    const available=Object.entries(pieces).filter(([key])=>m.picnicIndex<50?key in m.stock:m.stock[key]>0);
    const buttons=available.map(([key,[mask,label]])=>{
      const count=left[key];
      return `<button type="button" data-action="picnicPiece" data-value="${key}" ${count?'data-drag-kind="picnic"':''}
        aria-pressed="${s.selection===key}" aria-label="${label}, tersisa ${count}" ${!count||s.busy?'disabled':''}
        class="picnic-piece${count?'':' picnic-out'}">
        <span class="picnic-sample">${roadArt(mask)}</span><b>${label}</b>
        <span class="picnic-count">${count}</span></button>`;
    }).join('');
    return `<div class="picnic-box${m.picnicIndex>=50?' picnic-expedition':''}" role="group" aria-label="Potongan jalan">
      <div class="picnic-prompt"><h2>Pilih jalan</h2><span>${tip(m,s)}</span></div>
      <div class="picnic-pieces" style="--pieces:${available.length}">${buttons}</div>
      ${signals(m,s)}
      <div class="picnic-tools">
        <button type="button" data-action="picnicUndo" ${s.busy||!s.roadHistory.length?'disabled':''}>${undo}Batal</button>
        <button type="button" data-action="picnicErase" aria-pressed="${s.selection==='erase'}" ${s.busy||!s.answer.some((v,i)=>v&&!m.fixed[i])?'disabled':''}>${eraser}Hapus</button>
      </div></div>`;
  }
  function board(m,s) {
    const call=['Buat jalan ke keranjang!','Ambil apel, lalu piknik!','Ambil apel dan minuman!'][m.stops.length];
    const title=['Seberangi sungai!','Tembus gunung!','Buat lampu jadi hijau!','Antar bekal ke taman!','Semua lampu harus hijau!'][m.level-5]||call;
    const badge=i=>{
      const visited=s.visited.includes(i);
      return `<span class="picnic-badge">${i===m.start?PicnicArt.car():PicnicArt.scene(landmark(m,i))}${visited?Art.icon('check'):''}</span>`;
    };
    // Supplies can be collected in either order.
    const supplies=m.stops.map(badge).join('<b>+</b>');
    const trail=[badge(m.start),supplies,badge(m.goal)].filter(Boolean).join(Art.icon('chevron'));
    return `<div class="picnic-game">
      <div class="picnic-task"><strong>${title}</strong><div class="picnic-trip" aria-hidden="true">${trail}</div></div>
      <div class="picnic-layout"><div class="picnic-frame"><div class="picnic-map" style="--n:${m.size}" role="group" aria-label="Peta jalan ${m.size} kali ${m.size}">
        ${s.answer.map((_,i)=>cell(m,s,i)).join('')}
        <div class="picnic-auto${s.busy?'':' picnic-idle'}" aria-hidden="true" style="transform:${pose(s.car%m.size,Math.floor(s.car/m.size),s.angle)}${s.braking?' translateX(-45%)':''}">${PicnicArt.car()}</div>
      </div></div>${palette(m,s)}</div></div>`;
  }

  // The car wrapper is exactly one tile wide, so the animation stays on
  // the road even if the map resizes. A bend has the same radius as the SVG.
  const pose=(x,y,a)=>`translate(${x*100}%,${y*100}%) rotate(${a}deg)`;
  function drive(m,s,path) {
    const xy=i=>[i%m.size,Math.floor(i/m.size)];
    const vector=(i,j)=>xy(j).map((x,k)=>x-xy(i)[k]);
    let angle=s.angle, [x,y]=xy(path[0]), distance=0;
    const frames=[{transform:pose(x,y,angle),offset:0,opacity:1}];
    function point(u,v,a,extra=0,opacity=1,scale=1) {
      distance+=Math.hypot(x-u,y-v)+extra;
      x=u;y=v;angle=a;
      frames.push({transform:pose(x,y,a)+(scale===1?'':` scale(${scale})`),offset:distance,opacity});
    }
    const [dx,dy]=vector(path[0],path[1]);
    const turn=(Math.atan2(dy,dx)*180/Math.PI-angle%360+540)%360-180;
    // Leave the supply stand facing the road again.
    if(turn)point(x,y,angle+turn,.8);
    for(let i=1;i<path.length-1;i++) {
      const [vx,vy]=vector(path[i-1],path[i]), [wx,wy]=vector(path[i],path[i+1]);
      const side=vx*wy-vy*wx;
      const [cx,cy]=xy(path[i]), start=angle, r=.34;
      // Fade only inside the two portals. On a bridge the car crests
      // the deck and returns to road height before the next tile.
      if(!side) {
        const shape=kind(s.answer[path[i]]);
        if(shape==='tunnel'||shape==='bridge') {
          const samples=shape==='tunnel'?[[-.49,1,1],[-.12,0,.76],[.12,0,.76],[.49,1,1]]:
            [[-.49,1,1],[0,1,1.13],[.49,1,1]];
          for(const [d,opacity,scale] of samples)point(cx+d*vx,cy+d*vy,angle,0,opacity,scale);
        }
        continue;
      }
      for(let j=0;j<=8;j++) {
        const t=j*Math.PI/16, u=r*(Math.sin(t)-1), v=r*(1-Math.cos(t));
        point(cx+u*vx+v*wx,cy+u*vy+v*wy,start+side*j*90/8);
      }
    }
    const end=path.at(-1), [tx,ty]=xy(end);
    const [ux,uy]=vector(path.at(-2),end);
    const brake=(s.answer[end]&64) ? .45 : 0;
    point(tx-brake*ux,ty-brake*uy,angle);
    for(const frame of frames)frame.offset/=distance;
    return {frames,angle,duration:Math.round(distance*(m.size<=4?390:300))};
  }
  async function play(m,s,tick) {
    rewind(m,s);
    renderGame();
    const {route,bad}=trace(m,s.answer);
    if(!await tick(230))return;
    let from=0;
    for(let i=1;i<route.length;i++) {
      const at=route[i], supply=m.stops.includes(at);
      if(!supply&&i!==route.length-1)continue;
      const {frames,angle,duration}=drive(m,s,route.slice(from,i+1));
      const car=document.querySelector('.picnic-auto');
      GameSFX.play('step');
      if(GameMotion.enabled())car?.animate?.(frames,{duration,fill:'forwards',easing:'ease-in-out'});
      if(!await tick(duration))return;
      s.car=at;
      s.braking=Boolean(s.answer[at]&64);
      s.angle=angle;
      if(supply||at===m.goal) {
        s.visited.push(at);
        GameSFX.play('star');
      }
      renderGame();
      if(!await tick(supply?440:310))return;
      from=i;
    }
    if(bad!==null) {
      s.fault=bad;
      renderGame();
      if(!await tick(520))return;
      // Leave the failed joint marked and uncover the road for the next edit.
      rewind(m,s);
      s.fault=bad;
    }
  }
  return {type,steps,guide,chapters,questions,question,make,init,board,action,accepts,drop,clue,hintTarget,solution,validate,describe,play};
})();
