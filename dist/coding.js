'use strict';

// Keep the saved ID of every mission stable, independently of the order of the menu.
const Coding = (() => {
  const games = [
    [1385, DanceGame], [1435, CafeGame], [1485, RocketGame], [1535, PotionGame],
    [1585, PicnicGame, 100]
  ].map(([first,game,count=50])=>({first,game,count}));
  const total = games.at(-1).first + games.at(-1).count;
  const byType = new Map(games.map(entry=>[entry.game.type.id,entry]));
  const get = type => byType.get(type)?.game;
  const ids = type => {
    const {first,count}=byType.get(type);
    return KK.range(count).map(i=>first+i);
  };
  const base = {make:KK.make, solution:KK.solution, validate:KK.validate, describe:KK.describe};
  for(const {game} of games) KK.types.push(game.type);
  KK.make = id => {
    const entry = Number.isInteger(id) && games.find(({first,count}) => id >= first && id < first+count);
    return entry ? entry.game.make(id) : base.make(id);
  };
  for (const method of ['solution','validate','describe']) {
    KK[method] = (mission,...args) => (get(mission.type) || base)[method](mission,...args);
  }

  // The editor is redrawn after each step. Keep keyboard users on the same
  // control without moving focus away from a pointer or a help dialog.
  function render(board,game) {
    const active=document.activeElement;
    const restore=active?.matches?.('[data-action]:focus-visible') && board.contains(active);
    board.innerHTML=game.board(m,state);
    if(restore){
      const {action,value}=active.dataset;
      const next=Array.from(board.querySelectorAll('[data-action]')).find(el=>
        el.dataset.action===action && el.dataset.value===value);
      next?.focus({preventScroll:true});
    }
  }

  // One playback at a time. Reset, navigation and the parent menu invalidate
  // pending frames so an old run can never update or award a different mission.
  async function run() {
    const mission = m, s = state, game = get(mission.type), token = epoch;
    if (s.busy) return;
    const current = () => token === epoch && state === s && m === mission;
    const tick = async ms => {
      await new Promise(resolve => setTimeout(resolve,GameMotion.enabled()?ms:Math.min(150,ms)));
      return current();
    };
    cancelDrag();
    s.busy = true;
    setStatus('Yuk, lihat hasil kodemu!', '', false);
    renderGame();
    const board = document.querySelector('#game');
    const rect = board.getBoundingClientRect?.();
    if (rect && rect.top < 0) board.scrollIntoView({block:'start',behavior:'instant'});
    try {
      await game.play(mission, s, tick);
    } finally {
      if (current()) {
        s.busy = false;
        renderGame();
      }
    }
    if (!current()) return;
    if (game.validate(mission,s.answer)) win();
    else showThinking(true);
  }
  const guides = key => Object.fromEntries(games.map(({game})=>[game.type.id,game[key]]));
  return {get,ids,run,render,total,guides};
})();
