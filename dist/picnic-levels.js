'use strict';

const PicnicLevels = (() => {
  // Each path starts at row, column (zero-based) and follows compass letters.
  // The first path leads to the picnic. Side trips end at the apple and drink.
  // These examples set the inventory but aren't used to grade the player's map.
  const plans = [
    // A single gap, a rotated tile, then little corners and zigzags.
    '10EE', '01SS', '10EN', '02WS', '20EEN',
    '00SES', '12WSW', '20NNEE', '00ESES', '02WWSSE',
    // Longer routes with more choices of where to turn.
    '10EEES', '03SSWW', '32NNWWN', '00ESSEE', '23NWWSW',
    '31NEENN', '20NEESE', '01SSWSEE', '33NNWNWW', '00SSEENNES',
    // A T-junction leads to the first picnic supply.
    '20EEEE 22NN', '02SSSS 22EE', '30EEENN 32S', '04WWSSSW 22EE',
    '40NNEEEE 21NN', '10EEESSW 12NE', '34WWNNNW 22WWN',
    '03SSWWSS 23ESS', '40EENNEEN 22WWN', '14WSWSWW 22NNW',
    // One crossroads, then two separate forks.
    '20EEEE 22NN 22SS', '02SSSS 22WWN 22EE', '30EEENN 32NNW 32SE',
    '14WWWSS 12SSE 12NW', '40NNEEEE 22NNW 22SSE', '04SSWWWSS 23NNW 23SE',
    '00SSEEEE 21SS 23NN', '42NNWWNN 32EE 21NNE', '40EEENNNW 42NNW 23E',
    '01SSEESSW 21WSS 23NNE',
    // Find a route around obstacles and link two supplies in a larger park.
    '30EEEEENN 32NNW 32SSE', '05WWSSSWW 13EES 32NNW',
    '40NNEEEESS 22NNE 22SSW', '03SSWWSSSE 23EES 31EES',
    '50EEENNNNEE 52NNW 23ESS', '00EESSSEESS 22WWSS 22EEN',
    '45WWNNWWSSW 43SWW 21NEEN', '04SSWWSSWW 24ESS 22NWWN',
    '51NNNNEESSSEE 23EENN 23WS', '00SSEEESSEEN 22NNW 23NEES'
  ];
  const directions = 'NESW';
  const ports = [1,2,4,8], opposite = [4,8,1,2];
  const kinds = [null,null,null,'turn',null,'straight','turn','tee',null,'turn','straight','tee','turn','tee','tee','cross'];
  const kind = mask => kinds[mask] || null;
  function neighbor(i,side,n) {
    if (side === 1 && i % n === n-1 || side === 3 && i % n === 0) return -1;
    return i + [-n,1,n,-1][side];
  }
  function layout(index,size) {
    const roads = Array(size*size).fill(0);
    const paths = plans[index].split(' ');
    const first = line => Number(line[0])*size + Number(line[1]);
    const start = first(paths[0]);
    const [goal,...stops] = paths.map(line => {
      let i = first(line);
      for (const letter of line.slice(2)) {
        const side = directions.indexOf(letter), next = neighbor(i,side,size);
        if (roads[next] !== 0) throw Error('Invalid picnic path at '+index+' '+line+' from '+i+' to '+next);
        roads[i] |= ports[side];
        roads[next] |= opposite[side];
        i = next;
      }
      return i;
    });
    return {roads,start,goal,stops};
  }

  function make(picnicIndex) {
    if (!Number.isInteger(picnicIndex) || picnicIndex < 0 || picnicIndex >= plans.length)
      throw RangeError('Nomor piknik di luar jalur');
    const tier = Math.floor(picnicIndex / 10), size = [3,4,5,5,6][tier];
    const {roads,start,goal,stops} = layout(picnicIndex,size);
    const stock = {straight:0,turn:0,tee:0,cross:0}, obstacles = {};
    const fixed = Array(roads.length).fill(0);
    // Scatter scenery only outside the solution. Leave some free grass for
    // experimenting, with more choices in each larger park.
    let seed = picnicIndex + 1;
    function random(n) {
      seed = (Math.imul(1664525,seed)+1013904223) >>> 0;
      return Math.floor(n * seed / 4294967296);
    }
    const grass = [], links = [];
    roads.forEach((tile,i) => {
      if (!tile) grass.push(i);
      else if (!kind(tile)) fixed[i] = tile;
      else if (kind(tile) === 'straight' || kind(tile) === 'turn') links.push(i);
    });
    // One built-in landmark on longer routes. Always let the child build the forks.
    if (tier >= 2 && links.length >= 6) {
      const i = links[random(links.length)];
      fixed[i] = roads[i];
    }
    roads.forEach((tile,i) => { if (tile && !fixed[i]) stock[kind(tile)]++; });
    const clearings = [1,4,6,7,10][tier];
    const scenery = ['tree','tree','flowers','rock','pond','tree'];
    while (grass.length > clearings) {
      const i = grass.splice(random(grass.length),1)[0];
      obstacles[i] = scenery[(picnicIndex + grass.length) % scenery.length];
    }
    return {picnicIndex,size,start,goal,stops,stock,fixed,obstacles};
  }
  function solution(m) {
    return layout(m.picnicIndex,m.size).roads;
  }

  // Only drive over paired road ends. Breadth-first paths let the car pick up
  // the nearest supply, turn back at a dead end, and follow a different branch.
  function survey(m,roads,from) {
    const paths = new Map([[from,[from]]]);
    let fault = null;
    for (const [i,path] of paths) {
      ports.forEach((port,side) => {
        if (!(roads[i] & port)) return;
        const j = neighbor(i,side,m.size);
        if (roads[j] & opposite[side]) {
          if (!paths.has(j)) paths.set(j,path.concat(j));
        } else if (!fault) {
          if (j < 0 || j >= roads.length || m.obstacles[j]) {
            fault = {path,bad:i,reason:'blocked'};
          } else if (!roads[j]) {
            fault = {path,bad:j,reason:'gap'};
          } else {
            fault = {path,bad:m.fixed[j] ? i : j,reason:'turn'};
          }
        }
      });
    }
    return {paths,fault};
  }
  function trace(m,roads) {
    const route = [m.start];
    const result = (reason,bad) => ({route,bad,reason});
    if (!Array.isArray(roads) || roads.length !== m.fixed.length) return result('invalid',m.start);
    const left = {...m.stock};
    for (let i = 0; i < roads.length; i++) {
      const tile = roads[i];
      if (tile === m.fixed[i]) continue;
      if (m.fixed[i] || m.obstacles[i] || !Number.isInteger(tile) || !kind(tile)) return result('invalid',i);
      if (--left[kind(tile)] < 0) return result('stock',i);
    }
    const todo = new Set(m.stops);
    for (;;) {
      const {paths,fault} = survey(m,roads,route.at(-1));
      const stop = Array.from(paths.keys()).find(i => todo.has(i));
      if (stop !== undefined) {
        route.push(...paths.get(stop).slice(1));
        todo.delete(stop);
        continue;
      }
      if (fault) {
        route.push(...fault.path.slice(1));
        return result(fault.reason,fault.bad);
      }
      if (todo.size) return result('stop',todo.values().next().value);
      if (!paths.has(m.goal)) return result('goal',m.goal);
      const stray = roads.findIndex((tile,i) => tile && !paths.has(i));
      if (stray >= 0) return result('stray',stray);
      route.push(...paths.get(m.goal).slice(1));
      return result('',null);
    }
  }
  const validate = (m,roads) => trace(m,roads).reason === '';
  return {make,solution,validate,trace,kind};
})();
